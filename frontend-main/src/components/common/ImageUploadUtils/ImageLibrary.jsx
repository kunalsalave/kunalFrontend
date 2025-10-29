import React, { useState } from 'react';
import { Trash2, Upload, X } from 'lucide-react';
import { pixAPI } from '../../../services/pix'; // Adjust the import path as needed
import  showToast  from '../../../utils/showToast'; // Adjust the import path

const ImageLibrary = ({ isOpen, onClose, onSelectImages, libraryImages, setLibraryImages, isSingleSelect = false }) => {
  const [selectedImages, setSelectedImages] = useState([]);

  const handleDeleteImages = async () => {
    if (selectedImages.length === 0) return;
    for (const imageId of selectedImages) {
      const response = await pixAPI.deleteMedia(imageId);
      console.log('delete library response', response);
      if (response.success) {
        setLibraryImages((prev) => prev.filter((img) => img.id !== imageId));
        showToast({
          title: 'Success',
          description: 'Image deleted successfully',
          color: 'success',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
      } else {
        showToast({
          title: 'Error',
          description: 'Failed to delete image',
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
      }
    }
    setSelectedImages([]);
  };

  const handleProceed = async () => {
    if (selectedImages.length === 0) return;
    const selectedImageSrcs = libraryImages
      .filter((image) => selectedImages.includes(image.id))
      .map((image) => image.src);
    onSelectImages(selectedImageSrcs);
    setSelectedImages([]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-lg w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-5xl max-h-[90vh] sm:max-h-[85vh] md:max-h-[80vh] lg:max-h-[75vh] xl:max-h-[70vh] shadow-xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-3 sm:p-4 md:p-6 border-b border-gray-200">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">Image Library</h2>
          <div className="flex items-center gap-4">
            {selectedImages.length > 0 && (
              <button
                onClick={handleDeleteImages}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                <Trash2 size={16} /> Delete Selected ({selectedImages.length})
              </button>
            )}
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {libraryImages.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <Upload size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium mb-2">No images in your library</p>
              <p className="text-sm text-gray-500">Upload images to start building your collection</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
              {libraryImages.map((image) => (
                <div
                  key={image.id}
                  className={`group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 ${
                    selectedImages.includes(image.id) ? 'border-blue-500' : 'border-transparent'
                  } cursor-pointer transition-all`}
                  onClick={() => {
                    setSelectedImages((prev) =>
                      prev.includes(image.id)
                        ? prev.filter((id) => id !== image.id)
                        : isSingleSelect
                        ? [image.id]
                        : [...prev, image.id]
                    );
                  }}
                >
                  <img
                    src={image.src}
                    alt="Library image"
                    className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 right-2">
                    <input
                      type="checkbox"
                      checked={selectedImages.includes(image.id)}
                      onChange={() => {
                        setSelectedImages((prev) =>
                          prev.includes(image.id)
                            ? prev.filter((id) => id !== image.id)
                            : isSingleSelect
                            ? [image.id]
                            : [...prev, image.id]
                        );
                      }}
                      className="w-5 h-5 rounded-md text-red-600"
                      onClick={(e) => e.stopPropagation()} // Prevent container click from firing
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="p-6 border-t border-gray-200">
          <button
            onClick={handleProceed}
            disabled={selectedImages.length === 0}
            className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Proceed ({selectedImages.length} selected)
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageLibrary;