import React from 'react';
import { HistoryItem } from '../types';
import { STYLE_OPTIONS } from '../constants';

interface HistoryListProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect }) => {
  if (history.length === 0) return null;

  return (
    <div className="mt-8 pt-6 border-t border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Riwayat</h3>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{history.length} Saved</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {history.slice().reverse().map((item) => {
           const styleName = STYLE_OPTIONS.find(s => s.id === item.style)?.name || item.style;
           return (
            <div 
              key={item.id} 
              onClick={() => onSelect(item)}
              className="group cursor-pointer relative rounded-lg overflow-hidden border border-gray-200 aspect-square hover:ring-2 hover:ring-indigo-500 hover:shadow-md transition-all"
            >
              <img 
                src={item.generatedImage} 
                alt={`History ${styleName}`} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-6 opacity-100">
                <p className="text-xs text-white truncate font-medium">{styleName}</p>
                <p className="text-[10px] text-gray-300">{item.ratio}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HistoryList;
