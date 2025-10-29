import React, { useState, useEffect, useRef } from 'react';
import ImageUpload from '../common/ImageUpload';
import { useSelector,useDispatch  } from 'react-redux';
import { image, Switch } from '@heroui/react';
import ProBadge from '../common/ProBadge';
import UpgradeToPro from '../common/UpgradeToPro';
import { Lock, ChevronDown, Minimize2, X, ImageIcon } from 'lucide-react';
import { Button } from '@heroui/react';
import CropModal from './LayoutCropModal';
import { designApi } from '../../services/design';
import showToast from '../../utils/showToast';
import { fetchClientLimits } from '../../redux/actions/authActions';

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

// Helper: allowed keys for each layout
const layoutKeysByType = {
    classic: ['textAlignment', 'textColor', 'cardColor'],
    'image-grid': ['textAlignment', 'filter', 'aspectRatio'],
    cards: ['textAlignment', 'cardType', 'cardOrientation'],
    carousel: ['textAlignment', 'cardType'],
    image: ['textAlignment', 'filter', 'aspectRatio'],
};

function filterLayoutOptions(layout, options) {
    console.log("Layout and optionsssss :", layout, options);
    const allowed = layoutKeysByType[layout] || [];
    console.log("ALLowed options : ", allowed)
    const filtered = {};
    allowed.forEach((key) => {
        if (options[key] !== undefined) filtered[key] = options[key];
    });
    // Always include contentType if present
    if (options.contentType) filtered.contentType = options.contentType;
    return filtered;
}

const manualKeys = ['style', 'radius', 'font', 'textColor', 'cardColor'];

function filterManualProps(options, contentType) {
    const filtered = {};
    manualKeys.forEach((key) => {
        if (key === 'cardColor' && contentType === 'image') return;
        if (options[key] !== undefined) filtered[key] = options[key];
    });
    filtered.contentType = contentType;
    return filtered;
}

const defaultManualProps = {
    style: 'solid',
    radius: 'no-radius',
    font: 'Montserrat',
    textColor: '#000000',
    cardColor: '#ffffff',
};

const SA_WALL_LAYOUTS = [
    { key: "solid", label: "Solid" },
    // { key: "stroked", label: "Stroked" },
    { key: "gradient", label: "Gradient" },
    { key: "image", label: "Image" },
    // { key: "paper", label: "Paper" },
    { key: "board", label: "Board" },
    { key: "transparent", label: "Transparent" }
];

const GRADIENT_TYPES = ["linear", "radial", "diagonal"];

function ColorInput({ value, onChange, label }) {
    return (
        <div className="flex items-center gap-2 mb-2">
            <span className="text-sm">{label}</span>
            <input
                type="color"
                value={value}
                onChange={e => onChange(e.target.value)}
                className="w-8 h-8 rounded border"
            />
            <span className="text-xs text-gray-500">{value}</span>
        </div>
    );
}

