import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { connectAPI } from "../../services/connect";
import { mainAPI } from "../../services/mainpage.js";
import { designApi } from "../../services/design.js";
import { clientpageHomeAPI } from "../../services/clientpagehome.js";
import { Share2, Copy } from "lucide-react";
import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/modal";
import {
  trackGAEvent,
  getDeviceType,
  getUserLocation,
} from "../../utils/analytics";
import { SocialIcons, ColoredSocialIcons } from "../common/SocialIcons.jsx";
// Import all designs
import Design1 from "./Designs/Design1";
import Design2 from "./Designs/Design2";
import Design3 from "./Designs/Design3";
import Design4 from "./Designs/Design4";
import Design5 from "./Designs/Design5";
import Design6 from "./Designs/Design6";
import Design7 from "./Designs/Design7";
import Design8 from "./Designs/Design8";
import Design9 from "./Designs/Design9";
import Design10 from "./Designs/Design10";
import Watermark from "../Clientpage/WaterMark.jsx";

const designComponentMap = {
  1: Design1,
  2: Design2,
  3: Design3,
  4: Design4,
  5: Design5,
  6: Design6,
  7: Design7,
  8: Design8,
  9: Design9,
  10: Design10,
};

const countryCodes = [
  { code: "+91", label: "India" },
  { code: "+1", label: "USA" },
  { code: "+44", label: "UK" },
  { code: "+61", label: "Australia" },
  { code: "+81", label: "Japan" },
  { code: "+49", label: "Germany" },
  { code: "+33", label: "France" },
  { code: "+86", label: "China" },
  { code: "+7", label: "Russia" },
  { code: "+55", label: "Brazil" },
  { code: "+34", label: "Spain" },
  { code: "+39", label: "Italy" },
  { code: "+27", label: "South Africa" },
  // 👉 add rest of the countries here
];

const htmlToWhatsappText = (htmlString) => {
  if (!htmlString) return '';

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlString;

  // Wrap inline text safely
  const wrapInline = (text, marker) => {
    if (!text) return '';
    const m = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const leading = m?.[1] ?? '';
    const inner = m?.[2] ?? '';
    const trailing = m?.[3] ?? '';
    if (inner.trim() === '') return leading + trailing; // don't wrap pure spaces
    return `${leading}${marker}${inner}${marker}${trailing}`;
  };

  // Decode HTML entities like &#128514;
  const decodeHtmlEntities = (str) => {
    if (!/[&][^;]+;/.test(str)) return str;
    const textarea = document.createElement('textarea');
    textarea.innerHTML = str;
    return textarea.value;
  };

  const processText = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return decodeHtmlEntities(node.textContent);
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName.toLowerCase();
      let result = '';

      for (const child of node.childNodes) {
        result += processText(child);
      }

      switch (tag) {
        case 'p':
          return result.replace(/[ \t]+$/, '') + '\n';
        case 'br':
          return '\n';
        case 'strong':
        case 'b':
          return wrapInline(result, '*');
        case 'em':
        case 'i':
          return wrapInline(result, '_');
        case 'a': {
          const href = node.getAttribute('href') || '';
          const text = result.trim();
          if (!href) return result;
          if (text === href) return href;
          const lead = result.match(/^\s*/)?.[0] ?? '';
          const trail = result.match(/\s*$/)?.[0] ?? '';
          return `${lead}${href}${trail}`;
        }
        case 'li': {
          const parent = node.parentElement?.tagName.toLowerCase();
          if (parent === 'ol') {
            const siblings = Array.from(node.parentElement.children)
              .filter(el => el.tagName.toLowerCase() === 'li');
            const index = siblings.indexOf(node) + 1;
            return `${index}. ${result}`;
          }
          return `• ${result}`;
        }
        case 'ul':
        case 'ol':
          return '\n' + result;
        case 'img': {
          // Handle emoji <img alt="🤣"> or <img data-emoji="😁">
          const alt = node.getAttribute('alt');
          const dataEmoji = node.getAttribute('data-emoji');
          if (alt) return decodeHtmlEntities(alt);
          if (dataEmoji) return decodeHtmlEntities(dataEmoji);
          return '';
        }
        default:
          return result;
      }
    }
    return '';
  };

  let result = processText(tempDiv);

  // Collapse 3+ newlines
  result = result.replace(/\n{3,}/g, '\n\n');

  // Remove accidental empty italic/bold markers like _   _ or *   *
  result = result.replace(/(\*|_)\s+(\*|_)/g, ' ');

  return result.trim();
};

