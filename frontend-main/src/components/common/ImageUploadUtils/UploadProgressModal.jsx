import React, { useState, useEffect } from 'react';
import { Minimize2, X } from 'lucide-react';

const UploadProgressModal = ({ items, onClose }) => {
  const [itemProgress, setItemProgress] = useState({});
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const initialProgress = {};
    items.forEach((item, index) => {
      initialProgress[index] = 0;
    });
    setItemProgress(initialProgress);

    items.forEach((item, index) => {
      const interval = setInterval(() => {
        setItemProgress((prev) => {
          const currentProgress = prev[index] || 0;
          if (currentProgress >= 100) {
            clearInterval(interval);
            return prev;
          }
          return {
            ...prev,
            [index]: Math.min(currentProgress + Math.random() * 15, 100),
          };
        });
      }, 200);
      setTimeout(() => {
        clearInterval(interval);
        onClose();
      }, 3000);
    });
  }, [items, onClose]);

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2 z-50">
        <span className="text-sm font-medium text-gray-900">
          Uploading {items.length} files
        </span>
        <button
          onClick={() => setIsMinimized(false)}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <Minimize2 className="w-4 h-4 text-gray-500 transform rotate-180" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 w-80 z-50">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-gray-900">
          Uploading {items.length} item{items.length > 1 ? 's' : ''}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(true)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Minimize2 className="w-4 h-4 text-gray-500" />
          </button>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {items.map((item, index) => {
          const progress = itemProgress[index] || 0;
          const isComplete = progress >= 100;
          return (
            <div key={index} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 rounded-md flex items-center justify-center flex-shrink-0">
                <Image className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-medium text-gray-900">
                  {item.name || `Image ${index + 1}`}
                </span>
              </div>
              <div className="relative w-6 h-6 flex-shrink-0">
                <svg className="w-6 h-6 transform -rotate-90" viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke={isComplete ? '#17C964' : '#006FEE'} // Colors match showToast
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 10}`}
                    strokeDashoffset={`${2 * Math.PI * 10 * (1 - progress / 100)}`}
                    className="transition-all duration-300"
                  />
                </svg>
                {isComplete && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UploadProgressModal;