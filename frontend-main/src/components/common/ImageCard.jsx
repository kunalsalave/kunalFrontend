import { color } from 'highcharts';
import React from 'react';

const ImageCard = ({
  designStyle, // style from design component
  imageUrl,
  title,
  caption,
  aspectRatio = "1:1",  // 1:1 (default), 16:9, 3:1, natural
  boxStyle = "solid", // solid, stroked, soft-shadow, hard-shadow
  filterType = "black", // none, white, black
  Radius = "md", // sm, md, lg, full
  isManual = false,
  textAlign = "left", // left, center, right
  textColor,
  fontFamily,
  props
}) => {
  // Use designStyle when isManual is false, but allow individual props to override
  // console.log("DESIGN STYLE: ", designStyle);
  const effectiveStyle = isManual ? {
    aspectRatio,
    boxStyle,
    filterType,
    Radius
  } : {
    // Start with designStyle defaults, then override with any provided props
    aspectRatio: aspectRatio !== "1:1" ? aspectRatio : (designStyle?.aspectRatio || "1:1"),
    boxStyle: designStyle?.boxStyle || boxStyle,
    filterType: filterType !== "black" ? filterType : (designStyle?.filterType || "black"),
    Radius: designStyle?.borderRadius || Radius,
    color: designStyle?.color || textColor,
    
  };

  // console.log("Image Card Props : ", designStyle, effectiveStyle);

  // Get aspect ratio class
  const getAspectRatioClass = () => {
    switch (effectiveStyle.aspectRatio) {
      case '1:1':
        return 'aspect-square';
      case '16:9':
        return 'aspect-video';
      case '3:1':
        return 'aspect-[3/1]';
      case 'natural':
        // no forced aspect class — allow the image to render at its natural dimensions
        return 'aspect-auto';
      default:
        return 'aspect-square';
    }
  };

  // Get box style based on boxStyle prop
  const getBoxStyle = () => {
    const baseStyle = {
      position: 'relative', // Add position relative for better control
      overflow: 'hidden',   // Ensure content doesn't overflow borders
    };

    switch (effectiveStyle.boxStyle) {
      case 'solid':
        return {
          ...baseStyle,
          backgroundColor: '#ffffff',
        };
      case 'stroked':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          border: `2px solid #000000`,
        };
      case 'soft-shadow':
        return {
          ...baseStyle,
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 6px rgba(0, 0, 0, .9)',
        };
      case 'hard-shadow':
        return {
          ...baseStyle,
          backgroundColor: '#ffffff',
          boxShadow: '4px 4px 0px rgba(0, 0, 0, 0.9)',
        };
      default:
        return baseStyle;
    }
  };

  // Get border radius class based on Radius prop
  const getRadiusClass = () => {
    switch (effectiveStyle.Radius) {
      case 'no-radius':
        return 'rounded-none';
      case 'small':
        return 'rounded-md';
      case 'medium':
        return 'rounded-lg';
      case 'full':
        return 'rounded-xl';
      default:
        return 'rounded-none';
    }
  };

  const renderTextOverlay = (textColor = "text-white", inlineColor = null, align = textAlign) => {
    if (!title && !caption) return null;

    // Map textAlign prop to Tailwind classes
    let alignClass = "justify-start";
    if (align === "center") alignClass = "justify-center";
    else if (align === "right") alignClass = "justify-end";

    let textAlignClass = "text-left";
    if (align === "center") textAlignClass = "text-center";
    else if (align === "right") textAlignClass = "text-right";

    const textStyle = inlineColor ? { color: inlineColor, fontFamily: fontFamily } : { fontFamily: fontFamily };
    // Use inline color if provided, otherwise use Tailwind class
    const colorClass = inlineColor ? "" : textColor;

    return (
      <div className={`absolute bottom-0 left-0 p-4 w-full ${alignClass}`}>
        {title && (
          <div className={`flex mb-1 drop-shadow-md ${alignClass} w-full`}>
            <span
              className={`block w-1/2 overflow-hidden whitespace-nowrap text-ellipsis ${colorClass} ${textAlignClass}`}
              style={{ fontSize: '16px', fontWeight: 600, ...textStyle }}
            >
              {title}
            </span>
          </div>
        )}
        {caption && (
          <div className={`flex drop-shadow-md ${alignClass} w-full`}>
            <span
              className={`block w-1/2 overflow-hidden whitespace-nowrap text-ellipsis ${colorClass} ${textAlignClass}`}
              style={{ fontSize: '12px', fontWeight: 500, ...textStyle }}
            >
              {caption !== 'No Caption' ? caption : ''}
            </span>
          </div>
        )}
      </div>
    );
  };

  // Determine if we need to apply border radius to image
  const isStroked = effectiveStyle.boxStyle === 'stroked';
  const isNatural = effectiveStyle.aspectRatio === 'natural';

  // Always apply radius to container. For non-stroked, also apply to image.
  // For natural images we don't force full width/height — let them keep natural aspect.
  const imgClass = isStroked
    ? (isNatural ? 'max-w-full h-auto object-contain' : 'w-full h-full object-cover')
    : (isNatural ? `max-w-full h-auto object-contain ${getRadiusClass()}` : `w-full h-full object-cover ${getRadiusClass()}`);

  // For stroked, also apply radius to container div
  const containerRadiusClass = getRadiusClass();

  // When aspect is natural, center the image inside the container
  const containerBaseClass = `relative w-full ${getAspectRatioClass()} ${containerRadiusClass} overflow-hidden`;
  const containerClass = isNatural ? `${containerBaseClass} flex justify-center` : containerBaseClass;

  // img inline style: avoid absolute positioning for natural images when stroked
  let imgStyle = {};
  if (isStroked) {
    imgStyle = isNatural ? { borderRadius: 'inherit' } : { position: 'absolute', top: '0', left: '0', borderRadius: 'inherit' };
  }

  switch (effectiveStyle.filterType) {
    case "none":
      return (
        <div className={containerClass} style={getBoxStyle()}>
          <img
            src={imageUrl}
            alt={title || 'Image'}
            className={imgClass}
            style={imgStyle}
          />
          {renderTextOverlay("text-white", textColor, textAlign)}
        </div>
      );
    case "white":
      return (
        <div className={containerClass} style={getBoxStyle()}>
          <img
            src={imageUrl}
            alt={title || 'Image'}
            className={imgClass}
            style={imgStyle}
          />
          <div className="absolute inset-0 bg-white bg-opacity-10"></div>
          {renderTextOverlay("text-gray-900", textColor || "#000000", textAlign)}
        </div>
      );
    case "black":
      return (
        <div className={containerClass} style={getBoxStyle()}>
          <img
            src={imageUrl}
            alt={title || 'Image'}
            className={imgClass}
            style={imgStyle}
          />
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          {renderTextOverlay("text-white", textColor || "#FFFFFF", textAlign)}
        </div>
      );
    default:
      return (
        <div className={containerClass} style={getBoxStyle()}>
          <img
            src={imageUrl}
            alt={title || 'Image'}
            className={imgClass}
            style={imgStyle}
          />
          {renderTextOverlay("text-white", textColor, textAlign)}
        </div>
      );
  }
};

export default ImageCard;