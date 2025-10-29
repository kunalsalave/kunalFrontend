import React, { useState, useCallback, useEffect } from 'react';
import Cropper from 'react-easy-crop';
import { Slider } from '@heroui/react';

// Utility to create a cropped image blob from a URL and crop area
async function getCroppedImg(imageSrc, croppedAreaPixels) {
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

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      resolve(blob);
    }, 'image/jpeg');
  });
}

const parseAspect = (ratioStr) => {
  if (!ratioStr) return 1;
  const parts = String(ratioStr).split(':');
  if (parts.length !== 2) return 1;
  const a = parseFloat(parts[0]);
  const b = parseFloat(parts[1]);
  if (!a || !b) return 1;
  return a / b;
};

const CropModal = ({ isOpen = false, imageSrc = '', onClose = () => {}, onCropComplete = () => {}, aspectRatio = '1:1' }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setCroppedAreaPixels(null);
    }
  }, [isOpen]);

  const onCropChange = (c) => setCrop(c);
  const onZoomChange = (z) => setZoom(z);

  const onCropCompleteHandler = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleCrop = async () => {
    if (!croppedAreaPixels || !imageSrc) return;
    const blob = await getCroppedImg(imageSrc, croppedAreaPixels);
    onCropComplete(blob);
  };

  if (!isOpen) return null;

  const aspect = parseAspect(aspectRatio);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="bg-white rounded-lg shadow-lg p-6 relative w-[90vw] max-w-lg">
        <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700" onClick={onClose}>
          &times;
        </button>

        <div className="relative w-full h-80 bg-gray-200">
          {imageSrc ? (
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspect}
              onCropChange={onCropChange}
              showGrid={false}
              onZoomChange={onZoomChange}
              onCropComplete={onCropCompleteHandler}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">No image selected</div>
          )}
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