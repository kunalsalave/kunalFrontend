import React, { useState } from 'react';
import { Edit2, X } from 'lucide-react';

const ThumbnailComponent = ({ images, onEdit, onDelete, isVisible }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Ensure we have at least 3 images, fill with placeholders if needed
  const displayImages = [...images.slice(0, 3), ...Array(3).fill(null)].slice(0, 3);
  
  return (
    <div 
      className="relative flex gap-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left Image */}
      <div className="relative">
        <div 
          className="w-[228px] h-[257px] rounded-[12px] overflow-hidden bg-gray-200 flex items-center justify-center"
        >
          {displayImages[0] && isVisible ? (
            <img
              src={displayImages[0]}
              alt="Thumbnail 1"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-500">{isVisible ? 'No Image' : 'Hidden'}</span>
          )}
        </div>
      </div>

      {/* Right Images (stacked vertically) */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <div 
            className="w-[206px] h-[124px] rounded-[12px] overflow-hidden bg-gray-200 flex items-center justify-center"
          >
            {displayImages[1] && isVisible ? (
              <img
                src={displayImages[1]}
                alt="Thumbnail 2"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-gray-500">{isVisible ? 'No Image' : 'Hidden'}</span>
            )}
          </div>
        </div>
        <div className="relative">
          <div 
            className="w-[206px] h-[124px] rounded-[12px] overflow-hidden bg-gray-200 flex items-center justify-center"
          >
            {displayImages[2] && isVisible ? (
              <img
                src={displayImages[2]}
                alt="Thumbnail 3"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-gray-500">{isVisible ? 'No Image' : 'Hidden'}</span>
            )}
          </div>
        </div>
      </div>

      {/* Hover overlay with Edit and Delete buttons */}
      {isHovered && (
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center gap-3">
          <button
            onClick={onEdit}
            className="bg-white p-3 rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            <Edit2 className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={onDelete}
            className="bg-red-500 p-3 rounded-full shadow-md hover:bg-red-600 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ThumbnailComponent;