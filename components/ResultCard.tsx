import React from 'react';

interface ResultCardProps {
  resultImage: string | null; // The currently displayed/processed image
  rawImages: string[] | null; // The list of all raw variations
  selectedIndex: number;
  onSelectVariation: (index: number) => void;
  loading: boolean;
  onDownload: () => void;
  onRetry: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ 
  resultImage, 
  rawImages, 
  selectedIndex, 
  onSelectVariation, 
  loading, 
  onDownload, 
  onRetry 
}) => {
  if (!loading && !resultImage) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-indigo-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        {loading ? 'Sedang Memproses...' : 'Hasil Promosi'}
      </h3>

      {/* Main Large Image */}
      <div className="w-full rounded-lg overflow-hidden bg-gray-100 border border-gray-200 aspect-square flex items-center justify-center relative group shadow-inner">
        {loading ? (
          <div className="flex flex-col items-center space-y-4 p-6 text-center">
            <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-sm text-gray-600 animate-pulse">
              AI sedang meracik foto produkmu...<br/>
              Ini memakan waktu 10-20 detik.
            </p>
          </div>
        ) : resultImage ? (
          <>
            <img src={resultImage} alt="Generated Promo" className="w-full h-full object-contain bg-white" />
          </>
        ) : null}
      </div>

      {!loading && resultImage && (
        <div className="mt-6 space-y-4">
          
          {/* Variations Grid */}
          {rawImages && rawImages.length > 1 && (
            <div className="animate-fade-in">
              <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Pilih Variasi:</p>
              <div className="grid grid-cols-4 gap-2">
                {rawImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSelectVariation(idx)}
                    className={`
                      relative aspect-square rounded-md overflow-hidden border-2 transition-all
                      ${selectedIndex === idx 
                        ? 'border-indigo-600 ring-2 ring-indigo-100 scale-105 z-10' 
                        : 'border-transparent opacity-70 hover:opacity-100 hover:border-gray-300'}
                    `}
                  >
                    <img src={img} alt={`Var ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <button
              onClick={onDownload}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download Gambar</span>
            </button>
            
            <button
              onClick={onRetry}
              className="w-full py-2.5 px-4 bg-white text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors text-sm"
            >
              Generate Ulang
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultCard;