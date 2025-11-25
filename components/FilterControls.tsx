import React from 'react';
import { FilterSettings } from '../types';

interface FilterControlsProps {
  settings: FilterSettings;
  onChange: (settings: FilterSettings) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ settings, onChange }) => {
  const handleChange = (key: keyof FilterSettings, value: number) => {
    onChange({ ...settings, [key]: value });
  };

  const resetFilters = () => {
    onChange({
      brightness: 100,
      contrast: 100,
      grayscale: 0,
      sepia: 0,
    });
  };

  const isDefault = settings.brightness === 100 && settings.contrast === 100 && settings.grayscale === 0 && settings.sepia === 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">4. Filter & Efek</h3>
        {!isDefault && (
          <button 
            onClick={resetFilters}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Reset
          </button>
        )}
      </div>

      <div className="space-y-4">
        {/* Brightness & Contrast Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="flex justify-between text-xs font-medium text-gray-700 mb-1">
              <span>Brightness</span>
              <span>{settings.brightness}%</span>
            </label>
            <input
              type="range"
              min="50"
              max="150"
              value={settings.brightness}
              onChange={(e) => handleChange('brightness', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
          <div>
            <label className="flex justify-between text-xs font-medium text-gray-700 mb-1">
              <span>Contrast</span>
              <span>{settings.contrast}%</span>
            </label>
            <input
              type="range"
              min="50"
              max="150"
              value={settings.contrast}
              onChange={(e) => handleChange('contrast', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
        </div>

        {/* Grayscale & Sepia Grid */}
        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-50">
           <div>
            <label className="flex justify-between text-xs font-medium text-gray-700 mb-1">
              <span>Grayscale</span>
              <span>{settings.grayscale}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.grayscale}
              onChange={(e) => handleChange('grayscale', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-600"
            />
          </div>
          <div>
            <label className="flex justify-between text-xs font-medium text-gray-700 mb-1">
              <span>Sepia</span>
              <span>{settings.sepia}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.sepia}
              onChange={(e) => handleChange('sepia', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;