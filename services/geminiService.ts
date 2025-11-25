import { GoogleGenAI } from "@google/genai";
import { PromoStyle, AspectRatio, PromoBackground } from "../types";
import { STYLE_PROMPTS, BACKGROUND_PROMPTS } from "../constants";

// Initialize the Gemini Client
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Generates promotional images using Gemini 2.5 Flash Image model.
 * Can generate multiple variations in parallel.
 */
export const generatePromoImage = async (
  imageBase64: string,
  style: PromoStyle,
  ratio: AspectRatio,
  count: number = 1,
  background: PromoBackground = PromoBackground.DEFAULT
): Promise<string[]> => {
  const ai = getClient();
  const modelId = "gemini-2.5-flash-image";

  const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");
  
  // Base instructions
  let styleInstruction = STYLE_PROMPTS[style];
  
  // If a specific background is chosen (not default, not mixed), append it and potentially override style background
  if (background !== PromoBackground.DEFAULT && background !== PromoBackground.MIXED) {
    styleInstruction += ` ${BACKGROUND_PROMPTS[background]} Ensure the background strictly follows this material description, overriding general style background if necessary.`;
  }

  const basePrompt = `${styleInstruction} Aspect ratio: ${ratio}. Maintain the core product appearance. High quality, photorealistic.`;

  // Material rotation for MIXED mode
  const mixedMaterials = [
    BACKGROUND_PROMPTS[PromoBackground.WOOD],
    BACKGROUND_PROMPTS[PromoBackground.MARBLE],
    BACKGROUND_PROMPTS[PromoBackground.CONCRETE],
    BACKGROUND_PROMPTS[PromoBackground.NATURE],
    BACKGROUND_PROMPTS[PromoBackground.SOLID]
  ];

  // Helper function for a single generation request
  const generateSingle = async (index: number): Promise<string> => {
    let variationInstruction = "";

    // Strategy for handling variations
    if (background === PromoBackground.MIXED && count > 1) {
      // Rotate through different materials for each index
      const materialPrompt = mixedMaterials[index % mixedMaterials.length];
      variationInstruction = `Variation ${index + 1}: ${materialPrompt} Distinct background material.`;
    } else {
      // Standard variation logic (modify lighting/angle) if background is constant
      const standardVariations = [
        "Standard balanced composition.",
        "Change the camera angle slightly and rearrange background elements for variety.",
        "Use a distinct lighting direction (e.g. side lighting) to create a different mood.",
        "Create a fresh perspective on the same theme."
      ];
      variationInstruction = count > 1 ? standardVariations[index % standardVariations.length] : "";
    }

    const finalPrompt = `${basePrompt} ${variationInstruction}`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          { text: finalPrompt },
          { inlineData: { mimeType: "image/png", data: cleanBase64 } }
        ]
      }
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No image data found in response");
  };

  try {
    // Create an array of promises based on the requested count, passing the index
    const promises = Array.from({ length: count }, (_, index) => generateSingle(index));
    
    // Execute all requests in parallel
    const results = await Promise.allSettled(promises);
    
    // Filter out successful generations
    const validImages = results
      .filter((r): r is PromiseFulfilledResult<string> => r.status === 'fulfilled')
      .map(r => r.value);

    if (validImages.length === 0) {
      // If all failed, check the first error
      const firstFailure = results.find(r => r.status === 'rejected') as PromiseRejectedResult;
      throw firstFailure?.reason || new Error("Gagal membuat gambar.");
    }

    return validImages;

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};

/**
 * Fetches image from a URL, handling both direct image links and product pages (Shopee/Tokopedia).
 * Uses multiple CORS proxies to bypass browser restrictions and ensure reliability.
 */
