import { WatermarkSettings } from '../types';

export const processImage = async (
  sourceImageUrl: string,
  watermarkSettings: WatermarkSettings
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;

      // Draw original image
      ctx.drawImage(img, 0, 0);

      // Apply Watermark
      if (watermarkSettings.enabled) {
        // Configure Global Alpha for watermark
        ctx.globalAlpha = watermarkSettings.opacity;

        const padding = Math.max(canvas.width, canvas.height) * 0.05;

        if (watermarkSettings.type === 'text' && watermarkSettings.text) {
          const fontSize = Math.max(canvas.width, canvas.height) * 0.05;
          ctx.font = `bold ${fontSize}px sans-serif`;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
          ctx.lineWidth = fontSize / 15;
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'start'; // Default

          const textMetrics = ctx.measureText(watermarkSettings.text);
          const textWidth = textMetrics.width;
          const textHeight = fontSize; // Approximate

          let x = 0, y = 0;

          switch (watermarkSettings.position) {
            case 'top-left': x = padding; y = padding + textHeight / 2; break;
            case 'top-right': x = canvas.width - textWidth - padding; y = padding + textHeight / 2; break;
            case 'bottom-left': x = padding; y = canvas.height - padding - textHeight / 2; break;
            case 'bottom-right': x = canvas.width - textWidth - padding; y = canvas.height - padding - textHeight / 2; break;
            case 'center': x = (canvas.width - textWidth) / 2; y = canvas.height / 2; break;
          }

          ctx.strokeText(watermarkSettings.text, x, y);
          ctx.fillText(watermarkSettings.text, x, y);

        } else if (watermarkSettings.type === 'image' && watermarkSettings.image) {
          const logo = new Image();
          logo.src = watermarkSettings.image;
          await new Promise((r) => { logo.onload = r; });

          // Scale logo to roughly 20% of canvas width by default
          const scale = (canvas.width * 0.2) / logo.width;
          const w = logo.width * scale;
          const h = logo.height * scale;

          let x = 0, y = 0;

          switch (watermarkSettings.position) {
            case 'top-left': x = padding; y = padding; break;
            case 'top-right': x = canvas.width - w - padding; y = padding; break;
            case 'bottom-left': x = padding; y = canvas.height - h - padding; break;
            case 'bottom-right': x = canvas.width - w - padding; y = canvas.height - h - padding; break;
            case 'center': x = (canvas.width - w) / 2; y = (canvas.height - h) / 2; break;
          }

          ctx.drawImage(logo, x, y, w, h);
        }
      }

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = (e) => {
        console.error("Failed to load base image for processing", e);
        // Fallback to original if canvas fails
        resolve(sourceImageUrl); 
    };
    img.src = sourceImageUrl;
  });
};