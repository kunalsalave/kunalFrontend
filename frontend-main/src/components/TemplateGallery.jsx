import { useState, useEffect, useRef } from "react";
import SecurityGroups from "./CollectionsArea/SecurityGroups";
import ScheduleComponent from "./CollectionsArea/ScheduleComponent";
import SocialAddressCard from "./ShareArea/SocialAddressCard";
import { ChartLineUp } from "phosphor-react";
import Design from "./Editor/Design/Design";
// import CollectionsComponent from './CollectionsComponent';

import LayoutSelector from "./CollectionsArea/LayoutSelector"; // Make sure this is imported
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
} from "lucide-react";
import { authAPI } from "../services/auth"; // Updated import to use authAPI
import { useNavigate } from "react-router-dom";

export default function TemplateGallery() {
  const [hoveredSocialIcon, setHoveredSocialIcon] = useState(null);
  const [hoveredCollection, setHoveredCollection] = useState(null);
  const [activeTab, setActiveTab] = useState("manual");
  const [profileName, setProfileName] = useState("durgesh_tekale");
  const [profileDescription, setProfileDescription] = useState("");
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [selectedIconIndex, setSelectedIconIndex] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCopyTooltip, setShowCopyTooltip] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingProfileName, setEditingProfileName] = useState(false);
  const [editingProfileDesc, setEditingProfileDesc] = useState(false);
  const [editingCollectionTitle, setEditingCollectionTitle] = useState(null);
  const [editingField, setEditingField] = useState({ type: null, index: null });
  const [showIconDropdown, setShowIconDropdown] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState("");
  const [newIconUrl, setNewIconUrl] = useState("");
  const [newIconEnabled, setNewIconEnabled] = useState(true);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [profileUsername, setProfileUsername] = useState("durgesh_tekale");
  const [editingCollectionSubtitle, setEditingCollectionSubtitle] =
    useState(null);
  const [editingCollectionLink, setEditingCollectionLink] = useState(null);
  const [activeEditor, setActiveEditor] = useState("manual");
  const [isEditingIcons, setIsEditingIcons] = useState(false);
  const [openSecurityGroupIndex, setOpenSecurityGroupIndex] = useState(null);
  const [openCalendarIndex, setOpenCalendarIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [openLayoutIndex, setOpenLayoutIndex] = useState(null);
  const [isMoreModalOpen, setIsMoreModalOpen] = useState(false);
  const [showContentDropdown, setShowContentDropdown] = useState(false);
  const [selectedContent, setSelectedContent] = useState(null);

  const [currentTab, setCurrentTab] = useState("SA");
  //  const [selectedLayout, setSelectedLayout] = useState("classic"); // or similar

  const userMenuRef = useRef(null);
  const sidebarRef = useRef(null);
  const iconDropdownRef = useRef(null);
  const navigate = useNavigate();

  // Social media platforms with real logos and their corresponding icon paths
  const socialIconTypes = [
    {
      value: "facebook",
      label: "Facebook",
      logo: "assets/AddSocialiconButton/Facebook.png",
      icon: "/assets/Icons/Facebookicon.svg",
    },
    {
      value: "instagram",
      label: "Instagram",
      logo: "/assets/AddSocialiconButton/Instagram.png",
      icon: "/assets/Icons/Instagramicon.svg",
    },
    {
      value: "x",
      label: "X",
      logo: "/assets/AddSocialiconButton/Twitter.png",
      icon: "/assets/Icons/twitter-icon.png",
    },
    {
      value: "email",
      label: "Email",
      logo: "/assets/AddSocialiconButton/Mail.png",
      icon: "/assets/Icons/email-icon.png",
    },
    {
      value: "youtube",
      label: "Youtube",
      logo: "/assets/AddSocialiconButton/Youtube.png",
      icon: "/assets/Icons/Youtubeicon.svg",
    },
    {
      value: "whatsapp",
      label: "WhatsApp",
      logo: "/assets/AddSocialiconButton/Whatsapp.png",
      icon: "/assets/Icons/whatsapp-icon.png",
    },
    {
      value: "mobile",
      label: "Mobile No.",
      logo: "/assets/AddSocialiconButton/Phone.png",
      icon: "/assets/Icons/phone-icon.png",
    },
  ];

  const contentTypes = [
    {
      id: "link",
      name: "Link",
      imagePath: "/assets/AddContentButton/Linkicon.svg",
      color: "bg-blue-500",
    },
    {
      id: "video",
      name: "Video",
      imagePath: "/assets/AddContentButton/Vedioicon.svg",
      color: "bg-green-500",
    },
    {
      id: "image",
      name: "Image",
      imagePath: "/assets/AddContentButton/Imageicon.svg",
      color: "bg-orange-500",
    },
    {
      id: "music",
      name: "Music",
      imagePath: "/assets/AddContentButton/MusicIcon.svg",
      color: "bg-red-500",
    },
    {
      id: "feed",
      name: "Feed",
      imagePath: "/assets/AddContentButton/Feedicon.svg",
      color: "bg-purple-500",
    },
    {
      id: "space",
      name: "Space",
      imagePath: "/assets/AddContentButton/Spacicon.svg",
      color: "bg-indigo-500",
    },
    {
      id: "sawall",
      name: "SA Wall",
      imagePath: "/assets/AddContentButton/SAwall.png",
      color: "bg-pink-500",
    },
  ];

  const [socialIcons, setSocialIcons] = useState([]);

  const [collections, setCollections] = useState([
    { title: "Portfolio website", enabled: true, image: false },
    { title: "Behance", enabled: true, image: false },
  ]);

  const [userProfile, setUserProfile] = useState({
    name: "durgesh_tekale",
    title: "UI UX Designer",
    image: "/assets/AboutUs/Women.png",
  });

  const handlePixNavigation = () => {
    setCurrentTab("PIX");
    navigate("/Pix");
  };

  // Add handlers for other navigation items
  const handleSANavigation = () => {
    setCurrentTab("SA");
    // Your SA navigation logic here
  };

  const handleConnectNavigation = () => {
    setCurrentTab("Connect");
    // Your Connect navigation logic here
  };

  const handleAnalyticsNavigation = () => {
    setCurrentTab("Analytics");
    // Your Analytics navigation logic here
  };

  const handleSubscribersNavigation = () => {
    setCurrentTab("Subscribers");
    navigate("/Subscribers");
    // Your Subscribers navigation logic here
  };

  const handleSecurityNavigation = () => {
    setCurrentTab("Security");
    // Your Security navigation logic here
  };
  // Check if the screen is large enough to be considered Nest Hub
  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  // Close user menu, sidebar, and icon dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }

      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        !event.target.closest("[data-menu-toggle]") &&
        window.innerWidth < 768
      ) {
        setSidebarOpen(false);
      }

      if (
        iconDropdownRef.current &&
        !iconDropdownRef.current.contains(event.target) &&
        !event.target.closest("[data-icon-toggle]")
      ) {
        setShowIconDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle window resize to auto close sidebar on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Handle copy URL functionality
  const handleCopyUrl = () => {
    navigator.clipboard.writeText("socialaddress.in/durgesh_tekale");
    setShowCopyTooltip(true);
    setTimeout(() => setShowCopyTooltip(false), 2000);
  };

  const addSocialIcon = () => {
    setShowIconDropdown(!showIconDropdown);
    setSelectedIconIndex(null);
  };

  const deleteCollection = (indexToDelete) => {
    setCollections((prev) => prev.filter((_, i) => i !== indexToDelete));
  };

  const addSocialIconWithType = (type) => {
    const newIcon = {
      type: type,
      url: "",
      enabled: true,
    };

    setSocialIcons([...socialIcons, newIcon]);
    setShowIconDropdown(false);
  };

  const selectIcon = (iconType) => {
    if (selectedIconIndex !== null) {
      const newIcons = [...socialIcons];
      newIcons[selectedIconIndex].type = iconType;
      setSocialIcons(newIcons);
    } else {
      setSocialIcons([
        ...socialIcons,
        { type: iconType, url: "", enabled: true },
      ]);
    }
    setShowIconDropdown(false);
  };

  const addNewSocialIcon = () => {
    if (!selectedPlatform) return;

    const alreadyExists = socialIcons.some(
      (icon) => icon.type === selectedPlatform
    );
    if (alreadyExists) return;

    const newIcon = {
      type: selectedPlatform,
      url: `https://www.${selectedPlatform}.com/`,
      enabled: true,
    };

    setSocialIcons([...socialIcons, newIcon]);
    setSelectedPlatform(null);
  };

  const addCollection = () => {
    if (!selectedContent) return;

    const newCollection = {
      title: "New Collection",
      subtitle: "",
      link: "",
      enabled: true,
      selectedContent: selectedContent,
    };

    setCollections([...collections, newCollection]);
    setSelectedContent(null);
    setShowContentDropdown(false);
  };

  const toggleImageForCollection = (index) => {
    const newCollections = [...collections];
    newCollections[index].image = !newCollections[index].image;
    setCollections(newCollections);
  };

  const removeSocialIcon = (index) => {
    const newIcons = [...socialIcons];
    newIcons.splice(index, 1);
    setSocialIcons(newIcons);
  };

  const removeCollection = (index) => {
    const newCollections = [...collections];
    newCollections.splice(index, 1);
    setCollections(newCollections);
  };

  const updateSocialIcon = (index, field, value) => {
    const newIcons = [...socialIcons];
    newIcons[index][field] = value;
    setSocialIcons(newIcons);
  };

  const updateCollection = (index, field, value) => {
    const newCollections = [...collections];
    newCollections[index][field] = value;
    setCollections(newCollections);
  };

  const handleProfileChange = (field, value) => {
    setUserProfile({
      ...userProfile,
      [field]: value,
    });
  };

  const openIconEditor = (index) => {
    setSelectedIconIndex(index);
    setShowIconDropdown(true);
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const getIconLogo = (type) => {
    const iconType = socialIconTypes.find((icon) => icon.value === type);
    return iconType ? iconType.logo : "/default-icon.png";
  };

  const getIconImage = (type) => {
    const iconType = socialIconTypes.find((icon) => icon.value === type);
    return iconType ? iconType.icon : "/default-icon.png";
  };

  const getIconColor = (type) => {
    const iconType = socialIconTypes.find((icon) => icon.value === type);
    return iconType ? iconType.color : "bg-gray-500";
  };

  // Updated logout handler to use session-based auth
  const handleLogout = async () => {
    try {
      await authAPI.logout(); // Calls the backend to clear the session
      navigate("/"); // Redirect to landing page
    } catch (error) {
      console.error("Logout failed:", error);
      navigate("/"); // Redirect even if logout fails to ensure user is logged out
    }
  };

  return (
    <div className="flex h-screen bg-[rgb(250,250,250)] overflow-hidden">
      {/* Mobile Bottom Navigation */}
      <div className="relative">
        {/* Main Content Wrapper - Add padding bottom for mobile */}
        <div className="md:pb-0 pb-20">
          {" "}
          {/* 20 = 5rem, adjust as needed */}
          {/* Your main content goes here */}
          {/* This padding ensures content doesn't get covered by bottom nav */}
        </div>

        {/* Bottom Navigation - Mobile Only */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20 safe-area-inset-bottom">
          <div className="flex justify-around items-center py-2 px-2">
            {/* SA Page */}
            <div
              className="flex flex-col items-center space-y-1 cursor-pointer min-w-0 flex-1"
              onClick={handleSANavigation}
            >
              <div
                className={`p-2 rounded-lg transition-colors ${currentTab === "SA"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
                  }`}
                style={
                  currentTab === "SA"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
              >
                <img
                  src="/assets/Sidebar_icons/SApage.png"
                  alt="SA Page"
                  className="w-5 h-5"
                />
              </div>
              <span
                className={`text-xs transition-colors truncate ${currentTab === "SA"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
                  }`}
              >
                SA
              </span>
            </div>

            {/* PIX - Updated with onClick */}
            <div
              className="flex flex-col items-center space-y-1 cursor-pointer min-w-0 flex-1"
              onClick={handlePixNavigation}
            >
              <div
                className={`p-2 rounded-lg transition-colors ${currentTab === "PIX"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
                  }`}
                style={
                  currentTab === "PIX"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
              >
                <img
                  src="/assets/Sidebar_icons/PIX.png"
                  alt="PIX"
                  className="w-5 h-5"
                />
              </div>
              <span
                className={`text-xs transition-colors truncate ${currentTab === "PIX"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
                  }`}
              >
                PIX
              </span>
            </div>

            {/* Connect */}
            <div
              className="flex flex-col items-center space-y-1 cursor-pointer min-w-0 flex-1"
              onClick={handleConnectNavigation}
            >
              <div
                className={`p-2 rounded-lg transition-colors ${currentTab === "Connect"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
                  }`}
                style={
                  currentTab === "Connect"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
              >
                <img
                  src="/assets/Sidebar_icons/Connect.png"
                  alt="Connect"
                  className="w-5 h-5"
                />
              </div>
              <span
                className={`text-xs transition-colors truncate ${currentTab === "Connect"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
                  }`}
              >
                Connect
              </span>
            </div>

            {/* Subscribers */}
            <div
              className="flex flex-col items-center space-y-1 cursor-pointer min-w-0 flex-1"
              onClick={handleSubscribersNavigation}
            >
              <div
                className={`p-2 rounded-lg transition-colors ${currentTab === "Subscribers"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
                  }`}
                style={
                  currentTab === "Subscribers"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
              >
                <img
                  src="/assets/Sidebar_icons/Subscribers.png"
                  alt="Subscribers"
                  className="w-5 h-5"
                />
              </div>
              <span
                className={`text-xs transition-colors truncate ${currentTab === "Subscribers"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
                  }`}
              >
                Subscribers
              </span>
            </div>

            {/* More */}
            <div
              className="flex flex-col items-center space-y-1 cursor-pointer min-w-0 flex-1"
              onClick={() => setIsMoreModalOpen(true)}
            >
              <div className="p-2 rounded-lg text-gray-500">
                <Menu size={18} className="text-gray-500" />
              </div>
              <span className="text-xs text-gray-500 truncate">More</span>
            </div>
          </div>
        </div>

        {/* More Modal - Mobile Only */}
        {isMoreModalOpen && (
          <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30 flex items-end">
            <div className="bg-white w-full rounded-t-xl shadow-lg p-4 space-y-2 safe-area-inset-bottom">
              {/* Close Button */}
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => setIsMoreModalOpen(false)}
                  className="text-gray-600 hover:bg-gray-100 p-2 rounded-full"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Content */}
              <div
                className={`flex items-center space-x-2 p-2 rounded transition-colors cursor-pointer ${currentTab === "Analytics"
                  ? "text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
                style={
                  currentTab === "Analytics"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
                onClick={handleAnalyticsNavigation}
              >
                <ChartLineUp size={18} />
                <span>Analytics</span>
              </div>

              <div
                className={`flex items-center space-x-2 p-2 rounded transition-colors cursor-pointer ${currentTab === "Security"
                  ? "text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
                style={
                  currentTab === "Security"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
                onClick={handleSecurityNavigation}
              >
                <ShieldCheck size={18} />
                <span>Security Groups</span>
              </div>

              <div className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                <Settings size={14} className="mr-2" />
                Settings
              </div>

              <div
                className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer"
                onClick={handleLogout}
              >
                <LogOut size={14} className="mr-2" />
                Logout
              </div>
            </div>
          </div>
        )}

        {/* Desktop Sidebar */}
        <div className="hidden md:flex w-64 bg-white border-r border-gray-200 p-4 h-screen flex-col">
          <div className="mb-8 flex-grow">
            <div className="mt-3 mb-6 flex justify-between items-center">
              <img
                src="/assets/Logos/logo.svg"
                alt="Social Address Logo"
              />
            </div>

            <div className="space-y-2">
              <div
                className={`flex items-center space-x-2 p-2 rounded cursor-pointer transition-colors ${currentTab === "SA"
                  ? "text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
                style={
                  currentTab === "SA"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
                onClick={handleSANavigation}
              >
                <img
                  src="/assets/Sidebar_icons/SApage.png"
                  alt="SA Page"
                  className="w-[18px] h-[18px]"
                />
                <span>SA Page</span>
              </div>

              {/* PIX - Updated with onClick for desktop */}
              <div
                className={`flex items-center space-x-2 p-2 rounded transition-colors cursor-pointer ${currentTab === "PIX"
                  ? "text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
                style={
                  currentTab === "PIX"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
                onClick={handlePixNavigation}
              >
                <img
                  src="/assets/Sidebar_icons/PIX.png"
                  alt="PIX"
                  className="w-[18px] h-[18px]"
                />
                <span>PIX</span>
              </div>

              <div
                className={`flex items-center space-x-2 p-2 rounded transition-colors cursor-pointer ${currentTab === "Connect"
                  ? "text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
                style={
                  currentTab === "Connect"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
                onClick={handleConnectNavigation}
              >
                <img
                  src="/assets/Sidebar_icons/Connect.png"
                  alt="Connect"
                  className="w-[18px] h-[18px]"
                />
                <span>Connect</span>
              </div>

              <div
                className={`flex items-center space-x-2 p-2 rounded transition-colors cursor-pointer ${currentTab === "Analytics"
                  ? "text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
                style={
                  currentTab === "Analytics"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
                onClick={handleAnalyticsNavigation}
              >
                <img
                  src="/assets/Sidebar_icons/Analytics.png"
                  alt="Analytics"
                  className="w-[18px] h-[18px]"
                />
                <span>Analytics</span>
              </div>

              <div
                className={`flex items-center space-x-2 p-2 rounded transition-colors cursor-pointer ${currentTab === "Subscribers"
                  ? "text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
                style={
                  currentTab === "Subscribers"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
                onClick={handleSubscribersNavigation}
              >
                <img
                  src="/assets/Sidebar_icons/Subscribers.png"
                  alt="Subscribers"
                  className="w-[18px] h-[18px]"
                />
                <span>Subscribers</span>
              </div>

              <div
                className={`flex items-center space-x-2 p-2 rounded transition-colors cursor-pointer ${currentTab === "Security"
                  ? "text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
                style={
                  currentTab === "Security"
                    ? { backgroundColor: "rgba(222, 223, 255, 1)" }
                    : {}
                }
                onClick={handleSecurityNavigation}
              >
                <img
                  src="/assets/Sidebar_icons/Security.png"
                  alt="Security Groups"
                  className="w-[18px] h-[18px]"
                />
                <span>Security Groups</span>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <div className="flex items-center justify-between w-full gap-4">
              {/* Left: Image + Name */}
              <div className="flex items-center gap-2">
                <img
                  src="/assets/Sidebar_icons/Profile.svg"
                  alt="User"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-medium">User Name</div>
                  <div className="text-xs text-gray-500">User Name</div>
                </div>
              </div>

              {/* Right: More icon */}
              <MoreHorizontal
                size={16}
                className="text-gray-500 cursor-pointer"
                onClick={toggleUserMenu}
              />
            </div>

            {/* User Menu Dropdown */}
            {showUserMenu && (
              <div className=" left-[110px] absolute bottom-14 right-0 bg-white shadow-md rounded-md py-1 w-36 border border-gray-200  z-50">
                <div className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                  <Settings size={14} className="mr-2" />
                  Settings
                </div>
                <div
                  className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer"
                  onClick={handleLogout}
                >
                  <LogOut size={14} className="mr-2" />
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content with Fixed Header and Scrollable Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[rgb(250,250,250)]">
        <div className="w-full bg-white">
          <div className="hidden sm:flex border-b border-gray-200 p-4 justify-between items-center">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold">SA Page</h1>
              <span
                onClick={() => setActiveEditor("manual")}
                className={`cursor-pointer text-sm font-medium px-3 py-1 rounded-full w-[128px] h-[32px] flex items-center justify-center
          ${activeEditor === "manual"
                    ? "bg-[rgba(228,228,231,1)] text-black"
                    : "text-gray-500 hover:text-blue-600 transition-all duration-300"
                  }`}
              >
                Manual Editor
              </span>
              <span
                onClick={() => setActiveEditor("ai")}
                className={`cursor-pointer text-sm font-medium px-4 py-1 rounded-full flex items-center justify-center
          ${activeEditor === "ai"
                    ? "bg-[rgba(228,228,231,1)] text-black"
                    : "text-gray-500 hover:text-blue-600 transition-all duration-300"
                  }`}
              >
                AI Editor
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <button
                  onClick={() => setShowModal((prev) => !prev)}
                  className="bg-gray-100 text-black px-6 py-2 rounded-full flex items-center justify-between shadow-sm"
                >
                  <span className="mr-3 font-medium">Share</span>
                  <img
                    src="/assets/Share.svg"
                    alt="Share"
                    className="w-5 h-5"
                  />
                </button>
                {showModal && (
                  <div className="absolute left-[60%] -translate-x-full mt-2 z-50">
                    <SocialAddressCard />
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="sm:hidden">
            <div className="flex justify-between items-center px-6 py-4">
              <h1 className="text-2xl font-bold">Social Address</h1>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowModal((prev) => !prev)}
                  className="bg-gray-100 p-3 rounded-lg"
                >
                  <img
                    src="/assets/Share.svg"
                    alt="Share"
                    className="w-5 h-5"
                  />
                </button>
                <button className="bg-blue-600 p-3 rounded-lg">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 5C7.8 5 4.3 7.4 3 11C4.3 14.6 7.8 17 12 17C16.2 17 19.7 14.6 21 11C19.7 7.4 16.2 5 12 5Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 14C13.6569 14 15 12.6569 15 11C15 9.34315 13.6569 8 12 8C10.3431 8 9 9.34315 9 11C9 12.6569 10.3431 14 12 14Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                {showModal && (
                  <div className="absolute right-6 top-16 mt-2 z-50 w-auto">
                    <div className="bg-white shadow-lg rounded p-4 border">
                      Share options would appear here
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="flex px-6 py-2 border-b border-gray-200">
              <button
                onClick={() => setActiveEditor("manual")}
                className={`px-4 py-2 rounded-full text-sm font-medium ${activeEditor === "manual"
                  ? "bg-[rgba(228,228,231,1)] text-black"
                  : "text-gray-500"
                  }`}
              >
                Manual Editor
              </button>
              <button
                onClick={() => setActiveEditor("ai")}
                className={`px-4 py-2 rounded-full text-sm font-medium ml-4 ${activeEditor === "ai"
                  ? "bg-[rgba(228,228,231,1)] text-black"
                  : "text-gray-500"
                  }`}
              >
                AI Editor
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden flex-col md:flex-row bg-[rgb(250,250,250)]">
          <div className="flex-1 overflow-y-auto border-r border-gray-200 bg-[rgb(250,250,250)] scrollbar-hide">
            <div className="flex pt-2 space-x-4 mt-4 md:mt-8 ml-4 md:ml-8">
              {/* Content Tab */}
              {/* <span
                onClick={() => setActiveTab('content')}
                className={`cursor-pointer text-sm font-medium px-4 py-1 rounded-full flex items-center justify-center
      ${activeTab === 'content' ? 'bg-[rgba(228,228,231,1)] text-black' : 'text-gray-500 hover:text-blue-600 transition-all duration-300'}`}
              >
                Content
              </span> */}

              <span
                onClick={() => {
                  setActiveTab("Content");
                  navigate("/TemplateGallery"); // Navigate to Design component
                }}
                className={`cursor-pointer text-sm font-medium px-4 py-1 rounded-lg flex items-center justify-center
    ${activeTab === "design"
                    ? "bg-[rgba(212,212,216,1)] text-black"
                    : "text-gray-500 hover:text-blue-600 transition-all duration-300"
                  }`}
              >
                content
              </span>

              <span
                onClick={() => {
                  setActiveTab("design");
                  navigate("/design"); // Navigate to Design component
                }}
                className={`cursor-pointer text-sm font-medium px-4 py-1 rounded-lg flex items-center justify-center
    ${activeTab === "design"
                    ? "bg-[rgba(212,212,216,1)] text-black"
                    : "text-gray-500 hover:text-blue-600 transition-all duration-300"
                  }`}
              >
                Design
              </span>
            </div>

            <div className="pt-3 px-4 md:px-8 pb-8 bg-[rgb(250,250,250)]">
              <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 mb-4 border border-gray-200 hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col mb-4">
                  <div className="flex items-center mb-2">
                    <div className="relative mr-4 group">
                      <img
                        src="/assets/AboutUs/Women.png"
                        alt="Profile"
                        className="rounded-full w-10 h-10 md:w-12 md:h-12 group-hover:ring-2 group-hover:ring-blue-400 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-20 rounded-full transition-all duration-300 flex items-center justify-center">
                        <img
                          src="src/assets/Pencil.png"
                          alt="Edit"
                          className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          onClick={() => setEditingProfileName(true)}
                        />
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="relative">
                        <span className="absolute invisible whitespace-pre font-bold text-base md:text-lg">
                          {profileName || " "}
                        </span>
                        <input
                          type="text"
                          className={`text-base md:text-lg font-bold rounded w-full transition-colors duration-300 p-2 ${editingProfileName
                            ? "bg-blue-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            : "bg-transparent border-none focus:outline-none"
                            }`}
                          style={{ width: `${profileName.length + 1}ch` }}
                          value={profileName}
                          onChange={(e) => {
                            setProfileName(e.target.value);
                            setProfileUsername(
                              e.target.value.toLowerCase().replace(/\s+/g, "_")
                            );
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault();
                              handleProfileChange("name", profileName);
                              setEditingProfileName(false);
                            }
                          }}
                          onBlur={() => {
                            handleProfileChange("name", profileName);
                            setEditingProfileName(false);
                          }}
                          readOnly={!editingProfileName}
                          autoFocus={editingProfileName}
                        />
                      </div>
                      <img
                        src="/assets/Pencil.png"
                        alt="Edit"
                        className="ml-1 w-4 h-4 cursor-pointer flex-shrink-0"
                        onClick={() => setEditingProfileName(true)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center text-s text-gray-500 mt-2 w-full gap-1">
                    <textarea
                      rows={2}
                      className={`resize-none w-full text-xs rounded p-2 mb-0 transition-colors duration-300 ${editingProfileDesc
                        ? "bg-blue-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        : "bg-transparent focus:outline-none"
                        }`}
                      value={profileDescription}
                      onChange={(e) => setProfileDescription(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleProfileChange(
                            "description",
                            profileDescription
                          );
                          setEditingProfileDesc(false);
                        }
                      }}
                      onBlur={() => {
                        handleProfileChange("description", profileDescription);
                        setEditingProfileDesc(false);
                      }}
                      readOnly={!editingProfileDesc}
                      autoFocus={editingProfileDesc}
                    />
                    <img
                      src="/assets/Pencil.png"
                      alt="Edit"
                      className="w-4 h-4 cursor-pointer flex-shrink-0"
                      onClick={() => setEditingProfileDesc(true)}
                    />
                  </div>
                </div>

                <div className="flex items-center flex-wrap gap-[17px] mb-6 overflow-x-auto pb-2 md:overflow-visible">
                  {socialIcons
                    .filter((icon) => icon.enabled)
                    .map((icon, idx) => (
                      <div
                        key={idx}
                        className="p-[4px_7px] rounded-full transition-all duration-300 transform hover:scale-110 flex-shrink-0 text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                        title={
                          socialIconTypes.find((t) => t.value === icon.type)
                            ?.label || icon.type
                        }
                      >
                        <img
                          src={getIconImage(icon.type)}
                          alt={icon.type}
                          className="w-[24px] h-[24px]"
                        />
                      </div>
                    ))}
                  <button
                    className="flex items-center justify-center gap-2 text-sm font-medium text-black border border-gray-300 px-3 h-8 rounded-[14px] whitespace-nowrap flex-shrink-0"
                    onClick={() => setIsEditingIcons(!isEditingIcons)}
                  >
                    {isEditingIcons ? "Close Editor" : "Edit Social icons"}
                  </button>
                </div>

                {isEditingIcons && (
                  <>
                    <h3 className="font-bold mb-2">Social Icons</h3>
                    <div className="grid grid-cols-1">
                      {socialIcons.map((icon, index) => (
                        <div
                          key={index}
                          className="mb-2 p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all duration-300"
                          onMouseEnter={() => setHoveredSocialIcon(icon.type)}
                          onMouseLeave={() => setHoveredSocialIcon(null)}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center w-full gap-2 sm:gap-4">
                              <div className="flex items-center justify-between w-full sm:w-auto">
                                <div className="flex items-center space-x-2 flex-shrink-0">
                                  <div
                                    className="cursor-pointer transition-transform duration-300 hover:scale-110 w-10 h-10 flex items-center justify-center"
                                    onClick={() => openIconEditor(index)}
                                  >
                                    <img
                                      src={getIconLogo(icon.type)}
                                      alt={icon.type}
                                      className={
                                        icon.type === "youtube"
                                          ? "w-8 h-8"
                                          : "w-6 h-6"
                                      }
                                    />
                                  </div>
                                  <div
                                    className="text-base font-bold px-2 py-1 cursor-pointer hover:bg-gray-50 transition-colors duration-300 rounded min-w-[110px]"
                                    onClick={() => openIconEditor(index)}
                                  >
                                    {socialIconTypes.find(
                                      (t) => t.value === icon.type
                                    )?.label || icon.type}
                                  </div>
                                </div>
                                <div
                                  className="sm:hidden relative inline-block align-middle select-none"
                                  style={{ width: "40px", height: "24px" }}
                                >
                                  <input
                                    type="checkbox"
                                    className="opacity-0 absolute w-0 h-0"
                                    id={`toggle-mobile-${index}`}
                                    checked={icon.enabled}
                                    onChange={(e) =>
                                      updateSocialIcon(
                                        index,
                                        "enabled",
                                        e.target.checked
                                      )
                                    }
                                  />
                                  <label
                                    htmlFor={`toggle-mobile-${index}`}
                                    className="rounded-full cursor-pointer transition-colors duration-300 flex items-center px-1"
                                    style={{
                                      width: "40px",
                                      height: "24px",
                                      backgroundColor: icon.enabled
                                        ? "rgb(96, 91, 255)"
                                        : "rgb(209, 213, 219)",
                                    }}
                                  >
                                    <span
                                      className={`h-4 w-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${icon.enabled
                                        ? "translate-x-4"
                                        : "translate-x-0"
                                        }`}
                                    ></span>
                                  </label>
                                </div>
                              </div>
                              <div className="flex w-full items-center">
                                <input
                                  type="text"
                                  className="w-full sm:flex-1 p-2 bg-gray-100 text-gray-500 rounded-md focus:ring-0 hover:bg-white focus:bg-white transition-all duration-300"
                                  style={{
                                    minWidth: "116px",
                                    height: "32px",
                                    border: "none",
                                  }}
                                  value={icon.url}
                                  onChange={(e) =>
                                    updateSocialIcon(
                                      index,
                                      "url",
                                      e.target.value
                                    )
                                  }
                                  placeholder={`https://www.${icon.type}.com/`}
                                />
                                <button
                                  onClick={() => removeSocialIcon(index)}
                                  className="ml-2 hover:bg-red-50 hover:text-red-500 p-1 rounded transition-colors duration-300"
                                  style={{
                                    width: "24px",
                                    height: "24px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  <Trash2 size={16} className="text-gray-500" />
                                </button>
                              </div>
                            </div>
                            <div className="hidden sm:flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end mt-2 sm:mt-0">
                              <div
                                className="relative inline-block align-middle select-none"
                                style={{ width: "40px", height: "24px" }}
                              >
                                <input
                                  type="checkbox"
                                  className="opacity-0 absolute w-0 h-0"
                                  id={`toggle-desktop-${index}`}
                                  checked={icon.enabled}
                                  onChange={(e) =>
                                    updateSocialIcon(
                                      index,
                                      "enabled",
                                      e.target.checked
                                    )
                                  }
                                />
                                <label
                                  htmlFor={`toggle-desktop-${index}`}
                                  className="rounded-full cursor-pointer transition-colors duration-300 flex items-center px-1"
                                  style={{
                                    width: "40px",
                                    height: "24px",
                                    backgroundColor: icon.enabled
                                      ? "rgb(96, 91, 255)"
                                      : "rgb(209, 213, 219)",
                                  }}
                                >
                                  <span
                                    className={`h-4 w-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${icon.enabled
                                      ? "translate-x-4"
                                      : "translate-x-0"
                                      }`}
                                  ></span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="flex flex-row items-center gap-4 w-full flex-wrap">
                        <div
                          className="flex justify-between items-center bg-[rgba(244,244,245,1)] rounded-[12px] h-[54px] px-3 flex-grow text-sm text-gray-500 min-w-[0]"
                          onClick={() => setShowIconDropdown(!showIconDropdown)}
                        >
                          <div className="flex items-center pl-1 truncate">
                            {selectedPlatform && (
                              <img
                                src={
                                  socialIconTypes.find(
                                    (p) => p.value === selectedPlatform
                                  )?.logo
                                }
                                alt=""
                                className="w-10 h-10 mr-2"
                              />
                            )}
                            {selectedPlatform
                              ? socialIconTypes.find(
                                (p) => p.value === selectedPlatform
                              )?.label
                              : "Select the platform"}
                          </div>
                          <div className="text-gray-400 hover:text-gray-600 px-2 py-2 cursor-pointer">
                            <ChevronDown size={18} />
                          </div>
                        </div>
                        <button
                          className="hidden sm:flex items-center justify-center bg-[rgb(96,91,255)] hover:brightness-105 text-white font-medium rounded-[14px] px-6 h-[54px] w-[168px] transition"
                          onClick={() => {
                            if (selectedPlatform) {
                              const platformData = socialIconTypes.find(
                                (p) => p.value === selectedPlatform
                              );
                              addNewSocialIcon(platformData);
                            }
                          }}
                          disabled={!selectedPlatform}
                        >
                          Add Social Icon
                        </button>
                        <button
                          className="flex sm:hidden items-center justify-center bg-[rgb(96,91,255)] hover:brightness-105 text-white text-xl font-bold rounded-[14px] w-[54px] h-[54px] transition"
                          onClick={() => {
                            if (selectedPlatform) {
                              const platformData = socialIconTypes.find(
                                (p) => p.value === selectedPlatform
                              );
                              addNewSocialIcon(platformData);
                            }
                          }}
                          disabled={!selectedPlatform}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {showIconDropdown && (
                  <div className="mt-2 w-full sm:w-[665px] h-[320px] bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                    <div className="p-4 h-full flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold">Platform</h3>
                        <button
                          onClick={() => setShowIconDropdown(false)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X size={18} />
                        </button>
                      </div>
                      <div className="overflow-y-auto flex-grow scrollbar-hide">
                        <div className="grid grid-cols-1 gap-1">
                          {socialIconTypes.map((platform, idx) => (
                            <div
                              key={idx}
                              className={`flex items-center py-2 px-3 gap-3 rounded-lg cursor-pointer transition-all duration-300 ${selectedPlatform === platform.value
                                ? "bg-blue-100 ring-1 ring-blue-500"
                                : "hover:bg-gray-100"
                                }`}
                              onClick={() => {
                                setSelectedPlatform(platform.value);
                                setShowIconDropdown(false);
                              }}
                            >
                              <div className="rounded-full w-10 h-10 flex items-center justify-center">
                                <img
                                  src={platform.logo}
                                  alt={platform.label}
                                  className="w-5 h-5"
                                />
                              </div>
                              <span className="text-sm font-medium">
                                {platform.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 max-w-9xl mx-auto">
                <div className="mb-2 font-medium">Content List</div>
                <div className="relative">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full">
                    <div
                      className="sm:w-[735px] w-full flex justify-between items-center bg-[rgba(244,244,245,1)] rounded-[12px] h-[54px] px-3 text-sm text-gray-500 cursor-pointer"
                      onClick={() =>
                        setShowContentDropdown(!showContentDropdown)
                      }
                    >
                      <div className="flex items-center pl-1 truncate">
                        {selectedContent ? (
                          <div className="flex items-center gap-2">
                            {selectedContent.imagePath ? (
                              <img
                                src={selectedContent.imagePath}
                                alt={selectedContent.name}
                                className="w-6 h-6 rounded-full"
                              />
                            ) : (
                              <div
                                className={`w-6 h-6 ${selectedContent.color} rounded-full flex items-center justify-center text-white`}
                              >
                                {selectedContent.name.charAt(0)}
                              </div>
                            )}
                            <span>{selectedContent.name}</span>
                          </div>
                        ) : (
                          "Select content to add"
                        )}
                      </div>
                      <div className="text-gray-400 px-2 py-2">
                        <ChevronDown size={18} />
                      </div>
                    </div>
                    <button
                      className="bg-[rgb(96,91,255)] hover:brightness-105 text-white font-medium rounded-[14px] px-6 h-[54px] w-full sm:w-[188px] transition"
                      disabled={!selectedContent}
                      onClick={addCollection}
                    >
                      Add Content
                    </button>
                  </div>
                  {showContentDropdown && (
                    <div className="absolute z-10 mt-2 w-full bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                      <div className="p-4 h-[320px] flex flex-col">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-bold">Content Type</h3>
                          <button
                            onClick={() => setShowContentDropdown(false)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <X size={18} />
                          </button>
                        </div>
                        <div className="overflow-y-auto flex-grow">
                          <div className="grid grid-cols-1 gap-1">
                            {contentTypes.map((type) => (
                              <div
                                key={type.id}
                                className={`flex items-center py-2 px-3 gap-3 rounded-lg cursor-pointer transition-all duration-300 ${selectedContent &&
                                  selectedContent.id === type.id
                                  ? "bg-blue-100 ring-1 ring-blue-500"
                                  : "hover:bg-gray-100"
                                  }`}
                                onClick={() => {
                                  setSelectedContent(type);
                                  setShowContentDropdown(false);
                                }}
                              >
                                <div className="rounded-full w-10 h-10 flex items-center justify-center">
                                  {type.imagePath ? (
                                    <img
                                      src={type.imagePath}
                                      alt={type.name}
                                      className="w-10 h-10 rounded-full"
                                    />
                                  ) : (
                                    <div
                                      className={`w-10 h-10 ${type.color} rounded-full flex items-center justify-center text-white`}
                                    >
                                      {type.name.charAt(0)}
                                    </div>
                                  )}
                                </div>
                                <span className="text-sm font-medium">
                                  {type.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4">
                {collections.map((collection, index) => (
                  <div
                    key={index}
                    className="flex flex-col w-full justify-between items-start gap-4 border border-gray-200 rounded-xl bg-white px-4 py-3 shadow-sm mt-4"
                  >
                    {collection.selectedContent && (
                      <div className="flex items-center gap-2 w-full pb-2 border-b border-gray-100">
                        {collection.selectedContent.imagePath ? (
                          <img
                            src={collection.selectedContent.imagePath}
                            alt={collection.selectedContent.name}
                            className="w-8 h-8 rounded-full"
                          />
                        ) : (
                          <div
                            className={`w-8 h-8 ${collection.selectedContent.color || "bg-gray-200"
                              } rounded-full flex items-center justify-center text-white`}
                          >
                            {collection.selectedContent.name.charAt(0)}
                          </div>
                        )}
                        <span className="font-medium">
                          {collection.selectedContent.name}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-row w-full justify-between items-start gap-4">
                      <div className="flex flex-col gap-2 flex-grow min-w-0">
                        <div className="flex items-center w-full">
                          <input
                            type="text"
                            value={collection.title}
                            readOnly={editingCollectionTitle !== index}
                            onChange={(e) =>
                              updateCollection(index, "title", e.target.value)
                            }
                            className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${editingCollectionTitle === index
                              ? "focus:ring-1 focus:ring-blue-500"
                              : ""
                              }`}
                          />
                          <img
                            src="/assets/Pencil.png"
                            alt="Edit"
                            className="w-4 h-4 ml-1 cursor-pointer opacity-70 hover:opacity-100"
                            onClick={() => setEditingCollectionTitle(index)}
                          />
                        </div>
                        <div className="flex items-center w-full text-sm text-gray-500">
                          <input
                            type="text"
                            value={collection.subtitle || "Title"}
                            readOnly={editingCollectionSubtitle !== index}
                            onChange={(e) =>
                              updateCollection(
                                index,
                                "subtitle",
                                e.target.value
                              )
                            }
                            className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${editingCollectionSubtitle === index
                              ? "focus:ring-1 focus:ring-blue-500"
                              : ""
                              }`}
                          />
                          <img
                            src="/assets/Pencil.png"
                            alt="Edit"
                            className="w-4 h-4 ml-1 cursor-pointer opacity-70 hover:opacity-100"
                            onClick={() => setEditingCollectionSubtitle(index)}
                          />
                        </div>
                        <div className="flex items-center text-sm text-gray-500 w-full">
                          <input
                            type="text"
                            value={collection.link || "Link"}
                            readOnly={editingCollectionLink !== index}
                            onChange={(e) =>
                              updateCollection(index, "link", e.target.value)
                            }
                            className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${editingCollectionLink === index
                              ? "focus:ring-1 focus:ring-blue-500"
                              : ""
                              }`}
                          />
                          <img
                            src="/assets/Pencil.png"
                            alt="Edit"
                            className="w-4 h-4 ml-1 cursor-pointer opacity-70 hover:opacity-100"
                            onClick={() => setEditingCollectionLink(index)}
                          />
                        </div>
                        <div className="flex items-center gap-4 text-sm mt-1">
                          <LayoutDashboard
                            size={16}
                            className={`cursor-pointer ${openLayoutIndex === index
                              ? "text-blue-500"
                              : "text-gray-400"
                              }`}
                            onClick={() => {
                              const isSame = openLayoutIndex === index;
                              setOpenLayoutIndex(isSame ? null : index);
                              setOpenSecurityGroupIndex(null);
                              setOpenCalendarIndex(null);
                            }}
                          />
                          <Calendar
                            size={16}
                            className={`cursor-pointer ${openCalendarIndex === index
                              ? "text-blue-500"
                              : "text-gray-400"
                              }`}
                            onClick={() => {
                              const isSame = openCalendarIndex === index;
                              setOpenCalendarIndex(isSame ? null : index);
                              setOpenSecurityGroupIndex(null);
                              setOpenLayoutIndex(null);
                            }}
                          />
                          <Lock
                            size={16}
                            className={`cursor-pointer ${openSecurityGroupIndex === index
                              ? "text-blue-500"
                              : "text-gray-400"
                              }`}
                            onClick={() => {
                              const isSame = openSecurityGroupIndex === index;
                              setOpenSecurityGroupIndex(isSame ? null : index);
                              setOpenCalendarIndex(null);
                              setOpenLayoutIndex(null);
                            }}
                          />
                          <BarChart2 size={16} className="text-gray-400" />
                          <span className="ml-1 text-gray-400">01 click</span>
                        </div>
                        {openCalendarIndex === index && (
                          <div className="mt-2">
                            <ScheduleComponent />
                          </div>
                        )}
                        {openSecurityGroupIndex === index && (
                          <div className="mt-2">
                            <SecurityGroups />
                          </div>
                        )}
                        {openLayoutIndex === index && (
                          <div className="mt-2">
                            <LayoutSelector />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col items-center gap-2 min-w-fit self-start">
                        <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-xs text-gray-500">
                          <div className="flex flex-col items-center justify-center">
                            <Image size={18} />
                            No Image
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            className="rounded hover:bg-red-50 hover:text-red-500 transition-colors duration-300 flex items-center justify-center"
                            style={{ width: "24px", height: "24px" }}
                            onClick={() => deleteCollection(index)}
                          >
                            <Trash2 size={16} className="text-gray-500" />
                          </button>
                          <div className="relative inline-block w-[40px] h-[24px] align-middle select-none">
                            <input
                              type="checkbox"
                              className="opacity-0 absolute w-0 h-0"
                              id={`collection-toggle-${index}`}
                              checked={collection.enabled}
                              onChange={(e) =>
                                updateCollection(
                                  index,
                                  "enabled",
                                  e.target.checked
                                )
                              }
                            />
                            <label
                              htmlFor={`collection-toggle-${index}`}
                              className="w-full h-full rounded-full cursor-pointer transition-colors duration-300 flex items-center px-[2px]"
                              style={{
                                backgroundColor: collection.enabled
                                  ? "rgb(96, 91, 255)"
                                  : "rgb(209, 213, 219)",
                              }}
                            >
                              <span
                                className={`h-[18px] w-[18px] rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${collection.enabled
                                  ? "translate-x-[16px]"
                                  : "translate-x-0"
                                  }`}
                              ></span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {isLargeScreen && (
            <div className="hidden lg:flex flex-col w-80 bg-[rgb(250,250,250)] border-l border-gray-200 overflow-y-auto">
              <div className="flex-1 p-4 flex flex-col items-center">
                <div className="w-full max-w-xs mb-9 flex items-center gap-2 relative">
                  <div className="flex-grow bg-gray-100 rounded-lg p-2 text-sm text-gray-700 truncate">
                    socialaddress.in/{profileUsername}
                  </div>
                  <div className="relative">
                    <button
                      onClick={handleCopyUrl}
                      className="bg-gray-100 rounded-lg p-2 hover:bg-gray-200 transition"
                    >
                      <Copy size={16} />
                    </button>
                    {showCopyTooltip && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-[110%] bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md z-10">
                        Copied!
                      </div>
                    )}
                  </div>
                </div>
                <div className="relative w-[250px] h-[500px] bg-black rounded-3xl shadow-xl overflow-hidden">
                  <div className="w-full h-full bg-black rounded-3xl flex flex-col">
                    <div className="flex flex-col p-4">
                      <div className="flex justify-between items-center mb-3">
                        <button className="flex items-center gap-1 border border-yellow-400 text-yellow-400 rounded-full px-3 py-1 text-xs">
                          <Bell size={11} /> Subscribe
                        </button>
                        <button className="text-yellow-400 border border-yellow-400 rounded-full p-1">
                          <Share2 size={12} />
                        </button>
                      </div>
                      <div className="flex items-start mb-4">
                        <img
                          src="/assets/AboutUs/Women.png"
                          alt="Profile"
                          className="mt-3 rounded-full w-14 h-14 mr-3"
                        />
                        <div className="mt-1">
                          <h6 className="font-normal text-white">
                            {profileUsername}
                          </h6>
                          <p className="text-xs text-gray-400">
                            UI UX Designer
                          </p>
                          <div className="flex mt-2 gap-2">
                            {socialIcons
                              .filter((icon) => icon.enabled)
                              .slice(0, 5)
                              .map((icon, idx) => (
                                <a
                                  key={idx}
                                  href={icon.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="transition"
                                >
                                  <img
                                    src={getIconImage(icon.type)}
                                    alt={icon.type}
                                    className="w-4 h-4 filter invert brightness-0"
                                  />
                                </a>
                              ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-start mb-5 mt-1">
                        <button className="text-xs text-white px-3 py-1 rounded-full hover:bg-yellow-400 hover:text-black transition font-medium">
                          Links
                        </button>
                        <button className="text-xs text-white px-3 py-1 rounded-full hover:bg-yellow-400 hover:text-black transition">
                          Shop
                        </button>
                        <button className="text-xs text-white px-3 py-1 rounded-full hover:bg-yellow-400 hover:text-black transition">
                          Pix
                        </button>
                      </div>
                      <div className="space-y-2 overflow-y-auto max-h-[160px] pr-1 scrollbar-hide">
                        {collections
                          .filter((c) => c.enabled)
                          .map((collection, idx) => (
                            <div
                              key={idx}
                              className="rounded-lg p-3 flex items-center justify-center"
                              style={{ backgroundColor: "#FFBB39" }}
                            >
                              <div className="font-medium text-center text-black">
                                {collection.title}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