export const fetchImageFromUrl = async (url: string): Promise<string> => {
  try {
    // Ensure URL has protocol
    let targetUrl = url.trim();
    if (!targetUrl.match(/^https?:\/\//i)) {
      targetUrl = 'https://' + targetUrl;
    }

    // 1. Determine if we need to scrape the page or just fetch the image
    const isDirectImage = /\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i.test(targetUrl);
    let imageUrlToFetch = targetUrl;

    if (!isDirectImage) {
      // Scrape Logic with Fallback
      let pageContent = "";
      
      // Strategy A: AllOrigins
      try {
        const scrapeProxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`;
        const response = await fetch(scrapeProxyUrl);
        if (response.ok) {
           const data = await response.json();
           if (data.contents) pageContent = data.contents;
        }
      } catch (e) {
        console.warn("AllOrigins scrape failed, trying fallback...");
      }

      // Strategy B: CorsProxy.io (Fallback if Strategy A failed)
      if (!pageContent) {
        try {
          const fallbackUrl = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;
          const response = await fetch(fallbackUrl);
          if (response.ok) {
            pageContent = await response.text();
          }
        } catch (e) {
          console.warn("CorsProxy scrape failed.");
        }
      }

      if (!pageContent) {
        throw new Error("Gagal membaca halaman produk dari semua jalur proxy.");
      }

      const parser = new DOMParser();
      const doc = parser.parseFromString(pageContent, "text/html");
      
      // Priority 1: OpenGraph Image
      let foundImage = doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
      
      // Priority 2: Twitter Card Image
      if (!foundImage) {
        foundImage = doc.querySelector('meta[name="twitter:image"]')?.getAttribute('content');
      }

      // Priority 3: First distinct product image (heuristic)
      if (!foundImage) {
          const potentialImgs = Array.from(doc.querySelectorAll('img'));
          const productImg = potentialImgs.find(img => {
            const src = img.getAttribute('src');
            const width = img.getAttribute('width');
            // Check for valid src and ignore small tracking pixels/icons
            if (!src) return false;
            if (width && parseInt(width) < 100) return false;
            // Simple filter to prefer likely product images
            return !src.includes('icon') && !src.includes('logo') && /\.(jpg|jpeg|png|webp)/i.test(src);
          });
          if (productImg) foundImage = productImg.getAttribute('src');
      }

      if (!foundImage) {
        throw new Error("Tidak dapat menemukan gambar utama di halaman tersebut.");
      }

      // Handle relative URLs
      if (foundImage && !foundImage.startsWith('http')) {
          try {
            foundImage = new URL(foundImage, targetUrl).href;
          } catch (e) {
            console.warn("Could not resolve relative URL:", foundImage);
          }
      }

      imageUrlToFetch = foundImage!;
    }

    // 2. Fetch the actual image data using proxies with retry logic
    const proxies = [
      // Strategy 1: WSRV (WeServ) - Reliable Image CDN, handles CORS natively
      (u: string) => `https://wsrv.nl/?url=${encodeURIComponent(u)}&output=jpg`,
      // Strategy 2: CorsProxy.io (Direct tunnel)
      (u: string) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
      // Strategy 3: AllOrigins Raw
      (u: string) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`
    ];

    let lastError: Error | null = null;
    
    for (const createProxyUrl of proxies) {
      try {
        const proxyUrl = createProxyUrl(imageUrlToFetch);
        const imageResponse = await fetch(proxyUrl);
        
        if (imageResponse.ok) {
          const blob = await imageResponse.blob();
          if (blob.size > 0) {
            return await new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => {
                 if (typeof reader.result === 'string') {
                    resolve(reader.result);
                 } else {
                    reject(new Error("Failed to convert blob to base64"));
                 }
              };
              reader.onerror = reject;
              reader.readAsDataURL(blob);
            });
          }
        }
      } catch (err: any) {
        console.warn(`Proxy attempt failed for ${imageUrlToFetch}:`, err.message);
        lastError = err;
      }
    }

    throw lastError || new Error("Gagal mengunduh gambar. Server menolak akses dari pihak ketiga.");

  } catch (error: any) {
    console.error("Link Fetch Error:", error);
    throw new Error(error.message || "Gagal mengambil gambar. Pastikan link produk valid dan tidak private.");
  }
};