import React from 'react';

const AlbumThumbnail = ({ 
  bannerUrls = [], 
  className = "w-full h-40", 
  imageClassName = "rounded-lg",
  showPlaceholder = true,
  placeholderClassName = "bg-gray-100",
  alt = "Album thumbnail",
  item
}) => {
  // Filter out empty strings and undefined values
  const validThumbnails = bannerUrls.filter(url => url && url.trim() !== '');
  // console.log("Valid Thumbnails:", );
  if (validThumbnails.length === 0) {
    if (!showPlaceholder) return null;
    
    return (
      <div className={`${className} ${placeholderClassName} ${imageClassName} flex items-center justify-center`}>
        <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2 2v12a2 2 0 002 2z" 
          />
        </svg>
      </div>
    );
  }

  // Single thumbnail
  if (validThumbnails.length === 1) {
    return (
      <img 
        src={validThumbnails[0]} 
        alt={alt} 
        className={`${className} object-cover ${imageClassName}`}
        loading="lazy"
        onError={(e) => {
          console.error('Image load error for album thumbnail:', validThumbnails[0]);
          if (showPlaceholder) {
            e.target.style.display = 'none';
            // You could replace with placeholder here if needed
          }
        }}
      />
    );
  }

  // Two thumbnails - side by side (left: top-left & bottom-left, right: top-right & bottom-right)
  if (validThumbnails.length === 2) {
    return (
      <div className={`${className} flex justify-center items-center`}>
        <img 
          src={validThumbnails[0]} 
          alt={alt} 
          className="w-1/2 h-full object-cover rounded-l-lg"
          loading="lazy"
          onError={(e) => {
            console.error('Image load error for album thumbnail:', validThumbnails[0]);
          }}
        />
        <img 
          src={validThumbnails[1]} 
          alt={alt} 
          className="w-1/2 h-full object-cover rounded-r-lg"
          loading="lazy"
          onError={(e) => {
            console.error('Image load error for album thumbnail:', validThumbnails[1]);
          }}
        />
      </div>
    );
  }

  // Three or more thumbnails - one large on left, two small stacked on right
  // Border radius: left image (top-left, bottom-left), top right (top-right), bottom right (bottom-right)
  if (validThumbnails.length >= 3) {
    return (
      <div className={`${className} flex`} style={{ height: '100%' }}>
        <div className="w-1/2 h-full flex flex-col" style={{ height: '100%' }}>
          <img 
            src={validThumbnails[0]} 
            alt={alt} 
            className="w-full h-full object-cover rounded-l-lg"
            loading="lazy"
            style={{ height: '100%' }}
            onError={(e) => {
              console.error('Image load error for album thumbnail:', validThumbnails[0]);
            }}
          />
        </div>
        <div className="flex flex-col w-1/2 h-full" style={{ height: '100%' }}>
          <img 
            src={validThumbnails[1]} 
            alt={alt} 
            className="w-full object-cover rounded-tr-lg"
            loading="lazy"
            style={{ height: '50%' }}
            onError={(e) => {
              console.error('Image load error for album thumbnail:', validThumbnails[1]);
            }}
          />
          <img 
            src={validThumbnails[2]} 
            alt={alt} 
            className="w-full object-cover rounded-br-lg"
            loading="lazy"
            style={{ height: '50%' }}
            onError={(e) => {
              console.error('Image load error for album thumbnail:', validThumbnails[2]);
            }}
          />
        </div>
      </div>
    );
  }
};

export default AlbumThumbnail;
