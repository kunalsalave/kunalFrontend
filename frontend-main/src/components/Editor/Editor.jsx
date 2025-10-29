import React, { useState, useEffect, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useNavigate, useLocation } from "react-router-dom";
import { useDesign } from "../../contexts/DesignContext";
import Sidebar from "../pix-editor-utils/Sidebar";
import Header from "../pix-editor-utils/Header";
import MobilePreview from "../pix-editor-utils/MobilePreview";
import SocialIconsEditor from "./Content/SocialIconsEditor";
import ContentTypes from "./Content/ContentTypes";
import ComponentDesign from "./Content/ComponentDesign";
import DesignTemplate from "./Design/DesignTemplate";
import HeaderTemplateSelector from "./Design/HeaderTemplateSelector";
import ColorPaletteComponent from "./Design/ColorPaletteComponent";
import AppearanceCustomizer from "./Design/AppearanceCustomizer";
import DesignSystem from "./Design/DesignSystem";
import TypefaceSelector from "./Design/TypefaceSelector";
import useDebounce from "../../hooks/useDebounce.js";
import PopUp from "./Content/PopUp.jsx";
import SocialAddressCard from "../ShareArea/SocialAddressCard";
import { ChevronLeft } from "lucide-react";
import { Switch } from "@heroui/react";
import {
    fetchWebpageData,
    setPageSettings,
    setProfileImage,
    setSocialIcons,
    setWebpageTitle,
    setWebpageDescription,
} from "../../redux/actions/authActions";
import {
    Trash2,
    Edit2,
    Layout,
    MoreVertical,
    ChevronRight,
    Plus,
    Home,
    Shield,
    PieChart,
    Users,
    Share2,
    X,
    User,
    LogOut,
    Settings,
    Copy,
    Menu,
    Bell,
    Eye,
    LayoutDashboard,
    Calendar,
    Lock,
    BarChart2,
    Image,
    ChevronDown,
    MoreHorizontal,
    ShieldCheck,
    Edit3,
} from "lucide-react";
import { Tabs, Tab } from "@heroui/react";
import { authAPI } from "../../services/auth";
import { editorApi } from "../../services/editor.js";
import { useDispatch, useSelector } from "react-redux";
import UpgradeToPro from "../common/UpgradeToPro.jsx";
import ImageUpload from "../common/ImageUpload.jsx";
import showToast from "../../utils/toast.js";
import { pixAPI } from "../../services/pix";
import ProfileModal from "./ProfileModal";
import updateUserAPI from "../../services/updateUser.js";
// import toast from "react-hot-toast";

const TITLE_CHARAC_LIMIT = 60;
const DESC_CHARAC_LIMIT = 250;

