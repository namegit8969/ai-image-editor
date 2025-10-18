import React, { useState, useCallback } from 'react';
import ImageUploader from './ImageUploader';
import ImageEditor from './ImageEditor';
import PromptInput from './PromptInput';
import ResultDisplay from './ResultDisplay';
import Spinner from './Spinner';
import { generateEdit } from '../services/geminiService';

const EditorPage: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [maskImage, setMaskImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result as string);
      setEditedImage(null);
      setError(null);
      setMaskImage(null);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async (prompt: string) => {
    if (!originalImage || !maskImage || !prompt) {
      setError("Please upload an image, mask an area, and provide a prompt.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const result = await generateEdit(prompt, originalImage, maskImage);
      if (result) {
        setEditedImage(result);
      } else {
        setError("Failed to generate image. The result was empty.");
      }
    } catch (e: any) {
      console.error(e);
      setError(`An error occurred: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReset = useCallback(() => {
    setOriginalImage(null);
    setMaskImage(null);
    setEditedImage(null);
    setIsLoading(false);
    setError(null);
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="w-full bg-white/80 dark:bg-gray-800/50 rounded-2xl shadow-2xl p-6 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        {!originalImage ? (
          <ImageUploader onImageUpload={handleImageUpload} />
        ) : (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="flex flex-col">
                 <h2 className="text-2xl font-semibold mb-3 text-gray-700 dark:text-gray-300">1. Mask Your Image</h2>
                 <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Draw over the area you want to replace.</p>
                 <ImageEditor imageSrc={originalImage} onMaskUpdate={setMaskImage} />
              </div>
              <div className="flex flex-col">
                <h2 className="text-2xl font-semibold mb-3 text-gray-700 dark:text-gray-300">2. Describe Your Edit</h2>
                <PromptInput onGenerate={handleGenerate} isLoading={isLoading} />
                
                <div className="mt-4 flex-grow flex items-center justify-center rounded-lg bg-gray-200/50 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 min-h-[300px] lg:min-h-0">
                  {isLoading && <Spinner />}
                  {error && <p className="text-red-500 dark:text-red-400 p-4 text-center">{error}</p>}
                  {editedImage && !isLoading && !error && (
                    <ResultDisplay imageSrc={editedImage} originalFilename="edited-image.png" />
                  )}
                  {!isLoading && !editedImage && !error && (
                      <div className="text-center text-gray-500 dark:text-gray-500">
                          <p>Your edited image will appear here.</p>
                      </div>
                  )}
                </div>
              </div>
            </div>
             <button
                onClick={handleReset}
                className="mt-4 w-full sm:w-auto self-center px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors duration-200"
              >
                Start Over
              </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditorPage;
