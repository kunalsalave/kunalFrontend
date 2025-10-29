import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { Slider } from '@heroui/react';
// Utility to create a cropped image blob from a URL and crop area
async function getCroppedImg(imageSrc, crop, zoom, croppedAreaPixels) {
  // Load image
  const image = await new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = imageSrc;
  });

  const canvas = document.createElement('canvas');
  canvas.width = croppedAreaPixels.width;
  canvas.height = croppedAreaPixels.height;
  const ctx = canvas.getContext('2d');

  // Draw the cropped image
  ctx.drawImage(
    image,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    0,
    0,
    croppedAreaPixels.width,
    croppedAreaPixels.height
  );

  // Convert canvas to blob
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      resolve(blob);
    }, 'image/jpeg');
  });
}

const CropModal = ({ imageSrc, onClose, onCropComplete, aspectRatio = 1, cropShape = 'rect' }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropChange = (crop) => {
    setCrop(crop);
  };

  const onZoomChange = (zoom) => {
    setZoom(zoom);
  };

  const onCropCompleteHandler = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);


  const handleCrop = async () => {
    if (!croppedAreaPixels) return;
    // Create a new blob from the cropped area
    const blob = await getCroppedImg(imageSrc, crop, zoom, croppedAreaPixels);
    // Return the blob to the parent
    onCropComplete(blob);
  };

  // console.log("CropModal rendered with imageSrc:", imageSrc);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="bg-white rounded-lg shadow-lg p-6 relative w-[90vw] max-w-lg">
        <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700" onClick={onClose}>
          &times;
        </button>
        <div className="relative w-full h-80 bg-gray-200">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={aspectRatio}
            cropShape={cropShape === 'vertical' || cropShape === 'horizontal' ? 'rect' : cropShape}
            cropSize={
              cropShape === 'horizontal'
                ? { width: 300, height: 200 } // 3:2 ratio, smaller size
                : cropShape === 'vertical'
                  ? { width: 200, height: 300 } // 2:3 ratio, smaller size
                  : undefined
            }
            onCropChange={onCropChange}
            showGrid={false}
            onZoomChange={onZoomChange}
            onCropComplete={onCropCompleteHandler}
          />
        </div>
        <div className="flex items-center mt-4">
          <label className="mr-4">Zoom</label>
          <Slider
            size="sm"
            step={0.1}
            minValue={1}
            maxValue={3}
            value={zoom}
            onChange={setZoom}
            className="flex-1"
            color="primary"
          />
        </div>
        <button
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          onClick={handleCrop}
        >
          Crop & Select
        </button>
      </div>
    </div>
  );
};

export default CropModal;