export default function Editor() {
    const editorScrollRef = useRef(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {
        user,
        username,
        profile_url,
        pageSettings,
        socialIcons,
        webpageTitle,
        webpageDescription,
    } = useSelector((state) => state.auth);
    const { designConfig, updateDesignConfig } = useDesign();
    const [activeTab, setActiveTab] = useState("Module");
    const [profileName, setProfileName] = useState(webpageTitle || "");
    const [profileDescription, setProfileDescription] = useState(
        webpageDescription || ""
    );
    const [editingProfileName, setEditingProfileName] = useState(false);
    const [editingProfileDesc, setEditingProfileDesc] = useState(false);
    const [currentTab, setCurrentTab] = useState("SA");
    const [showMobilePreview, setShowMobilePreview] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const [userProfile, setUserProfile] = useState({});
    const [collections, setCollections] = useState([]);
    const [webpageData, setWebpageData] = useState({
        popup_status: false,
        popup_props: null,
        webpage_id: null,
    });
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [upgradeDescription, setUpgradeDescription] = useState("");
    const userSettings = useSelector((state) => state.auth.userSettings);
    const debouncedProfileDescription = useDebounce(profileDescription, 500);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [libraryImages, setLibraryImages] = useState([]);
    const [activeCollectionId, setActiveCollectionId] = useState(null);
    const location = useLocation();
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);

    useEffect(() => {
        if (location.state?.fromTemplateSelection) {
            setShowWelcomeModal(true);
            navigate(location.pathname, { replace: true, state: {} });
        }
    }, [location, navigate]);

    useEffect(() => {
        if (username) {
            dispatch(fetchWebpageData(username));
        }
    }, [dispatch, username]);

    useEffect(() => {
        setProfileName(webpageTitle || "");
    }, [webpageTitle]);

    useEffect(() => {
        setProfileDescription(webpageDescription || "");
    }, [webpageDescription]);

    useEffect(() => {
        const fetchLibraryImages = async () => {
            try {
                const response = await pixAPI.getLibrary(
                    designConfig.client_id
                );
                if (response.success && response.data) {
                    setLibraryImages(
                        response.data
                            .filter((item) => item.type === "image")
                            .map((item) => ({
                                id: item.libraryId,
                                src: item.url,
                            }))
                    );
                } else {
                    showToast({
                        title: "Error",
                        description: "Failed to fetch library images",
                        color: "danger",
                        shouldShowTimeoutProgress: true,
                        timeout: 3000,
                    });
                }
            } catch (err) {
                showToast({
                    title: "Error",
                    description: "Network error fetching library images",
                    color: "danger",
                    shouldShowTimeoutProgress: true,
                    timeout: 3000,
                });
            }
        };
        fetchLibraryImages();
    }, [designConfig?.client_id]);

    useEffect(() => {
        if (debouncedProfileDescription === "") return;

        const updateDescription = async () => {
            try {
                const response = await editorApi.updateWebPage({
                    description: debouncedProfileDescription,
                });
                if (response.success) {
                    dispatch(
                        setWebpageDescription(debouncedProfileDescription)
                    );
                } else {
                    console.error(
                        "Failed to update description:",
                        response.message
                    );
                }
            } catch (err) {
                console.error("Error updating description:", err);
            }
        };

        updateDescription();
    }, [debouncedProfileDescription, dispatch]);

    const handlePopupUpdate = (updates) => {
        setWebpageData((prevData) => ({ ...prevData, ...updates }));
    };

    const handleProfileChange = async (field, value) => {
        setUserProfile({ ...userProfile, [field]: value });
        if (field === "name") {
            try {
                const response = await editorApi.updateWebPage({
                    title: value,
                });
                if (response.success) {
                    dispatch(setWebpageTitle(value));
                } else {
                    console.error("Failed to update title:", response.message);
                }
            } catch (err) {
                console.error("Error updating title:", err);
            }
        }
    };

    const handleProfileImageUpdate = async (uploadedImage) => {
        // The backend response provides `mediaUrl`. Fall back to `url` for library items.
        const newImageUrl = uploadedImage.mediaUrl || uploadedImage.url;

        if (newImageUrl) {
            // Dispatch the action to update the profile_url in the Redux store.
            dispatch(setProfileImage(newImageUrl));
            console.log("Profile image updated to:", newImageUrl);

            const colorPaletteResponse = await updateUserAPI.getPalette(true);

            if (colorPaletteResponse.success) {
                const { colorPalette } = colorPaletteResponse;
                if (colorPalette && colorPalette.appliedPalette) {
                    updateDesignConfig({
                        color_palate: colorPalette,
                    });
                }

                showToast({
                    title: "Success",
                    description: "Profile picture updated!",
                    color: "success",
                });
                setShowUploadModal(false); // Close the modal on success
            }
        } else {
            showToast({
                title: "Error",
                description: "Upload failed to return a valid image URL.",
                color: "danger",
            });
        }
    };

    const handleLogout = async () => {
        try {
            await authAPI.logout();
            navigate("/");
        } catch (error) {
            console.error("Logout failed:", error);
            navigate("/");
        }
    };

    const handleTemplateChange = (template) => {
        updateDesignConfig({
            color_palate: {
                colors: {
                    ...designConfig.color_palate.colors,
                    background:
                        template.backgroundColor ||
                        designConfig.color_palate.colors.primary,
                },
            },
        });
    };

    const handleLayoutChange = (layoutId) => {
        updateDesignConfig({
            header_design: { ...designConfig.header_design, Layout: layoutId },
        });
    };

    const handleIconStyleChange = (styleId) => {
        updateDesignConfig({
            header_design: {
                ...designConfig.header_design,
                "social-icon-style": styleId,
            },
        });
    };

    const handleColorChange = (colorSet) => {
        updateDesignConfig({
            color_palate: { colors: colorSet },
        });
    };

    const handleAppearanceChange = (settings) => {
        updateDesignConfig(settings);
    };

    const handleFontChange = (font) => {
        updateDesignConfig({
            text_props: {
                ...designConfig.text_props,
                titles: font,
                subtitles: font,
            },
        });
    };

    const onDragEnd = async (result) => {
        const { source, destination } = result;
        if (
            !destination ||
            (destination.droppableId === source.droppableId &&
                destination.index === source.index)
        ) {
            return;
        }
        const reorderedCollections = [...collections];
        const [movedItem] = reorderedCollections.splice(result.source.index, 1);
        reorderedCollections.splice(result.destination.index, 0, movedItem);

        const updatedCollections = reorderedCollections.map((item, index) => ({
            ...item,
        }));

        setCollections(updatedCollections);

        const reorderPayload = updatedCollections.map((item) => ({
            component_id: item.component_id,
            display_order: item.display_order,
        }));

        try {
            const items = reorderPayload.map((item) => ({
                component_id: item.component_id,
                display_order: item.display_order,
            }));
            const response = await editorApi.reorderComponents(items);
            if (!response.success) {
                console.error("Backend failed to reorder:", response.message);
                setCollections(collections);
            } else {
                showToast({
                    title: "Success",
                    description: "Modules reordered successfully",
                    color: "success",
                });
            }
        } catch (error) {
            console.error("🚨 Reorder API error:", error);
        }
    };

    const handlePageSettingChange = async (setting) => {
        if (!userSettings) {
            console.error("Plan details not loaded yet.");
            return;
        }

        if (
            setting === "showSubscribe" &&
            pageSettings.showSubscribe &&
            !userSettings.show_subscribe
        ) {
            setUpgradeDescription(
                "Disabling the subscribe button is a Pro feature."
            );
            setShowUpgradeModal(true);
            return;
        }
        if (
            setting === "showShareButton" &&
            pageSettings.showShareButton &&
            !userSettings.show_share
        ) {
            setUpgradeDescription(
                "Disabling the share button is a Pro feature."
            );
            setShowUpgradeModal(true);
            return;
        }
        if (
            setting === "showPWA" &&
            !pageSettings.showPWA &&
            !userSettings.show_pwa
        ) {
            setUpgradeDescription(
                "Install App functionality is a Pro feature."
            );
            setShowUpgradeModal(true);
            return;
        }
        const newSettings = {
            ...pageSettings,
            [setting]: !pageSettings[setting],
        };
        dispatch(setPageSettings(newSettings));

        try {
            const response = await editorApi.updateWebPage({
                page_settings: newSettings,
            });
            if (response.success) {
                // dispatch(setPageSettings(newSettings));
                console.log("✅ Page settings updated successfully");
            } else {
                console.error(
                    "🚨 Failed to update page settings:",
                    response.message
                );
                dispatch(setPageSettings(pageSettings));
            }
        } catch (err) {
            console.error("Error updating page settings:", err);
            dispatch(setPageSettings(pageSettings));
        }
    };

    const handleMobilePreviewToggle = (show) => {
        if (show) {
            setShowMobilePreview(true);
            setTimeout(() => setIsAnimating(true), 10);
        } else {
            setIsAnimating(false);
            setTimeout(() => setShowMobilePreview(false), 500);
        }
    };
    useEffect(() => {
        if (editorScrollRef.current) {
            editorScrollRef.current.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    }, [activeTab]);

    return (
        <div className="flex h-screen bg-[rgb(250,250,250)] overflow-hidden">
            <Sidebar
                currentTab={currentTab}
                setCurrentTab={setCurrentTab}
                navigate={navigate}
            />
            <div className="flex-1 flex flex-col overflow-hidden bg-[rgb(250,250,250)]">
                <Header
                    title="Home"
                    showMobilePreview={showMobilePreview}
                    setShowMobilePreview={handleMobilePreviewToggle}
                />
                <div className="flex flex-1 overflow-hidden flex-col md:flex-row bg-[rgb(250,250,250)] ">
                    <div className="flex-1 overflow-hidden border-r border-gray-200 bg-[rgb(250,250,250)] scrollbar-hide w-full xl:w-[73%]">
                        <div className="flex w-full flex-col mt-4 md:mt-8 ml-4 md:ml-8">
                            <Tabs
                                aria-label="Editor Options"
                                selectedKey={activeTab}
                                onSelectionChange={setActiveTab}
                                radius="full"
                                variant="light"
                            >
                                <Tab key="Module" title="Modules" />
                                <Tab key="Design" title="Design" />
                            </Tabs>
                        </div>
                        <div
                            className="px-4 md:px-8 bg-[rgb(250,250,250)] overflow-y-auto max-h-[80vh] pb-[88px] md:pb-5 overflow-x-hidden"
                            ref={editorScrollRef}
                        >
                            {activeTab === "Module" && (
                                <>
                                    <div className="rounded-lg  mb-4 px-2">
                                        <h3 className="text-sm font-bold mb-4">
                                            Page Settings
                                        </h3>

                                        {!pageSettings ? (
                                            <p className="text-sm text-gray-500">
                                                Loading settings...
                                            </p>
                                        ) : (
                                            <div className="flex flex-col sm:flex-row sm:space-x-10 space-y-4 sm:space-y-0">
                                                {[
                                                    {
                                                        label: "Show subscribe button",
                                                        key: "showSubscribe",
                                                    },
                                                    {
                                                        label: "Show share button",
                                                        key: "showShareButton",
                                                    },
                                                    // {
                                                    //     label: "Install App",
                                                    //     key: "showPWA",
                                                    // },
                                                ].map(({ label, key }) => (
                                                    <div
                                                        key={key}
                                                        className="flex items-center justify-start space-x-2 sm:w-auto w-full"
                                                    >
                                                        <Switch
                                                            isSelected={
                                                                pageSettings[
                                                                key
                                                                ]
                                                            }
                                                            onChange={() =>
                                                                handlePageSettingChange(
                                                                    key
                                                                )
                                                            }
                                                        />
                                                        <span className="text-sm text-gray-700">
                                                            {label}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="bg-white rounded-[20px] shadow-sm py-2 mb-4 border border-gray-200 hover:shadow-md transition-shadow duration-300 min-h-[200px]">
                                        <div className="flex flex-col px-[20px] gap-1">
                                            <div className="flex items-center">
                                                <div className="relative mr-4 group">
                                                    <img
                                                        src={
                                                            profile_url ||
                                                            "/assets/default-image.jpg"
                                                        }
                                                        alt="Profile"
                                                        className="rounded-full w-14 h-14 md:w-[72px] md:h-[72px] group-hover:ring-2 group-hover:ring-blue-400 transition-all duration-300"
                                                    />
                                                    <div
                                                        className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-20 rounded-full flex items-center justify-center cursor-pointer"
                                                        onClick={() =>
                                                            setShowUploadModal(
                                                                true
                                                            )
                                                        }
                                                    >
                                                        <img
                                                            src="/assets/Pencil.png"
                                                            alt="Edit"
                                                            className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex items-center flex-1 ">
                                                    <div className="relative w-full">
                                                        <span className="absolute invisible whitespace-pre font-bold text-base md:text-lg">
                                                            {profileName ||
                                                                "No Title"}
                                                        </span>
                                                        <input
                                                            type="text"
                                                            className={`text-wrap text-base md:text-lg font-bold rounded w-full transition-colors duration-300 p-2 ${editingProfileName
                                                                    ? "bg-blue-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                                    : "bg-transparent border-none focus:outline-none"
                                                                } ${editingProfileName ? "pb-5 sm:pb-3 md:pb-2" : ""} `}
                                                            // style={{
                                                            //     width: `${(profileName || "No Title").length + 1}ch`,
                                                            // }}
                                                            value={profileName}
                                                            placeholder="No Title"
                                                            onChange={(e) => {
                                                                setProfileName(
                                                                    e.target
                                                                        .value
                                                                );
                                                                setUserProfile({
                                                                    ...userProfile,
                                                                    name: e.target.value
                                                                        .toLowerCase()
                                                                        .replace(
                                                                            /\s+/g,
                                                                            "_"
                                                                        ),
                                                                });
                                                            }}
                                                            onKeyDown={(e) => {
                                                                if (
                                                                    e.key ===
                                                                    "Enter" &&
                                                                    !e.shiftKey
                                                                ) {
                                                                    e.preventDefault();
                                                                    handleProfileChange(
                                                                        "name",
                                                                        profileName
                                                                    );
                                                                    setEditingProfileName(
                                                                        false
                                                                    );
                                                                }
                                                            }}
                                                            onBlur={() => {
                                                                handleProfileChange(
                                                                    "name",
                                                                    profileName
                                                                );
                                                                setEditingProfileName(
                                                                    false
                                                                );
                                                            }}
                                                            readOnly={
                                                                !editingProfileName
                                                            }
                                                            autoFocus={
                                                                editingProfileName
                                                            }
                                                            onClick={() =>
                                                                setEditingProfileName(
                                                                    true
                                                                )
                                                            }
                                                            maxLength={
                                                                TITLE_CHARAC_LIMIT
                                                            }
                                                        />
                                                        {editingProfileName && (
                                                            <div
                                                                className={`absolute right-2 bottom-1 text-[10px] ${profileName.length >=
                                                                        TITLE_CHARAC_LIMIT
                                                                        ? "text-red-500"
                                                                        : "text-gray-500"
                                                                    }`}
                                                            >
                                                                {
                                                                    profileName.length
                                                                }{" "}
                                                                /{" "}
                                                                {
                                                                    TITLE_CHARAC_LIMIT
                                                                }
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-center text-s text-gray-500 mb-4 w-full gap-1 relative">
                                                <textarea
                                                    rows={
                                                        editingProfileDesc
                                                            ? (window.innerWidth < 390 ? 8
                                                                : window.innerWidth < 450 ? 6
                                                                    : window.innerWidth < 600 ? 5
                                                                        : window.innerWidth < 820 ? 4
                                                                            : window.innerWidth > 2560 ? 2
                                                                                : 3)
                                                            : (window.innerWidth < 390 ? 7
                                                                : window.innerWidth < 450 ? 5
                                                                    : window.innerWidth < 600 ? 4
                                                                        : window.innerWidth < 820 ? 3
                                                                            : window.innerWidth > 2560 ? 1
                                                                                : 2)
                                                    }
                                                    className={`resize-none w-full text-xs rounded p-2 mb-0 transition-colors duration-300 ${editingProfileDesc
                                                            ? "bg-blue-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                            : "bg-transparent focus:outline-none"
                                                        } ${editingProfileDesc ? "pb-5 sm:pb-3 md:pb-2" : ""}`}
                                                    value={profileDescription}
                                                    placeholder="No Tagline"
                                                    onChange={(e) =>
                                                        setProfileDescription(
                                                            e.target.value
                                                        )
                                                    }
                                                    onKeyDown={(e) => {
                                                        if (
                                                            e.key === "Enter" &&
                                                            !e.shiftKey
                                                        ) {
                                                            e.preventDefault();
                                                            setEditingProfileDesc(
                                                                false
                                                            );
                                                        }
                                                    }}
                                                    onBlur={() => {
                                                        setEditingProfileDesc(
                                                            false
                                                        );
                                                    }}
                                                    readOnly={
                                                        !editingProfileDesc
                                                    }
                                                    autoFocus={
                                                        editingProfileDesc
                                                    }
                                                    onClick={() =>
                                                        setEditingProfileDesc(
                                                            true
                                                        )
                                                    }
                                                    maxLength={
                                                        DESC_CHARAC_LIMIT
                                                    }
                                                />
                                                {editingProfileDesc && (
                                                    <div
                                                        className={`absolute right-2 bottom-1 text-[10px] ${profileDescription.length >=
                                                                DESC_CHARAC_LIMIT
                                                                ? "text-red-500"
                                                                : "text-gray-500"
                                                            }`}
                                                    >
                                                        {
                                                            profileDescription.length
                                                        }{" "}
                                                        / {DESC_CHARAC_LIMIT}
                                                    </div>
                                                )}
                                            </div>
                                            <SocialIconsEditor />
                                        </div>
                                    </div>
                                    <PopUp
                                        status={webpageData.popup_status}
                                        props={webpageData.popup_props}
                                        onUpdate={handlePopupUpdate}
                                    />
                                    <ContentTypes
                                        collections={collections}
                                        setCollections={setCollections}
                                        onDragEnd={onDragEnd}
                                        scrollContainerRef={editorScrollRef}
                                        libraryImages={libraryImages}
                                        setLibraryImages={setLibraryImages}
                                        activeCollectionId={activeCollectionId}
                                        setActiveCollectionId={
                                            setActiveCollectionId
                                        }
                                        username={username}
                                    />
                                </>
                            )}
                            {activeTab === "Design" && (
                                <div className="flex flex-col items-center w-full gap-6">
                                    <DesignTemplate
                                        onTemplateSelect={handleTemplateChange}
                                    />
                                    <HeaderTemplateSelector
                                        designConfig={designConfig}
                                        updateDesignConfig={updateDesignConfig}
                                        onLayoutChange={handleLayoutChange}
                                        onIconStyleChange={
                                            handleIconStyleChange
                                        }
                                        webpageTitle={webpageTitle}
                                        webpageDescription={webpageDescription}
                                        profile_url={profile_url}
                                    />
                                    <ColorPaletteComponent
                                        onColorChange={handleColorChange}
                                    />
                                    <AppearanceCustomizer
                                        designConfig={designConfig}
                                        updateDesignConfig={updateDesignConfig}
                                        onAppearanceChange={
                                            handleAppearanceChange
                                        }
                                    />
                                    <DesignSystem
                                        designConfig={designConfig}
                                        updateDesignConfig={updateDesignConfig}
                                    />
                                    <TypefaceSelector
                                        designConfig={designConfig}
                                        updateDesignConfig={updateDesignConfig}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="hidden xl:flex xl:w-[27%] justify-center">
                        <MobilePreview
                            profileName={profileName}
                            userProfile={userProfile}
                            collections={collections}
                            currentTab={currentTab}
                            showPixTab={true}
                            pageSettings={pageSettings}
                            profileDescription={profileDescription}
                            activeCollectionId={activeCollectionId}
                        />
                    </div>
                </div>

                {showMobilePreview && (
                    <div className="fixed inset-0 z-50 xl:hidden">
                        <div
                            className={`absolute inset-0 bg-black transition-opacity duration-500 ease-in-out ${isAnimating ? "bg-opacity-50" : "bg-opacity-0"
                                }`}
                            onClick={() => handleMobilePreviewToggle(false)}
                        />

                        <div
                            className={`absolute top-0 right-0 h-full w-full bg-white shadow-2xl transform transition-transform duration-500 ease-in-out flex flex-col ${isAnimating
                                    ? "translate-x-0"
                                    : "translate-x-full"
                                }`}
                        >
                            <div className="flex items-center justify-between p-4 border-b bg-gray-50 flex-shrink-0">
                                <button
                                    onClick={() =>
                                        handleMobilePreviewToggle(false)
                                    }
                                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5 text-gray-600" />
                                </button>
                                <h3 className="text-lg font-semibold text-gray-900 p-0">
                                    Social Address
                                </h3>
                                <div className="relative">
                                    <button
                                        onClick={() =>
                                            setShowShareModal((prev) => !prev)
                                        }
                                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                                    >
                                        <img
                                            src="/assets/Share.svg"
                                            alt="Share"
                                            className="w-5 h-5"
                                        />
                                    </button>
                                    {showShareModal && (
                                        <div className="absolute right-0 top-12 mt-2 z-50">
                                            <SocialAddressCard />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto bg-[rgb(250,250,250)]">
                                <div className="w-full flex justify-center">
                                    <MobilePreview
                                        profileName={profileName}
                                        userProfile={userProfile}
                                        socialIcons={socialIcons}
                                        collections={collections}
                                        currentTab={currentTab}
                                        showPixTab={true}
                                        pageSettings={pageSettings}
                                        profileDescription={profileDescription}
                                        activeCollectionId={activeCollectionId}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {showUploadModal && (
                <ImageUpload
                    onClose={() => setShowUploadModal(false)}
                    onImagesUploaded={handleProfileImageUpdate}
                    libraryImages={libraryImages}
                    setLibraryImages={setLibraryImages}
                    targetType="profile"
                    targetId={user?.id}
                    allowMultiple={false}
                />
            )}
            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description={upgradeDescription}
            />
            {showWelcomeModal && (
                <ProfileModal
                    isOpen={showWelcomeModal}
                    onClose={() => setShowWelcomeModal(false)}
                />
            )}
        </div>
    );
}
