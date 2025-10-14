import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div 
      className="flex items-center justify-center min-h-[200px]" 
      role="status" 
      aria-label="Loading content"
    >
      <div className="relative">
        <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-r-green-400 rounded-full animate-ping"></div>
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;