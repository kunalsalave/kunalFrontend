import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X } from 'lucide-react';
import { pixAPI } from '../../services/pix';
import showToast from '../../utils/showToast';
// import { toast } from 'react-hot-toast';

const UpdateThumbnailModal = ({ albumId, onClose, onThumbnailUpdated }) => {
  const [albumContent, setAlbumContent] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showCropper, setShowCropper] = useState(false);
  const [cropData, setCropData] = useState({ x: 0, y: 0, width: 100, height: 40, scale: 1 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const imageRef = useRef(null);
  const cropContainerRef = useRef(null);

  // Fetch album content
  useEffect(() => {
    const fetchAlbumContent = async () => {
      const response = await pixAPI.getAlbumContent('username', albumId); // Replace 'username' with actual username prop if available
      if (response.success) {
        setAlbumContent(response.data.filter(item => item.type === 'image')); // Filter for images only
      } else {
        // toast.error('Failed to fetch album content');
        showToast({
          title: 'Failed to fetch album content',
          color: 'danger'
        })
      }
    };
    fetchAlbumContent();
  }, [albumId]);

  const resetCropData = () => {
    setCropData({ x: 0, y: 0, width: 100, height: 40, scale: 1 });
  };

  const handleDragStart = (e) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - cropData.x,
      y: e.clientY - cropData.y,
    });
  };

  const handleDragMove = useCallback(
    (e) => {
      if (!isDragging || !cropContainerRef.current) return;

      const containerRect = cropContainerRef.current.getBoundingClientRect();
      const newX = Math.max(0, Math.min(e.clientX - dragStart.x, containerRect.width - (containerRect.width * cropData.width) / 100));
      const newY = Math.max(0, Math.min(e.clientY - dragStart.y, containerRect.height - (containerRect.height * cropData.height) / 100));

      setCropData((prev) => ({
        ...prev,
        x: (newX / containerRect.width) * 100,
        y: (newY / containerRect.height) * 100,
      }));
    },
    [isDragging, dragStart, cropData.width, cropData.height]
  );

  const handleDragEnd = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleDragMove);
      document.addEventListener('mouseup', handleDragEnd);
    }
    return () => {
      document.removeEventListener('mousemove', handleDragMove);
      document.removeEventListener('mouseup', handleDragEnd);
    };
  }, [isDragging, handleDragMove]);

  const handleZoom = (direction) => {
    setCropData((prev) => ({
      ...prev,
      scale: Math.max(0.5, Math.min(3, prev.scale + (direction === 'in' ? 0.1 : -0.1))),
    }));
  };

  const getCroppedCanvas = () => {
    if (!selectedImage || !imageRef.current) return null;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 400;
    canvas.height = 160;

    const img = imageRef.current;
    const cropX = (cropData.x / 100) * img.naturalWidth;
    const cropY = (cropData.y / 100) * img.naturalHeight;
    const cropWidth = (cropData.width / 100) * img.naturalWidth;
    const cropHeight = (cropData.height / 100) * img.naturalHeight;

    ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.9);
  };

  const handleAccept = async () => {
    const croppedImage = getCroppedCanvas();
    if (croppedImage) {
      const response = await pixAPI.setAlbumBanner(albumId, [croppedImage]);
      if (response.success) {
        onThumbnailUpdated(croppedImage);
        // toast.success('Album thumbnail updated successfully');
        showToast({
          title: 'Album thumbnail updated successfully',
          color: 'success'
        })
        onClose();
      } else {
        // toast.error('Failed to update thumbnail');
        showToast({
          title: 'Failed to update thumbnail',
          color: 'danger'
        })
      }
    }
  };

  const openCropper = (image) => {
    setSelectedImage(image);
    resetCropData();
    setShowCropper(true);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 max-w-5xl w-full shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-gray-900">Update Album Thumbnail</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <div className="flex gap-4">
          {/* Left Large Image */}
          <div className="relative w-[228px] h-[257px] rounded-[12px] overflow-hidden border group">
            {albumContent.length > 0 && (
              <img src={albumContent[0].imageUrl} alt="Left" className="w-full h-full object-cover" />
            )}
            <button
              onClick={() => openCropper(albumContent[0]?.imageUrl)}
              className="absolute inset-0 bg-black bg-opacity-40 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
            >
              Edit
            </button>
          </div>

          {/* Right Stack */}
          <div className="flex flex-col gap-4">
            {albumContent.slice(1, 3).map((content, idx) => (
              <div key={idx} className="relative w-[206px] h-[124px] rounded-[12px] overflow-hidden border group">
                <img src={content.imageUrl} alt={`Slot ${idx}`} className="w-full h-full object-cover" />
                <button
                  onClick={() => openCropper(content.imageUrl)}
                  className="absolute inset-0 bg-black bg-opacity-40 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>

        {showCropper && selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-xl shadow-lg max-w-xl w-full relative">
              <div ref={cropContainerRef} className="relative w-full h-60 overflow-hidden border mb-4">
                <img
                  ref={imageRef}
                  src={selectedImage}
                  alt="Crop"
                  onMouseDown={handleDragStart}
                  className="select-none cursor-move absolute"
                  style={{
                    transform: `scale(${cropData.scale})`,
                    transformOrigin: 'top left',
                    left: `${cropData.x}%`,
                    top: `${cropData.y}%`,
                  }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button onClick={() => handleZoom('out')} className="px-3 py-1 bg-gray-200 rounded">–</button>
                  <button onClick={() => handleZoom('in')} className="px-3 py-1 bg-gray-200 rounded">+</button>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setShowCropper(false)} className="px-4 py-1 rounded bg-gray-300 text-sm">Cancel</button>
                  <button onClick={handleAccept} className="px-4 py-1 rounded bg-blue-600 text-white text-sm">Confirm</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpdateThumbnailModal;