import React, { useState, useEffect, useRef } from "react";
import { Plus, ChevronDown, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { updateUserAPI } from "../../services/updateUser";
import { authUtils } from "../../services/auth";
import { setSocialIcons, clearSocialData } from "../../redux/actions/authActions";
import { useNavigate } from "react-router-dom";
import { ColoredSocialIcons, SocialIcons } from "../common/SocialIcons";

const iconSize = 20
const iconColor = "#71717A"
export default function SignupSocialIconsForm() {
  
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(setSocialIcons([]));
  }, [dispatch]);
  const socialIcons = useSelector((state) => state.auth.socialIcons || []);

  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ visible: false, message: "", type: "error" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showIconDropdown, setShowIconDropdown] = useState(false);
  const iconDropdownRef = useRef(null);

  // const socialIconTypes = [
  //   {
  //     value: "instagram",
  //     label: "Instagram",
  //     icon: <img src="/assets/AddSocialiconButton/Instagram.png" alt="Instagram" className="w-6 h-6 object-contain" />,
  //     defaultUrl: "https://instagram.com/username",
  //     validation: (url) => !url || url.match(/^https:\/\/(www\.)?instagram\.com\/[\w.-]+\/?$/),
  //     errorMsg: "Please enter a valid Instagram URL",
  //   },
  //   {
  //     value: "youtube",
  //     label: "YouTube",
  //     icon: <img src="/assets/AddSocialiconButton/Youtube.png" alt="YouTube" className="w-6 h-6 object-contain" />,
  //     defaultUrl: "https://youtube.com/c/channelname",
  //     validation: (url) => !url || url.match(/^https:\/\/(www\.)?youtube\.com\/(c\/|channel\/|user\/)?[\w.-]+\/?$/),
  //     errorMsg: "Please enter a valid YouTube URL",
  //   },
  //   {
  //     value: "tiktok",
  //     label: "TikTok",
  //     icon: <img src="/assets/AddSocialiconButton/TikTok.png" alt="TikTok" className="w-6 h-6 object-contain" />,
  //     defaultUrl: "https://tiktok.com/@username",
  //     validation: (url) => !url || url.match(/^https:\/\/(www\.)?tiktok\.com\/@[\w.-]+\/?$/),
  //     errorMsg: "Please enter a valid TikTok URL",
  //   },
  //   {
  //     value: "twitter",
  //     label: "Twitter",
  //     icon: <img src="/assets/AddSocialiconButton/Twitter.png" alt="Twitter" className="w-6 h-6 object-contain" />,
  //     defaultUrl: "https://twitter.com/username",
  //     validation: (url) => !url || url.match(/^https:\/\/(www\.)?(twitter\.com|x\.com)\/[\w.-]+\/?$/),
  //     errorMsg: "Please enter a valid Twitter URL",
  //   },
  //   {
  //     value: "linkedin",
  //     label: "LinkedIn",
  //     icon: <img src="/assets/AddSocialiconButton/Linkedin.svg" alt="LinkedIn" className="w-6 h-6 object-contain" />,
  //     defaultUrl: "https://linkedin.com/in/username",
  //     validation: (url) => !url || url.match(/^https:\/\/(www\.)?linkedin\.com\/in\/[\w.-]+\/?$/),
  //     errorMsg: "Please enter a valid LinkedIn URL",
  //   },
  //   {
  //     value: "twitch",
  //     label: "Twitch",
  //     icon: <img src="/assets/AddSocialiconButton/Twitch.svg" alt="Twitch" className="w-6 h-6 object-contain" />,
  //     defaultUrl: "https://twitch.tv/username",
  //     validation: (url) => !url || url.match(/^https:\/\/(www\.)?twitch\.tv\/[\w.-]+\/?$/),
  //     errorMsg: "Please enter a valid Twitch URL",
  //   },
  // ];

  const socialIconTypes = [
      { 
        value: "facebook", 
        label: "Facebook", 
        logo: <ColoredSocialIcons type="facebook" />, 
        icon: <SocialIcons type="facebook" color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.facebook.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?facebook\.com\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Facebook URL",
      },
      { 
        value: "instagram", 
        label: "Instagram", 
        logo: <ColoredSocialIcons type="instagram" />, 
        icon: <SocialIcons type="instagram"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.instagram.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?instagram\.com\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Instagram URL",
      },
      { 
        value: "x", 
        label: "X", 
        logo: <ColoredSocialIcons type="x" />, 
        icon: <SocialIcons type="x" color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.x.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?(twitter\.com|x\.com)\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Twitter URL",
      },
      { 
        value: "dribble", 
        label: "Dribble", 
        logo: <ColoredSocialIcons type="dribble" />, 
        icon: <SocialIcons type="dribble"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.dribbble.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?dribbble\.com\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Dribbble URL",
      },
      { 
        value: "youtube", 
        label: "YouTube", 
        logo: <ColoredSocialIcons type="youtube" />, 
        icon: <SocialIcons type="youtube"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.youtube.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?youtube\.com\/(c\/|channel\/|user\/)?[\w.-]+\/?$/),
        errorMsg: "Please enter a valid YouTube URL",
      },
      { 
        value: "linkedin", 
        label: "LinkedIn", 
        logo: <ColoredSocialIcons type="linkedin" />, 
        icon: <SocialIcons type="linkedin"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.linkedin.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?linkedin\.com\/in\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid LinkedIn URL",
      },
      { 
        value: "pinterest", 
        label: "Pinterest", 
        logo: <ColoredSocialIcons type="pinterest" />, 
        icon: <SocialIcons type="pinterest"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.pinterest.com/",
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?pinterest\.com\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Pinterest URL",
      },
      { 
        value: "snapchat", 
        label: "Snapchat", 
        logo: <ColoredSocialIcons type="snapchat" />, 
        icon: <SocialIcons type="snapchat"  color={iconColor} size={iconSize}/>, 
        defaultUrl: "https://www.snapchat.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?snapchat\.com\/add\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Snapchat URL",
      },
      { 
        value: "reddit", 
        label: "Reddit", 
        logo: <ColoredSocialIcons type="reddit" />, 
        icon: <SocialIcons type="reddit" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://www.reddit.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?reddit\.com\/user\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Reddit URL",
      },
      { 
        value: "whatsapp", 
        label: "WhatsApp", 
        logo: <ColoredSocialIcons type="whatsapp" />, 
        icon: <SocialIcons type="whatsapp" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://wa.me/your_number", 
        validation: (url) => !url || url.match(/^https:\/\/wa\.me\/[0-9]+$/),
        errorMsg: "Please enter a valid WhatsApp number (use https://wa.me/ followed by digits)",
      },
      { 
        value: "tiktok", 
        label: "TikTok", 
        logo: <ColoredSocialIcons type="tiktok" />, 
        icon: <SocialIcons type="tiktok" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://www.tiktok.com/",
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?tiktok\.com\/@[\w.-]+\/?$/),
        errorMsg: "Please enter a valid TikTok URL",
      },
      { 
        value: "twitch", 
        label: "Twitch", 
        logo: <ColoredSocialIcons type="twitch" />, 
        icon: <SocialIcons type="twitch" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://www.twitch.tv/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?twitch\.tv\/[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Twitch URL",
      },
      // { value: "mobile", label: "Mobile", logo: <SocialIcons type="mobile" />, icon: <SocialIcons type="mobile"  />, defaultUrl: "tel:+1234567890", },
      { 
        value: "phone", 
        label: "Phone", 
        logo: <ColoredSocialIcons type="phone" />, 
        icon: <SocialIcons type="phone" color={iconColor} size={iconSize} />, 
        defaultUrl: "+1234567890", 
        validation: (url) => !url || url.match(/^\+?[0-9]{7,15}$/),
        errorMsg: "Please enter a valid phone number",
      },
      { 
        value: "mail", 
        label: "Mail", 
        logo: <ColoredSocialIcons type="mail" />, 
        icon: <SocialIcons type="mail" color={iconColor} size={iconSize} />, 
        defaultUrl: "example@example.com",
        validation: (url) => !url || url.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
        errorMsg: "Please enter a valid email address", 
      },
      { 
        value: "thread", 
        label: "Thread", 
        logo: <ColoredSocialIcons type="thread" />, 
        icon: <SocialIcons type="thread" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://www.threads.net/",
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?threads\.net\/@[\w.-]+\/?$/),
        errorMsg: "Please enter a valid Threads URL", 
      },
      { 
        value: "maps", 
        label: "Maps", 
        logo: <ColoredSocialIcons type="maps" />, 
        icon: <SocialIcons type="maps" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://maps.google.com/", 
        validation: (url) => !url || url.match(/^https:\/\/(www\.)?maps\.google\.com\/.+$/),
        errorMsg: "Please enter a valid Google Maps URL",
      },
  
      { 
        value: "personal_website", 
        label: "Personal Website", 
        logo: <ColoredSocialIcons type="personal_website" />, 
        icon: <SocialIcons type="personal_website" color={iconColor} size={iconSize} />, 
        defaultUrl: "https://example.com", 
        validation: (url) => !url || url.match(/^https?:\/\/[^\s/$.?#].[^\s]*$/),
        errorMsg: "Please enter a valid Website URL",
      },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (iconDropdownRef.current && !iconDropdownRef.current.contains(event.target)) {
        setShowIconDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showToast = (message, type = "error") => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast({ visible: false, message: "", type: "error" }), 5000);
  };

  const getIconComponent = (platform) => {
    const iconData = socialIconTypes.find((icon) => icon.value === platform);
    return iconData ? iconData.logo : <ColoredSocialIcons type={iconData?.value} size={componentType === 'icon' ? 40 : 40} />;
  };

  // const getIconComponent = (type, componentType = 'logo') => {
  //     const iconData = socialIconTypes.find((icon) => icon.value === type);
  //     console.log("icondatabro", iconData)
  //     return iconData ? iconData[componentType] : <ColoredSocialIcons type={iconData?.value} size={componentType === 'icon' ? 40 : 40} />;
  // };

  const handleUrlChange = (index, value) => {
    const updatedIcons = [...socialIcons];
    updatedIcons[index] = { ...updatedIcons[index], url: value };
    dispatch(setSocialIcons(updatedIcons));
    if (errors[index]) {
      setErrors((prev) => ({ ...prev, [index]: "" }));
    }
  };

  const addNewSocialIcon = () => {
    if (!selectedPlatform) return;
    const newIcon = { platform: selectedPlatform.value, url: "" };
    dispatch(setSocialIcons([...socialIcons, newIcon]));
    setSelectedPlatform(null);
    setShowIconDropdown(false);
  };

  const removeSocialIcon = (index) => {
    const updatedIcons = socialIcons.filter((_, i) => i !== index);
    dispatch(setSocialIcons(updatedIcons));
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[index];
      return newErrors;
    });
  };

  const selectIcon = (platform) => {
    setSelectedPlatform(platform);
    setShowIconDropdown(false);
  };

  const validateIcon = (icon, index) => {
    const { platform, url } = icon;
    if (!url) {
      setErrors((prev) => ({ ...prev, [index]: "URL is required" }));
      return false;
    }
    const platformData = socialIconTypes.find((p) => p.value === platform);
    if (platformData && !platformData.validation(url)) {
    // if (platformData) {
      setErrors((prev) => ({ ...prev, [index]: platformData.errorMsg }));
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    // let isValid = true;
    // setErrors({});

    // socialIcons.forEach((icon, index) => {
    //   if (!validateIcon(icon, index)) {
    //     isValid = false;
    //   }
    // });

    // if (!isValid) {
    //   showToast("Please correct invalid social media links");
    //   return;
    // }

    setIsSubmitting(true);

    try {
      const userInfo = await authUtils.getUserInfo();
      if (!userInfo || !userInfo.client_id) {
        showToast("Session expired. Redirecting to sign-in...");
        setTimeout(() => navigate("/signin"), 3000);
        return;
      }

      const preparedIcons = socialIcons.map((icon) => ({
        platform: icon.platform,
        url: icon.url,
      }));

      if (preparedIcons.length === 0) {
        navigate("/signup/templateselection");
        return;
      }

      const response = await updateUserAPI.addIcons(preparedIcons);
      if (!response.success) {
        showToast(response.message || "Failed to save social media links");
        return;
      }

      showToast("Social media links saved successfully!", "success");
      dispatch(clearSocialData());

      setTimeout(() => {
        navigate("/signup/templateselection");
      }, 2000);
    } catch (error) {
      showToast(error.message || "Failed to save social media links");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = () => {
    dispatch(clearSocialData());
    navigate("/signup/templateselection");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-md px-6 py-4">
        <div className="text-2xl font-bold text-center">Add your Social Icons</div>
        <p className="text-center text-gray-600 mb-4">We will use to auto setup your social address</p>

        <div className="space-y-4 mb-2 max-h-[370px] overflow-y-auto">
          {socialIcons.map((icon, index) => (
            <div key={index} className="flex flex-col sm:flex-row items-center justify-between border border-gray-200 rounded-md p-3 gap-4">
              <div className="flex items-center">
                <div className="flex items-center space-x-2 flex-shrink-0">
                    <div className="transition-transform duration-300 hover:scale-110 ">
                        {getIconComponent(icon.platform, 'logo')}
                    </div>
                    <div className="text-base font-bold p-1 w-[140px] truncate">
                        {socialIconTypes.find((t) => t.value === icon.platform)?.label || icon.platform}
                    </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 w-full">
                <input
                  type="text"
                  value={icon.url}
                  onChange={(e) => handleUrlChange(index, e.target.value)}
                  placeholder={socialIconTypes.find((p) => p.value === icon.platform)?.defaultUrl}
                  className="bg-gray-100 text-gray-500 social-input flex-1 p-2 border-none focus:ring-0 text-sm rounded-lg"
                />
                <button
                  onClick={() => removeSocialIcon(index)}
                  className="text-red-500">
                    <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="py-4" ref={iconDropdownRef}>
          <div
            className="relative flex justify-between items-center bg-gray-100 rounded-[14px] h-[54px] px-3 text-sm text-gray-500 cursor-pointer"
            onClick={() => setShowIconDropdown(!showIconDropdown)}
          >
            <div className="flex items-center gap-2">
                {selectedPlatform ? (
                    <div className="flex items-center gap-2 py-1.5">
                    <div className="mr-2 flex">
                        {selectedPlatform.logo}
                    </div>
                    <span className="truncate">{selectedPlatform.label}</span>
                    </div>
                ) : (
                    <div className="flex flex-col items-start justify-start py-2">
                    <span className="text-xs text-[#52525B]">Platform</span>
                    <div className="text-sm text-[#11181C]">Select the platform</div>
                    </div>
                )}
            </div>
            <div
              className="text-gray-600 px-2 py-2 transition-transform duration-300"
              onClick={() => setShowIconDropdown(!showIconDropdown)}
              >
              <ChevronDown
                  size={18}
                  className={`transform transition-transform duration-300 ${
                  showIconDropdown ? "rotate-180" : "rotate-0"
                  }`}
              />
            </div>
            {showIconDropdown && (
              <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 max-h-60 overflow-y-auto z-10">
                {socialIconTypes.map((platform) => (
                  <div
                    key={platform.value}
                    className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => selectIcon(platform)}
                  >
                    {platform.logo}
                    <span className="ml-3">{platform.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={addNewSocialIcon}
            disabled={!selectedPlatform}
            className="mt-2 w-full bg-[#605BFF] text-white py-2.5 rounded-md hover:bg-blue-600 disabled:bg-[#605BFF] flex items-center justify-center disabled:cursor-not-allowed"
          >
            <Plus size={16} className="mr-2" /> Add Social Icon
          </button>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleSkip}
            className="flex-1 py-2.5 border border-gray-300 rounded-md text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors"
            disabled={isSubmitting}
          >
            Skip
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1 bg-[#605BFF] text-white py-2.5 rounded-md flex items-center justify-center text-sm font-medium disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Saving..." : <>→<span className="pl-2">Next</span></>}
          </button>
        </div>

        {toast.visible && (
          <div
            className={`fixed bottom-4 right-4 flex items-center gap-3 rounded-lg px-6 py-4 shadow-lg max-w-sm transition-all duration-300 z-50 ${
              toast.type === "success" ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
            }`}
          >
            <div
              className={`flex-shrink-0 ${toast.type === "success" ? "text-green-600" : "text-red-600"}`}
            >
              {toast.type === "success" ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <div
                className={`font-medium text-sm ${toast.type === "success" ? "text-green-800" : "text-red-800"}`}
              >
                {toast.message}
              </div>
            </div>
            <button
              onClick={() => setToast({ visible: false, message: "", type: "error" })}
              className={`flex-shrink-0 ml-2 ${toast.type === "success" ? "text-green-600 hover:text-green-800" : "text-red-600 hover:text-red-800"}`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}