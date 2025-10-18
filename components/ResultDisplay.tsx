import React from 'react';

interface ResultDisplayProps {
  imageSrc: string;
  originalFilename: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageSrc, originalFilename }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = `edited-${originalFilename}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex flex-col items-center gap-4 p-4">
      <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">Result</h3>
      <img src={imageSrc} alt="Edited result" className="max-w-full max-h-[400px] object-contain rounded-lg shadow-lg" />
      <button
        onClick={handleDownload}
        className="mt-2 px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors duration-200"
      >
        Download Image
      </button>
    </div>
  );
};

export default ResultDisplay;