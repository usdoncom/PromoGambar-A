import React from 'react';
import { WatermarkSettings, WatermarkPosition } from '../types';

interface WatermarkControlsProps {
  settings: WatermarkSettings;
  onChange: (settings: WatermarkSettings) => void;
}

const WatermarkControls: React.FC<WatermarkControlsProps> = ({ settings, onChange }) => {
  const updateSettings = (updates: Partial<WatermarkSettings>) => {
    onChange({ ...settings, ...updates });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateSettings({ image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const positions: { id: WatermarkPosition; label: string }[] = [
    { id: 'top-left', label: '↖' },
    { id: 'top-right', label: '↗' },
    { id: 'center', label: '•' },
    { id: 'bottom-left', label: '↙' },
    { id: 'bottom-right', label: '↘' },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">5. Watermark (Opsional)</h3>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={settings.enabled}
            onChange={(e) => updateSettings({ enabled: e.target.checked })}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
        </label>
      </div>

      {settings.enabled && (
        <div className="space-y-4 animate-fade-in">
          {/* Type Selector */}
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => updateSettings({ type: 'text' })}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                settings.type === 'text' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Teks
            </button>
            <button
              onClick={() => updateSettings({ type: 'image' })}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                settings.type === 'image' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Logo
            </button>
          </div>

          {/* Content Input */}
          {settings.type === 'text' ? (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Teks Watermark</label>
              <input
                type="text"
                value={settings.text}
                onChange={(e) => updateSettings({ text: e.target.value })}
                placeholder="@namatoko"
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Upload Logo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
             {/* Opacity Slider */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Transparansi: {Math.round(settings.opacity * 100)}%</label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={settings.opacity}
                onChange={(e) => updateSettings({ opacity: parseFloat(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            
            {/* Position Grid */}
            <div>
                 <label className="block text-xs font-medium text-gray-700 mb-2">Posisi</label>
                 <div className="flex gap-2 justify-between">
                     {positions.map((pos) => (
                         <button
                            key={pos.id}
                            onClick={() => updateSettings({ position: pos.id })}
                            className={`w-8 h-8 flex items-center justify-center rounded border text-sm transition-colors ${
                                settings.position === pos.id 
                                ? 'bg-indigo-600 text-white border-indigo-600' 
                                : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                            }`}
                            title={pos.id}
                         >
                             {pos.label}
                         </button>
                     ))}
                 </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WatermarkControls;