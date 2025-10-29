import { Checkbox } from '@heroui/react';
import { ChevronLeft } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import CropModal from '../Pix/CropModal'; // Importing CropModal component
import { Plus, Image, ChevronDown } from 'lucide-react';
import showToast from "../../utils/toast"
import { Input } from '@heroui/react';
// --- Inline ImageLibrary ---
import { pixAPI } from "../../services/pix"
// import { preview } from 'vite';
const ImageLibrary = ({ isOpen, onClose, libraryImages, setLibraryImages, isSingleSelect = false, onCloseLibrary, onCloseAll, albumId, selectedLibraryImages, setSelectedLibraryImages }) => {
    const [selectedImages, setSelectedImages] = useState([]);

    const handleDeleteImages = async () => {
        if (selectedImages.length === 0) return;
        for (const imageItem of selectedImages) {
            const response = await pixAPI.deleteMedia(imageItem.id);
            // console.log("delete library response", response);
            if (response.success) {
                setLibraryImages(prev => prev.filter(img => img.id !== imageItem.id));
                showToast({ title: 'Success', description: 'Image deleted successfully', color: 'success' });
            } else {
                showToast({ title: 'Error', description: 'Failed to delete image', color: 'danger' });
            }
        }
        setSelectedImages([]);
        // fetchContent();
    };

    const handleProceed = async () => {
        // If no selection, do nothing
        if (selectedImages.length === 0) return;

        // Instead of fetching blobs, just send back the selected library image IDs
        try {
            setSelectedLibraryImages(selectedImages);

            showToast({
                title: 'Success',
                description: `${selectedImages.length} image(s) selected from library`,
                color: 'success'
            });
        } catch (error) {
            console.error('Error processing selected images:', error);
            showToast({
                title: 'Error',
                description: 'Failed to process selected images',
                color: 'danger'
            });
        }

    // Clear selection and close modal(s)
    setSelectedImages([]);
    // Close library modal
    if (onClose) onClose();
    // Run library-close cleanup
    if (onCloseLibrary) onCloseLibrary();
    // Close parent/upload modal as well (if provided)
    if (onCloseAll) onCloseAll();
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-0">
            <div className="bg-white rounded-lg w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-4xl max-h-[90vh] sm:max-h-[85vh] md:max-h-[80vh] lg:max-h-[75vh] xl:max-h-[70vh] shadow-xl flex flex-col overflow-hidden m-0">
                <div className="flex items-center justify-between border-b border-gray-200 py-4 px-3">
                    <button onClick={onCloseLibrary} className="text-gray-400 hover:text-gray-600 p-1">
                        <ChevronLeft />
                    </button>
                    <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 absolute left-1/2 transform -translate-x-1/2">My Library</h2>
                    <div className="flex items-center gap-4">
                        {selectedImages.length > 0 && (
                            <button onClick={handleDeleteImages} className="flex items-center gap-2 text-white px-4 py-2 rounded-lg text-sm font-medium">
                                {/* <Trash2 size={16} /> */}
                                <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.66536 7.33333V13.1667M6.33203 7.33333V13.1667M2.9987 4V13.8333C2.9987 14.7668 2.9987 15.2331 3.18035 15.5897C3.34014 15.9033 3.59493 16.1587 3.90853 16.3185C4.2647 16.5 4.73119 16.5 5.66279 16.5H10.3346C11.2662 16.5 11.732 16.5 12.0882 16.3185C12.4018 16.1587 12.6574 15.9033 12.8172 15.5897C12.9987 15.2335 12.9987 14.7675 12.9987 13.8359V4M2.9987 4H4.66536M2.9987 4H1.33203M4.66536 4H11.332M4.66536 4C4.66536 3.22343 4.66536 2.83534 4.79223 2.52905C4.96139 2.12067 5.28563 1.79602 5.69401 1.62687C6.0003 1.5 6.3888 1.5 7.16536 1.5H8.83203C9.6086 1.5 9.99688 1.5 10.3032 1.62687C10.7115 1.79602 11.0359 2.12067 11.2051 2.52905C11.3319 2.83534 11.332 3.22343 11.332 4M11.332 4H12.9987M12.9987 4H14.6654" stroke="#F31260" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </button>
                        )}
                        <button onClick={onClose} className="text-black bg-[#F4F4F8] border border-[#D4D4D8] rounded-[14px] px-4 py-2">Cancel</button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 scrollbar-default scrollbar-thumb-rounded scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                    {libraryImages.length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                            <svg width="48" height="48" className="mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24 34V14M24 14L16 22M24 14L32 22M44 30C44 23.3726 38.6274 18 32 18C31.9532 18 31.9067 18.0002 31.8602 18.0007C30.3208 7.83994 22.1608 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24H32C38.6274 24 44 18.6274 44 12Z" stroke="#A1A1AA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            <p className="text-gray-600 font-medium mb-2">No images in your library</p>
                            <p className="text-sm text-gray-500">Upload images to start building your collection</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 max-h-[60vh]">
                            {libraryImages.map(image => (
                                <div
                                    key={image.id}
                                    className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-[#605BFF] cursor-pointer transition-all"
                                    onClick={() => setSelectedImages(prev =>
                                        prev.some(item => item.id === image.id)
                                            ? prev.filter(item => item.id !== image.id)
                                            : [...prev, { id: image.id, url: image.src }]
                                    )}
                                >
                                    <img src={image.src} alt="Library image" className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform" />
                                    <div className="absolute top-2 right-2">
                                        <Checkbox
                                            isSelected={selectedImages.some(item => item.id === image.id)}
                                            onValueChange={() => setSelectedImages(prev =>
                                                prev.some(item => item.id === image.id)
                                                    ? prev.filter(item => item.id !== image.id)
                                                    : [...prev, { id: image.id, url: image.src }]
                                            )}
                                            onClick={e => e.stopPropagation()}
                                            classNames={{
                                                base: "p-1",
                                            }}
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

const UploadProgressModal = ({ items, onClose }) => {
    const [itemProgress, setItemProgress] = useState({});
    const [isMinimized, setIsMinimized] = useState(false);

    React.useEffect(() => {
        const initialProgress = {};
        items.forEach((item, index) => {
            initialProgress[index] = 0;
        });
        setItemProgress(initialProgress);

        items.forEach((item, index) => {
            const interval = setInterval(() => {
                setItemProgress(prev => {
                    const currentProgress = prev[index] || 0;
                    if (currentProgress >= 100) {
                        clearInterval(interval);
                        return prev;
                    }
                    return {
                        ...prev,
                        [index]: Math.min(currentProgress + Math.random() * 15, 100)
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
                                        stroke={isComplete ? "#10b981" : "#17C964"}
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
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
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

const SamImageUpload = ({ onClose, libraryImages = [], setLibraryImages, isOpen, setIsOpen, selectedUploadFiles, setSelectedUploadFiles, selectedLibraryImages, setSelectedLibraryImages }) => {
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [imageUrl, setImageUrl] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [uploadingItems, setUploadingItems] = useState([]);
    const [showUploadProgress, setShowUploadProgress] = useState(false);
    const [showLibrary, setShowLibrary] = useState(false);
    const [error, setError] = useState('');
    const [showCropModal, setShowCropModal] = useState(false);
    const [croppingIndex, setCroppingIndex] = useState(null);
    const [croppedFiles, setCroppedFiles] = useState([]);
    const [croppedPreviewUrls, setCroppedPreviewUrls] = useState([]);
    // const [selectedLibraryImages, setSelectedLibraryImages] = useState([]);
    // Dummy functions for ImageLibrary props
    const handleCloseLibrary = () => {
        setShowLibrary(false);
        setSelectedFiles([]);
        setPreviewUrls([]);
        setError('');
        setImageUrl('');
        setUploadingItems([]);
        setShowUploadProgress(false);
        // setShowImageUpload(true); // Uncomment if you have this state
    };

    const handleLibraryImageSelect = async (imageSrcs) => {
        // console.log('Selected images from library:', imageSrcs);
        // Dummy implementation
    };

    const handleCloseAll = () => {
        setShowLibrary(false);
        if (onClose) onClose();
    };

    const handleFileSelect = (event) => {
        const files = Array.from(event.target.files);
        processFiles(files);
    };

    // useEffect(() => {
    //     console.log("Selected Library Images : ", selectedLibraryImages);
    //     console.log("Library Content: ", libraryImages)
    // }, [selectedLibraryImages]);

    const processFiles = (files) => {
        const validFiles = files.filter(file =>
            file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024 // 5MB limit
        );
        if (validFiles.length < files.length) {
            setError('Some files were ignored due to size limit (5MB) or invalid type');
        }
        setSelectedFiles(validFiles);
        setSelectedUploadFiles(validFiles); // Directly set the original files without cropping
        const urls = validFiles.map(file => URL.createObjectURL(file));
        setPreviewUrls(urls);
        // Comment out cropping functionality
        // if (validFiles.length > 0) {
        //     setCroppingIndex(0);
        //     setShowCropModal(true);
        // }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);
        const files = Array.from(event.dataTransfer.files).filter(file =>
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

    const handleFileUpload = async () => {
        // Use original selected files instead of cropped files
        // setSelectedFiles(croppedFiles);
        setIsOpen(false);
    }

    // --- Upload logic is omitted, you will handle it ---

    return (
        <>
            {/* {showCropModal && croppingIndex !== null && previewUrls[croppingIndex] && (
                <CropModal
                    imageSrc={previewUrls[croppingIndex]}
                    aspectRatio={1}
                    cropShape="rect"
                    onClose={() => {
                        if (croppingIndex < selectedFiles.length - 1) {
                            setCroppingIndex(croppingIndex + 1);
                        } else {
                            setShowCropModal(false);
                            setCroppingIndex(null);
                        }
                    }}
                    onCropComplete={async (blob) => {
                        const file = new File([blob], selectedFiles[croppingIndex]?.name || `cropped_image_${croppingIndex + 1}.jpg`, { type: 'image/jpeg' });
                        // console.log("Cropped file, blob:", file, blob);
                        setCroppedFiles(prev => [...prev, file]);
                        setSelectedUploadFiles(prev => [...prev, file]);
                        const url = URL.createObjectURL(file);
                        setCroppedPreviewUrls(prev => [...prev, url]);
                        // console.log("Cropping preview urls:", previewUrls);
                        if (croppingIndex < selectedFiles.length - 1) {
                            setCroppingIndex(croppingIndex + 1);
                        } else {
                            setShowCropModal(false);
                            setCroppingIndex(null);
                        }
                    }}
                />
            )} */}
            {/* {!showCropModal && ( */}
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" style={{ margin: 0, padding: 0 }}>
                <div className="bg-white rounded-xl p-3 sm:p-4 md:p-6 w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-4xl mx-0 sm:mx-0 max-h-[90vh] sm:max-h-[85vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-5">
                        <div className="relative w-full flex items-center justify-center">
                            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mx-auto p-0">Upload Image</h2>
                            <button
                                onClick={handleCloseAll}
                                className="absolute right-0 p-1.5 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                                style={{ outline: 'none' }}
                            >
                                <Plus className="w-4 h-4 text-gray-500 rotate-45" />
                            </button>
                        </div>
                    </div>
                    {error && (
                        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                            {error}
                        </div>
                    )}
                    <div
                        className={`border-2 border-dashed border-[#605BFF] flex flex-col justify-center items-center rounded-xl py-10 px-6 text-center mb-5 transition-colors ${isDragging ? 'border-blue-400 bg-blue-50' : ""}`}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                    >
                        <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                            <svg width="40" height="26" viewBox="0 0 40 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19.9993 19.6666V9.66659M19.9993 9.66659L14.9993 12.9999M19.9993 9.66659L24.9993 12.9999M38.3327 17.9999C38.3327 14.318 35.3479 11.3333 31.666 11.3333C31.6266 11.3333 31.5881 11.3336 31.5488 11.3343C30.7406 5.67996 25.8772 1.33325 19.9993 1.33325C15.3383 1.33325 11.3163 4.06665 9.44759 8.01795C5.10279 8.30233 1.66602 11.9163 1.66602 16.333C1.66602 20.9354 5.39698 24.6667 9.99935 24.6667L31.666 24.6666C35.3479 24.6666 38.3327 21.6818 38.3327 17.9999Z" stroke="#A1A1AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </div>
                        <h3 className="text-base font-medium text-gray-900 mb-1">
                            Choose an Image or Drag and Drop Here
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">
                            Upload Image File · Up to 5MB
                        </p>
                        <label className="inline-flex items-center px-4 py-2.5 bg-[#F4F4F5] border border-[#D4D4D8] rounded-[14px] text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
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
                    {/* {(croppedPreviewUrls.length > 0 ? croppedPreviewUrls : previewUrls).length > 0 && ( */}
                    {previewUrls.length > 0 && (
                        <div className="mb-5">
                            <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Images:</h3>
                            <div className="grid grid-cols-3 gap-2">
                                {/* {(croppedPreviewUrls.length > 0 ? croppedPreviewUrls : previewUrls).slice(0, 6).map((url, index) => ( */}
                                {previewUrls.slice(0, 6).map((url, index) => (
                                    <div key={index} className="aspect-square rounded-lg overflow-hidden border">
                                        <img
                                            src={url}
                                            alt={`Preview ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={handleFileUpload}
                                className="mt-4 w-full px-4 py-2 bg-[#605BFF] text-white rounded-lg transition-colors text-sm"
                                disabled={selectedUploadFiles.length === 0}
                            >
                                Upload Selected Images
                            </button>
                        </div>
                    )}
                    <div className="flex items-center justify-center my-5">
                        <span className="px-3 text-lg font-semibold text-gray-900">Or</span>
                    </div>
                    <div className="mb-5">
                        <h3 className="text-base font-semibold text-gray-900 mb-3">Upload Image by Link</h3>
                        <div className="flex justify-center md:justify-between items-center gap-2">
                            <Input
                                type="url"
                                placeholder="Paste the image link here"
                                value={imageUrl}
                                onChange={e => setImageUrl(e.target.value)}
                                size="lg"
                                classNames={{
                                    input: "focus:outline-none focus:ring-0 focus:border-transparent",
                                    base: "w-3/5 md:w-3/4 flex-shrink"
                                }}
                                className="h-full"
                            />
                            <button
                                // onClick={handleUrlUpload} // You will handle upload logic
                                disabled={!imageUrl.trim()}
                                className="flex-shrink-0 md:w-[150px] py-0 px-3 h-full min-h-[48px] bg-[#F4F4F5] border border-[#D4D4D8] disabled:cursor-not-allowed transition-colors flex items-center gap-1 justify-center text-sm text-black rounded-[14px]"
                            >
                                <span>Upload Image</span>
                                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.9987 10.3334V5.33342M9.9987 5.33342L7.4987 7.00008M9.9987 5.33342L12.4987 7.00008M19.1654 9.50008C19.1654 7.65913 17.673 6.16675 15.832 6.16675C15.8123 6.16675 15.7931 6.16692 15.7734 6.16726C15.3693 3.3401 12.9376 1.16675 9.9987 1.16675C7.66815 1.16675 5.65719 2.53345 4.72282 4.50909C2.55042 4.65129 0.832031 6.45826 0.832031 8.66663C0.832031 10.9678 2.69751 12.8335 4.9987 12.8335L15.832 12.8334C17.673 12.8334 19.1654 11.341 19.1654 9.50008Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center justify-center my-5">
                        <span className="px-3 text-lg font-semibold text-gray-900">Or</span>
                    </div>
                    <button
                        onClick={() => setShowLibrary(true)}
                        className="mt-2 w-full flex items-center justify-between px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        <div className="w-full flex items-center justify-between gap-3">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <Image className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-base font-medium text-gray-900">Choose From Library</span>
                            <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
                        </div>
                    </button>
                    {showLibrary && (
                        <ImageLibrary
                            isOpen={showLibrary}
                            onClose={() => setShowLibrary(false)}
                            // onSelectImages={handleSelectImages}
                            libraryImages={libraryImages}
                            setLibraryImages={setLibraryImages}
                            isSingleSelect={true}
                            onCloseLibrary={handleCloseLibrary}
                            onCloseAll={handleCloseAll}
                            albumId={8}
                            selectedLibraryImages={selectedLibraryImages}
                            setSelectedLibraryImages={setSelectedLibraryImages}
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
            {/* )} */}
        </>
    );
};

export default SamImageUpload;