import React, { useEffect, useRef } from "react";
import {
  InstagramEmbed,
  FacebookEmbed,
  LinkedInEmbed,
  PinterestEmbed,
  TikTokEmbed,
  TwitterEmbed,
  YouTubeEmbed,
} from "react-social-media-embed";

// --- Responsive Wrapper for Aspect Ratio Embeds ---
const ResponsiveEmbedWrapper = ({ children, aspectRatio = "16/9", minHeight = 300 }) => (
  <div
    style={{
      position: "relative",
      width: "100%",
      paddingBottom: `calc(100% / (${aspectRatio}))`,
      minHeight,
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
      }}
    >
      {children}
    </div>
  </div>
);

const sanitizeUrl = (rawUrl) => {
  try {
    const urlObj = new URL(rawUrl);
    return urlObj.origin + urlObj.pathname; // keep only base + path
  } catch (e) {
    return rawUrl; // fallback if invalid
  }
};

// --- Custom Component for Pinterest Profiles/Boards ---
const PinterestProfileEmbed = ({ profileUrl }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.innerHTML = "";
    }

    const anchor = document.createElement("a");
    anchor.setAttribute("data-pin-do", "embedUser");
    anchor.href = profileUrl;

    if (containerRef.current) {
      containerRef.current.appendChild(anchor);
    }

    const scriptId = "pinterest-pinit-js";
    let script = document.getElementById(scriptId);

    const buildPinterestWidget = () => {
      if (window.PinUtils) {
        window.PinUtils.build();
      }
    };

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://assets.pinterest.com/js/pinit.js";
      script.async = true;
      script.onload = buildPinterestWidget;
      document.body.appendChild(script);
    } else {
      buildPinterestWidget();
    }
  }, [profileUrl]);

  return <div ref={containerRef} style={{ width: "100%", maxWidth: "540px", margin: "0 auto" }}></div>;
};

// --- Custom Component for Tumblr Posts ---
const TumblrEmbed = ({ postUrl }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const scriptId = "tumblr-post-js";
    let script = document.getElementById(scriptId);

    const loadTumblrScript = () => {
      if (!script) {
        script = document.createElement("script");
        script.id = scriptId;
        script.src = "https://assets.tumblr.com/post.js";
        script.async = true;
        document.body.appendChild(script);
      }
    };

    if (containerRef.current) {
      containerRef.current.innerHTML = ""; // Clear previous content
      const anchor = document.createElement("a");
      anchor.href = postUrl;
      containerRef.current.appendChild(anchor);
      loadTumblrScript();
    }

    // Cleanup on unmount to avoid DOM conflicts
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ""; // Safe reset on unmount
      }
      if (script) {
        document.body.removeChild(script); // Remove script if it exists
      }
    };
  }, [postUrl]);

  return (
    <div ref={containerRef} style={{ width: "100%", maxWidth: "540px", margin: "0 auto" }}></div>
  );
};

// --- Helper function to create a Google Drive embed URL ---
const toGoogleDrivePreviewLink = (driveUrl) => {
  if (!driveUrl) return null;
  const match = driveUrl.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return null;
};

// --- Main Component ---
const SocialEmbed = ({ url }) => {
  if (!url || typeof url !== "string") {
    return (
      <div className="text-xs text-center text-gray-500 p-4">
        Invalid URL provided.
      </div>
    );
  }
  const cleanUrl = sanitizeUrl(url);
  url=cleanUrl;
  const containerStyle = { width: "100%", maxWidth: "540px", margin: "0 auto" };

  // --- Facebook ---
  if (url.includes("facebook.com")) {
  let embedUrl;
  let embedHeight = "600"; 

  if (url.includes("/posts/") || url.includes("/videos/") || url.includes("/reel/") || url.includes("/photo/")) {
    embedUrl = `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&width=500`;
    embedHeight = "600";
  } else {
    embedUrl = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(url)}&tabs=timeline&width=500&height=800&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;
  }

  return (
    <div className="flex justify-center w-full">
      <iframe
        src={embedUrl}
        title="Facebook Social Feed"
        width="100%"
        height={embedHeight}
        frameBorder="0"
        allow="encrypted-media"
        scrolling="no"
        className="w-full max-w-[600px]"
        style={{ border: "none", overflow: "hidden" }}
      />
    </div>
  );
}


  // --- Instagram ---
  if (url.includes("instagram.com")) {
    const profileMatch = url.match(/instagram\.com\/([a-zA-Z0-9_.-]+)\/?$/);
    const postMatch = url.match(/\/(p|reel)\/([a-zA-Z0-9_-]+)/);

    let embedUrl = null;
    let embedHeight = "550";

    if (postMatch && postMatch[2]) {
      embedUrl = `https://www.instagram.com/${postMatch[1]}/${postMatch[2]}/embed`;
    } else if (profileMatch && profileMatch[1]) {
      const username = profileMatch[1];
      embedUrl = `https://www.instagram.com/${username}/embed/?cr=1&wp=437&rd=${encodeURIComponent(window.location.href)}&rp=${encodeURIComponent(window.location.pathname)}`;
      embedHeight = "455";
    }

    return embedUrl ? (
      <div className="flex justify-center">
        <iframe
          src={embedUrl}
          title="Instagram Social Feed"
          width="100%"
          height={embedHeight}
          frameBorder="0"
          scrolling="no"
          allowTransparency="true"
          className="w-full max-w-[500px]"
          style={{ border: "none", visibility: "visible" }}
        />
      </div>
    ) : (
      <div className="p-4 text-xs text-center text-gray-500">
        Invalid Instagram URL format.
      </div>
    );
  }

  // --- Twitter/X ---
  if (url.includes("x.com") || url.includes("twitter.com")) {
    return (
      <div className="flex justify-center">
        <blockquote
          className="twitter-tweet w-full max-w-[550px]"
          dangerouslySetInnerHTML={{ __html: `<a href="${url}"></a>` }}
        />
      </div>
    );
  }

  // --- Pinterest ---
if (url.includes("pinterest.com")) {
  if (url.includes("/pin/")) {
    return (
      <div className="w-full pinterest-embed">
        <PinterestEmbed url={url} width="100%" />
      </div>
    );
  } else {
    return (
      <div className="w-full pinterest-embed">
        <PinterestProfileEmbed profileUrl={url} />
      </div>
    );
  }
}



  // --- Tumblr ---
  if (url.includes("tumblr.com")) {
    return (
      <div style={containerStyle}>
        <TumblrEmbed postUrl={url} />
      </div>
    );
  }

  // --- YouTube ---
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    return (
      <ResponsiveEmbedWrapper aspectRatio="16/9">
        <YouTubeEmbed url={url} width="100%" height="100%" />
      </ResponsiveEmbedWrapper>
    );
  }

  // --- TikTok ---
  if (url.includes("tiktok.com")) {
    return (
      <ResponsiveEmbedWrapper aspectRatio="9/16" minHeight={400}>
        <TikTokEmbed url={url} width="100%" />
      </ResponsiveEmbedWrapper>
    );
  }

  // --- LinkedIn ---
  if (url.includes("linkedin.com")) {
    return (
      <div style={containerStyle}>
        <LinkedInEmbed url={url} postUrl={url} width="100%" />
      </div>
    );
  }

  // --- Google Drive ---
  if (url.includes("drive.google.com")) {
    const previewUrl = toGoogleDrivePreviewLink(url);
    return previewUrl ? (
      <iframe
        src={previewUrl}
        title="Google Drive Preview"
        width="100%"
        style={{
          height: "clamp(300px, 60vh, 600px)",
          border: "none",
        }}
        frameBorder="0"
        scrolling="no"
        allow="autoplay; encrypted-media"
        allowTransparency="true"
        className="w-full rounded-lg"
      />
    ) : (
      <div className="text-xs text-center text-gray-500 p-4">
        Invalid Google Drive link format.
      </div>
    );
  }

  // --- Fallback ---
  console.warn(`No specific embed for URL: ${url}. Falling back to iframe.`);
  return (
    <iframe
      src={url}
      title="Webpage Embed"
      width="100%"
      height="500"
      frameBorder="0"
      scrolling="auto"
      allowTransparency="true"
      className="rounded-lg"
      style={{ border: "none", visibility: "visible" }}
    />
  );
};

export default SocialEmbed;