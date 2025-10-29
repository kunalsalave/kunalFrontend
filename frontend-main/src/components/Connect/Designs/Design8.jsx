import React from 'react';
import { Phone, Mail, PhoneCall, MailOpen, MessageSquare } from 'lucide-react';
import banner from './banner.jpg';
import { ClientSocialIcons } from "./ClientSocialIcons";
import { SocialIcons } from "../../common/SocialIcons";

import SocialAddressLogo from "./SocialAddressLogo";


const Design8 = ({
  formData,
  profileImage,
  bannerImage,
  logoImage,
  brandName,
  tagLine,
  qrCodeUrl,
  designProps,
  social_icons,
  variant,
}) => {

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

  const getBackgroundStyle = () => {
    if (!designProps.bgProps) return {};

    console.log("Final designProps.bgProps in Design1:", designProps.bgProps);

    switch (designProps.bgProps.type) {
      case "solid":
        return { backgroundColor: designProps.bgProps.color };

      case "gradient": {
        if (designProps.bgProps.gradientType === "radial") {
          return {
            backgroundImage: `radial-gradient(circle at center, ${designProps.bgProps.colors.join(", ")})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "110% 110%", // make it larger than box
            backgroundPosition: "center",
          };
        }
        if (designProps.bgProps.gradientType === "diagonal") {
          return {
            backgroundImage: `linear-gradient(45deg, ${designProps.bgProps.colors.join(", ")})`, // 45° diagonal
          };
        }
        return {
          backgroundImage: `linear-gradient(${designProps.bgProps.colors.join(", ")})`,
        };
      }
      case "dual":{
        const gradient = `${designProps.bgProps.gradientType}-gradient(${designProps.bgProps.colors.join(", ")})`;
        return { backgroundImage: `linear-gradient(${designProps.bgProps.colors.join(", ")})` };
      }

      case "image":
        return {
          backgroundImage: `url(${designProps.bgProps.imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: filterStyle,
        };

      case "animation":
        return {
          backgroundColor: designProps.bgProps.backgroundColor || "#fff",
          animation: designProps.bgProps.animationType, // assuming CSS handles it
        };

      default:
        return {};
    }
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

  return (
    <div className={`max-w-[375px] sm:max-w-[520px] flex flex-col items-center text-center font-sans overflow-hidden relative pb-2 z-10 ${
        variant === "client" ? "max-w-[520px]" : "rounded-2xl"
      }`}
    style={{
        ...(variant !== "client" && designProps.bgProps?.type !== "video" && designProps.bgProps?.type !== "image"
          ? getBackgroundStyle()
          : { position: variant !== "client" ? undefined : "relative" }),
          color: designProps.headerTextIcons,
      }}>

     {variant !== 'client' && designProps.bgProps?.type === "video" && designProps.bgProps.videoUrl?.trim() && (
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
          className="absolute inset-0 w-full h-full object-cover z-0"
          // style={{ filter: getBackgroundFilter() }}
          onError={(e) => {
            console.error("YouTube video background load error:", url);
            e.target.style.display = "none";
          }}
          style={{ filter: filterStyle }}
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
          className="absolute inset-0 w-full h-full object-cover z-0"
          // style={{ filter: getBackgroundFilter() }}
          onError={(e) => {
            console.error("Vimeo video background load error:", url);
            e.target.style.display = "none";
          }}
          style={{ filter: filterStyle }}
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
          className="absolute inset-0 w-full h-full object-cover z-0"
          // style={{ filter: getBackgroundFilter() }}
          onError={(e) => {
            console.error("Pexels video load error:", url);
            e.target.style.display = "none";
          }}
          style={{ filter: filterStyle }}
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
        className="object-cover z-0"
        // style={{ filter: getBackgroundFilter() }}
        onError={(e) => {
          console.error("Direct video load error:", url);
          e.target.style.display = "none";
        }}
        style={{ filter: filterStyle }}
      >
        <source src={url} type="video/mp4" />
      </video>
    );
  })()
)}

{variant !== 'client' && designProps.bgProps?.type === "image" && (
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

      {/* Curved Banner */}
      <div className={`absolute w-full ${variant === "client" ? "h-[250px]" : "h-[190px]"} overflow-hidden pointer-events-none select-none z-0`}>
    <div
      className={`absolute left-1/2 -translate-x-1/2 ${variant === "client" ? "w-[620px] h-[560px] -top-[360px]" : "w-[500px] h-[500px] -top-[350px]"} rounded-full bg-center bg-cover bg-no-repeat`}
      style={{
        backgroundImage: `url("${bannerImage || banner}")`,
      }}
    />
  </div>

      {/* Profile Image */}
      <div className='relative z-10 mt-[150px] flex flex-col items-center w-full'>
        <div className={`w-20 h-20 rounded-full bg-white overflow-hidden ${variant !== "client" && "-mt-10"} mx-auto z-10 shadow-md`}>
          <img
            src={profileImage}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Name & Designation */}
        <div className="p-1 max-w-[95%]">
          <div className="font-bold text-lg leading-tight text-center break-words">
            {formData.name || "Name"}
          </div>
          <div className="text-xs font-light text-center break-words">
            {formData.designation || "Designation"}
          </div>
        </div>

        <div className='w-[90%] bg-white shadow-md p-3 m-2 relative flex flex-col items-center rounded-xl'>
          <div className="w-full flex justify-center">
            <div className="flex flex-col items-start gap-3 text-xs w-fit">
              {[
                {
                  icon: (
                    <Phone
                      className="w-4 h-4"
                      style={{ fill: designProps.svgColor }}
                    />
                  ),
                  label: formData.mobile_number || "Mobile Number",
                  href: formData.mobile_number ? `tel:${formData.mobile_number}` : null,
                  value: formData.mobile_number,
                },
                {
                  icon: (
                    <SocialIcons 
                      type={"whatsapp"}
                      size={16}
                      color={designProps.svgColor}
                    />
                  ),
                  label: formData.whatsapp_number || "WhatsApp Number",
                  href: formData.whatsapp_number
                    ? `https://wa.me/${formData.whatsapp_number}`
                    : null,
                  value: formData.whatsapp_number,
                },
                {
                  icon: (
                    <Mail
                      className="w-4 h-4"
                      style={{ fill: designProps.svgColor }}
                    />
                  ),
                  label: formData.email || "Email",
                  href: formData.email ? `mailto:${formData.email}` : null,
                  value: formData.email,
                },
              ]
                // filter based on variant
                .filter((item) => {
                  if (variant === "client") {
                    return item.value && item.value.trim() !== "";
                  }
                  return true;
                })
                .map((item, idx) => (
                  <div className="flex items-center w-full" key={idx}>
                    <a
                      href={item.href || "#"}
                      target={item.href?.startsWith("http") ? "_blank" : "_self"}
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      <div
                        className="min-w-6 w-6 h-6 rounded-lg flex items-center justify-center"
                        style={{
                          backgroundColor: designProps.headerTextIcons,
                        }}
                      >
                        {item.icon}
                      </div>
                    </a>
                    <span className="truncate text-left pl-4">{item.label}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        {/* <div className="w-3/4 h-px bg-[#c9b8a1] my-4" /> */}
        
        <div className='w-[90%] bg-white shadow-md p-2 m-2 relative flex flex-col items-center rounded-xl'>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-1">
              <img
                src={logoImage}
                alt="Logo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {/* Brand Name & Tagline */}
          <div className={`w-full flex flex-col items-center justify-between ${variant === 'client' ? 'mb-2' : ''}`}>
            <div className='text-lg text-center break-words max-w-[95%]'>
              {brandName}
            </div>
            <div className='text-xs text-center break-words max-w-[95%]'>
              {tagLine}
            </div>
          </div>
          {/* Social Icons */}
          <div className={`flex gap-4 mt-3  ${variant === 'client' ? 'mb-2' : ''}`}>
            <ClientSocialIcons social_icons={social_icons} designProps={designProps} username={brandName}/>
          </div>
          {/* QR Code */}
          <div className={`mt-4 w-24 h-24 ${variant === 'client' ? 'mb-2' : ''}`}>
            <img
              src={qrCodeUrl || "/path/to/qr.png"}
              alt="QR Code"
              className="w-24 h-24 object-contain"
            />
          </div>
          {/* Address */}
          <div className="text-xs mt-4 px-4 w-full">
          {/* Heading */}
          <div className="font-semibold text-center mb-2">Address</div>
          <div className="flex flex-col items-center gap-2">
            {/* Address 1 */}
            <div className="flex items-center justify-center gap-2 w-full max-w-xs">
              <svg className="flex-shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 1.5C5.51562 1.5 3.5 3.41844 3.5 5.78125C3.5 8.5 6.5 12.8084 7.60156 14.2966C7.64729 14.3594 7.70722 14.4105 7.77646 14.4457C7.84571 14.481 7.9223 14.4994 8 14.4994C8.0777 14.4994 8.15429 14.481 8.22354 14.4457C8.29278 14.4105 8.35271 14.3594 8.39844 14.2966C9.5 12.8091 12.5 8.50219 12.5 5.78125C12.5 3.41844 10.4844 1.5 8 1.5Z" stroke={designProps.headerTextIcons} stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M8 7.5C8.82843 7.5 9.5 6.82843 9.5 6C9.5 5.17157 8.82843 4.5 8 4.5C7.17157 4.5 6.5 5.17157 6.5 6C6.5 6.82843 7.17157 7.5 8 7.5Z" stroke={designProps.headerTextIcons} stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span className="font-medium break-words text-left">
                {formData.address1 || "Address Line 1"}
              </span>
            </div>

            {/* Address 2 */}
            {formData.address2 && (<div className="flex items-center justify-center gap-2 w-full max-w-xs">
              <svg className="flex-shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 1.5C5.51562 1.5 3.5 3.41844 3.5 5.78125C3.5 8.5 6.5 12.8084 7.60156 14.2966C7.64729 14.3594 7.70722 14.4105 7.77646 14.4457C7.84571 14.481 7.9223 14.4994 8 14.4994C8.0777 14.4994 8.15429 14.481 8.22354 14.4457C8.29278 14.4105 8.35271 14.3594 8.39844 14.2966C9.5 12.8091 12.5 8.50219 12.5 5.78125C12.5 3.41844 10.4844 1.5 8 1.5Z" stroke={designProps.headerTextIcons} stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 7.5C8.82843 7.5 9.5 6.82843 9.5 6C9.5 5.17157 8.82843 4.5 8 4.5C7.17157 4.5 6.5 5.17157 6.5 6C6.5 6.82843 7.17157 7.5 8 7.5Z" stroke={designProps.headerTextIcons} stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span className="font-medium break-words text-left">
                {formData.address2 || "Address Line 2"}
              </span>
            </div>)}
          </div>
        </div>

        </div>
        {variant === "client" && (
          <SocialAddressLogo color={designProps.headerTextIcons} />
        )}
      </div>
    </div>
  );
};

export default Design8;
