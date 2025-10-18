import React from 'react';
import MagicWandIcon from './icons/MagicWandIcon';
import TargetIcon from './icons/TargetIcon';
import DownloadIcon from './icons/DownloadIcon';

interface LandingPageProps {
  onStartEditing: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartEditing }) => {
  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center text-center">
      {/* Hero Section */}
      <section className="py-20">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
          Unleash Your Creativity with
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600 mt-2">
            AI-Powered Image Editing
          </span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
          Effortlessly transform your photos. Just brush over any area, describe your vision, and let our AI bring it to life instantly.
        </p>
        <div className="mt-10 flex justify-center">
          <button
            onClick={onStartEditing}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg text-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105"
          >
            Start Editing for Free
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 w-full">
        <h2 className="text-3xl font-bold mb-12 text-gray-800 dark:text-gray-200">Why You'll Love It</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center p-6 bg-white/50 dark:bg-gray-800/40 rounded-xl shadow-lg">
            <div className="p-4 bg-indigo-100 dark:bg-indigo-900/50 rounded-full">
              <MagicWandIcon className="w-8 h-8 text-indigo-500" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200">Powerful AI Inpainting</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Replace, remove, or add anything you can imagine with a simple text prompt.
            </p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/50 dark:bg-gray-800/40 rounded-xl shadow-lg">
            <div className="p-4 bg-purple-100 dark:bg-purple-900/50 rounded-full">
              <TargetIcon className="w-8 h-8 text-purple-500" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200">Precision Masking</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Our intuitive brush tool gives you pixel-perfect control over your edits.
            </p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/50 dark:bg-gray-800/40 rounded-xl shadow-lg">
             <div className="p-4 bg-green-100 dark:bg-green-900/50 rounded-full">
              <DownloadIcon className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200">High-Quality Results</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Download your creations in high resolution, ready to share with the world.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 w-full">
        <h2 className="text-3xl font-bold mb-12 text-gray-800 dark:text-gray-200">Simple 3-Step Process</h2>
        <div className="relative">
             <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 dark:bg-gray-700 transform -translate-y-1/2"></div>
            <div className="relative flex flex-col md:flex-row justify-between items-center gap-12">
                <div className="flex flex-col items-center max-w-xs">
                    <div className="w-16 h-16 flex items-center justify-center text-2xl font-bold bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-full z-10">1</div>
                    <h3 className="mt-4 text-xl font-semibold">Upload</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Start with any image from your device.</p>
                </div>
                <div className="flex flex-col items-center max-w-xs">
                     <div className="w-16 h-16 flex items-center justify-center text-2xl font-bold bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-full z-10">2</div>
                    <h3 className="mt-4 text-xl font-semibold">Mask & Describe</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Brush over an area and write a prompt.</p>
                </div>
                <div className="flex flex-col items-center max-w-xs">
                     <div className="w-16 h-16 flex items-center justify-center text-2xl font-bold bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-full z-10">3</div>
                    <h3 className="mt-4 text-xl font-semibold">Generate</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Let the AI work its magic and create your edit.</p>
                </div>
            </div>
        </div>
      </section>

       {/* Final CTA Section */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Ready to Create Something Amazing?</h2>
         <div className="mt-8 flex justify-center">
          <button
            onClick={onStartEditing}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg text-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105"
          >
            Try the Editor Now
          </button>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
