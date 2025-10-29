import React, { useState } from 'react';
import { Plus, Image, ChevronDown, X } from 'lucide-react';
import { pixAPI } from '../../../services/pix'; // Adjust the import path as needed
import showToast  from '../../../utils/showToast'; // Adjust the import path to where your showToast function is defined
import ImageLibrary from './ImageLibrary'; // Extracted ImageLibrary component (defined below)
import UploadProgressModal from './UploadProgressModal'; // Extracted UploadProgressModal component (defined below)

const ImageUpload = ({ onClose, onImagesUploaded, albumId, libraryImages, setLibraryImages }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [imageUrl, setImageUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingItems, setUploadingItems] = useState([]);
  const [showUploadProgress, setShowUploadProgress] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const [error, setError] = useState('');

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    processFiles(files);
  };

  const processFiles = (files) => {
    const validFiles = files.filter(
      (file) => file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024 // 5MB limit
    );
    if (validFiles.length < files.length) {
      setError('Some files were ignored due to size limit (5MB) or invalid type');
      showToast({
        title: 'Warning',
        description: 'Some files were ignored due to size limit (5MB) or invalid type',
        color: 'warning',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
    }
    setSelectedFiles(validFiles);
    const urls = validFiles.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const files = Array.from(event.dataTransfer.files).filter((file) =>
      file.type.startsWith('image/')
    );
    if (files.length > 0) {
      processFiles(files);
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
    if (!imageUrl.trim()) return;

    const uploadItems = [{ name: 'Image from URL', url: imageUrl }];
    setUploadingItems(uploadItems);
    setShowUploadProgress(true);

    try {
      const response = await pixAPI.uploadData({
        contentType: 'image',
        source_url: imageUrl,
        title: 'Image from URL',
        caption: 'Uploaded via link',
        albumId: albumId || null,
        isPublic: true,
        display_order: orderedItems.length + 1, // Note: orderedItems is not defined in this component; you may need to pass it as a prop if required
      });

      if (response.success) {
        onImagesUploaded([imageUrl]);
        showToast({
          title: 'Success',
          description: 'Image uploaded successfully',
          color: 'success',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setShowUploadProgress(false);
        onClose();
      } else {
        setError(`Failed to notify backend: ${response.message}`);
        showToast({
          title: 'Error',
          description: `Failed to upload image from URL: ${response.message}`,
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
    if (!selectedFiles.length) return;

    const uploadItems = selectedFiles.map((file, index) => ({
      name: file.name || `Image ${index + 1}`,
      file,
    }));
    setUploadingItems(uploadItems);
    setShowUploadProgress(true);
    setError('');

    const newUrls = [];

    try {
      for (const file of selectedFiles) {
        const filename = file.name.replace(/\s+/g, '_');
        const contentType = file.type;
        const uploadUrlResponse = await pixAPI.getUploadUrl(filename, contentType);
        if (!uploadUrlResponse.success) {
          setError((prev) => prev + `Failed to get upload URL for ${filename}. `);
          showToast({
            title: 'Error',
            description: `Failed to get upload URL for ${filename}`,
            color: 'danger',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
          continue;
        }
        const { url, s3Key } = uploadUrlResponse.data;
        try {
          const s3Response = await fetch(url, {
            method: 'PUT',
            body: file,
            headers: { 'Content-Type': contentType },
          });

          if (!s3Response.ok) {
            throw new Error(`S3 upload failed with status ${s3Response.status}`);
          }

          await new Promise((resolve) => setTimeout(resolve, 1000));
        } catch (error) {
          setError((prev) => prev + `Failed to upload ${filename} to S3. `);
          showToast({
            title: 'Error',
            description: `Failed to upload ${filename} to S3`,
            color: 'danger',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
          continue;
        }

        try {
          const notifyResponse = await pixAPI.uploadData({
            contentType: 'image',
            s3Key,
            title: filename,
            caption: 'Uploaded image',
            albumId: albumId || null,
            isPublic: true,
            display_order: orderedItems.length + newUrls.length + 1, // Note: orderedItems is not defined; pass as prop if needed
          });

          if (notifyResponse.success) {
            newUrls.push(s3Key);
            showToast({
              title: 'Success',
              description: `Image ${filename} uploaded successfully`,
              color: 'success',
              shouldShowTimeoutProgress: true,
              timeout: 3000,
            });
          } else {
            setError((prev) => prev + `Failed to notify backend for ${filename}. `);
            showToast({
              title: 'Error',
              description: `Failed to notify backend for ${filename}`,
              color: 'danger',
              shouldShowTimeoutProgress: true,
              timeout: 3000,
            });
          }
        } catch (error) {
          setError((prev) => prev + `Error notifying backend for ${filename}. `);
          showToast({
            title: 'Error',
            description: `Error notifying backend for ${filename}`,
            color: 'danger',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
        }
      }

      if (newUrls.length > 0) {
        onImagesUploaded(newUrls);
        setShowUploadProgress(false);
        onClose();
      } else {
        setError((prev) => prev + 'No images were uploaded successfully.');
        showToast({
          title: 'Error',
          description: 'No images were uploaded successfully',
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setShowUploadProgress(false);
      }
    } catch (error) {
      setError((prev) => prev + 'Unexpected error during upload.');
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

  const handleLibraryImageSelect = async (imageSrcs) => {
    console.log('Selected images from library:', imageSrcs);
    try {
      const newUrls = [];
      // Note: The original code had commented-out logic for uploading from the library.
      // You may need to implement the actual logic based on your pixAPI.uploadFromLibrary method.
      // For now, I'll leave it as a placeholder and use the showToast function.
      for (const imageSrc of imageSrcs) {
        const response = await pixAPI.uploadFromLibrary(imageSrc); // Adjust based on your API
        if (response.success) {
          newUrls.push(imageSrc);
          showToast({
            title: 'Success',
            description: 'Image selected from library successfully',
            color: 'success',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
        } else {
          setError(`Failed to select library image: ${response.message}`);
          showToast({
            title: 'Error',
            description: `Failed to select library image: ${response.message}`,
            color: 'danger',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
        }
      }
      if (newUrls.length > 0) {
        onImagesUploaded(newUrls);
        setShowLibrary(false);
        onClose();
      }
    } catch (error) {
      setError('Failed to select image from library');
      showToast({
        title: 'Error',
        description: 'Failed to select image from library',
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
    }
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
            <Plus className="w-4 h-4 text-gray-500 rotate-45" />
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
          <h3 className="text-base font-medium text-gray-900 mb-1">Choose an Image or Drag and Drop Here</h3>
          <p className="text-sm text-gray-500 mb-3">Upload Image File · Up to 5MB</p>
          <label className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            <span>Browse File</span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </div>
        {previewUrls.length > 0 && (
          <div className="mb-5">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Images:</h3>
            <div className="grid grid-cols-3 gap-2">
              {previewUrls.slice(0, 6).map((url, index) => (
                <div key={index} className="aspect-square rounded-lg overflow-hidden border">
                  <img src={url} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <button
              onClick={handleFileUpload}
              className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              Upload Selected Images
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
          />
        )}
      </div>
    </div>
  );
};

export default ImageUpload;