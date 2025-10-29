import { useEffect, useState } from "react";
import { Bell, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { useProfile } from "../../contexts/ProfileContext";
import { useNavigate, useLocation  } from "react-router-dom";
import { templateAPI } from "../../services/template";
import showToast from '../../utils/showToast.js'
import { ensureHttpsUrl } from "../common/urlHelpers.jsx";


export default function TemplateSection() {
    console.log("Came to Template Selection");
    const { profile } = useProfile();
    const navigate = useNavigate();
    const location = useLocation(); 
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [showPricingSelector, setShowPricingSelector] = useState(false);
    const [showError, setShowError] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [currentTemplateIndex, setCurrentTemplateIndex] = useState(0);

    const [templateDesigns, setTemplateDesigns] = useState([]);
    const [templates, setTemplates] = useState([]);

    const [loading, setLoading] = useState(true); 
    const [hasError, setHasError] = useState(false);

    const [designprops, setdesignprops] = useState({})

useEffect(() => {
    if(!profile) return;

  const getTemplates = async () => {
    
    setLoading(true);
    setTemplateDesigns([]);
    setTemplates([]);
    setSelectedTemplate(null);
    setCurrentTemplateIndex(0);

    try {
        const res = await templateAPI.getSuggestions();
        console.log("templatesres", res);
        if (res.success && res.data.success) {
            setTemplateDesigns(res.data.templates);
            // Map backend templates to frontend format
            try {
                const mappedTemplates = res?.data?.templates?.map(template => {
                    const design = template?.design_json ? template?.design_json?.design : template?.design;
                    const design_props = design ? getDesignProps(design) : {};
                    const bgVar = design_props ? getOuterBackgroundStyle(design_props) : {};
                    const sourceComponents = template?.design_json?.components || template?.components || [];

                    return {
                        id: template?.suggested_design_id,
                        category: template?.design_json?.description?.split(" ")[0] || "General",
                        backgroundImage: design?.appearance?.background_image_url || "/assets/Backgrounds.svg",
                        profileName: profile?.profileName || "Title",
                        profileTitle: template?.design_json?.components?.[0]?.props?.description || template?.name,
                        profileImage: profile?.profileImage || profile?.avatar,
                        sections: sourceComponents
                        ?.filter(comp => comp?.props?.title || comp?.props?.videoTitle)
                        ?.map(comp => comp?.props?.title || comp?.props?.videoTitle) || [],
                        design,
                        template_name: template?.name,
                        description: template?.description,
                        outerBgStyle: bgVar
                    };
                }); 
                setTemplates(mappedTemplates || []);
                setHasError(false);
            } catch (error) {
                console.error("Error mapping templates:", error);
                setHasError(true);
                setTemplates([]);
            }
        }
    } catch (error) {
      console.error("Error fetching templates:", error);
    } finally {
      setLoading(false);
    }
  };

  getTemplates();
}, [profile, location.pathname, location.state]);

console.log("templatesafter", templates);

const SkeletonCard = () => (
    <div className="h-[450px] w-[250px] rounded-lg bg-gray-300 animate-pulse shadow-md">
    </div>
)


const getDesignProps = (designConfig) => {
        if (!designConfig){ return { bgProps: null, headerTextIcons: null, svgColor: null, }};

        const { appearance, page_props, desktop_background } = designConfig;
        const backgroundType = appearance?.background;

        console.log("Hello how are you", designConfig)

        let bgProps = null;

        if (backgroundType === "solid") {
            bgProps = {
            type: "solid",
            color: page_props?.background,
            };
        }

        if (backgroundType === "gradient") {
            bgProps = {
            type: "gradient",
            colors: page_props?.background,
            gradientType: page_props?.gradient_type || "linear",
            };
        }

        if (backgroundType === "dualColor") {
            bgProps = {
            type: "dual",
            colors: page_props?.background,
            gradientType: page_props?.gradient_type || "linear",
            };
        }

        if (backgroundType === "image") {
            bgProps = {
            type: "image",
            imageUrl: appearance?.background_image_url || designConfig?.background_source_url || "",
            };
        }

        if (backgroundType === "video") {
            bgProps = {
            type: "video",
            videoUrl: appearance?.background_video_url || designConfig?.background_mediaUrl || "",
            thumbnail: appearance?.background_thumbnail || "",
            };
        }

        if (backgroundType === "animation") {
            bgProps = {
            type: "animation",
            animationType: page_props?.animation,
            backgroundColor: page_props?.background,
            };
        }

        function getContrastColor(hex) {
            // Remove hash if present
            hex = hex.replace("#", "");

            // Convert shorthand form (#fff) to full form (#ffffff)
            if (hex.length === 3) {
                hex = hex.split("").map(c => c + c).join("");
            }

            // Convert to RGB
            const r = parseInt(hex.substr(0, 2), 16);
            const g = parseInt(hex.substr(2, 2), 16);
            const b = parseInt(hex.substr(4, 2), 16);

            // Calculate luminance
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

            // Return black or white based on luminance threshold
            return luminance > 0.5 ? "#000000" : "#ffffff";
        }

        const headerTextIconsClr = page_props ? page_props["header-text-icons"] : undefined;
        const socialIconsSVGColor = headerTextIconsClr ? getContrastColor(headerTextIconsClr) : undefined;

        return {
            bgProps,
            headerTextIcons: headerTextIconsClr || "black",
            svgColor: socialIconsSVGColor || "white",
        };
  };

  const getOuterBackgroundStyle = (designProps) => {
    if (!designProps?.bgProps) return {};
    if (designProps?.bgProps?.type === "video") return {};
    switch (designProps?.bgProps?.type) {
      case "solid":
        return { backgroundColor: designProps?.bgProps?.color[0] };
      case "gradient": {
        if (designProps?.bgProps.gradientType === "radial") {
          return {
            backgroundImage: `radial-gradient(circle at center, ${designProps?.bgProps?.colors.join(", ")})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "110% 110%", // make it larger than box
            backgroundPosition: "center",
          };
        }
        if (designProps?.bgProps?.gradientType === "diagonal") {
          return {
            backgroundImage: `linear-gradient(45deg, ${designProps?.bgProps?.colors.join(", ")})`, // 45° diagonal
          };
        }
        return {
          backgroundImage: `linear-gradient(${designProps?.bgProps?.colors.join(", ")})`,
        };
      }
      case "dual":
        return {
          backgroundImage: `linear-gradient(${designProps?.bgProps?.colors.join(", ")})`,
        };
      case "image":
        return {
          backgroundImage: `url(${designProps?.bgProps?.imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        };
      default:
        return {};
    }
  };

    // Fixed social icons with direct links to platforms
    const socialIcons = [
        {
            name: "Facebook",
            src: "/assets/Icons/Facebookicon.svg",
            url: "https://www.facebook.com",
        },
        {
            name: "Instagram",
            src: "/assets/Icons/Instagramicon.svg",
            url: "https://www.instagram.com",
        },
        {
            name: "Twitch",
            src: "/assets/Icons/Twitchiconn.svg",
            url: "https://www.twitch.tv",
        },
        {
            name: "YouTube",
            src: "/assets/Icons/Youtubeicon.svg",
            url: "https://www.youtube.com",
        },
    ];
        
    console.log("templatesgot", templates);

    const handleTemplateSelect = (templateId) => {
        setSelectedTemplate(templateId);
    };

    const goToPrevious = () => {
        setCurrentTemplateIndex((prev) =>
            prev === 0 ? templates.length - 1 : prev - 1
        );
    };

    const goToNext = () => {
        setCurrentTemplateIndex((prev) =>
            prev === templates.length - 1 ? 0 : prev + 1
        );
    };
    console.log(
        "Is processing and showPricingSelector",
        isProcessing,
        showPricingSelector
    );
    const handleNext = async () => {
    if (!selectedTemplate) {
        setShowError(true);
        setTimeout(() => setShowError(false), 3000);
        return;
    }
    if (isProcessing) {
        return;
    }
    setIsProcessing(true);
    setShowError(false);

    try {
        const res = await templateAPI.applyTemplate(selectedTemplate);
        if (res.success) {
            navigate('/Home', { state: { fromTemplateSelection: true } });
        } else {
            showToast({
                title: "Error",
                description: "Could not apply the selected template. Please try again.",
                color: "danger"
            });
        }
    } catch (error) {
        console.error("Navigation error:", error);
        setShowError(true);
        setTimeout(() => setShowError(false), 3000);
    } finally {
        // No need for a timeout here, as we are navigating away on success.
        // Let the loading state persist until navigation happens or an error is shown.
        setIsProcessing(false);
    }
}; 

const handleSkip = () => {
    navigate('/Home', { state: { fromTemplateSelection: true } });
} 

    if (isProcessing) {
        console.log("Inside if of isProcessing", isProcessing);
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-xl font-semibold mb-4">
                        Processing...
                    </h2>
                </div>
            </div>
        );
    }

    if (showPricingSelector) {
        console.log("Inside if of showPricingSelector", showPricingSelector);
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">
                        SignupPricingSelector Component
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Your pricing selector component will be rendered here
                    </p>
                    <button
                        onClick={() => setShowPricingSelector(false)}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Back to Templates
                    </button>
                </div>
            </div>
        );
    }

    // Add this check right before the existing if (isProcessing) check
    // if (loading) {
    // return (
    //     <div className="min-h-screen flex items-center justify-center">
    //     <div className="text-center">
    //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
    //         <h2 className="text-xl font-semibold mb-4">Loading Templates...</h2>
    //     </div>
    //     </div>
    // );
    // }

    return (
        <div className="min-h-screen">
            {/* Main Content */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-16 pt-8 sm:pt-16 pb-12">
                {/* Page Title */}
                <div className="relative flex flex-col sm:flex-row items-center justify-center w-full mb-4 sm:mb-10 gap-3">
                    {/* Centered text */}
                    <div className="flex flex-col items-center">
                        <h1 className="p-0 text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                        Choose Your Template
                        </h1>
                        <p className="text-gray-600 text-sm sm:text-base p-0">
                        Select a template that matches your style
                        </p>
                    </div>

                    {/* Skip button on right */}
                    <button
                        className="sm:ml-10 text-sm sm:text-base text-[#605BFF] font-medium"
                        onClick={handleSkip} // <-- your skip handler
                    >
                        Skip
                    </button>
                </div>


                {/* Templates Container - Arrow navigation on mobile, grid on larger screens */}
                <div className="flex justify-center mb-8 sm:mb-12">
                    {/* Mobile: Arrow navigation */}
                    <div className="sm:hidden w-full">
                        <div className="relative flex items-center justify-center">
                            {/* Left Arrow */}
                            <button
                                onClick={goToPrevious}
                                className="absolute left-4 z-10 bg-white/80 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 hover:scale-110"
                            >
                                <ChevronLeft
                                    size={24}
                                    className="text-gray-700"
                                />
                            </button>

                            {/* Template Display */}
                            <div className="flex justify-center items-center p-8">
                                {loading ? ( 
                                    <SkeletonCard />
                                ) : templates.length > 0 ? (
                                    <div
                                        className={`group relative cursor-pointer transition-all duration-300 ${
                                            selectedTemplate ===
                                            templates[currentTemplateIndex]?.id
                                                ? "transform scale-105 shadow-2xl"
                                                : "hover:transform hover:scale-102 hover:shadow-lg"
                                        }`}
                                        onClick={() =>
                                            handleTemplateSelect(
                                                templates[currentTemplateIndex].id
                                            )
                                        }
                                        // style={}
                                    >
                                        {selectedTemplate ===
                                            templates[currentTemplateIndex]?.id && (
                                            <div className="absolute -top-2 -right-2 z-20 bg-green-500 text-white rounded-full w-7 h-7 flex items-center justify-center shadow-lg border-2 border-white">
                                                <svg
                                                    className="w-4 h-4"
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

                                        <div
                                            className={`h-[450px] w-[250px] rounded-lg overflow-hidden shadow-md relative ${
                                                selectedTemplate ===
                                                templates[currentTemplateIndex]?.id
                                                    ? "ring-4 ring-green-400 ring-opacity-60"
                                                    : ""
                                            }`}
                                            style={
                                                templates[currentTemplateIndex]?.outerBgStyle
                                                // getOuterBackgroundStyle(() => getDesignProps(templates[currentTemplateIndex]?.design))
                                            }
                                        >
                                            <div className="h-full w-full mx-auto relative flex flex-col items-center justify-start pt-12 pb-6 px-6 z-10">
                                                {/* Top Actions */}
                                                <div className="absolute top-3 left-0 right-0 flex justify-between px-3">
                                                    <button className="bg-black bg-opacity-50 text-white rounded-full p-1.5 flex items-center transition-all duration-300 hover:bg-opacity-70">
                                                        <Bell size={12} />
                                                        <span className="ml-1 text-xs">
                                                            Subscribe
                                                        </span>
                                                    </button>
                                                    <button className="bg-black bg-opacity-50 text-white rounded-full p-1.5 transition-all duration-300 hover:bg-opacity-70">
                                                        <Share2 size={12} />
                                                    </button>
                                                </div>

                                                {/* Profile */}
                                                <div className="flex flex-col items-center mb-6">
                                                    <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden mb-3">
                                                        {templates[
                                                            currentTemplateIndex
                                                        ]?.profileImage ? (
                                                            <img
                                                                src={
                                                                    templates[
                                                                        currentTemplateIndex
                                                                    ]?.profileImage
                                                                }
                                                                alt="Profile"
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                                                                <svg
                                                                    width="32"
                                                                    height="32"
                                                                    viewBox="0 0 60 60"
                                                                    fill="white"
                                                                >
                                                                    <circle
                                                                        cx="30"
                                                                        cy="20"
                                                                        r="16"
                                                                        fill="currentColor"
                                                                    />
                                                                    <path
                                                                        d="M10 60 Q10 42.5 30 42.5 Q50 42.5 50 60 L10 60 Z"
                                                                        fill="currentColor"
                                                                    />
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <h3 className="text-white text-sm font-semibold text-center">
                                                        {
                                                            templates[
                                                                currentTemplateIndex
                                                            ]?.profileName
                                                        }
                                                    </h3>
                                                    <p className="text-white text-xs opacity-90 text-center px-2">
                                                        {
                                                            templates[
                                                                currentTemplateIndex
                                                            ]?.profileTitle
                                                        }
                                                    </p>
                                                </div>

                                                {/* Fixed Social Media Icons */}
                                                <div className="flex space-x-3 mb-6">
                                                    {socialIcons.map(
                                                        (icon, index) => (
                                                            <a
                                                                key={index}
                                                                href={ensureHttpsUrl(icon.url)}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="hover:opacity-75 hover:scale-110 transition-all duration-200"
                                                                onClick={(e) =>
                                                                    e.stopPropagation()
                                                                }
                                                            >
                                                                <img
                                                                    src={icon.src}
                                                                    alt={icon.name}
                                                                    className="w-5 h-5 object-contain"
                                                                    onError={(
                                                                        e
                                                                    ) => {
                                                                        e.target.style.display =
                                                                            "none";
                                                                        const fallback =
                                                                            document.createElement(
                                                                                "div"
                                                                            );
                                                                        fallback.className =
                                                                            "w-5 h-5 rounded-full bg-white bg-opacity-70 flex items-center justify-center text-xs font-bold text-gray-700";
                                                                        fallback.textContent =
                                                                            icon.name.charAt(
                                                                                0
                                                                            );
                                                                        e.target.parentNode.appendChild(
                                                                            fallback
                                                                        );
                                                                    }}
                                                                />
                                                            </a>
                                                        )
                                                    )}
                                                </div>

                                                {/* Action Buttons */}
                                                <div className="flex space-x-2 mb-6">
                                                    <button className="bg-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:scale-105 transform">
                                                        Links
                                                    </button>
                                                    <button className="bg-white bg-opacity-20 text-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:bg-opacity-40 transform hover:scale-105">
                                                        Shop
                                                    </button>
                                                    <button className="bg-white bg-opacity-20 text-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:bg-opacity-40 transform hover:scale-105">
                                                        Pix
                                                    </button>
                                                </div>

                                                {/* Links */}
                                                <div className="w-full space-y-2.5 mb-6 flex-1 flex flex-col justify-center">
                                                    {templates[
                                                        currentTemplateIndex
                                                    ]?.sections?.map(
                                                        (section, idx) => (
                                                            <div
                                                                key={idx}
                                                                className="bg-white rounded-md py-3 text-center text-gray-800 text-xs font-medium transition-all duration-300 hover:shadow-md cursor-pointer"
                                                            >
                                                                {section}
                                                            </div>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ): (
                                    <p className="text-gray-500">No templates found</p>
                                )} 
                            </div>

                            {/* Right Arrow */}
                            <button
                                onClick={goToNext}
                                className="absolute right-4 z-10 bg-white/80 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 hover:scale-110"
                            >
                                <ChevronRight
                                    size={24}
                                    className="text-gray-700"
                                />
                            </button>
                        </div>

                        {/* Template Indicators */}
                        <div className="flex justify-center mt-4 space-x-2">
                            {templates?.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() =>
                                        setCurrentTemplateIndex(index)
                                    }
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                        index === currentTemplateIndex
                                            ? "bg-blue-600 w-6"
                                            : "bg-gray-300 hover:bg-gray-400"
                                    }`}
                                />
                            ))}
                        </div>

                        {/* Template Counter */}
                        <div className="text-center mt-2">
                            <span className="text-sm text-gray-500">
                                {currentTemplateIndex + 1} of {templates.length}
                            </span>
                        </div>
                    </div>

                    {/* Desktop: Grid layout */}
                    <div className="hidden sm:block">
                        {loading ? (
    // Show multiple skeletons for grid
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
      {Array.from({ length: 6 }).map((_, idx) => (
        <SkeletonCard />
      ))}
    </div>
  ) : templates.length > 0 ?  (<div className="grid grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
                            {templates?.map((template) => (
                                <div
                                    key={template.id}
                                    className={`group relative cursor-pointer transition-all duration-300 ${
                                        selectedTemplate === template.id
                                            ? "transform scale-105 shadow-2xl"
                                            : "hover:transform hover:scale-102 hover:shadow-lg"
                                    }`}
                                    onClick={() =>
                                        handleTemplateSelect(template.id)
                                    }
                                >
                                    {selectedTemplate === template.id && (
                                        <div className="absolute -top-2 -right-2 z-20 bg-green-500 text-white rounded-full w-7 h-7 flex items-center justify-center shadow-lg border-2 border-white">
                                            <svg
                                                className="w-4 h-4"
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

                                    <div
                                        className={`h-[550px] w-full max-w-[280px] mx-auto rounded-lg overflow-hidden shadow-md relative ${
                                            selectedTemplate === template.id
                                                ? "ring-4 ring-green-400 ring-opacity-60"
                                                : ""
                                        }`}
                                        style={
                                            template?.outerBgStyle
                                        }
                                    >
                                        <div className="h-full w-full mx-auto relative flex flex-col items-center justify-start pt-12 pb-6 px-6 z-10">
                                            {/* Top Actions */}
                                            <div className="absolute top-3 left-0 right-0 flex justify-between px-3">
                                                <button className="bg-black bg-opacity-50 text-white rounded-full p-1.5 flex items-center transition-all duration-300 hover:bg-opacity-70">
                                                    <Bell size={14} />
                                                    <span className="ml-1 text-xs">
                                                        Subscribe
                                                    </span>
                                                </button>
                                                <button className="bg-black bg-opacity-50 text-white rounded-full p-1.5 transition-all duration-300 hover:bg-opacity-70">
                                                    <Share2 size={14} />
                                                </button>
                                            </div>

                                            {/* Profile */}
                                            <div className="flex flex-col items-center mb-6">
                                                <div className="w-20 h-20 rounded-full border-2 border-white overflow-hidden mb-3">
                                                    {template.profileImage ? (
                                                        <img
                                                            src={
                                                                template.profileImage
                                                            }
                                                            alt="Profile"
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                                                            <svg
                                                                width="40"
                                                                height="40"
                                                                viewBox="0 0 60 60"
                                                                fill="white"
                                                            >
                                                                <circle
                                                                    cx="30"
                                                                    cy="20"
                                                                    r="16"
                                                                    fill="currentColor"
                                                                />
                                                                <path
                                                                    d="M10 60 Q10 42.5 30 42.5 Q50 42.5 50 60 L10 60 Z"
                                                                    fill="currentColor"
                                                                />
                                                            </svg>
                                                        </div>
                                                    )}
                                                </div>
                                                <h3 className="text-white text-sm font-semibold text-center">
                                                    {template.profileName}
                                                </h3>
                                                <p className="text-white text-xs opacity-90 text-center px-2">
                                                    {template.profileTitle}
                                                </p>
                                            </div>

                                            {/* Fixed Social Media Icons */}
                                            <div className="flex space-x-3 mb-6">
                                                {socialIcons.map(
                                                    (icon, index) => (
                                                        <a
                                                            key={index}
                                                            href={ensureHttpsUrl(icon.url)}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="hover:opacity-75 hover:scale-110 transition-all duration-200"
                                                            onClick={(e) =>
                                                                e.stopPropagation()
                                                            }
                                                        >
                                                            <img
                                                                src={icon.src}
                                                                alt={icon.name}
                                                                className="w-5 h-5 object-contain"
                                                                onError={(
                                                                    e
                                                                ) => {
                                                                    e.target.style.display =
                                                                        "none";
                                                                    const fallback =
                                                                        document.createElement(
                                                                            "div"
                                                                        );
                                                                    fallback.className =
                                                                        "w-5 h-5 rounded-full bg-white bg-opacity-70 flex items-center justify-center text-xs font-bold text-gray-700";
                                                                    fallback.textContent =
                                                                        icon.name.charAt(
                                                                            0
                                                                        );
                                                                    e.target.parentNode.appendChild(
                                                                        fallback
                                                                    );
                                                                }}
                                                            />
                                                        </a>
                                                    )
                                                )}
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex space-x-2 mb-6">
                                                <button className="bg-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:scale-105 transform">
                                                    Home
                                                </button>
                                                {/* <button className="bg-white bg-opacity-20 text-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:bg-opacity-40 transform hover:scale-105">
                                                    Shop
                                                </button> */}
                                                <button className="bg-white bg-opacity-20 text-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:bg-opacity-40 transform hover:scale-105">
                                                    Pix
                                                </button>
                                            </div>

                                            {/* Links */}
                                            <div className="w-full space-y-2.5 mb-6 flex-1 flex flex-col justify-center">
                                                {template.sections.map(
                                                    (section, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="bg-white rounded-md py-3 text-center text-gray-800 text-xs font-medium transition-all duration-300 hover:shadow-md cursor-pointer"
                                                        >
                                                            {section}
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>) : (
    <p className="text-gray-500 text-center">No templates found</p>
  )}
                    </div>
                </div>

                {/* Action Button */}
                <div className="text-center px-4">
                    {showError && (
                        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg max-w-md mx-auto">
                            <p className="text-sm font-medium">
                                Please select a template to continue
                            </p>
                        </div>
                    )}

                    <button
                        onClick={handleNext}
                        disabled={!selectedTemplate || isProcessing}
                        className={`px-16 sm:px-20 py-4 sm:py-5 rounded-full font-semibold text-lg sm:text-xl shadow-lg transition-all duration-300 w-full sm:w-auto max-w-md ${
                            selectedTemplate && !isProcessing
                                ? "bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 transform cursor-pointer"
                                : "bg-gray-300 text-gray-500 cursor-not-allowed opacity-50"
                        }`}
                    >
                        {isProcessing ? "Processing..." : "Next"}
                    </button>

                    {!selectedTemplate && (
                        <p className="text-gray-500 text-sm mt-2">
                            Select a template above to continue
                        </p>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="py-4 sm:py-6">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-gray-600">
                    <p className="text-sm sm:text-base">
                        © 2025 SocialAddress. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}
