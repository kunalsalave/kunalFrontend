import React, { useState, useEffect, useRef, useCallback } from "react";
import { Copy, Bell, Share2, PlayCircle, Download } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import AlbumThumbnail from "../common/AlbumThumbnail";
import LinkCard from "../common/LinkCard";
import ImageCard from "../common/ImageCard";
import TiptapRenderer from "./TiptapRenderer";
import CarouselGroup from "./CarouselGroup";
import { SocialIcons } from "../common/SocialIcons";
import SAWallCard from "../common/SAWallCard";
import UrlBar from "./UrlBar";
import { Tabs, Tab, Card, CardBody, Switch } from "@heroui/react";
import UpgradeToPro from "../common/UpgradeToPro";
import ProBadge from "../common/ProBadge";
import {
    fetchWebpageData,
    setPageSettings,
} from "../../redux/actions/authActions";
import { editorApi } from "../../services/editor";
import TabsSection from "../common/TabsSection";
import SocialEmbed from "../common/SocialEmbed";
import { ensureHttpsUrl } from "../common/urlHelpers";
import { useDesign } from "../../contexts/DesignContext";
export default function MobilePreview({
    profileName,
    profileDescription,
    userProfile,
    collections = [],
    currentTab = "Pix",
    orderedItems = [],
    fetchContent,
    handleApiError,
    albums = [],
    selectedAlbumId,
    pageProps = {},
    activeCollectionId,
}) {
    const [stableSocialIcons, setStableSocialIcons] = useState([]);
    const [showCopyTooltip, setShowCopyTooltip] = useState(false);
    const [isLargeScreen, setIsLargeScreen] = useState(false);
    const [activeTab, setActiveTab] = useState(
        currentTab === "SA" ? "Home" : "Pix"
    );
    const [playingVideo, setPlayingVideo] = useState(null);
    const [albumLoading, setAlbumLoading] = useState(false);
    const [albumError, setAlbumError] = useState(null);
    const [showInfo, setShowInfo] = useState(null);
    const [carouselScroll, setCarouselScroll] = useState({});
    const [fbSdkLoaded, setFbSdkLoaded] = useState(false);
    const previewRef = useRef(null);
    const editorScrollRef = useRef(null);
    const [isCopied, setIsCopied] = useState(false);
    const [url, setUrl] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { profile_url, username, socialIcons, pageSettings, userSettings, webpageTitle, webpageDescription } =
        useSelector((state) => state.auth);
    const { designConfig } = useDesign();
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [upgradeDescription, setUpgradeDescription] = useState("");
    const profileImage = profile_url || "/assets/default-image.jpg";
    const displayUsername = username || userProfile?.name;
    const displayFullName = profileName || userProfile?.title;
    const headerTextColor = designConfig.page_props?.["header-text-icons"] || "#FFFFFF";
    const collectionRefs = useRef({});
    useEffect(() => {
        console.log("In useEffect for fetching webpage data");
        dispatch(fetchWebpageData(username));
    }, [dispatch]);

    const allItems = useRef(orderedItems).current;
    useEffect(() => {
        allItems
    }, [orderedItems]);

    console.log("designConfig in MobilePreview:", designConfig);

    useEffect(() => {
        // console.log("Triggered Click to scroll useEffect", {
        //     activeCollectionId,
        //     availableRefs: Object.keys(collectionRefs.current),
        //     targetRef: collectionRefs.current[activeCollectionId]
        // });

        if (activeCollectionId && collectionRefs.current[activeCollectionId]) {
            // console.log("Scrolling to Element:", activeCollectionId);
            collectionRefs.current[activeCollectionId].scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
        } else if (activeCollectionId) {
            console.warn("activeCollectionId provided but ref not found:");
        }
    }, [activeCollectionId]);


    // Initialize Facebook SDK
    useEffect(() => {
        if (window.FB) {
            setFbSdkLoaded(true);
            return;
        }

        window.fbAsyncInit = function () {
            window.FB.init({
                xfbml: true,
                version: "v20.0",
            });
            setFbSdkLoaded(true);
        };

        const script = document.createElement("script");
        script.src = "https://connect.facebook.net/en_US/sdk.js";
        script.async = true;
        script.defer = true;
        script.crossOrigin = "anonymous";
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    // Re-parse FB elements when collections or fbSdkLoaded changes
    useEffect(() => {
        if (fbSdkLoaded && window.FB) {
            window.FB.XFBML.parse();
        }
    }, [fbSdkLoaded, collections]);

    const getYouTubeVideoId = (url) => {
        if (!url) return null;
        const shortRegex = /youtube\.com\/shorts\/([^\?&]+)/i;
        const longRegex =
            /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
        const shortMatch = url.match(shortRegex);
        if (shortMatch) return shortMatch[1];
        const longMatch = url.match(longRegex);
        return longMatch ? longMatch[1] : null;
    };

    // Helper to render social icons and split into two rows when wrapping is needed
    const renderSocialIcons = (icons, containerClassName = '') => {
        if (!Array.isArray(icons) || icons.length === 0) return null;
        const enabled = icons.filter((i) => i.enabled);
        const n = enabled.length;
        if (n === 0) return null;

        // If we couldn't compute iconsPerRow or they fit in one line, render single row
        if (!iconsPerRow || n <= iconsPerRow) {
            return (
                <div className={`flex flex-wrap items-center gap-3 ${containerClassName}`}>
                    {enabled.map((icon, idx) => (
                        <span key={`single-${idx}`} className={idx === 0 ? 'social-icon-measure' : ''}>{renderSocialIcon(icon, idx)}</span>
                    ))}
                </div>
            );
        }

        // Need more than one line -> split into two rows as per pseudocode
        const firstCount = n % 2 === 0 ? n / 2 : Math.ceil(n / 2);
        const first = enabled.slice(0, firstCount);
        const second = enabled.slice(firstCount);

        return (
            <div className="w-full">
                <div className="flex justify-center gap-3 mb-1">{first.map((icon, idx) => <span key={`f-${idx}`} className={idx === 0 ? 'social-icon-measure' : ''}>{renderSocialIcon(icon, idx)}</span>)}</div>
                <div className="flex justify-center gap-3">{second.map((icon, idx) => <span key={`s-${idx}`}>{renderSocialIcon(icon, idx + firstCount)}</span>)}</div>
            </div>
        );
    };

    const getVimeoVideoId = (url) => {
        if (!url) return null;
        const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
        return match ? match[1] : null;
    };

    const getVimeoThumbnailUrl = (vimeoUrl) => {
        const videoId = getVimeoVideoId(vimeoUrl);
        return videoId ? `https://vumbnail.com/${videoId}.jpg` : "";
    };

    const isPexelsVideo = (url) => {
        return url?.includes("videos.pexels.com");
    };
    const handleHideLogoToggle = async () => {
        if (!userSettings?.hide_SA_icon) {
            setUpgradeDescription(
                "Hiding the SocialAddress logo is a Pro feature. Please upgrade your plan."
            );
            setShowUpgradeModal(true);
            return;
        }

        const newSettings = {
            ...pageSettings,
            HideSocialIcon: !pageSettings.HideSocialIcon,
        };
        try {
            const response = await editorApi.updateWebPage({
                page_settings: newSettings,
            });
            if (response.success) {
                dispatch(setPageSettings(newSettings));
            } else {
                console.error("Failed to update Hide Logo setting");
            }
        } catch (err) {
            console.error("Error updating Hide Logo setting:", err);
        }
    };
    const HideLogoToggle = () => (
        <div className="p-4 shrink-0">
            <div className="flex items-center justify-around">
                <div className="flex items-center">
                    <Switch
                        color="primary"
                        isSelected={pageSettings?.HideSocialIcon || false}
                        onValueChange={handleHideLogoToggle}
                    />
                    <span className="ml-3 text-sm font-medium text-gray-900/70">
                        Hide SocialAddress Logo
                    </span>
                </div>
                {!userSettings?.hide_SA_icon && <ProBadge />}
            </div>
        </div>
    );

    const getBackgroundStyle = () => {
        const { appearance, page_props } = designConfig;
        const backgroundType = appearance?.background || "solid";
        const backgroundColor = Array.isArray(page_props?.background)
            ? page_props.background[0]
            : page_props?.background || "#F4F4F5";
        const gradientType = page_props?.gradient_type || "linear";
        const colorCount = page_props?.color_count || 2;
        const background_media_url = designConfig.background_mediaUrl;

        const colors = Array.isArray(page_props?.background)
            ? page_props.background
            : Array(colorCount).fill(backgroundColor);

        switch (backgroundType) {
            case "solid":
                return { backgroundColor };
            case "gradient":
                switch (gradientType) {
                    case "linear":
                        return {
                            backgroundImage: `linear-gradient(to bottom, ${colors.join(", ")})`,
                        };
                    case "radial":
                        return {
                            backgroundImage: `radial-gradient(circle at center, ${colors.join(", ")})`,
                        };
                    case "diagonal":
                        return {
                            backgroundImage: `linear-gradient(45deg, ${colors.join(", ")})`,
                        };
                    default:
                        return { backgroundColor };
                }
            case "image": {
                const imageUrl =
                    appearance?.media_source === "uploaded"
                        ? background_media_url
                        : appearance?.background_image_url;
                return {
                    backgroundImage: imageUrl ? `url(${imageUrl})` : "none",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    backgroundColor: imageUrl ? "transparent" : backgroundColor,
                };
            }
            case "video":
                return { backgroundColor };
            case "animations":
            case "dual_color":
                return { backgroundColor };
            default:
                return { backgroundColor: "#F4F4F5" };
        }
    };

    const getBackgroundFilter = () => {
        const { page_props } = designConfig;
        const filter = page_props?.filter || "none";
        switch (filter) {
            case "light":
                return "brightness(1.25)";
            case "dark":
                return "brightness(0.75)";
            case "none":
            default:
                return "none";
        }
    };

    const getFadeColor = () => {
        const { appearance, page_props } = designConfig;
        const backgroundType = appearance?.background || "solid";
        const backgroundColor = Array.isArray(page_props?.background)
            ? page_props.background[0]
            : page_props?.background;
        const gradientType = page_props?.gradient_type || "linear";
        const colorCount = page_props?.color_count || 2;
        const background_media_url = designConfig.background_mediaUrl;

        const colors = Array.isArray(page_props?.background)
            ? page_props.background
            : Array(colorCount).fill(backgroundColor);

        switch (backgroundType) {
            case "solid":
                return { backgroundColor };
            // case "gradient":
            //     switch (gradientType) {
            //         case "linear":
            //             return {
            //                 backgroundImage: `linear-gradient(to bottom, ${colors.join(", ")})`,
            //             };
            //         case "radial":
            //             return {
            //                 backgroundImage: `radial-gradient(circle at center, ${colors.join(", ")})`,
            //             };
            //         case "diagonal":
            //             return {
            //                 backgroundImage: `linear-gradient(45deg, ${colors.join(", ")})`,
            //             };
            //         default:
            //             return { backgroundColor };
            //     }
            case "dual_color":
                return { backgroundColor };
            default:
                return { backgroundColor: "" };
        }
    }

    const bg = getFadeColor();
    console.log("bgpropsineditor", bg);

    const getCardStyle = () => {
        const { link_block, card_block, card_design } = designConfig;
        const radius = card_design?.radius

        return {
            borderRadius: radius,
            backgroundColor:
                link_block?.background || card_block?.background || "#FF6B6B",
            color: link_block?.text || card_block?.text || "#383333",
            border:
                card_design?.style === "stroked" ? "2px solid #E4E4E7" : "none",
            boxShadow:
                card_design?.style === "soft-shadow"
                    ? "0 4px 6px rgba(0,0,0,0.1)"
                    : card_design?.style === "hard-shadow"
                        ? "0 6px 12px rgba(0,0,0,0.2)"
                        : "none",
        };
    };

    const getButtonStyle = () => {
        const { button_design, card_block, page_props } = designConfig;
        return {
            background: card_block?.["button-background"] || "#00D4AA",
            color:
                card_block?.["button-text"] ||
                page_props?.["header-text-icons"] ||
                "#FFFFFF",
            borderRadius:
                button_design?.radius === "small"
                    ? "8px"
                    : button_design?.radius === "medium"
                        ? "16px"
                        : button_design?.radius === "full"
                            ? "9999px"
                            : "0px",
            boxShadow:
                button_design?.style === "soft-shadow"
                    ? "0 2px 4px rgba(0,0,0,0.1)"
                    : "none",
            border:
                button_design?.style === "stroked"
                    ? "2px solid #E4E4E7"
                    : "none",
            padding: "10px 20px",
            fontFamily: designConfig.text_props?.subtitles || "Montserrat",
        };
    };

    const getTextStyle = (type, isLink = false) => {
        const font =
            designConfig.text_props?.[type] ||
            (type === "titles" ? "Inter" : "Montserrat");
        const color = designConfig.link_block?.text ||
            designConfig.link_block?.text ||
            "#383333"
        return {
            fontFamily: font.charAt(0).toUpperCase() + font.slice(1),
            color,
        };
    };

    useEffect(() => {
        const checkScreenSize = () =>
            setIsLargeScreen(window.innerWidth >= 1280);
        checkScreenSize();
        window.addEventListener("resize", checkScreenSize);
        return () => window.removeEventListener("resize", checkScreenSize);
    }, []);

    // Social icons container measurement to decide splitting into two rows
    const socialIconsContainerRef = useRef(null);
    const [iconsPerRow, setIconsPerRow] = useState(null);

    const computeIconsPerRow = useCallback(() => {
        try {
            const container = socialIconsContainerRef.current;
            if (!container || !Array.isArray(socialIcons) || socialIcons.length === 0) {
                setIconsPerRow(null);
                return;
            }

            // Try to measure a single icon element (if present)
            const sample = container.querySelector('.social-icon-measure');
            let single = 40; // fallback width per icon (including gap)
            if (sample) {
                const rect = sample.getBoundingClientRect();
                single = Math.ceil(rect.width) + 8; // add small gap
            }

            const cw = container.getBoundingClientRect().width || container.offsetWidth;
            if (!cw || single <= 0) {
                setIconsPerRow(null);
                return;
            }

            const fit = Math.max(1, Math.floor(cw / single));
            setIconsPerRow(fit);
        } catch (err) {
            console.error('computeIconsPerRow error', err);
            setIconsPerRow(null);
        }
    }, [socialIcons]);

    useEffect(() => {
        computeIconsPerRow();
        window.addEventListener('resize', computeIconsPerRow);
        return () => window.removeEventListener('resize', computeIconsPerRow);
    }, [computeIconsPerRow]);

    useEffect(() => {
        if (previewRef.current && editorScrollRef.current) {
            const syncScroll = () => {
                if (editorScrollRef.current) {
                    previewRef.current.scrollTop =
                        editorScrollRef.current.scrollTop;
                }
            };
            editorScrollRef.current.addEventListener("scroll", syncScroll);
            return () =>
                editorScrollRef.current.removeEventListener(
                    "scroll",
                    syncScroll
                );
        }
    }, [currentTab]);

    const handleCopyUrl = () => {
        navigator.clipboard.writeText(`socialaddress.in/${displayUsername}`);
        setShowCopyTooltip(true);
        setTimeout(() => setShowCopyTooltip(false), 2000);
    };

    const handleVideoClick = (videoId) => {
        setPlayingVideo(videoId);
    };

    const renderSocialIcon = (icon, idx, isLightBackground = false) => {
        const iconStyle =
            designConfig.header_design?.["social-icon-style"] || "softShadow";
        const iconColor =
            designConfig.page_props?.["header-text-icons"] || "#FFFFFF";
        const isLightColor =
            /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(iconColor) &&
            parseInt(iconColor.slice(1), 16) > 0xffffff / 2;
        const circleColor = isLightColor ? "#000000" : "#FFFFFF";
        const baseClasses = "transition-all duration-200";
        const iconSize = 24;
        console.log("Rendering icon:", { icon, iconStyle, iconColor, circleColor });
        const safeUrl = ensureHttpsUrl(icon.url);
        switch (iconStyle) {
            case "stroked":
                return (
                    <a
                        key={idx}
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 flex justify-center items-center"
                    >
                        <div
                            className={`w-9 h-9 p-2 border-1 rounded-full flex items-center justify-center ${baseClasses} hover:scale-110`}
                            style={{
                                borderColor: iconColor,
                                backgroundColor: circleColor,
                            }}
                        >
                            <SocialIcons
                                type={icon.platform || icon.type}
                                color={iconColor}
                                size={iconSize}
                            />
                        </div>
                    </a>
                );
            case "softShadow":
                return (
                    <a
                        key={idx}
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 flex justify-center items-center"
                    >
                        <div
                            className={`w-9 h-9 p-[6px] flex items-center justify-center rounded-lg ${baseClasses} hover:scale-110 hover:shadow-xl`}
                        >
                            <SocialIcons
                                type={icon.platform || icon.type}
                                color={iconColor}
                                size={iconSize}
                            />
                        </div>
                    </a>
                );
            default:
                return (
                    <a
                        key={idx}
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 flex justify-center items-center"
                    >
                        <SocialIcons
                            type={icon.platform || icon.type}
                            color={iconColor}
                            size={iconSize}
                        />
                    </a>
                );
        }
    };

    // Pulse animation logic for active Pix item
    // Static border logic for active Pix item

    const [showBorder, setShowBorder] = useState(false);
    useEffect(() => {
        if (activeCollectionId) {
            setShowBorder(true);
            const timer = setTimeout(() => {
                setShowBorder(false);
            }, 3000);
            return () => clearTimeout(timer);
        } else {
            setShowBorder(false);
        }
    }, [activeCollectionId]);

    const renderPixContent = () => {
        // if (!pageSettings.showPixtab) {
        //   return <div className="text-gray-600 text-center text-sm">Pix tab is disabled</div>;
        // }
        const itemsToRender = orderedItems.filter((item) => item.is_visible);
        if (currentTab === "Album" && !itemsToRender.length) {
            return (
                <div className="text-gray-600 text-center text-sm">
                    No Album content available
                </div>
            );
        } else if (currentTab === "Pix" && !itemsToRender.length) {
            return (
                <div className="text-gray-600 text-center text-sm">
                    No Pix content available
                </div>
            );
        }
        const toPreviewLink = (driveUrl) => {
            const match = driveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
            if (match && match[1]) {
                return `https://drive.google.com/file/d/${match[1]}/preview`;
            }
            return null;
        };

        return (
            <div className="space-y-[8px]">
                {itemsToRender
                    .map((item, idx) => {
                        const itemId = item.contentId || item.id;
                        const isActive = activeCollectionId === itemId;
                        // Only show static border for active item
                        // console.log("Pix Item in MP:", item);
                        let borderClass = "";
                        if (isActive && showBorder) {
                            borderClass =
                                "ring-4 ring-[#605BFF] z-10 rounded-lg";
                        }
                        if (item.type === "album") {
                            const validThumbnails = item.thumbnail
                                ? item.thumbnail.filter(
                                    (url) => url && url.trim() !== ""
                                )
                                : [];
                            return (
                                <React.Fragment key={`album-${itemId}`}>
                                    <div
                                        className={`w-full rounded-lg flex flex-col bg-transparent ${borderClass}`}
                                        ref={(el) => {
                                            collectionRefs.current[itemId] = el;
                                        }}
                                    >
                                        <div className="relative w-full h-40 rounded-lg overflow-hidden flex items-center justify-center">
                                            <AlbumThumbnail
                                                bannerUrls={item.bannerImages.map(
                                                    (item2) => item2.url
                                                )}
                                                className="w-full h-full"
                                                imageClassName="rounded-lg"
                                                alt="Album thumbnail"
                                            />
                                        </div>
                                        <div className="w-full flex justify-start items-center px-2 py-2">
                                            {item.title && <div
                                                className="text-[13px] font-semibold w-1/2 truncate"
                                                style={{ color: headerTextColor }}
                                            >
                                                {item.title}
                                            </div>}
                                            {item.description && <div
                                                className="text-[13px] font-semibold w-1/2 truncate"
                                                style={{ color: headerTextColor }}
                                            >
                                                {item.description}
                                            </div>}


                                        </div>

                                    </div>
                                </React.Fragment>
                            );
                        }
                        // Helper function to get the Google Drive preview link



                        if (item.type === "image") {
                            return (
                                <React.Fragment key={`image-${itemId}`}>
                                    <div
                                        className={`relative ${borderClass}`}
                                        ref={(el) => {
                                            collectionRefs.current[itemId] = el;
                                        }}
                                    >
                                        {item.imageUrl?.includes('drive.google.com') ? (
                                            (() => {
                                                const previewUrl = toPreviewLink(item.imageUrl);
                                                return previewUrl ? (
                                                    <iframe
                                                        src={previewUrl}
                                                        title="Google Drive Preview"
                                                        width="100%"
                                                        height="100%" // Match the imageCard height
                                                        frameBorder="0"
                                                        scrolling="no"
                                                        allow="autoplay; encrypted-media"
                                                        allowTransparency="true"
                                                        className="w-full h-40 rounded-lg object-cover" // You can adjust this class to match your desired size
                                                        style={{ border: 'none', visibility: 'visible' }}
                                                        onError={() => console.error("Failed to load Google Drive preview iframe")}
                                                    />
                                                ) : (
                                                    <div className="text-xs text-center text-gray-500 p-4">Invalid Google Drive link.</div>
                                                );
                                            })()
                                        ) : (
                                            <img
                                                src={item.imageUrl}
                                                alt={item.title || "Image"}
                                                className="w-full h-40 object-cover rounded-full"
                                                style={{ borderRadius: "8px" }}
                                            />
                                        )}
                                    </div>
                                </React.Fragment>
                            );
                        }
                        if (item.type === "video") {
                            // Helper function (if not already defined)
                            const toPreviewLink = (driveUrl) => {
                                const match = driveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
                                if (match && match[1]) {
                                    return `https://drive.google.com/file/d/${match[1]}/preview`;
                                }
                                return null;
                            };

                            return (
                                <React.Fragment key={`video-${itemId}`}>
                                    <div
                                        className={`relative rounded-lg overflow-hidden ${borderClass}`}
                                        ref={(el) => {
                                            collectionRefs.current[itemId] = el;
                                        }}
                                    >
                                        {item.videoLink &&
                                            (item.videoLink.includes("youtube.com") ||
                                                item.videoLink.includes("youtu.be")) ? (
                                            <div className="w-full h-52 rounded-lg overflow-hidden">
                                                <iframe
                                                    src={`https://www.youtube.com/embed/${getYouTubeVideoId(item.videoLink)}`}
                                                    title={item.title || "YouTube video"}
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                    allowFullScreen
                                                    frameBorder="0"
                                                    className="w-full h-full"
                                                />
                                            </div>
                                        ) : item.videoLink && item.videoLink.includes("vimeo.com") ? (
                                            <div className="w-full h-52 rounded-lg overflow-hidden">
                                                <iframe
                                                    src={`https://player.vimeo.com/video/${getVimeoVideoId(item.videoLink)}`}
                                                    title={item.title || "Vimeo video"}
                                                    allow="autoplay; fullscreen; picture-in-picture"
                                                    allowFullScreen
                                                    frameBorder="0"
                                                    className="w-full h-full"
                                                />
                                            </div>
                                        ) : item.videoLink?.includes('drive.google.com') ? (
                                            <div className="w-full h-52 rounded-lg overflow-hidden">
                                                {(() => {
                                                    const previewUrl = toPreviewLink(item.videoLink);
                                                    return previewUrl ? (
                                                        <iframe
                                                            src={previewUrl}
                                                            title="Google Drive Video"
                                                            width="100%"
                                                            height="100%"
                                                            frameBorder="0"
                                                            scrolling="no"
                                                            allow="autoplay; encrypted-media"
                                                            allowTransparency="true"
                                                            className="w-full h-full"
                                                        />
                                                    ) : (
                                                        <div className="text-xs text-center text-gray-500 p-4">Invalid Google Drive video link.</div>
                                                    );
                                                })()}
                                            </div>
                                        ) : (
                                            <video
                                                src={item.videoLink}
                                                controls
                                                className="w-full h-52 object-cover rounded-lg"
                                            />
                                        )}
                                    </div>
                                </React.Fragment>
                            );
                        }
                        return null;
                    })}
            </div>
        );
    };

    const renderHomeContent = () => {
        const groupedCollections = [];
        let currentCarouselGroup = [];
        const headerTextColor = designConfig.page_props?.["header-text-icons"] || "#374151";

        const visibleCollections = collections
            .filter((c) => c.is_visible);

        visibleCollections.forEach((collection, idx) => {
            const isManual = collection.manual_edit;
            const manualProps = collection.manual_props || {};
            const layoutProps = collection.layout_props || {};
            const layoutType =
                collection.type === "sawall"
                    ? layoutProps.layout || "solid"
                    : collection.layout || "classic";
            const isReordered = orderedItems.some(
                (o) =>
                    o.component_id === collection.component_id &&
                    (o.display_order || o.displayOrder) !==
                    (collection.display_order || collection.displayOrder)
            );
            const showInfoTip =
                (collection.type === "link" && !collection.props.link) ||
                (collection.type === "video" && !collection.props.videoLink) ||
                (collection.type === "audio" &&
                    !collection.props.audioFile &&
                    !collection.mediaUrl) ||
                (collection.type === "image" &&
                    !collection.props.image &&
                    !collection.mediaUrl) ||
                (collection.type === "feed" && !collection.props.feedLink);

            if (layoutType === "carousel") {
                currentCarouselGroup.push({
                    collection,
                    isManual,
                    manualProps,
                    layoutProps,
                    layoutType,
                    isReordered,
                    showInfoTip,
                });
            } else {
                if (currentCarouselGroup.length > 0) {
                    groupedCollections.push({
                        type: "carouselGroup",
                        items: currentCarouselGroup,
                    });
                    currentCarouselGroup = [];
                }
                groupedCollections.push({
                    type: "single",
                    item: {
                        collection,
                        isManual,
                        manualProps,
                        layoutProps,
                        layoutType,
                        isReordered,
                        showInfoTip,
                    },
                });
            }

            if (
                idx === visibleCollections.length - 1 &&
                currentCarouselGroup.length > 0
            ) {
                groupedCollections.push({
                    type: "carouselGroup",
                    items: currentCarouselGroup,
                });
                currentCarouselGroup = [];
            }
        });

        return (
            <div className="space-y-4">
                {groupedCollections.map((group, groupIdx) =>
                    group.type === "single" ? (
                        <div
                            key={groupIdx}
                            ref={(el) => {
                                if (
                                    group.item.collection &&
                                    group.item.collection.component_id
                                ) {
                                    collectionRefs.current[
                                        group.item.collection.component_id
                                    ] = el;
                                }
                            }}
                            className={`flex flex-col items-center justify-center relative ${(() => {
                                const itemId =
                                    group.item.collection.component_id ||
                                    group.item.collection.id;
                                const isActive = activeCollectionId === itemId;
                                let borderClass = "";
                                if (isActive && showBorder) {
                                    borderClass =
                                        "ring-4 ring-[#605BFF] z-10 ring-offset-1 bg-none rounded-sm";
                                    // borderClass="animate-pulse"
                                }
                                return borderClass;
                            })()}`}
                            onMouseEnter={() =>
                                group.item.showInfoTip && setShowInfo(groupIdx)
                            }
                            onMouseLeave={() => setShowInfo(null)}
                        >
                            {group.item.showInfoTip &&
                                showInfo === groupIdx && (
                                    <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md z-10">
                                        {group.item.collection.type === "link"
                                            ? "Add a link to redirect"
                                            : group.item.collection.type ===
                                                "feed"
                                                ? "Add a valid feed URL"
                                                : "Add content to display"}
                                    </div>
                                )}
                            {group.item.collection.type === "link" &&
                                (group.item.layoutType === "image-grid" ? (
                                    <a
                                        className="w-full h-auto"
                                        href={ensureHttpsUrl(group.item.collection.props.link)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <ImageCard
                                            key={
                                                group.item.collection
                                                    .component_id
                                            }
                                            filterType={
                                                group.item.layoutProps.filter ||
                                                "black"
                                            }
                                            textAlign={
                                                group.item.layoutProps
                                                    .textAlignment || "left"
                                            }
                                            aspectRatio={
                                                group.item.layoutProps
                                                    .aspectRatio || "16:9"
                                            }
                                            boxStyle={
                                                group.item.isManual
                                                    ? group.item.manualProps
                                                        .style || "solid"
                                                    : "solid"
                                            }
                                            Radius={
                                                group.item.isManual
                                                    ? group.item.manualProps
                                                        .radius
                                                    : "md"
                                            }
                                            designStyle={
                                                !group.item.isManual
                                                    ? getCardStyle()
                                                    : {}
                                            }
                                            imageUrl={
                                                group.item.collection.props
                                                    .image ||
                                                group.item.collection.mediaUrl
                                            }
                                            title={
                                                group.item.collection.props
                                                    .title
                                            }
                                            caption={
                                                group.item.collection.props
                                                    .caption
                                            }
                                            isManual={group.item.isManual}
                                            props={group.item}
                                            textColor={
                                                group.item.isManual
                                                    ? group.item.manualProps
                                                        .textColor ||
                                                    "#000000"
                                                    : "#FFFFFF"
                                            }
                                            fontFamily={
                                                group.item.isManual
                                                    ? group.item.manualProps.font ||
                                                    "Montserrat"
                                                    : "Montserrat"
                                            }
                                        />
                                    </a>
                                ) : (
                                    <LinkCard
                                        key={group.item.collection.component_id}
                                        type={
                                            group.item.layoutType === "classic"
                                                ? "normal"
                                                : group.item.layoutProps
                                                    .cardType || "bordered"
                                        }
                                        orientation={
                                            group.item.layoutProps
                                                .cardOrientation || "vertical"
                                        }
                                        textAlign={
                                            group.item.layoutProps
                                                .textAlignment || "left"
                                        }
                                        textColor={
                                            group.item.isManual
                                                ? group.item.manualProps
                                                    .textColor || "#000000"
                                                : "#FFFFFF"
                                        }
                                        fontFamily={
                                            group.item.isManual
                                                ? group.item.manualProps.font ||
                                                "Montserrat"
                                                : "Montserrat"
                                        }
                                        cardColor={
                                            group.item.isManual
                                                ? group.item.manualProps
                                                    .cardColor || "#ffffff"
                                                : "#605BFF"
                                        }
                                        boxStyle={
                                            group.item.isManual
                                                ? group.item.manualProps
                                                    .style || "solid"
                                                : "solid"
                                        }
                                        cardRadius={
                                            group.item.isManual
                                                ? group.item.manualProps
                                                    .radius || "no-radius"
                                                : group.item.collection.props
                                                    .cardRadius || "md"
                                        }
                                        designStyle={
                                            getCardStyle()
                                        }
                                        href={ensureHttpsUrl(group.item.collection.props.link)}
                                        title={
                                            group.item.collection.props.title
                                        }
                                        caption={
                                            group.item.collection.props.caption
                                        }
                                        image={
                                            group.item.collection.props.image ||
                                            group.item.collection.mediaUrl
                                        }
                                        isManual={group.item.isManual}
                                        imageRadius={
                                            group.item.isManual
                                                ? group.item.manualProps
                                                    .radius || "no-radius"
                                                : group.item.collection.props
                                                    .cardRadius || "md"
                                        }
                                        cardHeight={
                                            group.item.layoutProps
                                                .cardOrientation === "vertical"
                                                ? "220px"
                                                : "200px"
                                        }
                                    />
                                ))}
                            {group.item.collection.type === "video" && (
                                <>
                                    {group.item.collection.props.videoTitle && <div
                                        className="font-medium text-center text-m mt-4"
                                        style={getTextStyle("titles")}
                                    >
                                        {group.item.collection.props.videoTitle}
                                    </div>}
                                    {group.item.collection.props.caption && <div
                                        className="font-medium text-center text-sm"
                                        style={getTextStyle("subtitles")}
                                    >
                                        {group.item.collection.props.caption}
                                    </div>}
                                    <div className="relative rounded-lg overflow-hidden">
                                        {group.item.collection.props.videoLink &&
                                            (group.item.collection.props.videoLink.includes(
                                                "youtube.com"
                                            ) ||
                                                group.item.collection.props.videoLink.includes(
                                                    "youtu.be"
                                                )) ? (
                                            <iframe
                                                src={`https://www.youtube.com/embed/${getYouTubeVideoId(group.item.collection.props.videoLink)}?autoplay=0&loop=1&muted=1&controls=1&playsinline=1`}
                                                title={
                                                    group.item.collection.props
                                                        .videoTitle ||
                                                    "YouTube video"
                                                }
                                                className="w-full h-52 object-cover rounded-lg"
                                                allow="autoplay; encrypted-media; picture-in-picture"
                                                sandbox="allow-same-origin allow-scripts"
                                                frameBorder="0"
                                            />
                                        ) : group.item.collection.props.videoLink &&
                                            group.item.collection.props.videoLink.includes(
                                                "vimeo.com"
                                            ) ? (
                                            <iframe
                                                src={`https://player.vimeo.com/video/${getVimeoVideoId(group.item.collection.props.videoLink)}?autoplay=0&loop=1&muted=1&controls=1&background=0`}
                                                title={
                                                    group.item.collection.props
                                                        .videoTitle || "Vimeo video"
                                                }
                                                className="w-full h-52 object-cover rounded-lg"
                                                allow="autoplay; encrypted-media; picture-in-picture"
                                                frameBorder="0"
                                            />
                                        ) : group.item.collection.props.videoLink?.includes("drive.google.com") ? (
                                            (() => {
                                                const toPreviewLink = (driveUrl) => {
                                                    const match = driveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
                                                    if (match && match[1]) {
                                                        return `https://drive.google.com/file/d/${match[1]}/preview`;
                                                    }
                                                    return null;
                                                };
                                                const previewUrl = toPreviewLink(group.item.collection.props.videoLink);
                                                return previewUrl ? (
                                                    <iframe
                                                        src={previewUrl}
                                                        title="Google Drive Preview"
                                                        width="100%"
                                                        height="208" // Height based on h-52 class
                                                        frameBorder="0"
                                                        scrolling="no"
                                                        allow="autoplay; encrypted-media"
                                                        allowTransparency="true"
                                                        className="w-full rounded-lg"
                                                        style={{ border: "none", visibility: "visible" }}
                                                        onError={() => console.error("Failed to load Google Drive preview iframe")}
                                                    />
                                                ) : (
                                                    <div className="text-xs text-center text-gray-500 p-4">Invalid Google Drive video link.</div>
                                                );
                                            })()
                                        ) : (
                                            <div className="font-medium text-center text-m mt-4" style={getTextStyle("subtitles")}>Video link is missing or invalid.</div>
                                        )}
                                    </div>
                                </>
                            )}
                            {group.item.collection.type === "image" && (
                                <ImageCard
                                    key={group.item.collection.component_id}
                                    filterType={
                                        group.item.layoutProps.filter || "black"
                                    }
                                    textAlign={
                                        group.item.layoutProps.textAlignment ||
                                        "left"
                                    }
                                    aspectRatio={
                                        group.item.layoutProps.aspectRatio ||
                                        "16:9"
                                    }
                                    boxStyle={
                                        group.item.isManual
                                            ? group.item.manualProps.style ||
                                            "solid"
                                            : "solid"
                                    }
                                    Radius={
                                        group.item.isManual
                                            ? group.item.manualProps.radius
                                            : "md"
                                    }
                                    designStyle={
                                        !group.item.isManual
                                            ? getCardStyle()
                                            : {}
                                    }
                                    imageUrl={
                                        group.item.collection.props.image ||
                                        group.item.collection.mediaUrl
                                    }
                                    title={
                                        group.item.collection.props.imageTitle
                                    }
                                    caption={
                                        group.item.collection.props.caption
                                    }
                                    isManual={group.item.isManual}
                                    props={group.item}
                                    textColor={
                                        group.item.isManual
                                            ? group.item.manualProps
                                                .textColor || "#000000"
                                            : "#FFFFFF"
                                    }
                                    fontFamily={
                                        group.item.isManual
                                            ? group.item.manualProps.font ||
                                            "Montserrat"
                                            : "Montserrat"
                                    }
                                />
                            )}
                            {group.item.collection.type === "audio" && (
                                <>
                                    {group.item.collection.props.audioTitle && <div
                                        className="font-medium text-center text-sm"
                                        style={getTextStyle("titles")}
                                    >
                                        {group.item.collection.props.audioTitle}
                                    </div>}
                                    {(group.item.collection.props.audioFile ||
                                        group.item.collection.mediaUrl) && (
                                            <audio
                                                controls
                                                className="w-full mt-2 rounded-lg"
                                            >
                                                <source
                                                    src={
                                                        group.item.collection.props
                                                            .audioFile ||
                                                        group.item.collection
                                                            .mediaUrl
                                                    }
                                                    type="audio/mpeg"
                                                />
                                                Your browser does not support the
                                                audio element.
                                            </audio>
                                        )}
                                </>
                            )}
                            {group.item.collection.type === "feed" && (
                                <div className="w-full mt-2 rounded-lg overflow-hidden border border-gray-200">
                                    <SocialEmbed url={group.item.collection.props.feedLink} />
                                </div>
                            )}
                            {group.item.collection.type === "space" && (
                                <div className="w-full flex flex-col items-center justify-center relative ">
                                    <div
                                        className="w-full"
                                        style={{
                                            height: `${group.item.collection.props?.lineThickness || 32}px`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            background: "transparent",
                                        }}
                                    >
                                        <div
                                            className="w-full"
                                            style={{
                                                borderBottom: `${group.item.collection.props?.lineType === "thin" ? "1px" : group.item.collection.props?.lineType === "thick" ? "3px" : group.item.collection.props?.lineType === "dash" ? "2px" : "2px"} ${group.item.collection.props?.lineType === "dash" ? "dashed" : "solid"} ${designConfig.page_props?.["header-text-icons"] || "#374151"}`,
                                                height: `${group.item.collection.props?.lineType === "thin" ? "1px" : group.item.collection.props?.lineType === "thick" ? "3px" : group.item.collection.props?.lineType === "dash" ? "2px" : "2px"}`,
                                                background: group.item.collection.props?.lineType === "dash" ? "transparent" : (designConfig.page_props?.["header-text-icons"] || "#374151"),
                                                borderStyle: group.item.collection.props?.lineType === "dash" ? "dashed" : "solid",
                                                display: group.item.collection.props.lineType === "none" ? "none" : "block",
                                            }}
                                        />
                                    </div>
                                </div>
                            )}

                            {group.item.collection.type === "sawall" && (
                                <SAWallCard
                                    content={
                                        group.item.collection.props.content
                                    }
                                    designStyle={
                                        group.item.collection.props.designStyle
                                    }
                                    cardType={group.item.layoutType || "solid"}
                                    bgColor={
                                        group.item.layoutProps?.solidColor ||
                                        "#ffffff"
                                    }
                                    gradientType={
                                        group.item.layoutProps?.gradientType ||
                                        "linear"
                                    }
                                    gradientColors={
                                        group.item.layoutProps
                                            ?.gradientColors || [
                                            "#ffffff",
                                            "#000000",
                                        ]
                                    }
                                    imageSrc={
                                        group.item.collection.mediaUrl ||
                                        "public/assets/Backgrounds.svg"
                                    }
                                    borderRadius={getCardStyle().borderRadius}
                                    frameColor={
                                        group.item.layoutProps
                                            ?.boardFrameColor || "#ffffff"
                                    }
                                    boardColor={
                                        group.item.layoutProps?.boardColor ||
                                        "#000000"
                                    }
                                />
                            )}
                        </div>
                    ) : (
                        <div
                            className="w-full h-auto"
                            ref={(el) => {
                                // Set ref for all items in the carousel group to point to this carousel container
                                if (group.items && group.items.length > 0) {
                                    console.log("Setting carousel refs for group:", group.items.map(item => item.collection?.component_id));
                                    group.items.forEach(item => {
                                        if (item.collection?.component_id) {
                                            console.log("Setting ref for carousel item:", item.collection.component_id, "to element:", el);
                                            collectionRefs.current[item.collection.component_id] = el;
                                        }
                                    });
                                }
                            }}
                        >
                            <CarouselGroup
                                key={groupIdx}
                                items={group.items}
                                groupIdx={groupIdx}
                                showInfo={showInfo}
                                setShowInfo={setShowInfo}
                                collectionRefs={collectionRefs}
                                designStyle={getCardStyle()}
                            />
                        </div>
                    )
                )}
            </div>
        );
    };

    const renderLayout = () => {
        const { header_design, page_props, appearance } = designConfig;
        const backgroundStyle = getBackgroundStyle();
        const headerTextColor = designConfig.page_props?.["header-text-icons"] || "#FFFFFF";
        const layout = header_design?.Layout || "classic";
        const profileRingColor = designConfig.color_palate?.colors?.secondary || "#FF6B6B";
        const textShadow = "0 1px 2px rgba(0,0,0,0.5)";
        const bannerUrl = designConfig?.banner_mediaUrl || designConfig?.banner_source_url || "";

        const layoutStyles = {
            classic: { profileSize: "w-20 h-20", usernameOffset: "" },
            compact: { profileSize: "w-20 h-20", usernameOffset: "" },
            banner: { profileSize: "w-20 h-20", usernameOffset: "" },
            imaged: { profileSize: "w-20 h-20", usernameOffset: "mt-52" },
        };

        const { profileSize, usernameOffset } = layoutStyles[layout] || layoutStyles.classic;
        const videoId = appearance?.background === "video" && !isPexelsVideo(appearance?.background_video_url)
            ? getYouTubeVideoId(appearance?.background_video_url)
            : null;
        const vimeoId = getVimeoVideoId(appearance?.background_video_url);
        const filterStyle = getBackgroundFilter();
        const disabledTabs = currentTab === "SA" ? ["Pix"] : ["Home"];
        const bg = getFadeColor();

        return (
            <div className="w-full h-full rounded-xl relative overflow-hidden" style={backgroundStyle}>
                {/* Background Layer (Static) */}
                <div className="absolute inset-0 z-0 h-full">
                    {appearance?.background === "video" && (
                        <>
                            {isPexelsVideo(appearance.background_video_url) ? (
                                <video
                                    src={appearance.background_video_url}
                                    poster={appearance.background_thumbnail || "/assets/default-video-thumbnail.jpg"}
                                    autoPlay loop muted playsInline
                                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                                    style={{ filter: filterStyle }}
                                />
                            ) : videoId ? (
                                <iframe
                                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&mute=1&controls=0&playlist=${videoId}&playsinline=1`}
                                    title="YouTube Background"
                                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                                    allow="autoplay; encrypted-media; picture-in-picture"
                                    sandbox="allow-same-origin allow-scripts"
                                    frameBorder="0"
                                    style={{ filter: filterStyle }}
                                />
                            ) : vimeoId ? (
                                <iframe
                                    src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&loop=1&muted=1&controls=0&background=1`}
                                    title="Vimeo Background"
                                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                                    allow="autoplay; encrypted-media; picture-in-picture"
                                    frameBorder="0"
                                    style={{ filter: filterStyle }}
                                />
                            ) : null}
                        </>
                    )}
                    {appearance?.background === "image" && (
                        <div
                            className="absolute inset-0 w-full h-full"
                            style={{
                                backgroundImage: backgroundStyle.backgroundImage,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                                filter: filterStyle,
                            }}
                        />
                    )}
                </div>

                {/* Scrollable Content Layer */}
                <div
                    ref={previewRef}
                    className="relative z-10 h-full overflow-y-auto"
                    style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
                >
                    <style jsx>{`div::-webkit-scrollbar { display: none; }`}</style>

                    <div className="w-full p-4 flex flex-col min-h-full">
                        {layout === "banner" && bannerUrl && (
                            <div className="absolute top-0 left-0 w-full h-[120px] bg-cover bg-center">
                                <img
                                    src={bannerUrl}
                                    alt="Banner"
                                    className="w-full h-[120px] object-cover"
                                />
                            </div>
                        )}

                        {layout === "imaged" && (
                            <div className="absolute top-0 left-0 w-full h-[400px] bg-cover bg-center" >

                                {/* <div className="absolute bottom-0 left-0 right-0 h-1/4" style={{ background: `linear-gradient(to top, ${bg.backgroundColor}ff 0%, ${bg.backgroundColor}cc 30%, ${bg.backgroundColor}80 60%, transparent 100%)` }} /> */}
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    className="w-full h-[400px] object-cover"
                                    style={{
                                        WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
                                        WebkitMaskRepeat: "no-repeat",
                                        WebkitMaskSize: "100% 100%",
                                        maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
                                        maskRepeat: "no-repeat",
                                        maskSize: "100% 100%",
                                    }}
                                />
                            </div>
                        )}

                        <div className="flex justify-between items-start mb-4 z-10">
                            <div className="flex gap-2">
                                <button
                                    className={`flex items-center gap-2 text-sm ${pageSettings?.showSubscribe ? "" : "invisible"
                                        }`}
                                    style={{
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "16px",
                                        padding: "5px 15px",
                                        fontFamily: "Inter",
                                        fontWeight: 400,
                                        fontSize: "12px",
                                        color: "#000000",
                                    }}
                                    disabled
                                >
                                    <svg width="15" height="18" viewBox="0 0 15 18" fill="none">
                                        <path
                                            d="M0.833374 14.8334V13.1667H2.50004V7.33341C2.50004 6.18064 2.84726 5.1598 3.54171 4.27091C4.23615 3.36814 5.13893 2.77786 6.25004 2.50008V1.91675C6.25004 1.56953 6.3681 1.27786 6.60421 1.04175C6.85421 0.791748 7.15282 0.666748 7.50004 0.666748C7.84726 0.666748 8.13893 0.791748 8.37504 1.04175C8.62504 1.27786 8.75004 1.56953 8.75004 1.91675V2.50008C9.86115 2.77786 10.7639 3.36814 11.4584 4.27091C12.1528 5.1598 12.5 6.18064 12.5 7.33341V13.1667H14.1667V14.8334H0.833374ZM7.50004 17.3334C7.04171 17.3334 6.64587 17.1737 6.31254 16.8542C5.9931 16.5209 5.83337 16.1251 5.83337 15.6667H9.16671C9.16671 16.1251 9.00004 16.5209 8.66671 16.8542C8.34726 17.1737 7.95837 17.3334 7.50004 17.3334ZM4.16671 13.1667H10.8334V7.33341C10.8334 6.41675 10.507 5.63203 9.85421 4.97925C9.20143 4.32647 8.41671 4.00008 7.50004 4.00008C6.58337 4.00008 5.79865 4.32647 5.14587 4.97925C4.4931 5.63203 4.16671 6.41675 4.16671 7.33341V13.1667Z"
                                            fill="#1D1B20"
                                        />
                                    </svg>
                                    Subscribe
                                </button>
                            </div>

                            {/* Right: Share & PWA */}
                            <div className="flex gap-2 items-center">
                                {/* {pageSettings?.showPWA && (
                                    <button
                                        className="flex items-center justify-center w-8 h-8"
                                        style={{
                                            backgroundColor: "#FFFFFF",
                                            borderRadius: "16px",
                                        }}
                                        disabled
                                    >
                                        <Download size={16} />
                                    </button>
                                )} */}
                                {pageSettings?.showShareButton && (
                                    <button
                                        className="flex items-center justify-center w-8 h-8 "
                                        style={{
                                            backgroundColor: "#FFFFFF",
                                            borderRadius: "16px",
                                        }}
                                        disabled
                                    >
                                        <Share2 size={16} />
                                    </button>
                                )}

                            </div>
                        </div>


                        {layout === 'compact' ? (
                            <div className="rounded-2xl mb-4 z-10">
                                {/* Added pl-3 to shift whole block slightly right */}
                                <div className="flex items-start gap-4 pl-3">
                                    <img
                                        src={profileImage}
                                        alt="Profile"
                                        className={`rounded-full ${profileSize} ring-2 flex-shrink-0 object-cover`}
                                        style={{ borderColor: profileRingColor }}
                                    />
                                    {/* Right-side box */}
                                    <div className="flex flex-col items-start text-left flex-1 min-w-0">
                                        <h3
                                            className="font-semibold z-10 break-words w-full"
                                            style={{
                                                fontSize: "18px",
                                                lineHeight: "28px",
                                                color: headerTextColor,
                                                textShadow,
                                                fontFamily: getTextStyle("titles").fontFamily,
                                            }}
                                        >
                                            {webpageTitle || "No Title"}
                                        </h3>
                                        {webpageDescription && (
                                            <p
                                                className="font-medium z-10 break-words w-full mt-1"
                                                style={{
                                                    fontSize: "12px",
                                                    lineHeight: "16px",
                                                    color: headerTextColor,
                                                    textShadow,
                                                    fontFamily: getTextStyle("subtitles").fontFamily,
                                                }}
                                            >
                                                {webpageDescription}
                                            </p>
                                        )}
                                        {/* Social icons aligned with text start */}
                                    </div>
                                </div>
                                <div ref={socialIconsContainerRef} className={`flex items-center mt-2 justify-center gap-3`}>
                                    {renderSocialIcons(socialIcons)}
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className={`flex flex-col items-center mb-4 ${usernameOffset} z-10`}>
                                    {layout !== "imaged" && (
                                        <img src={profileImage} alt="Profile" className={`rounded-full ${profileSize} ring-2 object-cover`} style={{ borderColor: profileRingColor, boxShadow: "0px 0px 0px 6px rgba(0,0,0,0.25)" }} />
                                    )}
                                    <div className="mt-3 flex flex-col items-center text-center w-full">
                                        <h3 className="font-semibold z-10 w-3/4 break-words text-center" style={{ fontSize: "18px", lineHeight: "28px", color: headerTextColor, textShadow, fontFamily: getTextStyle("titles").fontFamily }}>
                                            {webpageTitle || "No Title"}
                                        </h3>
                                        <p className="font-medium z-10 w-3/4 break-words text-center text-sm mt-1" style={{ color: headerTextColor, textShadow, fontFamily: getTextStyle("subtitles").fontFamily }}>
                                            {webpageDescription || "No Tagline"}
                                        </p>
                                    </div>
                                </div>
                                <div ref={socialIconsContainerRef} className="flex flex-wrap justify-center items-center gap-3 mb-4 z-10 px-1">
                                    {renderSocialIcons(socialIcons)}
                                </div>
                            </>
                        )}

                        {/* Tabs and Content */}
                        {pageSettings?.showPixtab ? (
                            <>
                                <TabsSection activeTab={currentTab === "SA" ? "Home" : "Pix"} setActiveTab={setActiveTab} design={designConfig} disabledTabs={disabledTabs} />
                                <div className="space-y-2 z-10 mt-4">
                                    {activeTab === "Home" ? renderHomeContent() : renderPixContent()}
                                </div>
                            </>
                        ) : (
                            <div className="space-y-2 z-10 mt-4">
                                {renderHomeContent()}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    const handleOpen = () => {
        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        }
    };

    const handleCopy = () => {
        if (url && !isCopied) {
            navigator.clipboard.writeText(url).then(() => {
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000);
            });
        }
    };

    useEffect(() => {
        if (typeof window !== "undefined" && username) {
            setUrl(`${window.origin}/${username}`);
        }
    }, [username]);

    return (
        <>
            <style jsx global>{`
                .tiptap-renderer p {
                    margin: 0.5em 0;
                }
                .tiptap-renderer p:first-child {
                    margin-top: 0;
                }
                .tiptap-renderer p:last-child {
                    margin-bottom: 0;
                }
                .tiptap-renderer strong {
                    font-weight: bold;
                }
                .tiptap-renderer em {
                    font-style: italic;
                }
                .tiptap-renderer u {
                    text-decoration: underline;
                }
                .tiptap-renderer h1,
                .tiptap-renderer h2,
                .tiptap-renderer h3 {
                    font-weight: bold;
                    margin: 0.5em 0;
                }
                .tiptap-renderer ul,
                .tiptap-renderer ol {
                    padding-left: 1rem;
                    margin: 0.5em 0;
                }
                .tiptap-renderer li {
                    margin: 0.25em 0;
                }
                .tiptap-renderer .ProseMirror {
                    outline: none;
                }
            `}</style>
            {isLargeScreen ? (
                <div className="xl:flex flex-col justify-center w-full px-5 bg-[rgb(250,250,250)]">
                    <div className="pb-2 px-2 flex flex-col items-center justify-center">
                        <div className="w-full 2xl:max-w-[85%] h-full xl:h-[78vh] bg-transparent rounded-2xl flex flex-col overflow-hidden">
                            <UrlBar username={username} />
                            <div
                                className="flex-grow rounded-2xl overflow-hidden"
                            // style={{ border: "6.05px solid #000000" }}
                            >
                                <style jsx>{`
                                    div::-webkit-scrollbar {
                                        display: none;
                                    }
                                `}</style>
                                {renderLayout()}
                            </div>
                        </div>
                        <HideLogoToggle />
                    </div>
                </div>
            ) : (
                <div className="flex flex-col justify-start items-center w-full bg-[rgb(250,250,250)] h-[72vh] sm:h-[78vh] mt-4">
                    <div className="w-full max-w-sm flex justify-center items-center h-full flex-col overflow-hidden">
                        <UrlBar username={username} />
                        <div
                            className="flex-grow rounded-2xl overflow-hidden w-full"
                        // style={{ border: "6.05px solid #000000" }}
                        >
                            <style jsx>{`
                                div::-webkit-scrollbar {
                                    display: none;  
                                }
                            `}</style>
                            {renderLayout()}
                        </div>
                        <HideLogoToggle />
                    </div>
                </div>
            )}
            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description={upgradeDescription}
            />
        </>
    );
}