const ConnectClientPage = () => {
  const { client_username, employee_username } = useParams();
  const [cardDetails, setCardDetails] = useState({});
  const [qrCodeUrl, setQrCodeUrl] = useState(null);

  const [connectShareContent, setConnectShareContent] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [selectedCode, setSelectedCode] = useState(countryCodes[0]?.code || "");
  const [clientURL, setClientURL] = useState('')
  const [connectURL, setConnectURL] = useState('')

  const [hidaSAIcon, setHideSAIcon] = useState(false);

  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 520);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    const getSAIcon = async (client_username) => {
      const res = await clientpageHomeAPI.getSaIconStatus(client_username)
      console.log("saicon status", res);
      if(res.success){
        setHideSAIcon(res.data.HideSocialIcon)
      }
    }
    getSAIcon(client_username)
  }, [client_username])

  useEffect(() => {
    if (typeof window !== 'undefined' && client_username) {
      setClientURL(`${window.origin}/${client_username}`);
      setConnectURL(`${window.origin}/${client_username}/${employee_username}`)
    }
  }, [client_username, employee_username]);

  console.log("mobilenumtyped", mobileNumber);

  useEffect(() => {
    const handleGetCardForUser = async () => {

      const res = await connectAPI.getCardForUser(client_username, employee_username);
      console.log("got all details", res);

      if(res.success){
        const card = res.data.employee;
        setCardDetails(card);

        if(card.card_id){
          try {
            const response = await connectAPI.getClientQRCode(client_username);
            console.log("got qr code", response.data instanceof Blob);
            if (response.data instanceof Blob) {
                const objectURL = URL.createObjectURL(response.data);
                setQrCodeUrl(objectURL);
            } else {
                console.error("Unexpected QR code response format", response);
            }
          } catch (err) {
              console.error("Failed to fetch QR Code:", err);
          }
        }

      }
    };

    if (client_username && employee_username) {
      handleGetCardForUser();
    }
  }, [client_username, employee_username]);

  useEffect(() => {
    const getShareContent = async () => {
      try {
        const res = await mainAPI.getConnectShareText(client_username);
        if (res.success && res.data) {
          const fetchedShareText = res.data;
          setConnectShareContent(fetchedShareText.connect_share_text?.content || "");
        }
      } catch (error) {
        console.error("Error fetching share text:", error);
      }
    }

    getShareContent();
  }, [client_username])

  console.log("fetched share content", connectShareContent)


  const [ designConfig, setDesignConfig ] = useState({});

  const [showShareModal, setShowShareModal] = useState(false);
  const [showCopyTooltip, setShowCopyTooltip] = useState(false);
  const [shareUrl, setShareUrl] = useState(window.location.href);
  const [copied, setCopied] = useState(false);
  const [userLocation, setUserLocation] = useState({});
  
  
  useEffect(() => {
    const handleGetBGProps = async () =>{
      const res = await designApi.getClientDesign(client_username);
      console.log("Design props1", res);
      if(res.success && res?.data){
        setDesignConfig(res.data || {});
      }
    }
    if (client_username) handleGetBGProps();
  }, [client_username]);

  const designProps = useMemo(() => {
    if (!designConfig) return { bgProps: null, headerTextIcons: null, svgColor: null };

    const { appearance, page_props, desktop_background } = designConfig;
    const backgroundType = appearance?.background;

    let bgProps = null;

    if (backgroundType === "solid") {
      bgProps = {
        type: "solid",
        color: page_props.background,
      };
    }

    if (backgroundType === "gradient") {
      bgProps = {
        type: "gradient",
        colors: page_props.background,
        gradientType: page_props.gradient_type || "linear",
      };
    }

    if (backgroundType === "dual_color") {
      if (desktop_background.type === "solid") {
        bgProps = {
          type: "dual_solid",
          color: [desktop_background.background[0]],
          pageColor: page_props.background[0] || page_props.background,
        };
      } else if (desktop_background.type === "gradient") {
        bgProps = {
          type: "dual_gradient",
          colors: desktop_background.background,
          gradientType: desktop_background.gradient_type || "linear",
          colorCount: desktop_background.color_count,
          pageColor: page_props.background[0] || page_props.background,
        };
      }
    }

    if (backgroundType === "image") {
      bgProps = {
        type: "image",
        imageUrl: appearance.background_image_url || designConfig.background_source_url || "",
        filter: page_props?.filter
      };
    }

    if (backgroundType === "video") {
      bgProps = {
        type: "video",
        videoUrl: appearance.background_video_url || designConfig.background_mediaUrl || "",
        thumbnail: appearance.background_thumbnail || "",
      };
    }

    if (backgroundType === "animation") {
      bgProps = {
        type: "animation",
        animationType: page_props.animation,
        backgroundColor: page_props.background,
      };
    }

    function getContrastColor(hex) {
      hex = hex.replace("#", "");
      if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
      const r = parseInt(hex.substr(0, 2), 16);
      const g = parseInt(hex.substr(2, 2), 16);
      const b = parseInt(hex.substr(4, 2), 16);
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return luminance > 0.5 ? "#000000" : "#ffffff";
    }

    const headerTextIconsClr = page_props?.["header-text-icons"];
    const socialIconsSVGColor = headerTextIconsClr ? getContrastColor(headerTextIconsClr) : undefined;

    return {
      bgProps,
      headerTextIcons: headerTextIconsClr || "black",
      svgColor: socialIconsSVGColor || "white",
    };
  }, [designConfig]);


  // const designProps = useMemo(() => getDesignProps(), [getDesignProps]);

  const isDual = useMemo(() => {
    if (designProps?.bgProps?.type === "dual_solid" || designProps?.bgProps?.type === "dual_gradient") {
      console.log("dual bro", { isDual: true, bgColor: designProps?.bgProps?.pageColor })
      return { isDual: true, bgColor: designProps?.bgProps?.pageColor };
    }
    return { isDual: false, bgColor: null };
  }, [designProps]);



  const getBackgroundFilter = () => {   
    const filter = designProps?.bgProps?.filter || "none";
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

  const filterStyle = getBackgroundFilter();

  console.log("designpropsinclientpage", designConfig, filterStyle);


  const getOuterBackgroundStyle = () => {
    if (!designProps?.bgProps) return {};
    if (designProps?.bgProps?.type === "video") return {};
    switch (designProps?.bgProps?.type) {
      case "solid":
        return { backgroundColor: designProps?.bgProps?.color[0] };
      case "gradient": {
        if (designProps?.bgProps?.gradientType === "radial") {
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
      case "dual_gradient": {
        const { gradientType, colors = [], colorCount } = designProps?.bgProps || {};
        const appliedColors = colorCount ? colors.slice(0, colorCount) : colors;

        if (gradientType === "radial") {
          return {
            backgroundImage: `radial-gradient(circle at center, ${appliedColors.join(", ")})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "110% 110%", // make it larger than box
            backgroundPosition: "center",
          };
        }
        if (gradientType === "diagonal") {
          return {
            backgroundImage: `linear-gradient(45deg, ${appliedColors.join(", ")})`, // 45° diagonal
          };
        }
        return {
          backgroundImage: `linear-gradient(${appliedColors.join(", ")})`,
        };
      }
      case "dual_solid": {
        return { backgroundColor: designProps?.bgProps?.color[0] };
      }
      case "image":
        return {
          backgroundImage: `url("${designProps?.bgProps?.imageUrl}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: filterStyle,
        };
      default:
        return {};
    }
  };

  
  const formData = {
    name: cardDetails?.name,
    designation: cardDetails?.designation,
    email: cardDetails?.email,
    mobile_number: cardDetails?.mobile_number,
    whatsapp_number: cardDetails?.whatsapp_number,
    address1: cardDetails?.address1,
    address2: cardDetails?.address2 || '',
  };

  const brandName = cardDetails?.brand_name;
  const tagLine = cardDetails?.description;
  const profileImage = cardDetails?.profile_url; 
  const bannerImage =cardDetails?.banner_mediaUrl; 
  const social_icons = cardDetails?.social_icons; 
  const logoImage = cardDetails?.logo;

  const DesignComponent = designComponentMap[cardDetails?.design_id] || designComponentMap[1];

  console.log("card details", cardDetails, bannerImage);

  useEffect(() => {
    (async () => {
      const loc = await getUserLocation();
      setUserLocation(loc || {});
    })();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isPexelsVideo = (url) =>
		url && typeof url === "string" && url.includes("pexels.com/video");
	const getYouTubeVideoId = (url) => {
		if (!url || typeof url !== "string") return null;
		const patterns = [
			/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/,
			/(?:youtube\.com\/shorts\/)([^"&?\/\s]{11})/,
			/(?:youtube\.com\/live\/)([^"&?\/\s]{11})/,
		];
		for (const pattern of patterns) {
			const match = url.match(pattern);
			if (match) return match[1];
		}
		return null;
	};
	const getVimeoVideoId = (url) =>
		(url && typeof url === "string"
			? url.match(/vimeo.com\/(?:video\/)?(\d+)/)?.[1]
			: "") || "";

      

  const isYouTubeLink = (url) =>
		url &&
		typeof url === "string" &&
		(url.includes("youtube.com") || url.includes("youtu.be"));
	const isVimeoLink = (url) =>
		url && typeof url === "string" && url.includes("vimeo.com");
	const getYouTubeEmbedUrl = (url) =>
		getYouTubeVideoId(url)
			? `https://www.youtube.com/embed/${getYouTubeVideoId(
				url
			)}?rel=0&controls=1&modestbranding=1&enablejsapi=1`
			: "";
	const getVimeoEmbedUrl = (url) =>
		getVimeoVideoId(url)
			? `https://player.vimeo.com/video/${getVimeoVideoId(url)}`
			: "";

  function getSource() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("utm_source")) return params.get("utm_source");
    if (document.referrer.includes("facebook.com")) return "facebook";
    if (document.referrer.includes("instagram.com")) return "instagram";
    return "direct";
  }

  const handleSocialShare = async (platform, item = null) => {
      const baseUrl = window.location.origin;
      const displayUsername = client_username || "durgesh_user";
      const fallbackUrl = item
        ? `${baseUrl}/${displayUsername}/${employee_username}/${item.type}/${item.id}`
        : `${baseUrl}/${displayUsername}/${employee_username}`;
      const finalShareUrl = shareUrl || fallbackUrl;
      const description =
        item?.description ||
        item?.comp?.props?.caption ||
        formData?.description ||
        "Check out this page!";
      const shareText = `Check out this content from ${formData?.title || displayUsername}!`;

      const trackEvent = () => {
          const baseParams = {
            platform,
            device_type: getDeviceType(),
            username: displayUsername,
            ...userLocation,
            source: getSource(),
          };

          if (item) {
              const contentType = item.type || item.comp?.component_type || "profile";
              const source_url =
                item?.url && typeof item.url === "string" && item.url.includes("cloudfront")
                  ? null
                  : item?.url || item?.comp?.props?.videoLink || item?.comp?.props?.image || item?.comp?.mediaUrl;
              trackGAEvent({
                  event: "pix_share",
                  params: {
                    ...baseParams,
                    pix_id:
                      item.id || item.contentId || item.comp?.id || item.comp?.contentId || "unknown",
                    pix_type: contentType,
                    pix_source_url: source_url,
                  },
              });
          } else {
              trackGAEvent({
                event: "profile_share",
                params: baseParams,
              });
          }
      };

      if (platform === "local_share") {
          trackEvent();
          if (navigator.share) {
              try {
                  await navigator.share({
                      title: item?.title || formData?.title || "Socialaddress",
                      text: shareText,
                      url: finalShareUrl,
                  });
              } catch (error) {
                  console.log("User cancelled share or error:", error);
              }
          } else {
              // Fallback for browsers that don't support the Web Share API
              navigator.clipboard.writeText(finalShareUrl);
              setShowCopyTooltip(true);
              setTimeout(() => setShowCopyTooltip(false), 2000);
          }
          setShowShareModal(false);
          return;
      }

      if (platform === "copy") {
          trackEvent();
          navigator.clipboard.writeText(finalShareUrl);
          setShowCopyTooltip(true);
          setTimeout(() => setShowCopyTooltip(false), 2000);
          return;
      }

      if (platform === "instagram") {
          trackEvent();
          alert(
              "To share on Instagram, please copy the link and paste it in your post or story."
          );
          navigator.clipboard.writeText(finalShareUrl);
          setShowCopyTooltip(true);
          setTimeout(() => setShowCopyTooltip(false), 2000);
          return;
      }

      const urls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(finalShareUrl)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(finalShareUrl)}&summary=${encodeURIComponent(description)}`,
        whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + " " + finalShareUrl)}`,
        mail: `mailto:?subject=${encodeURIComponent(formData?.title || "Check this out!")}&body=${encodeURIComponent(shareText + " " + finalShareUrl)}`,
        messenger: `https://www.facebook.com/dialog/send?link=${encodeURIComponent(finalShareUrl)}&app_id=YOUR_APP_ID&redirect_uri=${encodeURIComponent(finalShareUrl)}`,
        x: `https://x.com/intent/tweet?url=${encodeURIComponent(finalShareUrl)}&text=${encodeURIComponent(shareText)}`,
      };

      if (urls[platform]) {
          trackEvent();
          window.open(urls[platform], "_blank", "noopener,noreferrer");
          setShowShareModal(false);
      } else {
          console.warn(`No share URL defined for platform: ${platform}`);
      }
  };

  const handleWhatsAppShare = () => {
    const phoneNumber = selectedCode.replace("+", "") + mobileNumber;
    let message = htmlToWhatsappText(connectShareContent);

    message = message
      .replace(/{{mobile}}/g, formData?.mobile_number)
      .replace(/{{email}}/g, formData?.email)
      .replace(/{{sa_link}}/g, encodeURI(clientURL))
      .replace(/{{whatsapp_number}}/g, formData?.whatsapp_number)
      .replace(/{{connect_link}}/g, encodeURI(connectURL))
      .replace(/{{name}}/g, formData?.name)

    const url = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };




  return (
    <div className="flex items-center justify-center w-screen h-screen overflow-hidden"
    style={{
    ...(designProps.bgProps?.type !== "video" && designProps.bgProps?.type !== "image"
      ? getOuterBackgroundStyle()
      : { position : "relative" }),
    color: designProps.headerTextIcons,
  }}
    >
      {designProps.bgProps?.type === "video" && designProps.bgProps.videoUrl?.trim() && (
  (() => {
    const url = designProps.bgProps.videoUrl.trim();
    const ytId = getYouTubeVideoId(url);
    const vimeoId = getVimeoVideoId(url);
    const isPexels = isPexelsVideo(url);

    if (ytId) {
      return (
        <iframe
          key={ytId}
          src={`https://www.youtube.com/embed/${ytId}?rel=0&controls=0&showinfo=0&mute=1&autoplay=1&loop=1&playlist=${ytId}`}
          title="YouTube Background Video"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          className="fixed top-0 left-0 w-full h-full object-cover z-0"
          // style={{ filter: getBackgroundFilter() }}
          onError={(e) => {
            console.error("YouTube video background load error:", url);
            e.target.style.display = "none";
          }}
        />
      );
    }

    if (vimeoId) {
      return (
        <iframe
          key={vimeoId}
          src={`https://player.vimeo.com/video/${vimeoId}?background=1&autoplay=1&loop=1&muted=1`}
          title="Vimeo Background Video"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          className="fixed top-0 left-0 w-full h-full object-cover z-0"
          // style={{ filter: getBackgroundFilter() }}
          onError={(e) => {
            console.error("Vimeo video background load error:", url);
            e.target.style.display = "none";
          }}
        />
      );
    }

    if (isPexels) {
      return (
        <video
          key={url}
          src={url}
          autoPlay
          muted
          loop
          playsInline
          className="fixed top-0 left-0 w-full h-full object-cover z-0"
          // style={{ filter: getBackgroundFilter() }}
          onError={(e) => {
            console.error("Pexels video load error:", url);
            e.target.style.display = "none";
          }}
        />
      );
    }

    // fallback: assume it's a direct mp4 or supported video
    return (
      <video
        key={url}
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
        // style={{ filter: getBackgroundFilter() }}
        onError={(e) => {
          console.error("Direct video load error:", url);
          e.target.style.display = "none";
        }}
      >
        <source src={url} type="video/mp4" />
      </video>
    );
  })()
)}

{designProps.bgProps?.type === "image" && (
  <div
      className="absolute inset-0 w-full h-full"
      style={{
          backgroundImage: `url("${designProps?.bgProps?.imageUrl}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: filterStyle,
      }}
  />
)}


      <div className="relative z-10 flex justify-center items-start w-full h-full overflow-y-auto">
        <div className="max-w-[520px] w-[520px] relative"
          style={{ 
            backgroundColor: isDual?.bgColor || "transparent",
            marginTop: (isDual?.isDual && !isMobile) ? "2.5rem" : "0px",
            marginBottom: (isDual?.isDual && !isMobile) ? "2.5rem" : "0px",
            borderRadius: (isDual?.isDual && !isMobile) ? "20px" : "0px",
            ...(isDual?.isDual && { overflow: "hidden" }),
          }}
        >
          <DesignComponent
            formData={formData}
            profileImage={profileImage}
            bannerImage={bannerImage}
            brandName={brandName}
            tagLine={tagLine}
            social_icons={social_icons}
            logoImage={logoImage}
            designProps={designProps}
            variant="client"
            qrCodeUrl={qrCodeUrl}
          />
          <div className="absolute top-4 right-4 z-20">
            <button
              className="flex items-center text-xs p-2"
              onClick={() => setShowShareModal(true)}
              style={{
                backgroundColor: "white",
                borderRadius: "16px",
                color: "black",
              }}
            >
              <Share2 size={18} />
            </button>
          </div>
          <Modal
            isOpen={showShareModal}
            onOpenChange={setShowShareModal}
            backdrop="blur"
            classNames={{
              base: "z-50",
              backdrop: "bg-black/60 backdrop-blur-lg transition-opacity duration-300",
              closeButton: "hidden",
            }}
          >
            <ModalContent
              className="relative bg-white/95 w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-xl transform transition-transform duration-300 ease-out"
              style={{
                transform: showShareModal
                  ? "translateY(0)"
                  : "translateY(100%) sm:translateY(0)",
              }}
            >
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full sm:hidden" />
              {/* Header */}
              <ModalHeader className="relative text-xl font-semibold text-black text-center">
                  <div>Share</div>
                  <button
                    onClick={() => setShowShareModal(false)}
                    className="absolute top-4 right-10 text-gray-400 hover:text-gray-700"
                  >
                    <div class="absolute text-gray-400 hover:text-gray-700">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>
                      </svg>
                    </div>
                  </button>
              </ModalHeader>

              {/* Body */}
              <ModalBody>
                {/* Share URL + Copy */}
                <div className="flex items-center justify-between bg-gray-100 rounded-lg pb-2 gap-2">
                  <p className="text-sm text-gray-600 truncate w-full rounded-md">{shareUrl}</p>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {copied && (
                      <span className="text-xs text-green-600 transition-opacity duration-300">
                        Copied!
                      </span>
                    )}
                    <button
                      onClick={handleCopy}
                      className="p-2 rounded-md hover:bg-gray-200 transition-colors"
                      title="Copy link"
                    >
                      <Copy size={18} className="text-gray-700" />
                    </button>
                  </div>
                </div>

                {/* Main Share button */}
                <button
                  onClick={() => handleSocialShare("local_share")}
                  className="w-full bg-[#605BFF] text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors mb-2 text-base font-semibold flex items-center justify-center gap-2"
                >
                  <Share2 size={18} />
                  Share
                </button>

                {/* WhatsApp Share Section */}
                <div className="w-full flex flex-wrap sm:flex-nowrap items-center gap-2 bg-gray-100 rounded-lg">
                  {/* Country Code Dropdown */}
                  <select
                    className="bg-[#F4F4F5] rounded-lg px-2 py-2.5 text-black min-w-[100px] border border-[#D4D4D8]"
                    value={selectedCode}
                    onChange={(e) => setSelectedCode(e.target.value)}
                  >
                    {countryCodes.map((country, idx) => (
                      <option key={idx} value={country.code}>
                        {country.label} {country.code}
                      </option>
                    ))}
                  </select>

                  {/* Mobile Number Input */}
                  <div className="flex justify-center items-center gap-2">
                    <input
                      type="text"
                      name="mobileNumber"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="flex-1 bg-[#F4F4F5] rounded-lg px-2 py-2 text-black border border-[#D4D4D8]"
                      placeholder="Enter Mobile Number"
                    />
                    {/* WhatsApp Share Button */}
                    <button
                      className="bg-[#605BFF] text-white rounded-xl p-3"
                      onClick={handleWhatsAppShare}
                      disabled={!mobileNumber}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M0.00938504 6.83378C0.194809 3.12772 3.25822 0.124094 6.9667 0.00390058H6.9673C11.1535 -0.131996 14.5703 3.30106 14.4084 7.49273C14.2653 11.194 11.252 14.2338 7.55197 14.4053C6.22561 14.467 4.97596 14.1722 3.88697 13.6033H3.88456L0.278761 14.4084C0.115684 14.4422 -0.0286629 14.2978 0.00516038 14.1348L0.810272 10.529C0.237088 9.43273 -0.0576574 8.16979 0.00938504 6.83378ZM4.33151 12.1446C5.17589 12.6393 6.15797 12.9226 7.20649 12.9226V12.922C10.3575 12.922 12.922 10.3574 12.922 7.20644C12.922 4.05544 10.3575 1.49091 7.20649 1.49091C4.05549 1.49091 1.49097 4.05544 1.49097 7.20644C1.49097 8.3522 1.82859 9.41823 2.41023 10.3127L1.79658 12.6163L4.10018 12.0027C4.17508 12.0528 4.25179 12.0999 4.33151 12.1446ZM10.2253 10.1787C10.3926 10.012 10.4971 9.87251 10.5968 9.72272C10.7858 9.4461 10.6614 9.06981 10.3473 8.96532L9.21125 8.58662C8.90019 8.48213 8.7033 8.52924 8.57102 8.66393L8.26661 8.96532C8.11743 9.11511 7.8855 9.13987 7.70612 9.02511C7.44459 8.85841 7.02602 8.54434 6.44801 7.96632C5.86999 7.38831 5.55592 6.96975 5.38922 6.70822C5.27446 6.52884 5.29923 6.29751 5.44902 6.14772L5.75041 5.84331C5.8851 5.71164 5.9322 5.51474 5.82771 5.20309L5.44902 4.06699C5.34453 3.75292 4.96825 3.6285 4.69162 3.81513C4.54183 3.9172 4.40231 4.0223 4.23561 4.189C3.86959 4.55562 3.68477 5.06356 3.73732 5.57937C3.82973 6.50347 4.3401 7.81654 5.46895 8.94539C6.5978 10.0718 7.91086 10.5822 8.83496 10.677C9.35077 10.7296 9.85933 10.5447 10.2253 10.1787Z"
                          fill="white"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Social Media Buttons */}
                <div className="flex items-start justify-center gap-4 overflow-x-auto py-2 -mx-6 px-6">
                  {["instagram", "facebook", "linkedin", "whatsapp", "mail", "x"].map(
                    (platform) => (
                      <div
                        key={platform}
                        className="flex flex-col items-center gap-1.5 flex-shrink-0 text-center w-14"
                      >
                        <button
                          onClick={() => handleSocialShare(platform)}
                          className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
                        >
                          <ColoredSocialIcons type={platform} size={42}/>
                        </button>
                        {/* <span className="text-xs capitalize text-gray-600">
                          {platform}
                        </span> */}
                      </div>
                    )
                  )}
                </div>
              </ModalBody>
            </ModalContent>
          </Modal>
        </div>



      </div>

      {!hidaSAIcon && <Watermark displayUsername={client_username}/>}
      
    </div>
  );
};

export default ConnectClientPage;
