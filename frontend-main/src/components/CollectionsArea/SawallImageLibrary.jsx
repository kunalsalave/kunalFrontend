import React, { useState, useRef } from "react";
import { X, Upload, Trash2, Plus } from "lucide-react";
// import toast from "react-hot-toast";
import pixAPI from "../../services/pix.js";
import { editorApi } from "../../services/editor.js";
import showToast from "../../utils/showToast.js";

const SAImageLibrary = ({
    component_id,
    isOpen,
    onClose,
    onSelectImage,
    libraryImages,
    setLibraryImages,
    isSingleSelect = false,
}) => {
    const [selectedImages, setSelectedImages] = useState([]);

    // const handleImageSelect = async() => {
    //   // if (isSingleSelect) {
    //   //   setSelectedImages([imageSrc]);
    //   // } else {
    //   //   setSelectedImages(prev => prev.includes(imageSrc) ? prev.filter(src => src !== imageSrc) : [...prev, imageSrc]);
    //   // }
    //   if (selectedImages.length === 0) return;
    //   for (const imageId of selectedImages) {
    //     const response = await pixAPI.uploadFromLibrary(imageId);
    //     console.log(response);
    //     if (response.success) {
    //       setLibraryImages(prev => prev.filter(img => img.id !== imageId));
    //       toast.success('Image added from library successfully');
    //     } else {
    //       toast.error('Failed to delete image');
    //     }
    //   }
    //   setSelectedImages([]);
    //   ();
    // };

    const handleDeleteImages = async () => {
        if (selectedImages.length === 0) return;
        for (const imageId of selectedImages) {
            const response = await pixAPI.deleteMedia(imageId);
            console.log("delete library response", response);
            if (response.success) {
                setLibraryImages((prev) => prev.filter((img) => img.id !== imageId));
                // toast.success("Image deleted successfully");
                showToast({
                    title: 'Upload Success',
                    description: 'Image deleted successfully',
                    color: 'success',
                })
            } else {
                // toast.error("Failed to delete image");
                showToast({
                    title: 'Delete Failed',
                    description: 'Failed to delete image',
                    color: 'danger',
                })
            }
        }
        setSelectedImages([]);
    };

    const handleProceed = async () => {
        if (selectedImages.length === 0) return;
        try {
            console.log("Selected images:", selectedImages);

            const response = await editorApi.uploadFromLibrary(
                "component",
                selectedImages,
                component_id
            );

            console.log("upload from library response", response);

            if (response.success) {
                console.log("Image added from library:", response.data);
                // onSelectImage(response.data);
                // toast.success("Image added from library successfully");
                showToast({
                    title: 'Library Success',
                    description: 'Image added from library successfully',
                    color: 'success',
                })
            }
        } catch (err) {
            console.log("Error in handleProceed:", err);
            // toast.error("Failed to add image from library");
            showToast({
                title: 'Library Failed',
                description: 'Failed to add image from library',
                color: 'danger',
            })
        }
        setSelectedImages([]);
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-4xl max-h-[70vh] shadow-xl flex flex-col overflow-hidden">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Image Library</h2>
                    <div className="flex items-center gap-4">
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
                            <Upload size={48} className="mx-auto text-gray-300 mb-4" />
                            <p className="text-gray-600 font-medium mb-2">
                                No images in your library
                            </p>
                            <p className="text-sm text-gray-500">
                                Upload images to start building your collection
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {libraryImages.map((image) => (
                                <div
                                    key={image.libraryId}
                                    className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 cursor-pointer transition-all"
                                    // onClick={() => handleImageSelect(image.src)}
                                >
                                    <img
                                        src={image.url}
                                        alt="Library image"
                                        className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <input
                                            type="radio"
                                            name="image-select"
                                            checked={selectedImages[0] === image.libraryId}
                                            onChange={() => setSelectedImages([image.libraryId])}
                                            className="w-5 h-5 text-blue-600"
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

export default SAImageLibrary;
