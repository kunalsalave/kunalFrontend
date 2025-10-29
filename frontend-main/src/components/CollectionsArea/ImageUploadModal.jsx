import React, { useState, useRef, useCallback, useEffect } from "react";
import { X, Upload, Image, Crop, ZoomIn, ZoomOut } from "lucide-react";
// import toast from "react-hot-toast";
import pixAPI from "../../services/pix.js";
import { editorApi } from "../../services/editor.js";
import SAImageLibrary from "./SawallImageLibrary.jsx";
import showToast from "../../utils/showToast.js";

const BannerUploadModal = ({
    component_id,
    isOpen,
    onClose,
    onSave,
    selectedTemplateDesign,
    updateTemplateDesign,
    updateHeaderDesign,
}) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [cropData, setCropData] = useState({
        x: 0,
        y: 0,
        width: 100,
        height: 40,
        scale: 1,
    });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [showLibrary, setShowLibrary] = useState(false);
    const [libraryImages, setLibraryImages] = useState([]); // Store library images
    const fileInputRef = useRef(null);
    const imageRef = useRef(null);
    const cropContainerRef = useRef(null);
    const [error, setError] = useState("");
    const [file, setFile] = useState(null);

    useEffect(() => {
        const fetchLibraryImages = async () => {
            try {
                const response = await pixAPI.getLibrary();
                if (response.success) {
                    const images = response.data.filter((item) => item.type === "image");
                    setLibraryImages(images);
                }
            } catch (err) {
                console.error("Error fetching library images:", err);
            }
        };
        fetchLibraryImages();
    }, []);

    const handleFileSelect = (event) => {
        const file = event.target.files[0];
        if (file) {
            setFile(file);
            setIsUploading(true);
            setUploadProgress(0);

            // Simulate upload progress
            const progressInterval = setInterval(() => {
                setUploadProgress((prev) => {
                    if (prev >= 100) {
                        clearInterval(progressInterval);
                        setIsUploading(false);
                        return 100;
                    }
                    return prev + 10;
                });
            }, 100);

            const reader = new FileReader();
            reader.onload = (e) => {
                setTimeout(() => {
                    setSelectedImage(e.target.result);
                    resetCropData();
                }, 1000);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLibraryImageSelect = (imageSrc) => {
        setSelectedImage(imageSrc);
        resetCropData();
        setShowLibrary(false); // Close library modal
    };

    const resetCropData = () => {
        setCropData({
            x: 0,
            y: 0,
            width: 100,
            height: 40,
            scale: 1,
        });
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
            const newX = Math.max(
                0,
                Math.min(
                    e.clientX - dragStart.x,
                    containerRect.width - (containerRect.width * cropData.width) / 100
                )
            );
            const newY = Math.max(
                0,
                Math.min(
                    e.clientY - dragStart.y,
                    containerRect.height - (containerRect.height * cropData.height) / 100
                )
            );

            setCropData((prev) => ({
                ...prev,
                x: (newX / containerRect.width) * 100,
                y: (newY / containerRect.height) * 100,
            }));
        },
        [isDragging, dragStart, cropData.width, cropData.height]
    );

    const handleDragEnd = () => {
        setIsDragging(false);
    };

    React.useEffect(() => {
        if (isDragging) {
            document.addEventListener("mousemove", handleDragMove);
            document.addEventListener("mouseup", handleDragEnd);
        }
        return () => {
            document.removeEventListener("mousemove", handleDragMove);
            document.removeEventListener("mouseup", handleDragEnd);
        };
    }, [isDragging, handleDragMove]);

    const handleZoom = (direction) => {
        setCropData((prev) => ({
            ...prev,
            scale: Math.max(
                0.5,
                Math.min(3, prev.scale + (direction === "in" ? 0.1 : -0.1))
            ),
        }));
    };

    const getCroppedCanvas = () => {
        if (!selectedImage || !imageRef.current) return null;

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = 400;
        canvas.height = 160;

        const img = imageRef.current;

        const cropX = (cropData.x / 100) * img.naturalWidth;
        const cropY = (cropData.y / 100) * img.naturalHeight;
        const cropWidth = (cropData.width / 100) * img.naturalWidth;
        const cropHeight = (cropData.height / 100) * img.naturalHeight;

        ctx.drawImage(
            img,
            cropX,
            cropY,
            cropWidth,
            cropHeight,
            0,
            0,
            canvas.width,
            canvas.height
        );

        return canvas.toDataURL("image/jpeg", 0.9);
    };

    const handleAccept = async () => {
        const croppedImage = getCroppedCanvas();
        if (croppedImage && file) {
            const filename = file.name.replace(/\s+/g, "_");
            const contentType = file.type;
            const uploadUrlResponse = await editorApi.getUploadUrl(contentType, 404);
            if (!uploadUrlResponse.success) {
                setError((prev) => prev + `Failed to get upload URL for ${filename}. `);
                // toast.error(`Failed to get upload URL for ${filename}`);
                showToast({
                    title: 'Upload Failed',
                    description: `Failed to get upload URL for ${filename}`,
                    color: 'danger',
                })
                return;
            }
            const { url, s3Key } = uploadUrlResponse;
            try {
                const response = await fetch(croppedImage);
                const blob = await response.blob();
                const croppedFile = new File([blob], filename, { type: "image/jpeg" });

                const s3Response = await fetch(url, {
                    method: "PUT",
                    body: croppedFile,
                    headers: { "Content-Type": contentType },
                });
                if (!s3Response.ok) {
                    throw new Error(`S3 upload failed with status ${s3Response.status}`);
                }
                await new Promise((resolve) => setTimeout(resolve, 1000));
            } catch {
                setError((prev) => prev + `Failed to upload ${filename} to S3. `);
                // toast.error(`Failed to upload ${filename} to S3`);
                showToast({
                    title: 'S3 Upload Failed',
                    description: `Failed to upload ${filename} to S3`,
                    color: 'danger',
                })
                return;
            }
            try {
                const targetType = "component";
                const targetId = component_id;

                const notifyResponse = await editorApi.uploadData(
                    targetType,
                    targetId,
                    "image",
                    s3Key
                );
                if (notifyResponse.success) {
                    // toast.success(`Image ${filename} uploaded successfully`);
                    showToast({
                        title: 'Upload Success',
                        description: `Image ${filename} uploaded successfully`,
                        color: 'success',
                    })
                } else {
                    console.log("Notify response:", notifyResponse);
                    setError(
                        (prev) => prev + `Failed to notify backend for ${filename}. `
                    );
                    // toast.error(`Failed to notify backend for ${filename}`);
                    showToast({
                        title: 'Notification Error',
                        description: `Failed to notify backend for ${filename}`,
                        color: 'danger',
                    })
                }
            } catch {
                setError((prev) => prev + `Error notifying backend for ${filename}. `);
                // toast.error(`Error notifying backend for ${filename}`);
                showToast({
                    title: 'Notification Error',
                    description: `Error notifying backend for ${filename}`,
                    color: 'danger',
                })
            }
            if (selectedTemplateDesign) {
                updateTemplateDesign({
                    ...selectedTemplateDesign,
                    bannerImage: croppedImage,
                });
            } else {
                updateHeaderDesign({ bannerImage: croppedImage });
            }
            onSave(croppedImage);
        }
        handleClose();
    };

    const handleClose = () => {
        setSelectedImage(null);
        setShowLibrary(false);
        resetCropData();
        onClose();
    };

    if (!isOpen) return null;

    // Upload Progress Modal
    if (isUploading) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg w-96 p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium text-gray-900">
                            Update Profile image
                        </h3>
                        <button
                            onClick={handleClose}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="text-center py-8">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
                        <p className="text-gray-600 mb-2">Uploading Image</p>
                        <p className="text-sm text-gray-500">{uploadProgress}%</p>
                    </div>
                </div>
            </div>
        );
    }

    // Image Library Modal
    if (showLibrary) {
        return (
            <SAImageLibrary
                component_id={component_id}
                isOpen={showLibrary}
                onClose={() => setShowLibrary(false)}
                onSelectImage={handleLibraryImageSelect}
                libraryImages={libraryImages}
                setLibraryImages={setLibraryImages}
                targetType="component"
            />
        );
    }

    // Main Modal - Compact Version
    if (!selectedImage) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg w-full max-w-md shadow-xl">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200">
                        <h2 className="text-lg font-medium text-gray-900">
                            Update Banner Image
                        </h2>
                        <button
                            onClick={handleClose}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        {/* File Upload Section */}
                        <div className="mb-6">
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <Upload size={32} className="mx-auto text-gray-400 mb-3" />
                                <p className="text-gray-700 font-medium mb-1">
                                    Choose a Image or Drag and drop here
                                </p>
                                <p className="text-sm text-gray-500 mb-4">
                                    Upload Image File Up to 5MB
                                </p>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileSelect}
                                    className="hidden"
                                />
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium"
                                >
                                    Browse File
                                </button>
                            </div>
                        </div>

                        {/* Or Divider */}
                        <div className="flex items-center mb-6">
                            <div className="flex-1 h-px bg-gray-300"></div>
                            <span className="px-3 text-gray-600 font-medium">Or</span>
                            <div className="flex-1 h-px bg-gray-300"></div>
                        </div>

                        {/* Library Section */}
                        <div>
                            <button
                                onClick={() => setShowLibrary(true)}
                                className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                                        <Image size={16} className="text-white" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-medium text-gray-900">
                                            Choose from the library
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {libraryImages.length} images available
                                        </p>
                                    </div>
                                </div>
                                <svg
                                    width="6"
                                    height="10"
                                    viewBox="0 0 6 10"
                                    fill="currentColor"
                                    className="text-gray-400"
                                >
                                    <path
                                        d="M1 1l4 4-4 4"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Crop Modal - Compact Version
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-lg shadow-xl">
                {/* Crop Area */}
                <div className="p-4">
                    <div
                        ref={cropContainerRef}
                        className="relative w-full h-64 bg-gray-900 rounded-lg overflow-hidden"
                    >
                        <img
                            ref={imageRef}
                            src={selectedImage}
                            alt="Selected"
                            className="w-full h-full object-cover"
                            style={{ transform: `scale(${cropData.scale})` }}
                        />

                        {/* Crop Overlay */}
                        <div
                            className="absolute border-2 border-white cursor-move"
                            style={{
                                left: `${cropData.x}%`,
                                top: `${cropData.y}%`,
                                width: `${cropData.width}%`,
                                height: `${cropData.height}%`,
                                boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.5)",
                            }}
                            onMouseDown={handleDragStart}
                        >
                            <div className="absolute inset-0 border border-dashed border-white opacity-70"></div>
                            {/* Corner handles */}
                            <div className="absolute -top-1 -left-1 w-2 h-2 bg-white rounded-full"></div>
                            <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"></div>
                            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-white rounded-full"></div>
                            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white rounded-full"></div>
                        </div>
                    </div>
                </div>

                {/* Zoom Controls */}
                <div className="flex items-center justify-center gap-4 px-4 py-2">
                    <button
                        onClick={() => handleZoom("out")}
                        className="p-2 text-gray-600 hover:text-gray-800"
                        disabled={cropData.scale <= 0.5}
                    >
                        <ZoomOut size={20} />
                    </button>

                    <div className="flex-1 h-1 bg-gray-200 rounded-full mx-4">
                        <div
                            className="h-full bg-blue-500 rounded-full transition-all"
                            style={{ width: `${((cropData.scale - 0.5) / 2.5) * 100}%` }}
                        ></div>
                    </div>

                    <button
                        onClick={() => handleZoom("in")}
                        className="p-2 text-gray-600 hover:text-gray-800"
                        disabled={cropData.scale >= 3}
                    >
                        <ZoomIn size={20} />
                    </button>
                </div>

                {/* Footer */}
                <div className="flex gap-3 p-4 border-t border-gray-200">
                    <button
                        onClick={handleClose}
                        className="flex-1 py-2 px-4 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleAccept}
                        className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium text-sm"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BannerUploadModal;
