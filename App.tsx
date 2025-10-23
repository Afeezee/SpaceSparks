
import React, { useState, useCallback } from 'react';
import { DESIGN_STYLES, FURNITURE_ITEMS } from './constants';
import { stageRoom } from './services/geminiService';
import type { DesignStyle, FurnitureItem } from './types';
import ImageUploader from './components/ImageUploader';
import Loader from './components/Loader';
import ComparisonSlider from './components/ComparisonSlider';
import { SparkleIcon, DownloadIcon, ResetIcon } from './components/icons';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<{ file: File; base64: string } | null>(null);
  const [stagedImage, setStagedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [activeStyle, setActiveStyle] = useState<DesignStyle>(DESIGN_STYLES[0]);
  const [selectedFurniture, setSelectedFurniture] = useState<Set<string>>(new Set());
  const [customPrompt, setCustomPrompt] = useState('');

  const handleImageUpload = (file: File, base64: string) => {
    setOriginalImage({ file, base64 });
    setStagedImage(null);
    setError(null);
  };

  const toggleFurniture = (id: string) => {
    setSelectedFurniture(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleGenerate = async () => {
    if (!originalImage) return;

    setIsLoading(true);
    setError(null);

    const furniturePrompts = Array.from(selectedFurniture)
      .map(id => FURNITURE_ITEMS.find(item => item.id === id)?.prompt)
      .filter(Boolean);
    
    const furnitureText = furniturePrompts.length > 0 ? `Include ${furniturePrompts.join(', ')}.` : '';

    const finalPrompt = `Realistically furnish this room with ${activeStyle.prompt}. ${furnitureText} ${customPrompt}. Preserve the original walls, floor, ceiling, and windows. Ensure the lighting, shadows, and perspective are consistent and natural.`;
    
    try {
      const resultBase64 = await stageRoom(originalImage.base64, originalImage.file.type, finalPrompt);
      setStagedImage(resultBase64);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const reset = () => {
    setOriginalImage(null);
    setStagedImage(null);
    setError(null);
    setSelectedFurniture(new Set());
    setCustomPrompt('');
    setActiveStyle(DESIGN_STYLES[0]);
  };

  const getFullImageUrl = (base64: string, mimeType: string) => `data:${mimeType};base64,${base64}`;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            SpaceSparks
          </h1>
          <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">Stage your space with AI. Upload an empty room and watch it come to life.</p>
        </header>

        {!originalImage && <ImageUploader onImageUpload={handleImageUpload} />}
        
        {originalImage && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Controls Column */}
            <div className="lg:col-span-4 space-y-6">
                <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                    <h3 className="font-semibold text-lg mb-3 border-b border-gray-700 pb-2">1. Choose a Style</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {DESIGN_STYLES.map(style => (
                            <button key={style.id} onClick={() => setActiveStyle(style)} className={`relative p-1 rounded-lg transition-all duration-200 ${activeStyle.id === style.id ? 'ring-2 ring-cyan-400' : 'hover:scale-105'}`}>
                                <img src={style.imageUrl} alt={style.name} className="w-full h-20 object-cover rounded-md" />
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end justify-center rounded-md">
                                    <p className="text-sm font-semibold pb-1">{style.name}</p>
                                </div>
                                {activeStyle.id === style.id && <div className="absolute -top-1 -right-1 w-5 h-5 bg-cyan-400 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-900">&#10003;</div>}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                    <h3 className="font-semibold text-lg mb-3 border-b border-gray-700 pb-2">2. Add Furniture</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {FURNITURE_ITEMS.map(item => (
                            <button key={item.id} onClick={() => toggleFurniture(item.id)} className={`relative p-1 rounded-lg transition-all duration-200 ${selectedFurniture.has(item.id) ? 'ring-2 ring-cyan-400' : 'hover:scale-105'}`}>
                                <img src={item.imageUrl} alt={item.name} className="w-full h-16 object-cover rounded-md" />
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end justify-center rounded-md">
                                    <p className="text-xs font-semibold pb-1">{item.name}</p>
                                </div>
                                {selectedFurniture.has(item.id) && <div className="absolute -top-1 -right-1 w-5 h-5 bg-cyan-400 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-900">&#10003;</div>}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                    <h3 className="font-semibold text-lg mb-3 border-b border-gray-700 pb-2">3. Add Custom Details</h3>
                    <textarea 
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      placeholder="e.g., 'Add a large window with a view of a forest', 'Make the color palette warm and cozy'"
                      className="w-full h-24 bg-gray-900 border border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                    />
                </div>
                
                <div className="sticky top-4 z-10 flex flex-col space-y-3">
                    <button onClick={handleGenerate} disabled={isLoading} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                        <SparkleIcon className="w-5 h-5" />
                        {isLoading ? 'Generating...' : 'Generate Staging'}
                    </button>
                    <div className="flex gap-3">
                        {stagedImage && (
                            <a href={getFullImageUrl(stagedImage, originalImage.file.type)} download={`staged-${originalImage.file.name}`} className="flex-1 text-center bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center gap-2">
                               <DownloadIcon className="w-5 h-5" /> Download
                            </a>
                        )}
                        <button onClick={reset} className="flex-1 bg-red-700 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center gap-2">
                           <ResetIcon className="w-5 h-5" /> Start Over
                        </button>
                    </div>
                </div>
            </div>

            {/* Image Column */}
            <div className="lg:col-span-8 relative">
              <div className="sticky top-4">
                  {isLoading && <Loader message="Staging your room with AI..." />}
                  {error && <div className="absolute inset-0 bg-red-900 bg-opacity-90 flex items-center justify-center z-20 rounded-lg p-4"><p className="text-center text-red-200">{error}</p></div>}
                  
                  {stagedImage ? (
                    <ComparisonSlider 
                      beforeImage={getFullImageUrl(originalImage.base64, originalImage.file.type)}
                      afterImage={getFullImageUrl(stagedImage, originalImage.file.type)}
                    />
                  ) : (
                    <div className="w-full aspect-video bg-gray-800 rounded-lg shadow-2xl flex items-center justify-center">
                        <img src={getFullImageUrl(originalImage.base64, originalImage.file.type)} alt="Original room" className="max-w-full max-h-full object-contain rounded-lg" />
                    </div>
                  )}
                  <div className="text-center mt-2 text-sm text-gray-400">
                    {stagedImage ? 'Slide to compare before and after' : 'Your uploaded room'}
                  </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
