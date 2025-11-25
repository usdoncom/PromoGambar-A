import React, { useState, useCallback, useEffect } from 'react';
import ImageInput from './components/ImageInput';
import StyleSelector from './components/StyleSelector';
import BackgroundSelector from './components/BackgroundSelector';
import RatioSelector from './components/RatioSelector';
import ResultCard from './components/ResultCard';
import HistoryList from './components/HistoryList';
import WatermarkControls from './components/WatermarkControls';
import { PromoStyle, AspectRatio, HistoryItem, WatermarkSettings, PromoBackground } from './types';
import { generatePromoImage } from './services/geminiService';
import { processImage } from './utils/watermarkUtils';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<PromoStyle | null>(null);
  const [selectedBackground, setSelectedBackground] = useState<PromoBackground>(PromoBackground.DEFAULT);
  const [selectedRatio, setSelectedRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [variationCount, setVariationCount] = useState<number>(1);
  
  // Results State
  const [allVariations, setAllVariations] = useState<string[] | null>(null);
  const [selectedVariationIndex, setSelectedVariationIndex] = useState<number>(0);
  const [displayImage, setDisplayImage] = useState<string | null>(null); // With watermark applied
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  // Watermark State
  const [watermarkSettings, setWatermarkSettings] = useState<WatermarkSettings>({
    enabled: false,
    type: 'text',
    text: '',
    image: null,
    opacity: 0.8,
    position: 'bottom-right'
  });

  // Determine which raw image to process (the currently selected variation)
  const currentRawImage = allVariations ? allVariations[selectedVariationIndex] : null;

  // Apply watermark whenever current raw image or watermark settings change
  useEffect(() => {
    const process = async () => {
      if (currentRawImage) {
        // Pass watermark settings to the processor
        const processed = await processImage(currentRawImage, watermarkSettings);
        setDisplayImage(processed);
      } else {
        setDisplayImage(null);
      }
    };
    process();
  }, [currentRawImage, watermarkSettings]);

  const handleGenerate = useCallback(async () => {
    if (!selectedImage || !selectedStyle) return;

    setLoading(true);
    setError(null);
    setAllVariations(null);
    setDisplayImage(null);

    try {
      // Pass variationCount and background to service
      const results = await generatePromoImage(selectedImage, selectedStyle, selectedRatio, variationCount, selectedBackground);
      
      setAllVariations(results);
      setSelectedVariationIndex(0); // Select the first one by default

      // Add to history
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        sourceImage: selectedImage,
        generatedImage: results[0], // Primary thumbnail
        variations: results,        // Store all
        style: selectedStyle,
        background: selectedBackground,
        ratio: selectedRatio,
        timestamp: Date.now(),
      };
      setHistory((prev) => [...prev, newItem]);
      
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan saat menghubungi AI.");
    } finally {
      setLoading(false);
    }
  }, [selectedImage, selectedStyle, selectedRatio, variationCount, selectedBackground]);

  const handleDownload = () => {
    if (displayImage) {
      const link = document.createElement('a');
      link.href = displayImage;
      link.download = `promo-image-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setSelectedImage(item.sourceImage);
    setSelectedStyle(item.style);
    setSelectedRatio(item.ratio);
    setSelectedBackground(item.background || PromoBackground.DEFAULT);
    
    // Restore variations if available, otherwise just use the single generated image
    if (item.variations && item.variations.length > 0) {
      setAllVariations(item.variations);
    } else {
      setAllVariations([item.generatedImage]);
    }
    
    setSelectedVariationIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isFormValid = selectedImage && selectedStyle;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">PromoGambar AI</h1>
          <p className="mt-3 text-lg text-gray-500">
            Ubah foto produk biasa jadi gambar promosi profesional dengan bantuan Google Gemini.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-2 space-y-6">
            <ImageInput 
              onImageSelected={setSelectedImage} 
              selectedImage={selectedImage} 
            />
            
            <StyleSelector 
              selectedStyle={selectedStyle} 
              onSelectStyle={setSelectedStyle} 
            />

            <BackgroundSelector
              selectedBackground={selectedBackground}
              onSelectBackground={setSelectedBackground}
            />
            
            <RatioSelector 
              selectedRatio={selectedRatio} 
              onSelectRatio={setSelectedRatio}
              variationCount={variationCount}
              onVariationCountChange={setVariationCount}
            />

            <WatermarkControls 
              settings={watermarkSettings}
              onChange={setWatermarkSettings}
            />

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r shadow-sm">
                <p className="font-bold">Error</p>
                <p>{error}</p>
              </div>
            )}

            {/* Main Action Button */}
            <button
              onClick={handleGenerate}
              disabled={!isFormValid || loading}
              className={`
                w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform
                ${!isFormValid || loading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:-translate-y-1 hover:shadow-xl'}
              `}
            >
              {loading ? 'Sedang Membuat...' : `Generate ${variationCount} Gambar Promosi`}
            </button>
          </div>

          {/* Right Column: Result & History */}
          <div className="lg:col-span-1 space-y-6">
            <ResultCard 
              resultImage={displayImage} // Processed image to show
              rawImages={allVariations}  // Raw images for thumbnails
              selectedIndex={selectedVariationIndex}
              onSelectVariation={setSelectedVariationIndex}
              loading={loading} 
              onDownload={handleDownload}
              onRetry={handleGenerate}
            />
            
            {/* Empty State */}
            {!loading && !displayImage && history.length === 0 && (
              <div className="hidden lg:flex flex-col items-center justify-center p-8 bg-white rounded-xl border border-dashed border-gray-300 h-96 text-center">
                 <div className="p-4 bg-gray-50 rounded-full mb-4">
                    <span className="text-4xl">✨</span>
                 </div>
                 <h4 className="text-gray-900 font-medium">Siap Berkreasi?</h4>
                 <p className="text-gray-500 text-sm mt-2">
                   Upload produk dan pilih gaya untuk melihat keajaiban AI di sini.
                 </p>
              </div>
            )}

            <HistoryList history={history} onSelect={handleSelectHistory} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;