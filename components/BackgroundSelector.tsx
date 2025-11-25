import React from 'react';
import { BACKGROUND_OPTIONS } from '../constants';
import { PromoBackground } from '../types';

interface BackgroundSelectorProps {
  selectedBackground: PromoBackground;
  onSelectBackground: (bg: PromoBackground) => void;
}

const BackgroundSelector: React.FC<BackgroundSelectorProps> = ({ selectedBackground, onSelectBackground }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">3. Pilih Background (Opsional)</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {BACKGROUND_OPTIONS.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelectBackground(option.id)}
            className={`
              flex flex-col items-center justify-center p-3 rounded-lg border transition-all
              ${selectedBackground === option.id
                ? 'bg-indigo-50 border-indigo-600 text-indigo-700 ring-1 ring-indigo-600'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'}
            `}
          >
            <span className="text-2xl mb-1">{option.emoji}</span>
            <span className="text-xs font-medium text-center">{option.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BackgroundSelector;