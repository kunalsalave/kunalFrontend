import React, { useState, useEffect, useRef } from "react";
import { Switch } from "@heroui/react";
import { Copy, Bell, Share2, PlayCircle } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDesign } from "../../contexts/DesignContext";
import AlbumThumbnail from "../common/AlbumThumbnail";
import LinkCard from "../common/LinkCard";
import ImageCard from "../common/ImageCard";
import TiptapRenderer from "../pix-editor-utils/TiptapRenderer";
import CarouselGroup from "../pix-editor-utils/CarouselGroup";
import { SocialIcons } from "../common/SocialIcons";
import SAWallCard from "../common/SAWallCard";
// import UrlBar from '../pix-editor-utils/UrlBar';
import PublishBar from "./PublishBar";
import { Card, CardBody } from "@heroui/react";
import TabsSection from "../common/TabsSection";
import SocialEmbed from "../common/SocialEmbed";
import { ensureHttpsUrl } from "../common/urlHelpers";
export default function SamMobilePreview({
    profileName,
    profileDescription,
    userProfile,
    collections = [],
    currentTab = "SA",
    showPixTab = true,
    pageSettings = {
        showSubscribe: true,
        showShareButton: true,
        showPWA: true,
    },
    orderedItems = [],
    fetchContent,
    handleApiError,
    albums = [],
    selectedAlbumId,
    pageProps = {},
    handlePublish,
    handleRevert,
    username,
    designConfig = {},
    canPublish,
    canRevert,
}) {
    // console.log("Design in SAM Mobile Preview:", designConfig);
    // console.log("Sam mobile canPublish", canPublish);
    const [showCopyTooltip, setShowCopyTooltip] = useState(false);
    const [isLargeScreen, setIsLargeScreen] = useState(false);
    const [activePreviewTab, setActivePreviewTab] = useState(
        currentTab === "Pix" || currentTab === "Album" ? "Pix" : "Home"
    );
    const [playingVideo, setPlayingVideo] = useState(null);
    const [albumLoading, setAlbumLoading] = useState(false);
    const [albumError, setAlbumError] = useState(null);
    const [showInfo, setShowInfo] = useState(null);
    const [carouselScroll, setCarouselScroll] = useState({});
    const [fbSdkLoaded, setFbSdkLoaded] = useState(false);
    const previewRef = useRef(null);
    const editorScrollRef = useRef(null);
    const { profile_url, webpageTitle, webpageDescription, socialIcons } =
        useSelector((state) => state.auth);
    // const { designConfig } = useDesign();
    const [isCopied, setIsCopied] = useState(false);
    const [url, setUrl] = useState("");
    const navigate = useNavigate();

    const profileImage = profile_url || "/assets/default-image.jpg";
    const displayUsername = username || userProfile?.name;
    const displayFullName = profileName || userProfile?.title;

    // console.log("Ordered Items in SAM", orderedItems);
    const [allItems, setAllItems] = useState([]);

    useEffect(() => {
        // Create a copy of orderedItems and sort it
        const sortedItems = [...orderedItems].sort(
            (a, b) =>
                (a.display_order || a.displayOrder || 0) -
                (b.display_order || b.displayOrder || 0)
        );
        setAllItems(sortedItems);
    }, [orderedItems]);

    // Place this inside your SamMobilePreview component
    useEffect(() => {
        const normalizedItems = (orderedItems || [])
            .map((item) => {
                // Case 1: The item is an ALBUM (identified by album_id)
                if (item.album_id) {
                    return {
                        type: "album",
                        id: item.album_id,
                        title: item.title,
                        is_visible: item.is_visible,
                        // The album data you provided doesn't include images.
                        // We'll pass an empty array to prevent crashes.
                        bannerImages: item.bannerImages || [],
                    };
                }
                // Case 2: The item is CONTENT (image, video, etc.)
                if (item.content_id) {
                    return {
                        type: item.content_type,
                        id: item.content_id,
                        title: item.title,
                        is_visible: item.is_visible,
                        // Standardize the URL property for different content types
                        imageUrl:
                            item.content_type === "image" ? item.url : null,
                        videoLink:
                            item.content_type === "video" ? item.url : null,
                        thumbnail: item.thumbnail,
                    };
                }
                return null; // Ignore any items that don't match
            })
            .filter(Boolean); // Clean up the array by removing null items

        setAllItems(normalizedItems);
    }, [orderedItems]);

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
            case "image":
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
            case "gradient":
                return colors[0] || backgroundColor;
            case "video":
            case "image":
                return backgroundColor || "#F4F4F5";
            case "solid":
            default:
                return backgroundColor || "#F4F4F5";
        }
    };

    const bg = getFadeColor();
    // console.log("bgpropsineditor", bg);

    const getCardStyle = () => {
        const { link_block, card_block, card_design } = designConfig;
        const radius = card_design?.radius;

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
        const color =
            designConfig.link_block?.text ||
            designConfig.link_block?.text ||
            "#383333";
        return {
            fontFamily: font.charAt(0).toUpperCase() + font.slice(1),
            color,
        };
    };

    const renderTiptapContent = (content, isLink = false) => {
        if (!content) return null;

        try {
            const parsedContent =
                typeof content === "string" ? JSON.parse(content) : content;
            return (
                <TiptapRenderer
                    content={parsedContent}
                    className="text-md font-semibold"
                    style={{
                        WebkitFontSmoothing: "antialiased",
                        MozOsxFontSmoothing: "grayscale",
                        ...getTextStyle("subtitles", isLink),
                    }}
                />
            );
        } catch (error) {
            console.warn(
                "Failed to parse Tiptap content, falling back to HTML:",
                error
            );
            if (typeof content === "string") {
                if (content.includes("<")) {
                    return (
                        <div
                            className="text-md font-semibold"
                            style={{
                                WebkitFontSmoothing: "antialiased",
                                MozOsxFontSmoothing: "grayscale",
                                ...getTextStyle("subtitles", isLink),
                            }}
                            dangerouslySetInnerHTML={{ __html: content }}
                        />
                    );
                } else {
                    return (
                        <span
                            className="text-md font-semibold"
                            style={{
                                WebkitFontSmoothing: "antialiased",
                                MozOsxFontSmoothing: "grayscale",
                                ...getTextStyle("subtitles", isLink),
                            }}
                        >
                            {content}
                        </span>
                    );
                }
            }
            return <span>{String(content)}</span>;
        }
    };

    useEffect(() => {
        const checkScreenSize = () =>
            setIsLargeScreen(window.innerWidth >= 1280);
        checkScreenSize();
        window.addEventListener("resize", checkScreenSize);
        return () => window.removeEventListener("resize", checkScreenSize);
    }, []);

    useEffect(() => {
        setActivePreviewTab(
            currentTab === "Pix" || currentTab === "Album" ? "Pix" : "Home"
        );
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
        // console.log("Rendering icon:", {
        //     icon,
        //     iconStyle,
        //     iconColor,
        //     circleColor,
        // });
        const safeUrl = ensureHttpsUrl(icon.url) || "#";
        switch (iconStyle) {
            case "stroked":
                return (
                    <a
                        key={idx}
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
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
                    >
                        <div
                            className={`w-9 h-9 p-[6px] flex items-center justify-center ${baseClasses} hover:scale-110 hover:shadow-xl`}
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
    const renderPixContent = () => {
        if (!showPixTab) {
            return (
                <div className="text-gray-600 text-center text-sm">
                    Pix tab is disabled
                </div>
            );
        }

        const itemsToRender = allItems.filter((item) => item.is_visible);
        // console.log("PIX ITEMS IN SAM : ", itemsToRender);
        if (itemsToRender.length === 0) {
            if (currentTab === "Album") {
                return (
                    <div className="text-gray-600 text-center text-sm">
                        No Album content available
                    </div>
                );
            }
            return (
                <div className="text-gray-600 text-center text-sm">
                    No Pix content available
                </div>
            );
        }

        return (
            <div className="space-y-2">
                {itemsToRender.map((item) => {
                    const itemId = item.id;

                    if (item.type === "album") {
                        return (
                            <React.Fragment key={`album-${itemId}`}>
                                <div className="w-full rounded-lg flex flex-col bg-transparent">
                                    <div className="relative w-full h-48 rounded-lg overflow-hidden flex items-center justify-center bg-gray-200">
                                        {/* This now safely handles albums without images */}
                                        {item.bannerImages &&
                                        item.bannerImages.length > 0 ? (
                                            <AlbumThumbnail
                                                bannerUrls={item.bannerImages.map(
                                                    (img) => img.url
                                                )}
                                                className="w-full h-full"
                                                imageClassName="rounded-lg"
                                                alt={
                                                    item.title ||
                                                    "Album thumbnail"
                                                }
                                            />
                                        ) : (
                                            <div className="text-center">
                                                <svg
                                                    className="mx-auto h-12 w-12 text-gray-400"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    aria-hidden="true"
                                                >
                                                    <path
                                                        vectorEffect="non-scaling-stroke"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                                                    ></path>
                                                </svg>
                                                <h3 className="mt-2 text-sm font-semibold text-gray-600">
                                                    {item.title || "Album"}
                                                </h3>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    (No preview images provided)
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </React.Fragment>
                        );
                    }

                    if (item.type === "image") {
                        return (
                            <React.Fragment key={`image-${itemId}`}>
                                <div className="relative">
                                    <img
                                        src={item.imageUrl}
                                        alt={item.title || "Image"}
                                        className="w-full h-40 object-cover rounded-lg bg-gray-200"
                                    />
                                </div>
                            </React.Fragment>
                        );
                    }

                    if (item.type === "video") {
                        // This part remains the same, assuming your video logic was working
                        const videoId = getYouTubeVideoId(item.videoLink);
                        const vimeoId = getVimeoVideoId(item.videoLink);
                        return (
                            <React.Fragment key={`video-${itemId}`}>
                                {/* ... Your existing iframe/video rendering logic ... */}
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
        // console.log("Collections", collections);
        const visibleCollections = collections
            .filter((c) => c.is_visible)
            .sort(
                (a, b) =>
                    (a.display_order || a.displayOrder || 0) -
                    (b.display_order || b.displayOrder || 0)
            );

        visibleCollections.forEach((collection, idx) => {
            const isManual = collection.manual_edit;
            const manualProps = collection.manual_props || {};
            const layoutProps = collection.layout_props || {};
            const layoutType = collection.layout || "classic";
            const isReordered = orderedItems.some(
                (o) =>
                    o.component_id === collection.component_id &&
                    (o.display_order || o.displayOrder) !==
                        (collection.display_order || collection.displayOrder)
            );
            const showInfoTip =
                (collection.component_type === "link" &&
                    !collection.props.link) ||
                (collection.component_type === "video" &&
                    !collection.props.videoLink) ||
                (collection.component_type === "music" &&
                    !collection.props.audioFile &&
                    !collection.mediaUrl) ||
                (collection.component_type === "image" &&
                    !collection.props.image &&
                    !collection.mediaUrl) ||
                (collection.component_type === "feed" &&
                    !collection.props.feedLink);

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

        // console.log("Grouped Collections:", groupedCollections);

        return (
            <div className="space-y-2">
                {groupedCollections.map((group, groupIdx) =>
                    group.type === "single" ? (
                        <div
                            key={groupIdx}
                            className="flex flex-col items-center justify-center relative pb-1"
                            onMouseEnter={() =>
                                group.item.showInfoTip && setShowInfo(groupIdx)
                            }
                            onMouseLeave={() => setShowInfo(null)}
                        >
                            {group.item.showInfoTip &&
                                showInfo === groupIdx && (
                                    <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md z-10">
                                        {group.item.collection
                                            .component_type === "link"
                                            ? "Add a link to redirect"
                                            : group.item.collection
                                                    .component_type === "feed"
                                              ? "Add a valid feed URL"
                                              : "Add content to display"}
                                    </div>
                                )}
                            {group.item.collection.component_type === "link" &&
                                (group.item.layoutType === "image-grid" ? (
                                    <ImageCard
                                        key={group.item.collection.component_id}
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
                                                ? group.item.manualProps.radius
                                                : "md"
                                        }
                                        designStyle={
                                            !group.item.isManual
                                                ? getCardStyle()
                                                : undefined
                                        }
                                        imageUrl={
                                            group.item.collection.props.image ||
                                            group.item.collection.mediaUrl
                                        }
                                        title={
                                            group.item.collection.props
                                                .imageTitle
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
                                            !group.item.isManual
                                                ? getCardStyle()
                                                : undefined
                                        }
                                        href={ensureHttpsUrl(
                                            group.item.collection.props.link
                                        )}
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
                            {group.item.collection.component_type ===
                                "video" && (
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
                                    ) : (
                                        <video
                                            src={
                                                group.item.collection.props
                                                    .videoLink
                                            }
                                            poster={
                                                group.item.collection.props
                                                    .image ||
                                                group.item.collection
                                                    .mediaUrl ||
                                                "/assets/default-video-thumbnail.jpg"
                                            }
                                            controls
                                            className="w-full h-52 object-cover rounded-lg"
                                        />
                                    )}
                                </div>
                            )}
                            {group.item.collection.component_type ===
                                "image" && (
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
                                            : undefined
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
                            {group.item.collection.component_type ===
                                "music" && (
                                <>
                                    <div
                                        className="font-medium text-center text-sm"
                                        style={getTextStyle("titles")}
                                    >
                                        {group.item.collection.props.audioTitle}
                                    </div>
                                    {(group.item.collection.props.audioFile ||
                                        group.item.collection.mediaUrl) && (
                                        <audio
                                            controls
                                            className="w-full mt-2 rounded-lg"
                                            style={getButtonStyle()}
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
                                    {group.item.collection.props.caption && (
                                        <div
                                            className="text-xs text-center mt-1"
                                            style={getTextStyle("subtitles")}
                                        >
                                            {
                                                group.item.collection.props
                                                    .caption
                                            }
                                        </div>
                                    )}
                                </>
                            )}
                            {group.item.collection.type === "feed" && (
                                <div className="w-full mt-2 rounded-lg overflow-hidden border border-gray-200">
                                    <SocialEmbed
                                        url={
                                            group.item.collection.props.feedLink
                                        }
                                    />
                                </div>
                            )}
                            {group.item.collection.component_type ===
                                "space" && (
                                <div
                                    style={{
                                        height: `${group.item.collection.props?.lineThickness || 32}px`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "transparent",
                                    }}
                                >
                                    {group.item.collection.props?.lineType !==
                                        "none" && (
                                        <div
                                            style={{
                                                width: "100%",
                                                height:
                                                    group.item.collection.props
                                                        ?.lineType === "thin"
                                                        ? "1px"
                                                        : group.item.collection
                                                                .props
                                                                ?.lineType ===
                                                            "thick"
                                                          ? "3px"
                                                          : "2px",
                                                background:
                                                    designConfig?.page_props?.[
                                                        "header-text-icons"
                                                    ] || "#374151",
                                                border:
                                                    group.item.collection.props
                                                        ?.lineType === "dash"
                                                        ? "none"
                                                        : "solid",
                                                borderStyle:
                                                    group.item.collection.props
                                                        ?.lineType === "dash"
                                                        ? "dashed"
                                                        : "solid",
                                                borderColor:
                                                    designConfig?.page_props?.[
                                                        "header-text-icons"
                                                    ] || "#374151",
                                                borderWidth:
                                                    group.item.collection.props
                                                        ?.lineType === "dash"
                                                        ? "2px"
                                                        : "0",
                                            }}
                                        />
                                    )}
                                </div>
                            )}
                            {group.item.collection.component_type ===
                                "sawall" && (
                                <SAWallCard
                                    content={
                                        group.item.collection.props.content
                                    }
                                    designStyle={
                                        group.item.collection.props.designStyle
                                    }
                                    cardType={group.item.layoutType}
                                    bgColor={group.item.layoutProps.solidColor}
                                    gradientType={
                                        group.item.layoutProps.gradientType
                                    }
                                    gradientColors={
                                        group.item.layoutProps.gradientColors
                                    }
                                    imageSrc={
                                        group.item.collection.mediaUrl ||
                                        "public/assets/Backgrounds.svg"
                                    }
                                    borderRadius={getCardStyle().borderRadius}
                                    frameColor={
                                        group.item.layoutProps.boardFrameColor
                                    }
                                    boardColor={
                                        group.item.layoutProps.boardColor
                                    }
                                />
                            )}
                        </div>
                    ) : (
                        <CarouselGroup
                            key={groupIdx}
                            items={group.items}
                            groupIdx={groupIdx}
                            showInfo={showInfo}
                            setShowInfo={setShowInfo}
                        />
                    )
                )}
            </div>
        );
    };

    const renderLayout = () => {
        const { header_design, page_props, appearance } = designConfig;
        const backgroundStyle = getBackgroundStyle();
        const buttonStyle = getButtonStyle();
        const headerTextColor = page_props?.["header-text-icons"] || "#FFFFFF";
        const layout = header_design?.Layout || "classic";
        const profileRingColor =
            designConfig.color_palate?.colors?.secondary || "#FF6B6B";
        const textShadow = "0 1px 2px rgba(0,0,0,0.5)";
        const isLightColor =
            /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(headerTextColor) &&
            parseInt(headerTextColor.slice(1), 16) > 0xffffff / 2;
        const circleColor = isLightColor ? "#000000" : "#FFFFFF";
        const bannerUrl = designConfig.banner_mediaUrl;
        const bannerHeight =
            layout === "imaged"
                ? "400px"
                : layout === "banner"
                  ? "120px"
                  : "0px";
        const layoutStyles = {
            classic: {
                profileSize: "w-16 h-16",
                titleSize: "text-lg",
                buttonPadding: "px-6 py-2",
                maxHeight: "max-h-full",
                usernameOffset: "",
            },
            compact: {
                profileSize: "w-12 h-12",
                titleSize: "text-sm",
                buttonPadding: "px-4 py-1",
                maxHeight: "max-h-full",
                usernameOffset: "",
            },
            banner: {
                profileSize: "w-20 h-20",
                titleSize: "text-lg",
                buttonPadding: "px-6 py-2",
                maxHeight: "max-h-full",
                usernameOffset: "mt-4",
            },
            imaged: {
                profileSize: "w-20 h-20",
                titleSize: "text-lg",
                buttonPadding: "px-6 py-2",
                maxHeight: "max-h-full",
                usernameOffset: "mt-52",
            },
        };

        const { profileSize, titleSize, buttonPadding, usernameOffset } =
            layoutStyles[layout] || layoutStyles.classic;
        const videoId =
            appearance?.background === "video" &&
            !isPexelsVideo(appearance?.background_video_url)
                ? getYouTubeVideoId(appearance?.background_video_url)
                : null;
        const vimeoId = getVimeoVideoId(appearance?.background_video_url);
        const filterStyle = getBackgroundFilter();

        return (
            <div
                className="w-full h-full rounded-xl flex flex-col relative"
                ref={previewRef}
                style={{
                    ...backgroundStyle,
                    overflowY: "auto",
                    msOverflowStyle: "none",
                    scrollbarWidth: "none",
                }}
            >
                <style jsx>{`
                    div::-webkit-scrollbar {
                        display: none;
                    }
                `}</style>
                <div className="absolute inset-0 z-0 h-full">
                    {appearance?.background === "video" && (
                        <>
                            {isPexelsVideo(appearance?.background_video_url) ? (
                                <video
                                    src={appearance.background_video_url}
                                    poster={
                                        appearance.background_thumbnail ||
                                        "/assets/default-video-thumbnail.jpg"
                                    }
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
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
                                backgroundImage:
                                    backgroundStyle.backgroundImage,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                                filter: filterStyle,
                            }}
                        />
                    )}
                </div>
                <div
                    className="relative z-10 flex flex-col p-4 overflow-x-hidden"
                    style={{
                        overflowY: "auto",
                        minHeight: "100%",
                        msOverflowStyle: "none",
                        scrollbarWidth: "none",
                    }}
                >
                    <style jsx>{`
                        div::-webkit-scrollbar {
                            display: none;
                        }
                    `}</style>
                    {layout === "banner" && bannerUrl && (
                        <div
                            className="w-full absolute left-0 right-0 top-0 z-5"
                            style={{
                                height: "120px",
                                width: "100%",
                                backgroundImage: `url(${bannerUrl})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                                borderRadius: 0,
                                margin: 0,
                            }}
                        />
                    )}
                    {layout === "imaged" && bannerUrl && (
                        <div
                            className="w-full absolute left-0 right-0 top-0 z-5"
                            style={{
                                height: "400px",
                                width: "100%",
                                backgroundImage: `url(${profileImage})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                                borderRadius: 0,
                                margin: 0,
                            }}
                        />
                    )}
                    <div className="flex justify-between items-start mb-4 z-10">
                        <div className="flex gap-2 z-10">
                            {pageSettings?.showSubscribe && (
                                <button
                                    className="flex items-center gap-2 text-sm z-10"
                                    style={{
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "16px",
                                        padding: "10px 20px",
                                        fontFamily: "Inter",
                                        fontWeight: 400,
                                        fontSize: "12px",
                                        lineHeight: "13px",
                                        color: "#000000",
                                    }}
                                    disabled
                                >
                                    <Bell
                                        size={14}
                                        style={{ color: "#000000" }}
                                    />
                                    Subscribe
                                </button>
                            )}
                        </div>
                        <div className="relative z-10">
                            {pageSettings?.showShareButton && (
                                <button
                                    className="flex items-center gap-2 text-sm hover:opacity-80 z-10"
                                    style={{
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "16px",
                                        padding: "10px 20px",
                                        fontFamily: "Inter",
                                        fontWeight: 400,
                                        fontSize: "10px",
                                        lineHeight: "13px",
                                        color: "#000000",
                                    }}
                                    onClick={handleCopyUrl}
                                >
                                    <Share2
                                        size={14}
                                        style={{ color: "#000000" }}
                                    />
                                    Share
                                    {showCopyTooltip && (
                                        <div className="absolute top-full mt-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md">
                                            Copied!
                                        </div>
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                    <div
                        className={`flex ${layout === "compact" ? "items-center gap-3" : "flex-col items-center"} mb-4 ${usernameOffset} z-10`}
                    >
                        {layout !== "imaged" && (
                            <img
                                src={profileImage}
                                alt="Profile"
                                className={`rounded-full ${profileSize} mb-${layout === "compact" ? "0" : "3"} ring-2`}
                                style={{ borderColor: profileRingColor }}
                            />
                        )}
                        {/* This container is now always centered */}
                        <div
                            className={`flex flex-col items-center text-center ${layout === "compact" ? "flex-1 w-full" : "w-full"}`}
                        >
                            <h3
                                className={`font-semibold z-10 w-full text-center`}
                                style={{
                                    fontSize: "18px",
                                    lineHeight: "28px",
                                    color: headerTextColor,
                                    textShadow,
                                    fontFamily:
                                        getTextStyle("titles").fontFamily,
                                    display: "-webkit-box",
                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    wordBreak: "break-word",
                                }}
                            >
                                {webpageTitle || "No Title"}
                            </h3>
                            <p
                                className="font-medium z-10 w-full text-center"
                                style={{
                                    fontSize: "12px",
                                    lineHeight: "16px",
                                    color: headerTextColor,
                                    textShadow,
                                    ...getTextStyle("subtitles"),
                                    display: "-webkit-box",
                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    wordBreak: "break-word",
                                }}
                            >
                                {webpageDescription || "No Tagline"}
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-wrap justify-center items-center gap-3 mb-4 z-10 px-1">
                        {socialIcons
                            .filter((icon) => icon.enabled)
                            .map((icon, idx) => renderSocialIcon(icon, idx))}
                    </div>
                    <div className="justify-center">
                        <TabsSection
                            activeTab={activePreviewTab}
                            setActiveTab={setActivePreviewTab}
                            design={designConfig}
                            disabledTabs={[
                                ...(currentTab === "Pix" ||
                                currentTab === "Album"
                                    ? ["Home"]
                                    : []),
                                ...(!showPixTab ? ["Pix"] : []),
                            ]}
                        />
                    </div>
                    <div className="space-y-2 z-10">
                        {activePreviewTab === "Home"
                            ? renderHomeContent()
                            : renderPixContent()}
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

    const HideLogoToggle = () => (
        <div className="p-4 bg-white border-gray-200 shrink-0">
            <div className="flex items-center justify-around">
                <div className="flex items-center">
                    <Switch color="primary" />
                    <span className="ml-3 text-sm font-medium text-gray-900/70">
                        Hide SocialAddress Logo
                    </span>
                </div>
                <div
                    className="flex items-center justify-center px-1 py-1 rounded-full text-white text-xs"
                    style={{
                        background:
                            "linear-gradient(118.18deg, #605BFF 12.06%, #AA54F5 89.68%)",
                    }}
                >
                    <svg
                        width="15"
                        height="14"
                        viewBox="0 0 15 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-1"
                    >
                        <path
                            d="M2.83329 12.5607H12.1666M7.20796 0.737993C7.23673 0.68573 7.27901 0.642148 7.33037 0.611795C7.38173 0.581442 7.4403 0.56543 7.49996 0.56543C7.55962 0.56543 7.61818 0.581442 7.66955 0.611795C7.72091 0.642148 7.76318 0.68573 7.79196 0.737993L9.75996 4.47399C9.80689 4.5605 9.87239 4.63555 9.95176 4.69374C10.0311 4.75193 10.1224 4.79183 10.219 4.81057C10.3156 4.8293 10.4152 4.82642 10.5106 4.80211C10.606 4.77781 10.6948 4.73269 10.7706 4.66999L13.622 2.22733C13.6767 2.18281 13.7441 2.1568 13.8146 2.15306C13.8851 2.14932 13.9549 2.16802 14.014 2.20649C14.0732 2.24496 14.1186 2.3012 14.1437 2.36712C14.1689 2.43304 14.1725 2.50524 14.154 2.57333L12.2646 9.40399C12.2261 9.54377 12.143 9.66716 12.028 9.75547C11.913 9.84377 11.7723 9.89217 11.6273 9.89333H3.37329C3.22818 9.89231 3.08736 9.84398 2.97222 9.75567C2.85707 9.66735 2.77389 9.54388 2.73529 9.40399L0.846624 2.57399C0.828124 2.50591 0.831705 2.43371 0.856851 2.36779C0.881998 2.30187 0.927412 2.24562 0.986558 2.20716C1.0457 2.16869 1.11553 2.14998 1.18598 2.15373C1.25644 2.15747 1.32389 2.18347 1.37862 2.22799L4.22929 4.67066C4.30516 4.73335 4.39396 4.77847 4.48933 4.80278C4.5847 4.82708 4.68427 4.82997 4.78089 4.81123C4.87751 4.7925 4.96878 4.7526 5.04815 4.6944C5.12752 4.63621 5.19303 4.56117 5.23996 4.47466L7.20796 0.737993Z"
                            stroke="white"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    Pro
                </div>
            </div>
        </div>
    );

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
                <div className="xl:flex flex-col justify-center w-full bg-[rgb(250,250,250)]">
                    <div className="pb-2 flex flex-col items-center justify-center">
                        <div className="w-full h-[78vh] bg-transparent rounded-2xl flex flex-col justify-center items-center overflow-hidden">
                            {/* PublishBar at the top (replaces UrlBar in the other preview) */}
                            <PublishBar
                                username={username}
                                onPublish={handlePublish}
                                onRevert={handleRevert}
                                canPublish={canPublish}
                                canRevert={canRevert}
                            />

                            <div
                                className="flex-grow rounded-2xl overflow-hidden max-w-[90%]"
                                // style={{ border: "6.05px solid #000000" }}
                            >
                                <style jsx>{`
                                    div::-webkit-scrollbar {
                                        display: none;
                                    }
                                `}</style>
                                {renderLayout()}
                            </div>
                            {/* <HideLogoToggle /> */}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col w-full h-[72vh] sm:h-[75vh] mt-4">
                    <div className="w-full max-w-sm mx-auto flex justify-center items-center rounded-3xl shadow-xl h-full flex-col overflow-hidden bg-transparent">
                        <PublishBar
                            username={username}
                            onPublish={handlePublish}
                            onRevert={handleRevert}
                        />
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
                        {/* <HideLogoToggle /> */}
                    </div>
                </div>
            )}
        </>
    );
}
