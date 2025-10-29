import React, { useState } from 'react';
import { Upload, X, Image } from 'lucide-react';

const ImageUpload = ({ isOpen, onClose }) => {
  const [dragActive, setDragActive] = useState(false);
  const [imageLink, setImageLink] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setUploadProgress(0);
            onClose(); // Close modal after successful upload
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      console.log('File dropped:', e.dataTransfer.files[0]);
      simulateUpload();
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      console.log('File selected:', e.target.files[0]);
      simulateUpload();
    }
  };

  const handleUploadByLink = () => {
    if (imageLink.trim()) {
      console.log('Image link:', imageLink);
      simulateUpload();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800">
            {isUploading ? 'Update Profile image' : 'Upload Image'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-2 transition-all duration-200"
          >
            <X size={20} />
          </button>
        </div>

        {isUploading ? (
          // Upload Progress Screen
          <div className="p-8 flex flex-col items-center justify-center space-y-6">
            <div className="relative">
              {/* Spinning Loader */}
              <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
            
            {/* Progress Text */}
            <div className="text-center space-y-2">
              <div className="text-2xl font-semibold text-gray-600">
                {uploadProgress}%
              </div>
              <div className="text-lg font-medium text-gray-800">
                Uploading Image
              </div>
            </div>
          </div>
        ) : (
          // Main Upload Screen
          <div className="p-6 space-y-5">
            {/* Drag and Drop Area */}
            <div
              className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                dragActive 
                  ? 'border-blue-400 bg-blue-50/50' 
                  : 'border-gray-200 bg-gray-50/50 hover:bg-gray-50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                  <Upload className="w-5 h-5 text-blue-600" />
                </div>
                
                <div className="space-y-1">
                  <p className="text-base font-medium text-gray-800">
                    Choose an Image or Drag and drop here
                  </p>
                  <p className="text-sm text-gray-500">
                    Upload Image File · Up to 10MB
                  </p>
                </div>

                <label className="cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  <span className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-medium rounded-xl px-5 py-2.5 transition-all duration-200 inline-block shadow-sm hover:shadow-md">
                    Browse File
                  </span>
                </label>
              </div>
            </div>

            {/* Or Divider */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-sm font-medium text-gray-500">Or</span>
              </div>
            </div>

            {/* Upload by Link */}
            <div className="space-y-3">
              <h3 className="text-base font-medium text-gray-800">Upload Image by link</h3>
              
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  placeholder="Paste the image link here"
                  value={imageLink}
                  onChange={(e) => setImageLink(e.target.value)}
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none text-gray-700 placeholder-gray-400 transition-all duration-200"
                />
                <button
                  onClick={handleUploadByLink}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl px-4 py-2.5 transition-all duration-200 flex items-center gap-2 whitespace-nowrap shadow-sm hover:shadow-md"
                >
                  <Upload size={16} />
                  Upload Image
                </button>
              </div>
            </div>

            {/* Or Divider */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-sm font-medium text-gray-500">Or</span>
              </div>
            </div>

            {/* Choose from Library */}
            <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 rounded-xl transition-all duration-200 group border border-blue-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                  <Image className="w-4 h-4 text-white" />
                </div>
                <span className="text-base font-medium text-gray-800">Choose from the library</span>
              </div>
              <svg 
                className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;