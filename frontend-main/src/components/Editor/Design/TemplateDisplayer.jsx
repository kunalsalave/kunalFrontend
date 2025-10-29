import { useState } from "react";
import { Bell, Share2 } from "lucide-react";
import { useDesign } from "../../../contexts/DesignContext";
import { SocialIcons } from '../../common/SocialIcons';
import { useSelector } from "react-redux";
import { ensureHttpsUrl } from "../../common/urlHelpers";

const LinkCard = ({ title, color, textcolor }) => {
  return (
    <div
      className="bg-white bg-opacity-95 rounded-md py-2 text-center text-xs font-medium transition-all duration-300"
      style={{
        backgroundColor: color,
        color: textcolor,
      }}
      onClick={(e) => e.preventDefault()} // Non-clickable for demo
    >
      {title}
    </div>
  );
};


export default function TemplateDisplayer({ template }) {
  console.log("template recieved is",template)
  
  const { designConfig } = useDesign();
  const [showCopyTooltip, setShowCopyTooltip] = useState(false);
  const { profile_url,webpageTitle, webpageDescription} = useSelector((state) => state.auth);
  const safeTemplate = {
  id: template?.id || template?.design_id || `temp_${Date.now()}`,
  design_id: template?.design_id,
  category: template?.category || "Default",
  backgroundImage: template?.design?.appearance?.background_image_url || null,
  backgroundColor: template?.design?.backgroundColor || designConfig?.page_props?.background || "#F4F4F5",
  linkbackgroundcolor: template?.design?.link_block?.background,
  linktextcolor: template?.design?.link_block?.text,
  profileName: webpageTitle || template?.design?.template?.profileName || "Title",
  profileTitle: webpageDescription || template?.design?.template?.profileTitle || "Tagline",
  profileImage: profile_url || template?.design?.template?.profileImage || null,
  sections: template?.sections || template?.design.template?.sections || ["Demo Link"],
  design: template?.design || designConfig,
};


  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const shortRegex = /youtube\.com\/shorts\/([^\?&]+)/i;
    const longRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
    const shortMatch = url.match(shortRegex);
    if (shortMatch) return shortMatch[1];
    const longMatch = url.match(longRegex);
    return longMatch ? longMatch[1] : null;
  };

  const isPexelsVideo = (url) => {
    return url?.includes("videos.pexels.com");
  };

  const getBackgroundStyle = () => {
  const appearance = safeTemplate.design?.appearance || {};
  const page_props = safeTemplate.design.page_props || {};
  const desktop_background = safeTemplate.design.desktop_background || {};
  const backgroundType = appearance.background || "solid";
  const backgroundColor = page_props.background || safeTemplate?.backgroundColor;
  const gradientType = page_props.gradient_type || desktop_background.gradient_type || "linear";
  const colorCount = page_props.color_count || desktop_background.color_count || 2;
  const filter = page_props.filter || "none";

  let colors = Array.isArray(page_props.background)
    ? page_props.background
    : Array.isArray(desktop_background.background)
    ? desktop_background.background
    : Array(colorCount).fill(backgroundColor);

  let filterStyle = "";
  switch (filter) {
    case "light":
      filterStyle = "brightness(1.25)";
      break;
    case "dark":
      filterStyle = "brightness(0.75)";
      break;
    case "none":
    default:
      filterStyle = "none";
      break;
  }

  switch (backgroundType) {
    case "solid":
    case "dual_color":
      return { backgroundColor: colors[0], filter: filterStyle };
    case "gradient":
      switch (gradientType) {
        case "linear":
          return { backgroundImage: `linear-gradient(to bottom, ${colors.join(", ")})`, filter: filterStyle };
        case "radial":
          return { backgroundImage: `radial-gradient(circle at center, ${colors.join(", ")})`, filter: filterStyle };
        case "diagonal":
          return { backgroundImage: `linear-gradient(45deg, ${colors.join(", ")})`, filter: filterStyle };
        default:
          return { backgroundColor: colors[0], filter: filterStyle };
      }
    case "image":
      const imageUrl = safeTemplate.backgroundImage || appearance.background_image_url;
      return {
        backgroundImage: imageUrl ? `url(${imageUrl})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        filter: filterStyle,
        backgroundColor: imageUrl ? "transparent" : colors[0],
      };
    case "video":
      if (isPexelsVideo(appearance.background_video_url)) {
        return { backgroundColor: colors[0], filter: filterStyle }; // Handled via <video> element
      }
      const videoId = getYouTubeVideoId(appearance.background_video_url);
      return videoId ? { backgroundColor: "#000000", filter: filterStyle } : { backgroundColor: colors[0], filter: filterStyle };
    case "animations":
    default:
      return { backgroundColor: colors[0], filter: filterStyle };
  }
};

  const getCardStyle = () => {
    const { link_block, card_block, card_design } = safeTemplate.design;
    const radius =
      card_design?.radius === "small" ? "8px" : card_design?.radius === "medium" ? "16px" : card_design?.radius === "full" ? "9999px" : "0px";
    return {
      borderRadius: radius,
      backgroundColor: link_block?.background || card_block?.background || "#FF6B6B",
      color: link_block?.text || card_block?.text || "#383333",
      border: card_design?.style === "stroked" ? "2px solid #E4E4E7" : "none",
      boxShadow:
        card_design?.style === "soft-shadow"
          ? "0 4px 6px rgba(0,0,0,0.1)"
          : card_design?.style === "hard-shadow"
          ? "0 6px 12px rgba(0,0,0,0.2)"
          : "none",
    };
  };

  const getTextStyle = (type) => {
    const font = safeTemplate.design.text_props?.[type] || (type === "titles" ? "Inter" : "Montserrat");
    const color = safeTemplate.design.page_props?.["header-text-icons"] || "#FFFFFF";
    return {
      fontFamily: font.charAt(0).toUpperCase() + font.slice(1),
      color,
    };
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(`socialaddress.in/${safeTemplate.profileName}`);
    setShowCopyTooltip(true);
    setTimeout(() => setShowCopyTooltip(false), 2000);
  };

  const renderSocialIcon = (icon, idx) => {
    const iconStyle = safeTemplate.design.header_design?.["social-icon-style"] || "softShadow";
    const iconColor = safeTemplate.design.page_props?.["header-text-icons"] || "#FFFFFF";
    const isLightColor = /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(iconColor) && parseInt(iconColor.slice(1), 16) > 0xffffff / 2;
    const circleColor = isLightColor ? "#000000" : "#FFFFFF";
    const baseClasses = "transition-all duration-200";
    const iconSize = 18;
    const safeUrl=ensureHttpsUrl(icon.url)||"#";
    switch (iconStyle) {
          case 'stroked':
            return (
              <a key={idx} href={safeUrl} target="_blank" rel="noopener noreferrer">
                <div
                  className={`w-9 h-9 p-2 border-1 rounded-full flex items-center justify-center ${baseClasses} hover:scale-110`}
                  style={{ borderColor: iconColor, backgroundColor: circleColor }}
                >
                  <SocialIcons type={icon.platform || icon.type} color={iconColor} size={iconSize} />
                </div>
              </a>
            );
          case 'softShadow':
            return (
              <a key={idx} href={safeUrl} target="_blank" rel="noopener noreferrer">
                <div
                  className={`w-9 h-9 p-[6px] flex items-center justify-center ${baseClasses} hover:scale-110 hover:shadow-xl`}
                >
                  <SocialIcons type={icon.platform || icon.type} color={iconColor} size={iconSize} />
                </div>
              </a>
            );
          default:
            return (
              <a key={idx} href={safeUrl} target="_blank" rel="noopener noreferrer">
                <SocialIcons type={icon.platform || icon.type} color={iconColor} size={iconSize} />
              </a>
            );
        }
  };

  const socialIcons = [
    { platform: "facebook", url: "https://www.facebook.com", enabled: true },
    { platform: "instagram", url: "https://www.instagram.com", enabled: true },
    { platform: "youtube", url: "https://www.youtube.com", enabled: true },
    { platform: "linkedin", url: "https://www.linkedin.com", enabled: true },
  ];

  const videoId = safeTemplate.design?.appearance?.background === "video" && !isPexelsVideo(safeTemplate.design?.appearance?.background_video_url)
    ? getYouTubeVideoId(safeTemplate.design?.appearance?.background_video_url)
    : null;

  return (
    <div className="flex flex-col w-full max-w-[280px] h-[450px] bg-transparent rounded-lg shadow-xl overflow-hidden border border-gray-200">
      <div className="w-full h-full rounded-lg flex flex-col relative" style={{ ...getBackgroundStyle(), overflowY: "auto", msOverflowStyle: "none", scrollbarWidth: "none" }}>
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        <div className="absolute inset-0 z-0 h-full">
          {safeTemplate.design?.appearance?.background === "video" && isPexelsVideo(safeTemplate.design?.appearance?.background_video_url) ? (
            <video
              src={safeTemplate.design?.appearance.background_video_url}
              poster={safeTemplate.design?.appearance.background_thumbnail || "/assets/default-video-thumbnail.jpg"}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{ filter: getBackgroundStyle().filter }}
            />
          ) : videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&mute=1&controls=0&playlist=${videoId}&playsinline=1`}
              title="YouTube Background"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              allow="autoplay; encrypted-media; picture-in-picture"
              sandbox="allow-same-origin allow-scripts"
              frameBorder="0"
              style={{ filter: getBackgroundStyle().filter }}
            />
          ) : null}
        </div>
        <div className="relative z-10 flex flex-col p-4 h-full">
          <div className="flex justify-between items-start mb-4 z-10">
            {/* <button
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
              <Bell size={10} style={{ color: "#000000" }} />
              Subscribe
            </button> */}
            <div className="relative z-10">
              {/* <button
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
                <Share2 size={10} style={{ color: "#000000" }} />
              </button> */}
            </div>
          </div>
          <div className="flex flex-col items-center mb-4 z-10 overflow-hidden">
            <img
              src={safeTemplate.profileImage || "/assets/default-image.jpg"}
              alt="Profile"
              className="rounded-full w-16 h-16 mb-3 ring-2 z-10"
              style={{ borderColor: safeTemplate.design.color_palate?.colors?.secondary || "#FF6B6B" }}
            />
            <h5
              className="font-semibold text-lg text-center z-10"
              style={{ ...getTextStyle("titles"), textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
            >
              {safeTemplate.profileName}
            </h5>
            <p
              className="text-xs text-center z-10"
              style={{ ...getTextStyle("subtitles"), textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
            >
              {safeTemplate.profileTitle}
            </p>
          </div>
          <div className="flex justify-center gap-3 mb-4 z-10 overflow-x-auto px-1" style={{ WebkitOverflowScrolling: "touch", msOverflowStyle: "none", scrollbarWidth: "none" }}>
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            {socialIcons.filter((icon) => icon.enabled).slice(0, 4).map((icon, idx) => renderSocialIcon(icon, idx))}
          </div>
              <LinkCard
                title={template.name}
                color={safeTemplate.linkbackgroundcolor}
                textcolor={safeTemplate.linktextcolor}
              />
          </div>
        </div>
      </div>
  );
}