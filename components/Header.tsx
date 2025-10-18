import React from 'react';
import GithubIcon from './icons/GithubIcon';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  return (
    <header className="w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={onLogoClick} className="flex-shrink-0 text-left focus:outline-none" aria-label="Go to homepage">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">
              AI Image Editor
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 -mt-1">Powered by Gemini Nano Banana</p>
          </button>
          <div className="flex items-center gap-4">
             <ThemeToggle />
             <a
              href="https://github.com/google/aistudio-web"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors duration-200"
              aria-label="View source code on GitHub"
              title="View source code on GitHub"
            >
              <GithubIcon />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
