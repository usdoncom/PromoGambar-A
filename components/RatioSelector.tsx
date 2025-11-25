import React from 'react';
import { RATIO_OPTIONS } from '../constants';
import { AspectRatio } from '../types';

interface RatioSelectorProps {
  selectedRatio: AspectRatio;
  onSelectRatio: (ratio: AspectRatio) => void;
  variationCount: number;
  onVariationCountChange: (count: number) => void;
}

const RatioSelector: React.FC<RatioSelectorProps> = ({ 
  selectedRatio, 
  onSelectRatio, 
  variationCount, 
  onVariationCountChange 
}) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">4. Pengaturan Output</h3>
      
      {/* Ratio Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Rasio Gambar</label>
        <div className="flex flex-col space-y-2">
          {RATIO_OPTIONS.map((option) => (
            <label 
              key={option.id}
              className={`
                flex items-center p-3 rounded-lg border cursor-pointer transition-colors
                ${selectedRatio === option.id 
                  ? 'bg-indigo-50 border-indigo-200' 
                  : 'border-gray-200 hover:bg-gray-50'}
              `}
            >
              <input
                type="radio"
                name="ratio"
                value={option.id}
                checked={selectedRatio === option.id}
                onChange={() => onSelectRatio(option.id)}
                className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
              />
              <span className={`ml-3 text-sm font-medium ${selectedRatio === option.id ? 'text-indigo-900' : 'text-gray-700'}`}>
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Variation Count Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Jumlah Variasi
          <span className="ml-1 text-xs font-normal text-gray-500">(Maks 4)</span>
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((count) => (
            <button
              key={count}
              onClick={() => onVariationCountChange(count)}
              className={`
                py-2 px-3 rounded-lg border text-sm font-medium transition-all
                ${variationCount === count
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'}
              `}
            >
              {count}x
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-gray-400">
          Membuat lebih banyak variasi akan memakan waktu sedikit lebih lama.
        </p>
      </div>
    </div>
  );
};

export default RatioSelector;