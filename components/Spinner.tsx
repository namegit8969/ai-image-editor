import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Warming up the AI brushes...",
  "Mixing digital paints...",
  "Consulting the art spirits...",
  "Adding a dash of imagination...",
  "Rendering pixels into art...",
  "Unleashing creative algorithms...",
];

const Spinner: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center p-4">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
      <p className="text-gray-600 dark:text-gray-400 font-semibold transition-opacity duration-500">
        {loadingMessages[messageIndex]}
      </p>
    </div>
  );
};

export default Spinner;