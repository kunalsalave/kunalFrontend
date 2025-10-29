import React, { useState, useRef, useEffect, useCallback } from "react";
import {
    Plus,
    Image as ImageIcon,
    X,
    Upload,
    Minimize2,
    ChevronDown,
    CheckCircle,
    Trash2,
    ZoomIn,
    ZoomOut,
} from "lucide-react";
import pixAPI from "../../services/pix";
import showToast from "../../utils/showToast";
import { designApi } from "../../services/design";
import { useDesign } from "../../contexts/DesignContext";
import { useSelector, useDispatch } from "react-redux";
import { fetchClientStorage } from "../../redux/actions/authActions";

const ImageCropper = ({
    imageUrl,
    targetType,
    onCropComplete,
    onCancel,
}) => {
    const [scale, setScale] = useState(1);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDraggingImage, setIsDraggingImage] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [imgDimensions, setImgDimensions] = useState({ width: 0, height: 0 });
    const imgRef = useRef(null);
    const containerRef = useRef(null);

    const isProfile = targetType === "profile";
    const CROP_WIDTH = isProfile ? 320 : 600;
    const CROP_HEIGHT = isProfile ? 320 : 200;

    useEffect(() => {
        const imageElement = new window.Image();
        imageElement.src = imageUrl;
        imageElement.addEventListener("load", (e) => {
            const { naturalWidth, naturalHeight } = e.currentTarget;
            setImgDimensions({ width: naturalWidth, height: naturalHeight });
            
            const containerWidth = containerRef.current?.clientWidth;
            const containerHeight = containerRef.current?.clientHeight;
            if (containerWidth && containerHeight) {
                const initialScale = Math.max(
                    containerWidth / naturalWidth,
                    containerHeight / naturalHeight,
                    0.5
                );
                setScale(initialScale);
                setPosition({ x: 0, y: 0 });
            }
        });
    }, [imageUrl]);

    const handleMouseDown = (e) => {
        e.preventDefault();
        setIsDraggingImage(true);
        setDragStart({
            x: e.clientX - position.x,
            y: e.clientY - position.y,
        });
    };

    const handleMouseMove = useCallback(
        (e) => {
            if (!isDraggingImage || !containerRef.current || imgDimensions.width === 0) return;
            const newX = e.clientX - dragStart.x;
            const newY = e.clientY - dragStart.y;
            const containerWidth = containerRef.current.clientWidth;
            const containerHeight = containerRef.current.clientHeight;
            const scaledWidth = imgDimensions.width * scale;
            const scaledHeight = imgDimensions.height * scale;
            const maxX = Math.max(0, (scaledWidth - containerWidth) / 2);
            const maxY = Math.max(0, (scaledHeight - containerHeight) / 2);
            setPosition({
                x: Math.max(-maxX, Math.min(maxX, newX)),
                y: Math.max(-maxY, Math.min(maxY, newY)),
            });
        },
        [isDraggingImage, dragStart, imgDimensions, scale]
    );

    const handleMouseUp = () => setIsDraggingImage(false);

    useEffect(() => {
        if (isDraggingImage) {
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseup", handleMouseUp);
        }
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, [isDraggingImage, handleMouseMove]);

    const handleCrop = () => {
        if (!imgRef.current || !containerRef.current) return;
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = CROP_WIDTH;
        canvas.height = CROP_HEIGHT;

        if (isProfile) {
            ctx.beginPath();
            ctx.arc(CROP_WIDTH / 2, CROP_HEIGHT / 2, CROP_WIDTH / 2, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();
        }

        const containerCenterX = containerRef.current.clientWidth / 2;
        const containerCenterY = containerRef.current.clientHeight / 2;
        const imageCenterX = containerCenterX + position.x;
        const imageCenterY = containerCenterY + position.y;
        const sourceX = (containerCenterX - imageCenterX) / scale + imgDimensions.width / 2 - CROP_WIDTH / (2 * scale);
        const sourceY = (containerCenterY - imageCenterY) / scale + imgDimensions.height / 2 - CROP_HEIGHT / (2 * scale);
        const sourceWidth = CROP_WIDTH / scale;
        const sourceHeight = CROP_HEIGHT / scale;

        ctx.drawImage(
            imgRef.current,
            sourceX,
            sourceY,
            sourceWidth,
            sourceHeight,
            0,
            0,
            CROP_WIDTH,
            CROP_HEIGHT
        );

        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
        onCropComplete(dataUrl);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-xl shadow-lg max-w-xl w-full relative">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">
                        Crop {targetType === "profile" ? "Profile" : "Banner"} Image
                    </h2>
                    <button onClick={onCancel} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <X className="w-4 h-4 text-gray-500" />
                    </button>
                </div>
                <div 
                    ref={containerRef} 
                    className={`relative w-96 rounded-lg mb-6 overflow-hidden bg-gray-900 mx-auto`}
                    style={{ height: isProfile ? "384px" : "128px" }}
                >
                    <div className="absolute inset-0 flex items-center justify-center" onMouseDown={handleMouseDown} style={{ cursor: isDraggingImage ? "grabbing" : "grab" }}>
                        <img
                            ref={imgRef}
                            src={imageUrl}
                            alt="Crop"
                            className="absolute"
                            style={{
                                transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                                transformOrigin: "center",
                                userSelect: "none",
                                maxWidth: "none",
                                pointerEvents: "none",
                            }}
                            draggable="false"
                        />
                    </div>
                    <div className="absolute inset-0 pointer-events-none">
                        <div
                            className="absolute inset-0 bg-black bg-opacity-60"
                            style={{
                                maskImage: isProfile ? `radial-gradient(circle at center, transparent ${CROP_WIDTH / 2}px, black ${CROP_WIDTH / 2 + 1}px)` : `linear-gradient(to bottom, black 0%, black 50%, transparent 50%, transparent 100%)`,
                                WebkitMaskImage: isProfile ? `radial-gradient(circle at center, transparent ${CROP_WIDTH / 2}px, black ${CROP_WIDTH / 2 + 1}px)` : `linear-gradient(to bottom, black 0%, black 50%, transparent 50%, transparent 100%)`,
                            }}
                        ></div>
                        <div
                            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-4 border-white ${isProfile ? "rounded-full" : "rounded-lg"}`}
                            style={{ width: `${CROP_WIDTH}px`, height: `${CROP_HEIGHT}px` }}
                        ></div>
                    </div>
                </div>
                <div className="flex items-center mb-6 space-x-4">
                    <button onClick={() => setScale(prev => Math.max(prev - 0.1, 0.5))} className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"><ZoomOut size={20} /></button>
                    <input type="range" min="0.5" max="3" step="0.01" value={scale} onChange={(e) => setScale(parseFloat(e.target.value))} className="w-64 accent-blue-600"/>
                    <button onClick={() => setScale(prev => Math.min(prev + 0.1, 3))} className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"><ZoomIn size={20} /></button>
                </div>
                <div className="flex space-x-4 w-full">
                    <button onClick={onCancel} className="flex-1 py-3 border-2 border-blue-600 rounded-lg text-blue-600 font-medium hover:bg-blue-50 transition-colors">Cancel</button>
                    <button onClick={handleCrop} className="flex-1 py-3 bg-blue-600 rounded-lg text-white font-medium hover:bg-blue-700 transition-colors">Crop & Save</button>
                </div>
            </div>
        </div>
    );
};

const UploadProgressModal = ({
    items,
    onClose,
    isMinimized,
    setIsMinimized,
}) => {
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
                        [index]: Math.min(
                            currentProgress + Math.random() * 15,
                            100
                        ),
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
                    Uploading {items.length} file{items.length > 1 ? "s" : ""}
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
                    Uploading {items.length} item{items.length > 1 ? "s" : ""}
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
                                <ImageIcon className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                                <span className="text-xs font-medium text-gray-900">
                                    {item.name || `Image ${index + 1}`}
                                </span>
                            </div>
                            <div className="relative w-6 h-6 flex-shrink-0">
                                <svg
                                    className="w-6 h-6 transform -rotate-90"
                                    viewBox="0 0 24 24"
                                >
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
                                        stroke={
                                            isComplete ? "#10b981" : "#17c964"
                                        }
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeDasharray={`${2 * Math.PI * 10}`}
                                        strokeDashoffset={`${2 * Math.PI * 10 * (1 - progress / 100)}`}
                                        className="transition-all duration-300"
                                    />
                                </svg>
                                {isComplete && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <svg
                                            className="w-3 h-3 text-green-500"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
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

const ImageLibrary = ({
    isOpen,
    onClose,
    onSelectImages,
    libraryImages,
    setLibraryImages,
}) => {
    const [selectedImages, setSelectedImages] = useState([]);
    const { designConfig } = useDesign();
    const dispatch = useDispatch();
    
    const handleDeleteImages = async () => {
        if (selectedImages.length === 0) return;
        for (const imageId of selectedImages) {
            const response = await designApi.removeImgformTarget(
                "background",
                designConfig.client_id
            );
            if (response.success) {
                setLibraryImages((prev) =>
                    prev.filter((img) => img.id !== imageId)
                );
                dispatch(fetchClientStorage());
                showToast({
                    title: "Success",
                    description: "Image deleted successfully",
                    color: "success",
                    shouldShowTimeoutProgress: true,
                    timeout: 3000,
                });
            } else {
                showToast({
                    title: "Error",
                    description: "Failed to delete image",
                    color: "danger",
                    shouldShowTimeoutProgress: true,
                    timeout: 3000,
                });
            }
        }
        setSelectedImages([]);
    };

    const handleProceed = () => {
        if (selectedImages.length === 0) {
            alert("Please select an image");
            return;
        }
        const selectedImageId = selectedImages[0];
        const libraryImage = libraryImages.find(
            (img) => img.id === selectedImageId
        );
        if (libraryImage) {
            onSelectImages(libraryImage.src);
        }
        setSelectedImages([]);
        onClose();
    };

    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
            <div className="bg-white rounded-lg w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-4xl max-h-[90vh] sm:max-h-[85vh] md:max-h-[80vh] lg:max-h-[75vh] xl:max-h-[70vh] shadow-xl flex flex-col overflow-hidden m-0">
                <div className="flex items-center justify-between p-3 sm:p-4 md:p-6 border-b border-gray-200">
                    <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">
                        Image Library
                    </h2>
                    <div className="flex gap-4">
                        {selectedImages.length > 0 && (
                            <button
                            onClick={handleDeleteImages}
                            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
                            >
                            <Trash2 size={16} /> Delete Selected (
                            {selectedImages.length})
                            </button>
                        )}
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6">
                    {libraryImages.length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                            <Upload
                                size={48}
                                className="mx-auto text-gray-300 mb-4"
                            />
                            <p className="text-gray-600 font-medium mb-2">
                                No images in your library
                            </p>
                            <p className="text-sm text-gray-500">
                                Upload images to start building your collection
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
                            {libraryImages.map((image) => (
                                <div
                                    key={image.id}
                                    className={`group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 ${selectedImages.includes(image.id)
                                            ? "border-[#605BFF]"
                                            : "border-transparent hover:border-gray-300"
                                        } cursor-pointer transition-all`}
                                    onClick={() =>
                                        setSelectedImages([image.id])
                                    }
                                >
                                    <img
                                        src={image.src}
                                        alt={image.title}
                                        className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                                    />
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

const ConnectImageUpload = ({
    onClose,
    onImageSelected,
    libraryImages = [],
    setLibraryImages,
    targetType = "",
}) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [imageUrl, setImageUrl] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const [uploadingItems, setUploadingItems] = useState([]);
    const [showUploadProgress, setShowUploadProgress] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [showLibrary, setShowLibrary] = useState(false);
    const [showCropper, setShowCropper] = useState(false);
    const [error, setError] = useState("");

    const MIN_DIMENSION = 150;
    const isCropType = targetType === "profile" || targetType === "banner";

    const handleFileSelect = (event) => {
        const file = event.target.files[0];
        if (file && file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024) {
            const url = URL.createObjectURL(file);
            const imageElement = new window.Image();
            imageElement.src = url;
            imageElement.addEventListener("load", (e) => {
                const { naturalWidth, naturalHeight } = e.currentTarget;
                if (naturalWidth < MIN_DIMENSION || naturalHeight < MIN_DIMENSION) {
                    setError("Image must be at least 150x150 pixels");
                    setSelectedFile(null);
                    setPreviewUrl(null);
                    return;
                }
                setSelectedFile(file);
                setPreviewUrl(url);
                setError("");
                if (isCropType) {
                    setShowCropper(true);
                }
            });
        } else {
            setError("File must be an image under 5MB");
            setSelectedFile(null);
            setPreviewUrl(null);
        }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);
        const file = event.dataTransfer.files[0];
        if (file && file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024) {
            const url = URL.createObjectURL(file);
            const imageElement = new window.Image();
            imageElement.src = url;
            imageElement.addEventListener("load", (e) => {
                const { naturalWidth, naturalHeight } = e.currentTarget;
                if (naturalWidth < MIN_DIMENSION || naturalHeight < MIN_DIMENSION) {
                    setError("Image must be at least 150x150 pixels");
                    setSelectedFile(null);
                    setPreviewUrl(null);
                    return;
                }
                setSelectedFile(file);
                setPreviewUrl(url);
                setError("");
                if (isCropType) {
                    setShowCropper(true);
                }
            });
        } else {
            setError("File must be an image under 5MB");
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

    const handleUrlUpload = () => {
        if (!imageUrl.trim()) {
            setError("Please enter a valid image URL");
            return;
        }
        
        // Simply pass the URL to the parent and close
        onImageSelected(imageUrl);
        onClose();
    };

    const handleLibraryImageSelect = (imageUrl) => {
        onImageSelected(imageUrl);
        setShowLibrary(false);
        onClose();
    };

    const handleCroppedImage = (dataUrl) => {
        setShowCropper(false);
        // Pass the cropped data URL to parent
        onImageSelected(dataUrl);
        onClose();
    };

    const handleUpload = () => {
        if (!selectedFile || !previewUrl) {
            setError("Please select an image to upload.");
            return;
        }

        // Pass the preview URL (blob URL) to parent
        onImageSelected(previewUrl);
        onClose();
    };

    if (showCropper && previewUrl) {
        return (
            <ImageCropper
                imageUrl={previewUrl}
                targetType={targetType}
                onCropComplete={handleCroppedImage}
                onCancel={() => setShowCropper(false)}
            />
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-3 sm:p-4 md:p-6 max-w-[836px] w-full sm:w-full mx-2 sm:mx-4 max-h-[90vh] sm:max-h-[85vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-5">
                    <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 p-0">
                        Upload {targetType === "profile" ? "Profile" : targetType === "banner" ? "Banner" : "Image"}
                    </h2>
                    <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0" style={{ outline: "none" }}>
                        <X className="w-4 h-4 text-gray-500" />
                    </button>
                </div>
                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>
                )}
                <div
                    className={`border-1 border-dashed border-[#605BFF] rounded-xl p-6 text-center mb-5 flex flex-col justify-center items-center transition-colors ${isDragging ? "bg-gray-100" : ""}`}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                >
                    <div className="w-12 h-12 mx-auto flex items-center justify-center">
                        <svg width="40" height="26" viewBox="0 0 40 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19.9993 19.6663V9.66634M19.9993 9.66634L14.9993 12.9997M19.9993 9.66634L24.9993 12.9997M38.3327 17.9997C38.3327 14.3178 35.3479 11.333 31.666 11.333C31.6266 11.333 31.5881 11.3334 31.5488 11.334C30.7406 5.67971 25.8772 1.33301 19.9993 1.33301C15.3383 1.33301 11.3163 4.06641 9.44759 8.0177C5.10279 8.30208 1.66602 11.916 1.66602 16.3328C1.66602 20.9351 5.39698 24.6665 9.99935 24.6665L31.666 24.6663C35.3479 24.6663 38.3327 21.6816 38.3327 17.9997Z" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <h3 className="text-base text-black font-semibold mb-1">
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
                {previewUrl && !showCropper && (
                    <div className="mb-5">
                        <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Image:</h3>
                        <div className="aspect-square rounded-lg overflow-hidden border">
                            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover"/>
                        </div>
                        <button onClick={handleUpload} className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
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
                        <input type="url" placeholder="Paste the image link here" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"/>
                        <button onClick={handleUrlUpload} disabled={!imageUrl.trim()} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-1 text-sm">
                            <span>Upload</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="flex items-center my-5">
                    <div className="flex-1 border-t border-gray-300"></div>
                    <span className="px-3 text-lg font-semibold text-gray-900">Or</span>
                    <div className="flex-1 border-t border-gray-300"></div>
                </div>
                <button onClick={() => setShowLibrary(true)} className="mt-2 w-full flex items-center justify-between px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <ImageIcon className="w-4 h-4 text-white" />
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
                        targetType={targetType}
                        // targetId={targetId}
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

export default ConnectImageUpload;