import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import EditorPage from './components/EditorPage';

const App: React.FC = () => {
  const [showEditor, setShowEditor] = useState(false);

  const handleStartEditing = () => {
    setShowEditor(true);
  };

  const handleGoHome = () => {
    setShowEditor(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 flex flex-col">
      <Header onLogoClick={handleGoHome} />

      <main className="flex-grow w-full flex flex-col items-center">
        {!showEditor ? (
          <LandingPage onStartEditing={handleStartEditing} />
        ) : (
          <EditorPage />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
