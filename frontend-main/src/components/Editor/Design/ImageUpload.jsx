import React, { useState } from 'react';
import { Plus, Image, X, Upload, Minimize2, ChevronDown, CheckCircle, Trash2 } from 'lucide-react';
import { useDesign } from '../../../contexts/DesignContext';
import showToast from '../../../utils/showToast';
import { designApi } from '../../../services/design';

const UploadProgressModal = ({ items, onClose, isMinimized, setIsMinimized }) => {
  const [itemProgress, setItemProgress] = useState({});

  React.useEffect(() => {
    const initialProgress = {};
    items.forEach((_, index) => {
      initialProgress[index] = 0;
    });
    setItemProgress(initialProgress);

    items.forEach((_, index) => {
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
          Uploading {items.length} file{items.length > 1 ? 's' : ''}
        </span>
        <button
          onClick={() => setIsMinimized(false)}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <ChevronDown className="w-4 h-4 text-gray-500 transform rotate-180" />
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
                    stroke={isComplete ? '#10b981' : '#3b82f6'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 10}`}
                    strokeDashoffset={`${2 * Math.PI * 10 * (1 - progress / 100)}`}
                    className="transition-all duration-300"
                  />
                </svg>
                {isComplete && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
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

const ImageLibrary = ({ isOpen, onClose, onSelectImages, libraryImages, setLibraryImages }) => {
  const [selectedImages, setSelectedImages] = useState([]);
  const { designConfig } = useDesign();

  const handleDeleteImages = async () => {
    if (selectedImages.length === 0) return;
    for (const imageId of selectedImages) {
      const response = await designApi.removeImgformTarget('background', designConfig.client_id);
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
    if (selectedImages.length === 0) {
      showToast({
        title: 'Warning',
        description: 'Please select an image',
        color: 'warning',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      return;
    }
    const selectedImageId = selectedImages[0]; // Single selection
    const libraryImage = libraryImages.find((img) => img.id === selectedImageId);
    if (libraryImage) {
      const response = await designApi.uploadFromLibrary('background', selectedImageId, designConfig.client_id);
      if (response.success) {
        onSelectImages({
          type: 'selectedfromlibrary',
          id: libraryImage.id,
          url: libraryImage.src, // Use signed URL if needed
        });
        showToast({
          title: 'Success',
          description: 'Image selected from library',
          color: 'success',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
      } else {
        showToast({
          title: 'Error',
          description: 'Failed to select image from library',
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
      }
    }
    setSelectedImages([]);
    onClose();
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
                    selectedImages.includes(image.id) ? 'border-blue-500' : 'border-transparent hover:border-blue-500'
                  } cursor-pointer transition-all`}
                  onClick={() => setSelectedImages([image.id])}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                  {selectedImages.includes(image.id) && (
                    <div className="absolute inset-0 bg-blue-500 bg-opacity-30 flex items-center justify-center">
                      <CheckCircle size={24} className="text-white" />
                    </div>
                  )}
                  <p className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs text-center py-1">
                    {image.title}
                  </p>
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

const ImageUpload = ({ onClose, onImagesUploaded, libraryImages, setLibraryImages, targetType, targetId }) => {
  const { designConfig } = useDesign();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingItems, setUploadingItems] = useState([]);
  const [showUploadProgress, setShowUploadProgress] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const [error, setError] = useState('');

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError('');
    } else {
      setError('File must be an image under 5MB');
      setSelectedFile(null);
      setPreviewUrl(null);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError('');
    } else {
      setError('File must be an image under 5MB');
      setSelectedFile(null);
      setPreviewUrl(null);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleUrlUpload = async () => {
    if (!imageUrl.trim()) {
      setError('Please enter a valid image URL');
      return;
    }

    setUploadingItems([{ name: 'Image from URL', url: imageUrl }]);
    setShowUploadProgress(true);
    setError('');

    try {
      const response = await designApi.uploadData(targetType, targetId, {
        contentType: 'image',
        source_url: imageUrl,
      });

      if (response.success) {
        const media = {
          type: 'url',
          id: `url_${Date.now()}`,
          url: imageUrl,
          title: 'Custom URL Image',
        };
        onImagesUploaded(media);
        showToast({
          title: 'Success',
          description: 'Image URL added successfully',
          color: 'success',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setShowUploadProgress(false);
        setImageUrl('');
        onClose();
      } else {
        setError(`Failed to upload image: ${response.message}`);
        showToast({
          title: 'Error',
          description: `Failed to upload image: ${response.message}`,
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setShowUploadProgress(false);
      }
    } catch (error) {
      setError('Failed to upload image from URL');
      showToast({
        title: 'Error',
        description: 'Failed to upload image from URL',
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      setShowUploadProgress(false);
    }
  };

  const handleFileUpload = async () => {
    if (!selectedFile) {
      setError('Please select an image');
      return;
    }

    const uploadItem = { name: selectedFile.name || 'Uploaded Image', file: selectedFile };
    setUploadingItems([uploadItem]);
    setShowUploadProgress(true);
    setError('');

    try {
      const filename = selectedFile.name.replace(/\s+/g, '_');
      const contentType = selectedFile.type;
      const uploadUrlResponse = await designApi.getUploadUrl(filename, contentType);
      console.log("here man hey",uploadUrlResponse)
      if (!uploadUrlResponse.success) {
        setError(`Failed to get upload URL for ${filename}`);
        showToast({
          title: 'Error',
          description: `Failed to get upload URL for ${filename}`,
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setShowUploadProgress(false);
        return;
      }

      const { url, s3Key } = uploadUrlResponse.data;
      console.log("after reponse ",url,s3Key)
      console.log("selectedfile",selectedFile)
      const s3Response = await fetch(url, {
        method: 'PUT',
        body: selectedFile,
        headers: { 'Content-Type': contentType },
      });
      console.log("s3 man,",s3Response)
      if (!s3Response.ok) {
        setError(`Failed to upload ${filename} to S3`);
        showToast({
          title: 'Error',
          description: `Failed to upload ${filename} to S3`,
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setShowUploadProgress(false);
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("before notify response",targetType,targetId,s3Key)
      const notifyResponse = await designApi.uploadData(targetType, targetId, {
        contentType: 'image',
        s3Key,
      });

      if (notifyResponse.success) {
        const newImage = {
          id: notifyResponse.data.libraryId || `uploaded_${Date.now()}`,
          src: s3Key,
          title: filename,
        };
        setLibraryImages((prev) => [...prev, newImage]);
        onImagesUploaded({
          type: 'uploaded',
          id: newImage.id,
          url: s3Key, // Use signed URL if needed
          title: filename,
        });
        showToast({
          title: 'Success',
          description: `Image ${filename} uploaded successfully`,
          color: 'success',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setShowUploadProgress(false);
        setSelectedFile(null);
        setPreviewUrl(null);
        onClose();
      } else {
        setError(`Failed to notify backend for ${filename}`);
        showToast({
          title: 'Error',
          description: `Failed to notify backend: ${notifyResponse.message}`,
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setShowUploadProgress(false);
      }
    } catch (error) {
      setError('Unexpected error during upload');
      showToast({
        title: 'Error',
        description: 'Unexpected error during upload',
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      setShowUploadProgress(false);
    }
  };

  const handleLibraryImageSelect = (image) => {
    onImagesUploaded(image);
    setShowLibrary(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-3 sm:p-4 md:p-6 max-w-xs sm:max-w-sm md:max-w-lg w-11/12 sm:w-full mx-2 sm:mx-4 max-h-[90vh] sm:max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-5">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">Upload Image</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
            style={{ outline: 'none' }}
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}
        <div
          className={`border-2 border-dashed rounded-xl p-6 text-center mb-5 transition-colors ${
            isDragging ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-gray-50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-200 flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>
          <h3 className="text-base font-medium text-gray-900 mb-1">
            Choose an Image or Drag and Drop Here
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            Upload Image File · Up to 5MB
          </p>
          <label className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            <span>Browse File</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </div>
        {previewUrl && (
          <div className="mb-5">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Image:</h3>
            <div className="aspect-square rounded-lg overflow-hidden border">
              <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
            </div>
            <button
              onClick={handleFileUpload}
              className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              Upload Selected Image
            </button>
          </div>
        )}
        <div className="flex items-center my-5">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-lg font-semibold text-gray-900">Or</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>
        <div className="mb-5">
          <h3 className="text-base font-semibold text-gray-900 mb-3">Upload Image by Link</h3>
          <div className="flex gap-2">
            <input
              type="url"
              placeholder="Paste the image link here"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={handleUrlUpload}
              disabled={!imageUrl.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-1 text-sm"
            >
              <span>Upload</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </button>
          </div>
        </div>
        <div className="flex items-center my-5">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-lg font-semibold text-gray-900">Or</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>
        <button
          onClick={() => setShowLibrary(true)}
          className="mt-2 w-full flex items-center justify-between px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Image className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-medium text-gray-900">Choose From Library</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
        </button>
        {showLibrary && (
          <ImageLibrary
            isOpen={showLibrary}
            onClose={() => setShowLibrary(false)}
            onSelectImages={handleLibraryImageSelect}
            libraryImages={libraryImages}
            setLibraryImages={setLibraryImages}
          />
        )}
        {showUploadProgress && (
          <UploadProgressModal
            items={uploadingItems}
            onClose={() => setShowUploadProgress(false)}
            isMinimized={isMinimized}
            setIsMinimized={setIsMinimized}
          />
        )}
      </div>
    </div>
  );
};

export default ImageUpload;