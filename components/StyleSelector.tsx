import React from 'react';
import { STYLE_OPTIONS } from '../constants';
import { PromoStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: PromoStyle | null;
  onSelectStyle: (style: PromoStyle) => void;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelectStyle }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">2. Pilih Gaya Promosi</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {STYLE_OPTIONS.map((style) => (
          <div
            key={style.id}
            onClick={() => onSelectStyle(style.id)}
            className={`
              relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
              ${selectedStyle === style.id 
                ? 'border-indigo-600 bg-indigo-50 shadow-md' 
                : 'border-gray-100 hover:border-indigo-200 hover:bg-gray-50'}
            `}
          >
            <div className="flex items-start space-x-3">
              <span className="text-2xl">{style.emoji}</span>
              <div>
                <h4 className={`font-medium text-sm ${selectedStyle === style.id ? 'text-indigo-900' : 'text-gray-900'}`}>
                  {style.name}
                </h4>
                <p className={`text-xs mt-1 leading-relaxed ${selectedStyle === style.id ? 'text-indigo-700' : 'text-gray-500'}`}>
                  {style.description}
                </p>
              </div>
            </div>
            {selectedStyle === style.id && (
              <div className="absolute top-2 right-2 text-indigo-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;