import React, { useState } from 'react';
import { fetchImageFromUrl } from '../services/geminiService';

interface ImageInputProps {
  onImageSelected: (base64: string) => void;
  selectedImage: string | null;
}

const ImageInput: React.FC<ImageInputProps> = ({ onImageSelected, selectedImage }) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [url, setUrl] = useState('');
  const [loadingUrl, setLoadingUrl] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelected(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFetchUrl = async () => {
    if (!url) return;
    setLoadingUrl(true);
    setError(null);
    try {
      const base64 = await fetchImageFromUrl(url);
      onImageSelected(base64);
      // Optional: clear URL field on success
      // setUrl(''); 
    } catch (err: any) {
      setError(err.message || "Gagal mengambil gambar.");
    } finally {
      setLoadingUrl(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">1. Pilih Sumber Gambar</h3>
      
      <div className="flex space-x-4 mb-4 border-b border-gray-100">
        <button
          className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'upload' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('upload')}
        >
          Upload Gambar
        </button>
        <button
          className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'url' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('url')}
        >
          Link Produk
        </button>
      </div>

      <div className="min-h-[200px] flex flex-col justify-center">
        {activeTab === 'upload' ? (
          <div className="flex flex-col items-center justify-center w-full">
            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                </svg>
                <p className="text-sm text-gray-500"><span className="font-semibold">Klik untuk upload</span> atau drag & drop</p>
                <p className="text-xs text-gray-500">PNG, JPG or WEBP (Max 5MB)</p>
              </div>
              <input id="dropzone-file" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="relative">
              <input
                type="url"
                className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm"
                placeholder="https://shopee.co.id/produk..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                 <span className="text-gray-400 text-lg">🔗</span>
              </div>
            </div>
            
            <button
              onClick={handleFetchUrl}
              disabled={loadingUrl || !url}
              className="w-full py-2.5 px-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
            >
              {loadingUrl ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Sedang Mengambil...</span>
                </>
              ) : (
                <span>Ambil Gambar Produk</span>
              )}
            </button>
            <p className="text-xs text-gray-500 italic mt-2 bg-indigo-50 p-2 rounded border border-indigo-100">
              💡 Tips: Copy link halaman produk dari Shopee, Tokopedia, atau TikTok Shop. Kami akan mencoba mengambil gambar utamanya secara otomatis.
            </p>
          </div>
        )}

        {error && (
          <div className="mt-3 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100 flex items-start space-x-2">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>{error}</span>
          </div>
        )}

        {selectedImage && (
          <div className="mt-6 flex flex-col items-center animate-fade-in">
            <span className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Preview Sumber</span>
            <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-200 shadow-sm group">
              <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
              <button 
                onClick={() => {
                    // Optional: logic to clear image
                    // This prop is one-way currently, so user just re-uploads or re-fetches
                }}
                className="absolute top-1 right-1 bg-white rounded-full p-1 shadow opacity-0 group-hover:opacity-100 transition-opacity"
                title="Ganti Gambar"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageInput;