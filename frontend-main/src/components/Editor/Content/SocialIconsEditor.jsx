import React, { useState, useEffect, useRef } from "react";
import { Trash2, ChevronDown, Plus, ChevronUp, X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUserInfo, setSocialIcons } from "../../../redux/actions/authActions";
import { editorApi } from "../../../services/editor";
import useDebounce from "../../../hooks/useDebounce.js";
import { ColoredSocialIcons, SocialIcons } from '../../common/SocialIcons';
import showToast from '../../../utils/toast.js'
import { Button, Switch } from "@heroui/react";
// The component is now used directly in the data definition, providing a single source for icons.
// 'logo' is for larger displays like the editor list, 'icon' is for smaller displays like the preview strip.
const iconSize = 20
const iconColor = "#71717A"
const logoSize = 40
const socialIconTypes = [
    { 
        value: "facebook", 
        label: "Facebook", 
        logo: <ColoredSocialIcons type="facebook" size={logoSize}/>, 
        icon: <SocialIcons type="facebook" color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.facebook.com/", 
    },
    { 
        value: "instagram", 
        label: "Instagram", 
        logo: <ColoredSocialIcons type="instagram" size={logoSize}/>, 
        icon: <SocialIcons type="instagram"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.instagram.com/", 
    },
    { 
        value: "x", 
        label: "X", 
        logo: <ColoredSocialIcons type="x" size={logoSize}/>, 
        icon: <SocialIcons type="x" color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.x.com/", 
    },
    { 
        value: "dribble", 
        label: "Dribble", 
        logo: <ColoredSocialIcons type="dribble" size={logoSize}/>, 
        icon: <SocialIcons type="dribble"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.dribbble.com/", 
    },
    { 
        value: "youtube", 
        label: "YouTube", 
        logo: <ColoredSocialIcons type="youtube" size={logoSize}/>, 
        icon: <SocialIcons type="youtube"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.youtube.com/", 
    },
    { 
        value: "linkedin", 
        label: "LinkedIn", 
        logo: <ColoredSocialIcons type="linkedin" size={logoSize}/>, 
        icon: <SocialIcons type="linkedin"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.linkedin.com/", 
    },
    { 
        value: "pinterest", 
        label: "Pinterest", 
        logo: <ColoredSocialIcons type="pinterest" size={logoSize}/>, 
        icon: <SocialIcons type="pinterest"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.pinterest.com/", 
    },
    { 
        value: "snapchat", 
        label: "Snapchat", 
        logo: <ColoredSocialIcons type="snapchat" size={logoSize}/>, 
        icon: <SocialIcons type="snapchat"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.snapchat.com/", 
    },
    { 
        value: "reddit", 
        label: "Reddit", 
        logo: <ColoredSocialIcons type="reddit" size={logoSize}/>, 
        icon: <SocialIcons type="reddit" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://www.reddit.com/", 
    },
    { 
        value: "whatsapp", 
        label: "WhatsApp", 
        logo: <ColoredSocialIcons type="whatsapp" size={logoSize}/>, 
        icon: <SocialIcons type="whatsapp" color={iconColor} size={iconSize} />, 
        defaultUrl: "https:wa.me/+1234567890", 
    },
    { 
        value: "tiktok", 
        label: "TikTok", 
        logo: <ColoredSocialIcons type="tiktok" size={logoSize}/>, 
        icon: <SocialIcons type="tiktok" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://www.tiktok.com/", 
    },
    { 
        value: "twitch", 
        label: "Twitch", 
        logo: <ColoredSocialIcons type="twitch" size={logoSize}/>, 
        icon: <SocialIcons type="twitch" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://www.twitch.tv/", 
    },
    // { value: "mobile", label: "Mobile", logo: <SocialIcons type="mobile" />, icon: <SocialIcons type="mobile"  />, defaultUrl: "tel:+1234567890", },
    { 
        value: "phone", 
        label: "Phone", 
        logo: <ColoredSocialIcons type="phone" size={logoSize}/>, 
        icon: <SocialIcons type="phone" color={iconColor} size={iconSize} />, 
        defaultUrl: "+1234567890", 
    },
    { 
        value: "mail", 
        label: "Mail", 
        logo: <ColoredSocialIcons type="mail" size={logoSize}/>, 
        icon: <SocialIcons type="mail" color={iconColor} size={iconSize} />, 
        defaultUrl: "example@example.com", 
    },
    { value: "thread", 
        label: "Thread", 
        logo: <ColoredSocialIcons type="thread" size={logoSize}/>, 
        icon: <SocialIcons type="thread" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://www.threads.net/", 
    },
    { 
        value: "maps", 
        label: "Maps", 
        logo: <ColoredSocialIcons type="maps" size={logoSize}/>, 
        icon: <SocialIcons type="maps" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://maps.google.com/", 
    },

    { 
        value: "personal_website", 
        label: "Personal Website", 
        logo: <ColoredSocialIcons type="personal_website" size={logoSize}/>, 
        icon: <SocialIcons type="personal_website" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://example.com", 
    },
];

export default function SocialIconsEditor() {
    const [isEditingIcons, setIsEditingIcons] = useState(false);
    const [showIconDropdown, setShowIconDropdown] = useState(false);
    const [selectedPlatform, setSelectedPlatform] = useState(null);
    const [editingUrlIndex, setEditingUrlIndex] = useState(null);
    const [editingUrl, setEditingUrl] = useState("");
    const debouncedEditingUrl = useDebounce(editingUrl, 500);
    const iconDropdownRef = useRef(null);
    const dispatch = useDispatch();
    
    
    
    
    const scrollContainerRef = useRef(null); // scrollable container ref
    const bottomRef = useRef(null); // dummy div ref at the bottom
    
    const socialIcons = useSelector((state) => state.auth.socialIcons);
    console.log("socialiconsbro", socialIcons)
    
    const [localUrls, setLocalUrls] = useState([]);
    
    useEffect(() => { dispatch(fetchUserInfo()); }, [dispatch]);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (iconDropdownRef.current && !iconDropdownRef.current.contains(event.target)) {
                setShowIconDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        setLocalUrls(socialIcons.map(icon => icon.url || ""));
    }, [socialIcons]);
    
    useEffect(() => {
        if (editingUrlIndex === null || debouncedEditingUrl === "") return;
        
        const updateBackend = async () => {
            const previousIcons = [...socialIcons];
            const updatedIcons = [...socialIcons];
            updatedIcons[editingUrlIndex] = {
            ...updatedIcons[editingUrlIndex],
            url: debouncedEditingUrl,
            };
        
        try {
            const response = await editorApi.updateWebPage({ social_icons: updatedIcons });
            console.log("res from social icons", response)
            if (!response.success) {
                dispatch(setSocialIcons(previousIcons)); // ✅ Revert on failure
                alert("Failed to update social icon.");
            }
            } catch (err) {
                dispatch(setSocialIcons(previousIcons)); // ✅ Revert on error
                alert("Failed to update social icon: " + err.message);
            }
        };
        updateBackend();
    }, [debouncedEditingUrl, editingUrlIndex, socialIcons, dispatch]);

    
    const getIconComponent = (type, componentType = 'logo') => {
        if (!type) {
            console.warn("getIconComponent received an invalid type.");
            return null; 
        }
    
        const iconData = socialIconTypes.find(
            (icon) => icon.value.toLowerCase() === type.toLowerCase()
        );
    
        if (iconData) {
            return iconData[componentType];
        }
    
        console.warn(`Social icon type "${type}" not found.`);
        return null; 
    };

    // const handleUrlChange = (index, value) => {
    //     setEditingUrlIndex(index);
    //     setEditingUrl(value);
    //     const updatedIcons = [...socialIcons];
    //     updatedIcons[index] = { ...updatedIcons[index], url: value };
    //     dispatch(setSocialIcons(updatedIcons));
    // };

    const handleUrlChange = (index, value) => {
    // ✅ Update local state for input
        const updatedLocal = [...localUrls];
        updatedLocal[index] = value;
        setLocalUrls(updatedLocal);

        // ✅ Optimistically update redux immediately
        const updatedIcons = [...socialIcons];
        updatedIcons[index] = { ...updatedIcons[index], url: value };
        dispatch(setSocialIcons(updatedIcons));

        // ✅ Trigger debounce for backend update
        setEditingUrlIndex(index);
        setEditingUrl(value);
    };


    
    const addNewSocialIcon = async () => {
        if (!selectedPlatform) return;
        const newIcon = { platform: selectedPlatform.value, url: selectedPlatform.defaultUrl, enabled: true };
        const updatedIcons = [...socialIcons, newIcon];
        dispatch(setSocialIcons(updatedIcons));
        try {
            const response = await editorApi.updateWebPage({ social_icons: updatedIcons });
            if (!response.success) {
                dispatch(setSocialIcons(previousIcons));
                alert("Failed to add social icon.");
            }
            bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        } catch (err) {
            dispatch(setSocialIcons(previousIcons)); // Revert on error
            alert("Error adding social icon: " + err.message);
        } finally {
            setSelectedPlatform(null);
            setShowIconDropdown(false);
        }
    };

    const removeSocialIcon = async (index) => {
        const previousIcons = [...socialIcons];
        const updatedIcons = socialIcons.filter((_, i) => i !== index);
        dispatch(setSocialIcons(updatedIcons));// Optimistic update
        try {
            const response = await editorApi.updateWebPage({ social_icons: updatedIcons });
            if (!response.success) { dispatch(setSocialIcons(previousIcons)); alert("Failed to remove social icon."); }
        } catch (err) { dispatch(setSocialIcons(previousIcons)); alert("Error removing social icon: " + err.message); }
    };
    
    const updateSocialIcon = async (index, field, value) => {
        const previousIcons = [...socialIcons];
        const updatedIcons = [...socialIcons];
        updatedIcons[index] = { ...updatedIcons[index], [field]: value };
        dispatch(setSocialIcons(updatedIcons)); // Optimistic update
        try {
            const response = await editorApi.updateWebPage({ social_icons: updatedIcons });
            if (!response.success) { dispatch(setSocialIcons(previousIcons)); alert("Failed to update social icon."); }
        } catch (err) { dispatch(setSocialIcons(previousIcons)); alert("Error updating social icon: " + err.message); }
    };
    
    const selectIcon = (platform) => { setSelectedPlatform(platform); setShowIconDropdown(false); };
    const availablePlatforms = socialIconTypes;

    // useEffect(() => {
    //     if (isEditingIcons && socialIcons.length > 0) {
    //         bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    //     }
    // }, [socialIcons, isEditingIcons]);

    const handleToggle = (index, checked) => {
        const icon = socialIcons[index];
        const defaultUrl =
            socialIconTypes.find((t) => t.value === icon.platform)?.defaultUrl || "";

        // If input empty or default, block enabling
        // if ((!icon.url || icon.url === defaultUrl) && checked) {
        if ((!icon.url) && checked) {
            showToast({
                title: "Missing entry",
                description: `Please add a valid ${icon.platform} entry before enabling.`,
                color: "warning",
            });
            return; // ❌ don't update
        }

        // ✅ otherwise update
        updateSocialIcon(index, "enabled", checked);
    };

    
    return (
        <>
            <div className="flex items-center flex-wrap gap-4 overflow-x-auto pb-2 md:overflow-visible">
                {socialIcons.filter((icon) => icon.enabled).map((icon, idx) => (
                    <div key={idx} className="transition-all duration-300 transform hover:scale-110 flex-shrink-0" title={socialIconTypes.find((t) => t.value === icon.platform)?.label || icon.platform}>
                        {getIconComponent(icon.platform, 'icon')}
                    </div>
                ))}
                <button 
                className={`flex items-center justify-center gap-2 text-sm font-medium text-black border border-[#D4D4D8] h-8 rounded-[14px] whitespace-nowrap flex-shrink-0 bg-[#F4F4F5] ${isEditingIcons ? 'p-1' : 'px-3'}`} 
                onClick={() => setIsEditingIcons(!isEditingIcons)}>
                    {isEditingIcons ? <X size={20}/> : "Edit Social Icons"}
                </button>
            </div>

            {isEditingIcons && (
                <div className="flex flex-col gap-2">
                    <div className="text-base font-bold my-2">Social Icons</div>
                    <div ref={scrollContainerRef} className="grid grid-cols-1 max-h-[370px] overflow-y-auto gap-[10px]">
                        {socialIcons.map((icon, index) => (
                            <div key={index} className="p-3 gap-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all duration-300">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center w-full gap-2 sm:gap-4">
                                        <div className="flex items-center justify-between w-full sm:w-auto sm:min-w-[200px]">
                                            <div className="flex items-center space-x-2">
                                                <div className="cursor-pointer transition-transform duration-300 hover:scale-110 flex-shrink-0">
                                                    {getIconComponent(icon.platform, 'logo')}
                                                </div>
                                                <div className="text-base font-semibold px-2 py-1 cursor-pointer hover:bg-gray-50 transition-colors duration-300 rounded whitespace-nowrap">
                                                    {socialIconTypes.find((t) => t.value === icon.platform)?.label || icon.platform}
                                                </div>
                                            </div>
                                            <div className="sm:hidden relative inline-block align-middle select-none" style={{ width: "40px", height: "24px" }}>
                                                <Switch
                                                    size="sm"
                                                    isSelected={icon.enabled}
                                                    onChange={(e) => updateSocialIcon(index, "enabled", e.target.checked)}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex w-full items-center">
                                            <input type="text" className="w-full sm:flex-1 p-2 bg-gray-100 text-gray-500 rounded-md focus:ring-0 hover:bg-white focus:bg-white transition-all duration-300" style={{ minWidth: "116px", height: "32px", border: "none" }} value={localUrls[index] || ""} onChange={(e) => handleUrlChange(index, e.target.value)} placeholder={socialIconTypes.find((t) => t.value === icon.platform)?.defaultUrl || "https://example.com"} />
                                            <Button 
                                                onPress={() => removeSocialIcon(index)} 
                                                className="ml-2 bg-inherit text-[#71717A] hover:text-red-500 p-1 rounded transition-colors duration-300"
                                                isIconOnly
                                                data-focus='text-[#71717A] hover:text-red-500'
                                            >
                                                <Trash2 size={18} />
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="hidden sm:flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end mt-2 sm:mt-0">
                                        <Switch
                                            size="sm"
                                            isSelected={icon.enabled}
                                            onChange={(e) => handleToggle(index, e.target.checked)}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div ref={bottomRef} />
                    </div>
                    <div className="relative w-full flex flex-row items-center gap-4 flex-wrap" ref={iconDropdownRef}>
                        <div className="w-full flex items-center justify-between gap-[10px]">
                            
                            {/* Selector wrapper */}
                            <div className="relative w-full "> {/* limit width if needed */}
                            <div
                                className="w-full flex justify-between items-center bg-gray-100 rounded-[14px] min-h-[54px] px-3 text-sm text-gray-500 cursor-pointer"
                                onClick={() => setShowIconDropdown(!showIconDropdown)}
                            >
                                <div className="flex items-center gap-2">
                                {selectedPlatform ? (
                                    <div className="flex items-center gap-2 py-1.5">
                                    <div className="mr-2 flex">{selectedPlatform.logo}</div>
                                    <span className="truncate">{selectedPlatform.label}</span>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-start justify-start">
                                    <span className="text-xs text-[#52525B]">Platform</span>
                                    <div className="text-sm text-[#11181C]">Select the platform</div>
                                    </div>
                                )}
                                </div>
                                <div className="text-gray-400 hover:text-gray-600 px-2 py-2 transition-transform duration-300">
                                <ChevronDown
                                    size={18}
                                    className={`transform transition-transform duration-300 ${
                                    showIconDropdown ? "rotate-180" : "rotate-0"
                                    }`}
                                />
                                </div>
                            </div>

                            {/* Dropdown tied to just the selector box */}
                            {showIconDropdown && (
                                <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">
                                {availablePlatforms.map((platform) => (
                                    <div
                                    key={platform.value}
                                    className="flex items-center p-3 hover:bg-gray-100 cursor-pointer transition-colors duration-300"
                                    onClick={() => selectIcon(platform)}
                                    >
                                    <div className="w-10 h-10 mr-3">{platform.logo}</div>
                                    <span>{platform.label}</span>
                                    </div>
                                ))}
                                </div>
                            )}
                            </div>

                            {/* Buttons stay separate */}
                            <Button
                            className="hidden sm:flex items-center justify-center bg-[#605BFF] text-white rounded-[14px] px-6 h-[48px] w-[168px] transition"
                            onPress={addNewSocialIcon}
                            isDisabled={!selectedPlatform}
                            >
                            Add Social Icon
                            </Button>

                            <button
                            className="flex sm:hidden text-xl font-semibold rounded-[14px] items-center justify-center bg-[#605BFF] text-white w-[54px] h-[54px] transition-colors duration-150"
                            onClick={addNewSocialIcon}
                            disabled={!selectedPlatform}
                            >
                            <Plus size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}