const TextAlignmentOptions = ({ layoutOptions, onOptionChange }) => {
    const inactiveColor = "#A1A1AA";
    const activeColor = "#000000";

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Text Alignment</h2>
            {/* The gap between buttons is now 10px */}
            <div className="flex mb-6 gap-[10px]">
                {/* Left Alignment */}
                <div
                    // Updated classes for width, height, padding, and border-radius
                    className={`w-16 h-16 border rounded-xl p-3 cursor-pointer flex items-center justify-center ${layoutOptions.textAlignment === 'left' ? 'border-black bg-gray-100' : 'border-gray-300 bg-white'}`}
                    onClick={() => onOptionChange('textAlignment', 'left')}
                >
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 13H11M1 9H17M1 5H11M1 1H17" stroke={layoutOptions.textAlignment === 'left' ? activeColor : inactiveColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                {/* Center Alignment */}
                <div
                    // Updated classes for width, height, padding, and border-radius
                    className={`w-16 h-16 border rounded-xl p-3 cursor-pointer flex items-center justify-center ${layoutOptions.textAlignment === 'center' ? 'border-black bg-gray-100' : 'border-gray-300 bg-white'}`}
                    onClick={() => onOptionChange('textAlignment', 'center')}
                >
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14 13H4M17 9H1M14 5H4M17 1H1" stroke={layoutOptions.textAlignment === 'center' ? activeColor : inactiveColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                {/* Right Alignment */}
                <div
                    // Updated classes for width, height, padding, and border-radius
                    className={`w-16 h-16 border rounded-xl p-3 cursor-pointer flex items-center justify-center ${layoutOptions.textAlignment === 'right' ? 'border-black bg-gray-100' : 'border-gray-300 bg-white'}`}
                    onClick={() => onOptionChange('textAlignment', 'right')}
                >
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 13H7M17 9H1M17 5H7M17 1H1" stroke={layoutOptions.textAlignment === 'right' ? activeColor : inactiveColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default function LayoutSelector({
    layout = "classic",
    layoutProps = {},
    setLayout,
    manualEdit = false,
    manualProps = {},
    setManualEdit,
    setManualProps,
    setLayoutProps,
    contentType = "link",
    component_id,
    imgSrc,
    fetchCollections,
    setLibraryImages,
    libraryImages,
}) {
    console.log("LayoutSelector props:",  layoutProps );
    const { userSettings, imageGridCurrent, imageGridLimit } = useSelector((state) => state.auth);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [upgradeDescription, setUpgradeDescription] = useState("");
    // console.log("LayoutSelector props:", { component_id });
    const [selectedLayout, setSelectedLayout] = useState(layout);
    const [showDesignOptions, setShowDesignOptions] = useState(manualEdit);
    const [isInitiallyImageGrid] = useState(layout === 'image-grid');
    const dispatch = useDispatch();

    // layoutProps: textAlignment, filter, aspectRatio
    const [layoutOptions, setLayoutOptions] = useState(layoutProps);
    // manualProps: style, radius, font, textColor
    const [designOptions, setDesignOptions] = useState(manualProps);
    const [layoutHistory, setLayoutHistory] = useState({});

    const [aspectDropdownOpen, setAspectDropdownOpen] = useState(false);
    const [cardTypeDropdownOpen, setCardTypeDropdownOpen] = useState(false);
    const [cardOrientationDropdownOpen, setCardOrientationDropdownOpen] = useState(false);
    const aspectDropdownRef = useRef();
    const cardTypeDropdownRef = useRef();
    const cardOrientationDropdownRef = useRef();
    const [fontDropdownOpen, setFontDropdownOpen] = useState(false);
    const fontDropdownRef = useRef();
    const debounceRef = useRef();
    const aspectRatios = ["natural", '16:9', '1:1', '3:1'];
    const cardTypes = ['bordered', 'borderless'];
    const carouselCardTypes = ['bordered', 'borderless'];
    const cardOrientations = ['horizontal', 'vertical', 'reverse'];

    // SA Wall specific states
    const [saWallLayout, setSaWallLayout] = useState(layoutProps.layout || "solid");
    const [solidColor, setSolidColor] = useState(layoutProps.solidColor || "#ffffff");
    const [strokeColor, setStrokeColor] = useState(layoutProps.strokeColor || "#000000");
    const [gradientType, setGradientType] = useState(layoutProps.gradientType || "linear");
    const [gradientColors, setGradientColors] = useState(layoutProps.gradientColors || ["#ffffff", "#000000"]);
    const [gradientCount, setGradientCount] = useState(layoutProps.gradientCount || 2);
    const [imageUrl, setImageUrl] = useState(contentType === "sawall" ? (imgSrc || "") : "");
    const [showBannerModal, setShowBannerModal] = useState(false);
    const [boardFrameColor, setBoardFrameColor] = useState(layoutProps.boardFrameColor || "#000000");
    const [boardColor, setBoardColor] = useState(layoutProps.boardColor || "#ffffff");
    const [showCropModal, setShowCropModal] = useState(false);

    // Upload related state
    const [uploadingItems, setUploadingItems] = useState([]);
    const [showUploadProgress, setShowUploadProgress] = useState(false);
    const [uploadError, setUploadError] = useState("");
    const [isMinimized, setIsMinimized] = useState(false);

    const [fonts, setFonts] = useState([]);

    console.log("fonts bro", fonts)

    useEffect(() => {
        if (userSettings?.limits?.fonts) {
            setFonts(userSettings?.limits?.fonts);
        }
    }, [userSettings]);

    const {username} = useSelector(state => state.auth);

    // Sync with parent props
    useEffect(() => {
        setSelectedLayout(layout);
    }, [layout]);
    

    useEffect(() => {
        setLayoutOptions(layoutProps);
    }, [layoutProps]);

    useEffect(() => {
        setDesignOptions(manualProps);
    }, [manualProps]);

    useEffect(() => {
        if (contentType === "sawall") {
            setImageUrl(imgSrc || "");
        }
    }, [contentType, imgSrc]);

    useEffect(() => {
        if (contentType === 'image' && selectedLayout !== 'image') {
            setSelectedLayout('image');
            if (setLayout) setLayout('image');
        }
    }, [contentType, selectedLayout, setLayout]);

    

    const handleLayoutOptionChange = (category, option) => {
        console.log("Handle layout option change:", category, option);
        console.log("set selected layout", selectedLayout);
        const updated = { ...layoutOptions, [category]: option, contentType };
        setLayoutOptions(updated);

        // If filter changed for layouts that support filter (image / image-grid), update text color to keep contrast
        if (category === 'filter' && (layoutKeysByType[selectedLayout] || []).includes('filter')) {
            let textColorForFilter = null;
            if (option === 'black') textColorForFilter = '#ffffff';
            else if (option === 'white') textColorForFilter = '#000000';

            if (textColorForFilter !== null) {
                const newDesignOptions = { ...designOptions, textColor: textColorForFilter };
                setDesignOptions(newDesignOptions);
                if (debounceRef.current) clearTimeout(debounceRef.current);
                // Immediately propagate manual props so parent knows about textColor change
                if (setManualProps) setManualProps(filterManualProps(newDesignOptions, contentType));
            }
        }

        // Save to history
        setLayoutHistory((prev) => ({
            ...prev,
            [selectedLayout]: updated,
        }));

        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            if (setLayoutProps) {
                console.log("filter layout ooptions", filterLayoutOptions(selectedLayout, updated))
                setLayoutProps(filterLayoutOptions(selectedLayout, updated));
            }
        }, 350);
    };

    const handleDesignOptionChange = (category, option) => {
        let isAllowed = true;
        if (category === 'style') {
            isAllowed = userSettings?.Link_style?.[option] || false;
        }
        if (category === 'radius') {
            isAllowed = userSettings?.link_radius?.[option] || false;
        }

        if (isAllowed) {
            const updated = { ...designOptions, [category]: option };
            setDesignOptions(updated);
            if (debounceRef.current) clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
                if (setManualProps) setManualProps(filterManualProps(updated, contentType));
            }, 350);
        } else {
            setUpgradeDescription("This design option is a Pro feature. Upgrade to fully customize your components.");
            setShowUpgradeModal(true);
        }
    };

    const handleLayoutChange = (newLayout) => {
        const layoutKey = newLayout.replace('-', '_');
        const hasPlanPermission = userSettings?.Link_Layout?.[layoutKey] || false;
        let isLimitReached = false;
        
        if (newLayout === 'image-grid') {
            isLimitReached = imageGridLimit > 0 && imageGridCurrent >= imageGridLimit;
        }

        const isBlocked = (layout !== newLayout && !isInitiallyImageGrid) && (!hasPlanPermission || isLimitReached);
        
        if (!isBlocked) {
            if ((newLayout === 'image-grid' && layout !== 'image-grid') || (newLayout !== 'image-grid' && layout === 'image-grid')) {
                dispatch(fetchClientLimits());
            }

            setSelectedLayout(newLayout);
            if (setLayout) setLayout(newLayout);
            const prev = layoutHistory[newLayout];
            const defaults = { ...defaultLayoutOptions[newLayout], contentType };
            const newOptions = prev ? { ...defaults, ...prev } : defaults;
            setLayoutOptions(newOptions);
            if (setLayoutProps) setLayoutProps(filterLayoutOptions(newLayout, newOptions));
        } else {
            if (!hasPlanPermission) {
                setUpgradeDescription("This layout is a Pro feature. Please upgrade to unlock more ways to display your content.");
            } else if (isLimitReached) {
                setUpgradeDescription(`You have reached your limit of ${imageGridLimit} Image Grids. Please upgrade for more.`);
            }
            setShowUpgradeModal(true);
        }
    };


    const handleManualEditToggle = () => {
        if (!showDesignOptions) {
            if (!userSettings?.manual_edit) {
                setUpgradeDescription("Full component design customization is a Pro feature. Please upgrade your plan.");
                setShowUpgradeModal(true);
                return;
            }
        }

        if (setManualEdit) setManualEdit(!showDesignOptions);
        setShowDesignOptions(!showDesignOptions);

        if (!showDesignOptions && setManualProps) {
            setDesignOptions(defaultManualProps);
            setManualProps(filterManualProps(defaultManualProps, contentType));
        }
        if (showDesignOptions && setManualProps) {
            setManualProps({});
        }
    };

    const handleSaWallLayoutChange = (key) => {
        const isAllowed = userSettings?.sawall_Layout?.[key] || false;

        if (isAllowed) {
            setSaWallLayout(key);

            if (setLayout) {
                setLayout(key);
            }

            if (key === "solid") {
                setSolidColor("#ffffff");
            } else if (key === "gradient") {
                setGradientType("linear");
                setGradientColors(["#ffffff", "#000000"]);
                setGradientCount(2);
            } else if (key === "image") {
                setImageUrl("");
            } else if (key === "board") {
                setBoardFrameColor("#000000");
                setBoardColor("#ffffff");
            }

            setLayoutProps({
                layout: key,
                ...(key === "solid" && { solidColor: "#ffffff" }),
                ...(key === "gradient" && {
                    gradientType: "linear",
                    gradientColors: ["#ffffff", "#000000"],
                    gradientCount: 2,
                }),
                ...(key === "image" && { background_image_url: "" }),
                ...(key === "board" && { boardFrameColor: "#000000", boardColor: "#ffffff" }),
            });
        } else {
            setUpgradeDescription("This SA Wall layout is a Pro feature. Upgrade for more background options.");
            setShowUpgradeModal(true);
        }
    };

    // Handle color changes and propagate to parent
    const handleSolidColorChange = (color) => {
        setSolidColor(color);
        setLayoutProps({ ...layoutProps, layout: "solid", solidColor: color });
    };
    const handleStrokeColorChange = (color) => {
        setStrokeColor(color);
        setLayoutProps({ ...layoutProps, layout: "stroked", strokeColor: color });
    };
    const handleGradientTypeChange = (type) => {
        setGradientType(type);
        setLayoutProps({ ...layoutProps, layout: "gradient", gradientType: type, gradientColors, gradientCount });
    };
    const handleGradientColorChange = (idx, color) => {
        const newColors = [...gradientColors];
        newColors[idx] = color;
        setGradientColors(newColors);
        setLayoutProps({ ...layoutProps, layout: "gradient", gradientType, gradientColors: newColors, gradientCount });
    };
    const handleGradientCountChange = (count) => {
        setGradientCount(count);
        let newColors = [...gradientColors];
        if (newColors.length < count) {
            newColors = [...newColors, ...Array(count - newColors.length).fill("#000000")];
        } else if (newColors.length > count) {
            newColors = newColors.slice(0, count);
        }
        setGradientColors(newColors);
        setLayoutProps({ ...layoutProps, layout: "gradient", gradientType, gradientColors: newColors, gradientCount: count });
    };
        const handleImageUpload = (bannerImageData) => {
            setImageUrl(bannerImageData.mediaUrl);
            console.log('Image uploaded:', bannerImageData);
            
            if (contentType === "sawall") {
                setLayoutProps({ ...layoutProps, layout: "image", background_image_url: bannerImageData.mediaUrl });
            } else {
                setLayoutProps({ ...layoutProps, layout: "image", background_image_url: bannerImageData.mediaUrl });
            }
            
            setShowBannerModal(false);
            
            // Refresh collections to update mobile preview immediately
            if (fetchCollections) {
                fetchCollections();
            }
        };
    const handleBoardFrameColorChange = (color) => {
        setBoardFrameColor(color);
        setLayoutProps({ ...layoutProps, layout: "board", boardFrameColor: color, boardColor });
    };
    const handleBoardColorChange = (color) => {
        setBoardColor(color);
        setLayoutProps({ ...layoutProps, layout: "board", boardFrameColor, boardColor: color });
    };

    // Handle crop completion and upload
    const handleCropComplete = async (blob) => {
        if (!blob) {
            setUploadError("No cropped image to upload.");
            return;
        }

        // Create a file from the blob
        const fileToUpload = new File([blob], `cropped_image_${Date.now()}.jpeg`, {
            type: "image/jpeg",
        });

        // Setup UI for upload
        setUploadingItems([
            { name: fileToUpload.name, file: fileToUpload },
        ]);
        setShowUploadProgress(true);
        setUploadError("");

        try {
            const filename = fileToUpload.name.replace(/\s+/g, "_");
            const targetType = "component"; // Assuming this is for image uploads
            const effectiveTargetId = component_id;

            // Step 1: Get a secure upload URL from backend
            const uploadUrlResponse = await designApi.getUploadUrl(
                filename,
                targetType
            );

            if (
                !uploadUrlResponse.success ||
                !uploadUrlResponse.data?.url ||
                !uploadUrlResponse.data?.s3Key
            ) {
                throw new Error(
                    uploadUrlResponse.message ||
                    "Could not get a secure link to upload the file."
                );
            }

            const { url: signedUrl, s3Key } = uploadUrlResponse.data;
            console.log("Got url and s3Key");

            // Step 2: Upload the file directly to S3 using the signed URL
            const s3Response = await fetch(signedUrl, {
                method: "PUT",
                body: fileToUpload,
                headers: { "Content-Type": fileToUpload.type },
            });

            if (!s3Response.ok) {
                throw new Error(
                    `Failed to upload to storage. Server responded with status ${s3Response.status}.`
                );
            }

            console.log("Fetched s3response");

            // Step 3: Notify backend that the upload is complete
            const notifyResponse = await designApi.uploadData(
                targetType,
                effectiveTargetId,
                {
                    contentType: "image",
                    s3Key,
                    source_url: null,
                }
            );

            console.log("Notified backend");
            if (!notifyResponse.success) {
                console.log("Notify response failed", notifyResponse);
                throw new Error(
                    notifyResponse.message ||
                    "Backend failed to process the uploaded file."
                );
            }

            if (notifyResponse.success) {
                fetchCollections();
            }

            // Success: The entire process worked!
            const finalImageData = notifyResponse.data;

            // Update the global library state
            setLibraryImages((prev) => [
                ...prev,
                {
                    id: finalImageData.libraryId || `uploaded_${Date.now()}`,
                    src: finalImageData.mediaUrl,
                    title: filename,
                },
            ]);

            console.log("Upload completed successfully");
            showToast({
                title: "Success",
                description: `Image "${filename}" uploaded successfully.`,
                color: "success",
            });

            setShowCropModal(false); // Close the crop modal on success
        } catch (error) {
            // Handle any error from any step
            console.error("Full upload error details:", error);
            setUploadError(error.message);
            showToast({
                title: "Upload Failed",
                description: error.message || "An unexpected error occurred.",
                color: "danger",
            });
            setShowUploadProgress(false); // Hide the progress bar on failure
        }
    };

    // --- UI ---
    // Close font dropdown on outside click or Escape
    useEffect(() => {
        const onDocClick = (e) => {
            if (fontDropdownRef.current && !fontDropdownRef.current.contains(e.target)) {
                setFontDropdownOpen(false);
            }
        };
        const onKey = (e) => {
            if (e.key === 'Escape') setFontDropdownOpen(false);
        };
        document.addEventListener('click', onDocClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('click', onDocClick);
            document.removeEventListener('keydown', onKey);
        };
    }, []);

    const isImageGridLimitReached = imageGridLimit > 0 && imageGridCurrent >= imageGridLimit;
    const hasImageGridPlanPermission = userSettings.Link_Layout?.image_grid || false;
    const isImageGridBlockedForSelection = !isInitiallyImageGrid && (!hasImageGridPlanPermission || isImageGridLimitReached);
    return (
        <div className="w-full md:max-w-6xl font-sans px-6 py-4">
            {contentType === 'link' && <h2 className="text-2xl font-bold mb-4">Layouts</h2>}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                {contentType === 'link' && userSettings && (
                    <>
                        {/* Classic Layout */}
                        <div
                            className={`relative border rounded-lg p-4 transition-all ${selectedLayout === 'classic' ? 'border-2 border-black' : 'border-gray-300'} ${!userSettings.Link_Layout?.classic ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            onClick={() => handleLayoutChange('classic')}
                        >
                            {/* Pro Badge is a direct child and will NOT fade */}
                            {!userSettings.Link_Layout?.classic && (
                                <div className="absolute top-2 right-2 z-10">
                                    <ProBadge />
                                </div>
                            )}

                            {/* This new div wraps the content and gets the opacity */}
                            <div className={!userSettings.Link_Layout?.classic ? 'opacity-50' : ''}>
                                <div className="flex flex-col items-center justify-center h-32">
                                    <div className={`w-3/4 h-6 ${selectedLayout === 'classic' ? 'bg-black' : 'bg-gray-400'} mb-2`}></div>
                                    <div className={`w-3/4 h-6 ${selectedLayout === 'classic' ? 'bg-black' : 'bg-gray-400'} mb-2`}></div>
                                    <div className={`w-3/4 h-6 ${selectedLayout === 'classic' ? 'bg-black' : 'bg-gray-400'}`}></div>
                                </div>
                                <p className={`text-center mt-2 ${selectedLayout === 'classic' ? 'font-bold' : 'text-gray-500'}`}>Classic</p>
                            </div>
                        </div>

                        {/* Image Grid Layout */}
                        <div
                            className={`relative border rounded-lg p-4 transition-all ${selectedLayout === 'image-grid' ? 'border-2 border-black' : 'border-gray-300'} ${!userSettings.Link_Layout?.image_grid ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            onClick={() => handleLayoutChange('image-grid')}
                        >
                            {/* Pro Badge is a direct child and will NOT fade */}
                            {isImageGridBlockedForSelection && (
                                <div className="absolute top-2 right-2 z-10">
                                    <ProBadge />
                                </div>
                            )}

                            {/* This new div wraps ALL content and gets the opacity */}
                            <div className={isImageGridBlockedForSelection ? 'opacity-50' : ''}>
                                <div className="grid grid-cols-2 gap-2 h-32">
                                    <div className={`${selectedLayout === 'image-grid' ? 'bg-black' : 'bg-gray-400'} flex items-center justify-center`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                    <div className={`${selectedLayout === 'image-grid' ? 'bg-black' : 'bg-gray-400'} flex items-center justify-center`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                    <div className={`${selectedLayout === 'image-grid' ? 'bg-black' : 'bg-gray-400'} flex items-center justify-center`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                    <div className={`${selectedLayout === 'image-grid' ? 'bg-black' : 'bg-gray-400'} flex items-center justify-center`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                </div>
                                <p className={`text-center mt-2 ${selectedLayout === 'image-grid' ? 'font-bold' : 'text-gray-500'}`}>Image Grid</p>
                            </div>
                        </div>

                        {/* Cards Layout */}
                        <div
                            className={`relative border rounded-lg p-4 transition-all ${selectedLayout === 'cards' ? 'border-2 border-black' : 'border-gray-300'} ${!userSettings.Link_Layout?.cards ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            onClick={() => handleLayoutChange('cards')}
                        >
                            {/* Pro Badge is a direct child and will NOT fade */}
                            {!userSettings.Link_Layout?.cards && (
                                <div className="absolute top-2 right-2 z-10">
                                    <ProBadge />
                                </div>
                            )}

                            {/* This new div wraps ALL content and gets the opacity */}
                            <div className={!userSettings.Link_Layout?.cards ? 'opacity-50' : ''}>
                                <div className="grid grid-cols-2 gap-2 h-32">
                                    <div className={`${selectedLayout === 'cards' ? 'bg-black' : 'bg-gray-400'} flex items-center justify-center row-span-1 col-span-1`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                    <div className={`${selectedLayout === 'cards' ? 'bg-black' : 'bg-gray-400'} row-span-2 col-span-1`}></div>
                                    <div className={`${selectedLayout === 'cards' ? 'bg-black' : 'bg-gray-400'} flex items-center justify-center row-span-1 col-span-1`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                </div>
                                <p className={`text-center mt-2 ${selectedLayout === 'cards' ? 'font-bold' : 'text-gray-500'}`}>Cards</p>
                            </div>
                        </div>

                        {/* Carousel Layout */}
                        <div
                            className={`relative border rounded-lg p-4 transition-all ${selectedLayout === 'carousel' ? 'border-2 border-black' : 'border-gray-300'} ${!userSettings.Link_Layout?.carousel ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            onClick={() => handleLayoutChange('carousel')}
                        >
                            {/* Pro Badge is a direct child and will NOT fade */}
                            {!userSettings.Link_Layout?.carousel && (
                                <div className="absolute top-2 right-2 z-10">
                                    <ProBadge />
                                </div>
                            )}

                            {/* This new div wraps ALL content and gets the opacity */}
                            <div className={!userSettings.Link_Layout?.carousel ? 'opacity-50' : ''}>
                                <div className="flex items-center justify-center h-32">
                                    <div className="flex space-x-2">
                                        <div className={`${selectedLayout === 'carousel' ? 'bg-black' : 'bg-gray-400'} w-12 h-12 flex items-center justify-center`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                        <div className={`${selectedLayout === 'carousel' ? 'bg-black' : 'bg-gray-400'} w-12 h-12 flex items-center justify-center`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                        <div className={`${selectedLayout === 'carousel' ? 'bg-black' : 'bg-gray-400'} w-12 h-12 flex items-center justify-center`}><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                                    </div>
                                </div>
                                <p className={`text-center mt-2 ${selectedLayout === 'carousel' ? 'font-bold' : 'text-gray-500'}`}>Carousel</p>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Layout Specific Options for Image Content Type */}
            {(contentType === 'image' || ((contentType === 'link') && (selectedLayout === 'image-grid'))) && (
                <div>
                    <TextAlignmentOptions layoutOptions={layoutOptions} onOptionChange={handleLayoutOptionChange} />

                    {/* UPDATED FILTER SECTION */}
                    <h2 className="text-2xl font-bold mb-4">Filter</h2>
                    <div className="flex gap-4 mb-6">
                        {/* White Filter */}
                        <div
                            className={`w-14 h-14 rounded-full border-2 bg-white ${layoutOptions.filter === 'white' ? 'border-black' : 'border-gray-300'} cursor-pointer`}
                            onClick={() => handleLayoutOptionChange('filter', 'white')}
                        />

                        {/* Black Filter */}
                        <div
                            className={`w-14 h-14 rounded-full bg-black ${layoutOptions.filter === 'black' ? 'ring-2 ring-offset-2 ring-black' : ''} cursor-pointer`}
                            onClick={() => handleLayoutOptionChange('filter', 'black')}
                        />

                        {/* None Filter with Icon */}
                        <div
                            className={`w-14 h-14 rounded-full border-2 bg-[#F4F4F5] ${layoutOptions.filter === 'crossed' ? 'border-black' : 'border-gray-300'} cursor-pointer flex items-center justify-center`}
                            onClick={() => handleLayoutOptionChange('filter', 'crossed')}
                        >
                            <svg className="w-12 h-12" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0C24.8366 0 32 7.16344 32 16C32 24.8366 24.8366 32 16 32C7.16344 32 0 24.8366 0 16C0 7.16344 7.16344 0 16 0ZM5.80371 8.06836C4.09807 10.2579 3.08008 13.0096 3.08008 16C3.08008 23.1354 8.8646 28.9199 16 28.9199C18.9906 28.9199 21.7411 27.9001 23.9307 26.1943L5.80371 8.06836ZM16 3.08008C13.0093 3.08008 10.2579 4.09882 8.06836 5.80469L26.1943 23.9307C27.9001 21.7411 28.9199 18.9906 28.9199 16C28.9199 8.8646 23.1354 3.08008 16 3.08008Z" fill="black" />
                            </svg>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold mb-4">Aspect Ratio</h2>
                    <div className="relative mb-6 flex items-center justify-between gap-2" ref={aspectDropdownRef}>
                        <button type="button" className="bg-gray-100 p-3 rounded-lg flex-1 flex justify-between items-center border border-gray-300" onClick={() => setAspectDropdownOpen((open) => !open)}><span className="capitalize">{layoutOptions.aspectRatio || '16:9'}</span><svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></button>
                        {aspectDropdownOpen && (<div className="absolute top-[calc(100%+8px)] left-0 bg-white border border-gray-200 rounded-lg shadow-lg w-full max-h-60 overflow-y-auto z-50">{aspectRatios.map((ratio) => (<div key={ratio} className={`px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors duration-300 capitalize ${layoutOptions.aspectRatio === ratio ? 'font-bold bg-gray-50' : ''}`} onClick={() => { handleLayoutOptionChange('aspectRatio', ratio); setAspectDropdownOpen(false); }}>{ratio}</div>))}</div>)}
                        <Button className='flex justify-between items-center gap-2 bg-[#F4F4F5] border border-[#D4D4D8] rounded-lg' size='lg' onPress={() => setShowCropModal(true)}>
                            <span>Crop</span>
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14 16.5V14M14 14H6.66409C5.73249 14 5.266 14 4.90983 13.8185C4.59623 13.6587 4.34144 13.4033 4.18166 13.0897C4 12.7331 4 12.2668 4 11.3333V4M14 14H16.5002M4 4H1.5M4 4V1.5M7.33333 4H11.3333C12.2668 4 12.7331 4 13.0897 4.18166C13.4033 4.34144 13.6587 4.59623 13.8185 4.90983C14 5.266 14 5.73249 14 6.66409V10.6668" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Button>
                    </div>
                </div>
            )}

            {/* Layout Specific Options for Link Content Type */}
            {contentType === 'link' && (
                <>
                    {selectedLayout === 'classic' && (
                        <TextAlignmentOptions layoutOptions={layoutOptions} onOptionChange={handleLayoutOptionChange} />
                    )}

                    {selectedLayout === 'cards' && (
                        <div>
                            <TextAlignmentOptions layoutOptions={layoutOptions} onOptionChange={handleLayoutOptionChange} />

                            <h2 className="text-2xl font-bold mb-4">Card Type</h2>
                            <div className="relative mb-6 flex items-center gap-2" ref={cardTypeDropdownRef}>
                                <button
                                    type="button"
                                    className="bg-gray-100 p-4 rounded-lg flex-1 flex justify-between items-center border border-gray-300"
                                    onClick={() => setCardTypeDropdownOpen((open) => !open)}
                                >
                                    <span className="capitalize">{layoutOptions.cardType || 'bordered'}</span>
                                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {cardTypeDropdownOpen && (
                                    <div className="absolute top-[calc(100%+8px)] left-0 bg-white border border-gray-200 rounded-lg shadow-lg w-full max-h-60 overflow-y-auto z-50">
                                        {cardTypes.map((type) => (
                                            <div
                                                key={type}
                                                className={`px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors duration-300 capitalize ${layoutOptions.cardType === type ? 'font-bold bg-gray-50' : ''
                                                    }`}
                                                onClick={() => {
                                                    handleLayoutOptionChange('cardType', type);
                                                    setCardTypeDropdownOpen(false);
                                                }}
                                            >
                                                {type}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <h2 className="text-2xl font-bold mb-4">Card Orientation</h2>
                            <div className="relative mb-6 flex items-center gap-2" ref={cardOrientationDropdownRef}>
                                <button
                                    type="button"
                                    className="bg-gray-100 p-4 rounded-lg flex-1 flex justify-between items-center border border-gray-300"
                                    onClick={() => setCardOrientationDropdownOpen((open) => !open)}
                                >
                                    <span className="capitalize">{layoutOptions.cardOrientation || 'horizontal'}</span>
                                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {cardOrientationDropdownOpen && (
                                    <div className="absolute top-[calc(100%+8px)] left-0 bg-white border border-gray-200 rounded-lg shadow-lg w-full max-h-60 overflow-y-auto z-50">
                                        {cardOrientations.map((orientation) => (
                                            <div
                                                key={orientation}
                                                className={`px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors duration-300 capitalize ${layoutOptions.cardOrientation === orientation ? 'font-bold bg-gray-50' : ''
                                                    }`}
                                                onClick={() => {
                                                    handleLayoutOptionChange('cardOrientation', orientation);
                                                    setCardOrientationDropdownOpen(false);
                                                }}
                                            >
                                                {orientation}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {selectedLayout === 'carousel' && (
                        <div>
                            <TextAlignmentOptions layoutOptions={layoutOptions} onOptionChange={handleLayoutOptionChange} />
                            <h2 className="text-2xl font-bold mb-4">Card Type</h2>
                            <div className="relative mb-6 flex items-center gap-2" ref={cardTypeDropdownRef}>
                                <button type="button" className="bg-gray-100 p-4 rounded-lg flex-1 flex justify-between items-center border border-gray-300" onClick={() => setCardTypeDropdownOpen((open) => !open)}><span className="capitalize">{layoutOptions.cardType || 'bordered'}</span><svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></button>
                                {cardTypeDropdownOpen && (<div className="absolute top-[calc(100%+8px)] left-0 bg-white border border-gray-200 rounded-lg shadow-lg w-full max-h-60 overflow-y-auto z-50">{carouselCardTypes.map((type) => (<div key={type} className={`px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors duration-300 capitalize ${layoutOptions.cardType === type ? 'font-bold bg-gray-50' : ''}`} onClick={() => { handleLayoutOptionChange('cardType', type); setCardTypeDropdownOpen(false); }}>{type}</div>))}</div>)}
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* ... (rest of the file remains the same) ... */}

            {/* Toggle for Design Options */}
            {contentType !== 'sawall' && (
                <div className="flex items-center gap-4 my-4">
                    <Switch isSelected={showDesignOptions} onChange={handleManualEditToggle}>
                        Edit Component Design
                    </Switch>
                    {!userSettings?.manual_edit && <ProBadge />}
                </div>
            )}

            {/* Design Options (manual_props) */}
           
            {contentType !== "sawall" && showDesignOptions && userSettings && (

                <div className="border rounded-lg p-6 mb-6">
                                     {contentType !== 'image' && (
                        <>
                            {/* Responsive Card Color Picker */}
                            <div className="flex flex-row items-center gap-3 mt-4 ">
                                <input
                                    type="color"
                                    value={designOptions.cardColor || '#ffffff'}
                                    onChange={(e) => handleDesignOptionChange('cardColor', e.target.value)}
                                    className="w-[58px] h-[58px] rounded-lg border flex-shrink-0"
                                />
                                <div className="w-full md:w-[340px] h-[66px] min-h-[32px] rounded-xl py-2 px-[6px] bg-gray-100 border border-gray-200 flex flex-col justify-center">
                                    <p className="text-sm font-medium text-gray-800">Card Color</p>
                                    <p className="text-sm text-gray-600">{designOptions.cardColor || '#ffffff'}</p>
                                </div>
                            </div>
                            <br></br>
                            <div className="flex flex-row  items-center gap-3 mb-6">
                        <input
                            type="color"
                            value={designOptions.textColor || '#000000'}
                            onChange={(e) => handleDesignOptionChange('textColor', e.target.value)}
                            className="w-[58px] h-[58px] rounded-lg border flex-shrink-0"
                        />
                        <div className="w-full md:w-[340px] h-[66px] min-h-[32px] rounded-xl py-2 px-[6px] bg-gray-100 border border-gray-200 flex flex-col justify-center">
                            <p className="text-sm font-medium text-gray-800">Text Color</p>
                            <p className="text-sm text-gray-600">{designOptions.textColor || '#000000'}</p>
                        </div>
                    </div>
                        </>
                    )}
                    <h2 className="text-xl font-bold mb-4">Style</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {/* Solid */}
                        <div className={`relative border rounded-lg p-2 ${!userSettings.Link_style?.solid ? 'cursor-not-allowed' : 'cursor-pointer'} ${designOptions.style === 'solid' ? 'border-2 border-black' : 'border-gray-300'}`} onClick={() => handleDesignOptionChange('style', 'solid')}>
                            {!userSettings.Link_style?.solid && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}
                            <div className={`${!userSettings.Link_style?.solid ? 'opacity-50' : ''} rounded`}> {/* ✅ Ring class removed */}
                                <div className="bg-gray-800 h-8 w-full mb-2"></div>
                                <p className="text-center text-sm">Solid</p>
                            </div>
                        </div>
                        {/* Stroked */}
                        <div className={`relative border rounded-lg p-2 ${!userSettings.Link_style?.stroked ? 'cursor-not-allowed' : 'cursor-pointer'} ${designOptions.style === 'stroked' ? 'border-2 border-black' : 'border-gray-300'}`} onClick={() => handleDesignOptionChange('style', 'stroked')}>
                            {!userSettings.Link_style?.stroked && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}
                            <div className={`${!userSettings.Link_style?.stroked ? 'opacity-50' : ''} rounded`}> {/* ✅ Ring class removed */}
                                <div className="border-2 border-black h-8 w-full mb-2"></div>
                                <p className="text-center text-sm">Stroked</p>
                            </div>
                        </div>
                        {/* Soft Shadow */}
                        <div className={`relative border rounded-lg p-2 ${!userSettings.Link_style?.['soft-shadow'] ? 'cursor-not-allowed' : 'cursor-pointer'} ${designOptions.style === 'soft-shadow' ? 'border-2 border-black' : 'border-gray-300'}`} onClick={() => handleDesignOptionChange('style', 'soft-shadow')}>
                            {!userSettings.Link_style?.['soft-shadow'] && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}
                            <div className={`${!userSettings.Link_style?.['soft-shadow'] ? 'opacity-50' : ''} rounded`}> {/* ✅ Ring class removed */}
                                <div className="bg-white h-8 w-full mb-2 shadow-md"></div>
                                <p className="text-center text-sm">Soft Shadow</p>
                            </div>
                        </div>
                        {/* Hard Shadow */}
                        <div className={`relative border rounded-lg p-2 ${!userSettings.Link_style?.['hard-shadow'] ? 'cursor-not-allowed' : 'cursor-pointer'} ${designOptions.style === 'hard-shadow' ? 'border-2 border-black' : 'border-gray-300'}`} onClick={() => handleDesignOptionChange('style', 'hard-shadow')}>
                            {!userSettings.Link_style?.['hard-shadow'] && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}
                            <div className={`${!userSettings.Link_style?.['hard-shadow'] ? 'opacity-50' : ''} rounded`}> {/* ✅ Ring class removed */}
                                <div className="bg-white h-8 w-full mb-2 border-2 border-black translate-x-1 -translate-y-1 relative after:absolute after:inset-0 after:bg-black after:translate-x-1 after:translate-y-1 after:-z-10"></div>
                                <p className="text-center text-sm">Hard Shadow</p>
                            </div>
                        </div>
                    </div>

                    <h2 className="text-xl font-bold mb-4">Radius</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {/* No Radius */}
                        <div className={`relative border rounded-lg p-2 ${!userSettings.link_radius?.['no-radius'] ? 'cursor-not-allowed' : 'cursor-pointer'} ${designOptions.radius === 'no-radius' ? 'border-2 border-black' : 'border-gray-300'}`} onClick={() => handleDesignOptionChange('radius', 'no-radius')}>
                            {!userSettings.link_radius?.['no-radius'] && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}
                            <div className={`${!userSettings.link_radius?.['no-radius'] ? 'opacity-50' : ''} rounded`}> {/* ✅ Ring class removed */}
                                <div className={`${designOptions.radius === 'no-radius' ? 'bg-black' : 'bg-gray-400'} h-8 w-full mb-2 rounded-none`}></div>
                                <p className="text-center text-sm">No Radius</p>
                            </div>
                        </div>
                        {/* Small */}
                        <div className={`relative border rounded-lg p-2 ${!userSettings.link_radius?.small ? 'cursor-not-allowed' : 'cursor-pointer'} ${designOptions.radius === 'small' ? 'border-2 border-black' : 'border-gray-300'}`} onClick={() => handleDesignOptionChange('radius', 'small')}>
                            {!userSettings.link_radius?.small && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}
                            <div className={`${!userSettings.link_radius?.small ? 'opacity-50' : ''} rounded`}> {/* ✅ Ring class removed */}
                                <div className={`${designOptions.radius === 'small' ? 'bg-black' : 'bg-gray-400'} h-8 w-full mb-2 rounded-sm`}></div>
                                <p className="text-center text-sm">Small</p>
                            </div>
                        </div>
                        {/* Medium */}
                        <div className={`relative border rounded-lg p-2 ${!userSettings.link_radius?.medium ? 'cursor-not-allowed' : 'cursor-pointer'} ${designOptions.radius === 'medium' ? 'border-2 border-black' : 'border-gray-300'}`} onClick={() => handleDesignOptionChange('radius', 'medium')}>
                            {!userSettings.link_radius?.medium && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}
                            <div className={`${!userSettings.link_radius?.medium ? 'opacity-50' : ''} rounded`}> {/* ✅ Ring class removed */}
                                <div className={`${designOptions.radius === 'medium' ? 'bg-black' : 'bg-gray-400'} h-8 w-full mb-2 rounded-md`}></div>
                                <p className="text-center text-sm">Medium</p>
                            </div>
                        </div>
                        {/* Full */}
                        <div className={`relative border rounded-lg p-2 ${!userSettings.link_radius?.full ? 'cursor-not-allowed' : 'cursor-pointer'} ${designOptions.radius === 'full' ? 'border-2 border-black' : 'border-gray-300'}`} onClick={() => handleDesignOptionChange('radius', 'full')}>
                            {!userSettings.link_radius?.full && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}
                            <div className={`${!userSettings.link_radius?.full ? 'opacity-50' : ''} rounded`}> {/* ✅ Ring class removed */}
                                <div className={`${designOptions.radius === 'full' ? 'bg-black' : 'bg-gray-400'} h-8 w-full mb-2 rounded-full`}></div>
                                <p className="text-center text-sm">Full</p>
                            </div>
                        </div>
                    </div>
                    <h2 className="text-xl font-bold mb-4">Font</h2>
                    <div className="relative mb-10" ref={fontDropdownRef}>
                        <div
                            role="button"
                            tabIndex={0}
                            aria-haspopup="listbox"
                            aria-expanded={fontDropdownOpen}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-[#71717A] bg-[#F4F4F5] rounded-xl cursor-pointer flex items-center justify-between"
                            onClick={() => setFontDropdownOpen((s) => !s)}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFontDropdownOpen((s) => !s); } }}
                        >
                            <span className="text-sm" style={{ fontFamily: designOptions.font}}>{designOptions.font}</span>
                            <svg className={`w-4 h-4 transform ${fontDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </div>

                        {fontDropdownOpen && (
                            <div className="absolute bottom-full left-0 mt-1 w-full bg-white border-[#E4E4E7] rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                                {fonts.map((font) => (
                                    <div
                                        key={font}
                                        role="option"
                                        aria-selected={designOptions.font === font}
                                        onClick={() => { handleDesignOptionChange('font', font); setFontDropdownOpen(false); }}
                                        className={`px-3 py-2 hover:bg-[#E4E4E7] text-sm ${designOptions.font === font ? 'bg-[#F4F4F5] font-medium' : ''}`}
                                        style={{ fontFamily: font }}
                                    >
                                        {font}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Only render for sa wall */}
            {contentType === "sawall" && (
                <div className="w-full max-w-4xl  p-4 font-sans">
                    <h2 className="text-xl font-bold mb-4">Layouts</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                        {SA_WALL_LAYOUTS.map(({ key, label }) => {
                            const isAllowed = userSettings.sawall_Layout?.[key] || false;
                            return (
                                <div
                                    key={key}
                                    className={`relative border rounded-[12px] transition-all flex flex-col items-center justify-center p-2 h-28 ${saWallLayout === key ? "border-2 border-black bg-gray-100" : "border-gray-300 bg-white"} ${!isAllowed ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                                    onClick={() => handleSaWallLayoutChange(key)}
                                >
                                    {/* Pro Badge is a direct child and will NOT fade */}
                                    {!isAllowed && <div className="absolute top-1 right-1 z-10"><ProBadge /></div>}

                                    {/* ✅ This new div wraps the content and gets the opacity */}
                                    <div className={`flex flex-col items-center justify-center gap-2 h-full ${!isAllowed ? 'opacity-50' : ''}`}>
                                        <div className="flex items-center justify-center" style={{ width: 48, height: 48, borderRadius: 12, background: saWallLayout === key ? "#000" : "#9CA3AF", flexShrink: 0 }}>
                                            {key === "solid" && (<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 10.0218C2.5 14.3104 5.72261 17.8442 9.87232 18.322C10.4847 18.3925 11.0782 18.1314 11.514 17.6945C12.0586 17.1485 12.0586 16.2633 11.514 15.7174C11.0782 15.2804 10.7229 14.6285 11.0516 14.1058C12.3655 12.0161 19.1667 16.8151 19.1667 10.0218C19.1667 5.40745 15.4357 1.66675 10.8333 1.66675C6.23096 1.66675 2.5 5.40745 2.5 10.0218Z" stroke="white" strokeWidth="1.5" /><circle cx="15.4141" cy="9.58325" r="0.75" fill="white" stroke="white" /><circle cx="6.25" cy="9.58325" r="0.75" fill="white" stroke="white" /><path d="M8.82031 5.08325C9.31851 5.08325 9.6543 6.07895 9.6543 6.49316C9.6543 6.90738 9.31851 6.58325 8.82031 6.58325C8.49008 6.58325 8.1543 6.90738 8.1543 6.49316C8.1543 6.07895 8.49008 5.74316 8.82031 5.08325Z" fill="white" stroke="white" /><path d="M12.9141 5.08325C13.3283 5.08325 13.6641 5.41904 13.6641 5.83325C13.6641 6.90738 13.3283 6.58325 12.9141 6.58325C12.4998 6.58325 12.1641 6.24747 12.1641 5.83325C12.1641 5.41904 12.4998 5.08325 12.9141 5.08325Z" fill="white" stroke="white" /></svg>)}
                                            {key === "gradient" && (<svg width="20" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M11.2752 8.88889H13.4974V11.1111H11.2752V8.88889ZM17.9418 20C19.1641 20 20.1641 19 20.1641 17.7778V2.22222C20.1641 1 19.1641 0 17.9418 0H2.38628C1.16406 0 0.164062 1 0.164062 2.22222V17.7778C0.164062 19 1.16406 20 2.38628 20H17.9418ZM6.83073 16.6667H4.60851V14.4444H6.83073V16.6667ZM11.2752 16.6667H9.05295V14.4444H11.2752V16.6667ZM15.7196 16.6667H13.4974V14.4444H15.7196V16.6667ZM2.38628 11.1111H4.60851V8.88889H2.38628V2.22222H17.9418V8.88889H15.7196V11.1111H17.9418V13.3333H15.7196V11.1111H13.4974V13.3333H11.2752V11.1111H9.05295V13.3333H6.83073V11.1111H4.60851V13.3333H2.38628V11.1111ZM4.60851 6.66667H6.83073V8.88889H4.60851V6.66667ZM13.4974 6.66667H15.7196V8.88889H13.4974V6.66667ZM9.05295 6.66667H11.2752V8.88889H9.05295V6.66667ZM6.83073 8.88889H9.05295V11.1111H6.83073V8.88889Z" fill="white" /></svg>)}
                                            {key === "image" && (<svg width="20" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.00004 15.0001C3 14.9462 3 14.8908 3 14.8335V5.16683C3 4.23341 3 3.76635 3.18166 3.40983C3.34144 3.09623 3.59623 2.84144 3.90983 2.68166C4.26635 2.5 4.73341 2.5 5.66683 2.5H15.3335C16.2669 2.5 16.7334 2.5 17.0899 2.68166C17.4035 2.84144 17.6587 3.09623 17.8185 3.40983C18 3.766 18 4.23249 18 5.16409V14.8359C18 15.2401 18 15.5566 17.9852 15.8145M3.00004 15.0001C3.00068 15.8237 3.01114 16.2548 3.18166 16.5895C3.34144 16.9031 3.59623 17.1587 3.90983 17.3185C4.266 17.5 4.73249 17.5 5.66409 17.5H15.3363C16.2679 17.5 16.7337 17.5 17.0899 17.3185C17.4035 17.1587 17.6587 16.9031 17.8185 16.5895C17.9213 16.3879 17.9658 16.1511 17.9852 15.8145M3.00004 15.0001L6.97331 10.3646L6.97449 10.3633C7.32689 9.95216 7.50338 9.74625 7.71273 9.67204C7.89662 9.60684 8.09739 9.60836 8.28035 9.67611C8.48886 9.7533 8.66255 9.96156 9.00993 10.3784L11.2359 13.0496C11.5575 13.4355 11.7192 13.6295 11.9155 13.7074C12.0887 13.7761 12.2797 13.7838 12.4584 13.7311C12.6618 13.6711 12.8409 13.492 13.199 13.134L13.6132 12.7197C13.9778 12.3551 14.1601 12.173 14.3664 12.1134C14.5476 12.0611 14.7414 12.0724 14.9157 12.1444C15.1142 12.2263 15.2752 12.427 15.5972 12.8296L17.9852 15.8145M17.9852 15.8145L18 15.833M13 7.5C12.5398 7.5 12.1667 7.1269 12.1667 6.66667C12.1667 6.20643 12.5398 5.83333 13 5.83333C13.4602 5.83333 13.8333 6.20643 13.8333 6.66667C13.8333 7.1269 13.4602 7.5 13 7.5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>)}
                                            {key === "board" && (<svg width="20" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="1.5" width="17" height="17" stroke="white" strokeWidth="3" /></svg>)}
                                        </div>
                                        <span className={`text-base ${saWallLayout === key ? "font-bold" : "text-gray-500"}`}>{label}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    {saWallLayout === "solid" && userSettings.sawall_Layout?.[saWallLayout] && (
                        <div className="mb-6">
                            <ColorInput value={solidColor} onChange={handleSolidColorChange} label="Background Color" />
                        </div>
                    )}

                    {/* Stroked */}
                    {saWallLayout === "stroked" && userSettings.sawall_Layout?.[saWallLayout] && (
                        <div className="mb-6">
                            <ColorInput value={strokeColor} onChange={handleStrokeColorChange} label="Stroke Color" />
                        </div>
                    )}

                    {/* Gradient */}
                    {saWallLayout === "gradient" && userSettings.sawall_Layout?.[saWallLayout] && (
                        <div className="mb-6">
                            <div className="flex gap-2 mb-4">
                                {GRADIENT_TYPES.map((type) => (
                                    <button
                                        key={type}
                                        className={`flex-1 py-2 px-4 rounded-lg border text-sm font-medium ${gradientType === type ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-white hover:bg-gray-50"
                                            }`}
                                        onClick={() => handleGradientTypeChange(type)}
                                    >
                                        {type.charAt(0).toUpperCase() + type.slice(1)}
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-4 mb-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        checked={gradientCount === 2}
                                        onChange={() => handleGradientCountChange(2)}
                                        className="w-4 h-4 text-blue-500"
                                    />
                                    <span className="text-sm font-medium">2 Color Gradient</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        checked={gradientCount === 3}
                                        onChange={() => handleGradientCountChange(3)}
                                        className="w-4 h-4 text-blue-500"
                                    />
                                    <span className="text-sm font-medium">3 Color Gradient</span>
                                </label>
                            </div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm min-w-[90px]">Background</span>
                                <div className="flex gap-[10px]">
                                    {[...Array(gradientCount)].map((_, idx) => (
                                        <div
                                            key={idx}
                                            style={{
                                                width: 40,
                                                height: 40,
                                                borderRadius: 12,
                                                border: '1px solid #ABABAB',
                                                padding: 4,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                background: '#fff',
                                            }}
                                        >
                                            <input
                                                type="color"
                                                value={gradientColors[idx]}
                                                onChange={e => handleGradientColorChange(idx, e.target.value)}
                                                style={{
                                                    width: 32,
                                                    height: 32,
                                                    borderRadius: 8,
                                                    border: '1px solid #ABABAB',
                                                    background: 'transparent',
                                                    cursor: 'pointer',
                                                    padding: 0,
                                                    display: 'block',
                                                }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Image */}
                    {saWallLayout === "image" && userSettings.sawall_Layout?.[saWallLayout] && (
                        <div className="mb-6">
                            <button
                                className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                                onClick={() => setShowBannerModal(true)}
                            >
                                {imageUrl ? "Change Photo" : "Upload Photo"}
                            </button>
                            {imageUrl && (
                                <div className="mt-4">
                                    <img src={imageUrl} alt="Background" className="w-full h-32 object-cover rounded-lg border" />
                                </div>
                            )}
                            {showBannerModal && (
                                <ImageUpload
                                    onClose={() => setShowBannerModal(false)}
                                    onImagesUploaded={handleImageUpload}
                                    libraryImages={libraryImages}
                                    setLibraryImages={setLibraryImages}
                                    targetType="component"
                                    targetId={component_id}
                                    fetchCollections={fetchCollections}  
                                />
                            )}
                        </div>
                    )}



                    {/* Paper */}
                    {/* {saWallLayout === "paper"&&userSettings.sawall_Layout?.[saWallLayout] && (
                        <div className="mb-6 text-gray-500 text-sm">No options for Paper layout.</div>
                    )} */}

                    {/* Board */}
                    {saWallLayout === "board" && userSettings.sawall_Layout?.[saWallLayout] && (
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm min-w-[90px]">Frame Color</span>
                                <div
                                    style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 12,
                                        border: '1px solid #ABABAB',
                                        padding: 4,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: '#fff',
                                    }}
                                >
                                    <input
                                        type="color"
                                        value={boardFrameColor}
                                        onChange={e => handleBoardFrameColorChange(e.target.value)}
                                        style={{
                                            width: 32,
                                            height: 32,
                                            borderRadius: 8,
                                            border: '1px solid #ABABAB',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            padding: 0,
                                            display: 'block',
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm min-w-[90px]">Board Color</span>
                                <div
                                    style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 12,
                                        border: '1px solid #ABABAB',
                                        padding: 4,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: '#fff',
                                    }}
                                >
                                    <input
                                        type="color"
                                        value={boardColor}
                                        onChange={e => handleBoardColorChange(e.target.value)}
                                        style={{
                                            width: 32,
                                            height: 32,
                                            borderRadius: 8,
                                            border: '1px solid #ABABAB',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            padding: 0,
                                            display: 'block',
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description={upgradeDescription}
            />
            <CropModal
                isOpen={showCropModal}
                imageSrc={imgSrc || ''}
                aspectRatio={layoutOptions.aspectRatio || '16:9'}
                onClose={() => setShowCropModal(false)}
                onCropComplete={handleCropComplete}
            />

            {/* Upload Progress Modal */}
            {showUploadProgress && uploadingItems.length > 0 && (
                <UploadProgressModal
                    items={uploadingItems}
                    onClose={() => {
                        setShowUploadProgress(false);
                        setUploadingItems([]);
                        setIsMinimized(false);
                    }}
                    isMinimized={isMinimized}
                    setIsMinimized={setIsMinimized}
                />
            )}
        </div>
    );
}

const defaultLayoutOptions = {
    classic: { textAlignment: 'left', textColor: '#000000', cardColor: '#ffffff' },
    'image-grid': { textAlignment: 'left', filter: 'crossed', aspectRatio: 'natural' },
    cards: { textAlignment: 'left', cardType: 'bordered', cardOrientation: 'horizontal' },
    carousel: { textAlignment: 'left', cardType: 'borderless' },
    image: { textAlignment: 'left', filter: 'crossed', aspectRatio: 'natural' },
};