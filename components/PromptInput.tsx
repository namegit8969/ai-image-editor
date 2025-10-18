import React, { useState } from 'react';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
}

const creativePrompts = [
    "Make this a scene from a futuristic sci-fi movie.",
    "Add a magical glowing aura around the main subject.",
    "Turn the background into a beautiful Van Gogh-style painting.",
    "Add a cute, fluffy cat wearing a tiny wizard hat.",
    "Change the setting to a sunny beach with crystal clear water.",
    "Transform the clothing into medieval royal attire.",
    "Surround the area with blooming cherry blossom trees.",
    "Add a majestic dragon flying in the sky.",
    "Make it look like an old, vintage photograph from the 1920s.",
    "Place a steaming, delicious-looking pizza on the table."
];

const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, isLoading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onGenerate(prompt);
  };

  const handleSurpriseMe = () => {
    const randomPrompt = creativePrompts[Math.floor(Math.random() * creativePrompts.length)];
    setPrompt(randomPrompt);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 h-full">
      <div className="relative w-full flex-grow">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'Change the shirt to a vibrant red color' or 'Add a majestic castle in the background'"
            className="w-full h-full p-3 bg-gray-100 dark:bg-gray-900/70 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all resize-none min-h-[100px] text-gray-800 dark:text-gray-200"
            disabled={isLoading}
          />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <button
            type="button"
            onClick={handleSurpriseMe}
            disabled={isLoading}
            className="w-full sm:w-auto px-4 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ✨ Surprise Me
          </button>
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex-grow"
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </button>
      </div>
    </form>
  );
};

export default PromptInput;