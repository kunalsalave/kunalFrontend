import React from "react";
import { useEffect } from "react";

// Remove text-decoration for all <a> in LinkCard via a CSS class
// This will override any global or Tailwind underline styles
import { Image } from "lucide-react";
const noUnderlineClass = "no-underline";

const LockIcon = () => (
    <svg width="24" height="28" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.07585 9.75H5.19963C3.61281 9.75 2.81881 9.75 2.21273 10.0588C1.6796 10.3305 1.24647 10.7636 0.97483 11.2967C0.666016 11.9028 0.666016 12.6968 0.666016 14.2836V22.2169C0.666016 23.8038 0.666016 24.5967 0.974831 25.2028C1.24647 25.736 1.6796 26.1698 2.21273 26.4415C2.81822 26.75 3.61129 26.75 5.19501 26.75H18.8037C20.3874 26.75 21.1793 26.75 21.7848 26.4415C22.318 26.1698 22.7525 25.736 23.0242 25.2028C23.3327 24.5973 23.3327 23.8054 23.3327 22.2217V14.279C23.3327 12.6952 23.3327 11.9022 23.0242 11.2967C22.7525 10.7636 22.318 10.3305 21.7848 10.0588C21.1787 9.75 20.3864 9.75 18.7996 9.75H15.922M8.07585 9.75H15.922M8.07585 9.75C7.89529 9.75 7.74935 9.60363 7.74935 9.42308V5.5C7.74935 3.15279 9.65214 1.25 11.9993 1.25C14.3466 1.25 16.2493 3.15279 16.2493 5.5V9.42308C16.2493 9.60363 16.1026 9.75 15.922 9.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const LinkCard = ({
    designStyle, // style from design component
    href,
    title,
    caption,
    boxStyle = "solid", // solid, stroked, soft-shadow, hard-shadow
    type = "borderless",
    orientation = "horizontal",
    fontFamily,
    textColor,
    cardColor,
    textAlign = "left",
    image,
    cardRadius = "sm", // Radius for the card: sm, md, lg
    // imageRadius = "sm", // Radius for the image: sm, md, lg
    isManual = false, // Whether the card is manually styled or from design component
    onClick,
    cardHeight = "240px", // New prop for card height (e.g. '250px', '100%', '20rem')
    source = "normal",
    item,
    isBlur = false,
    isPremium = false,
    // designFontFamily
}) => {
    // Get border radius classes based on radius props
    useEffect(() => {
        // Explicit debug log for source prop
        console.log("[LinkCard Debug] source:", source, "all props:", {
            designStyle,
            href,
            title,
            caption,
            boxStyle,
            type,
            orientation,
            fontFamily,
            textColor,
            cardColor,
            textAlign,
            image,
            cardRadius,
            isManual,
            source,
            item,
        });
    }, [
        cardRadius,
        type,
        boxStyle,
        designStyle,
        href,
        title,
        caption,
        textAlign,
        image,
        cardColor,
        textColor,
        fontFamily,
        orientation,
        isManual,
        source,
    ]);

    const Tag = isBlur ? 'div' : 'a';

    // Returns tailwind border radius value
    const getTailwindRadiusValue = (radius) => {
        if (radius === "full") {
            // For type 'normal', use 'full', else use 'xl'
            return type === "normal" ? "full" : "xl";
        }
        switch (radius) {
            case "small":
                return "md";
            case "medium":
                return "lg";
            case "no-radius":
            default:
                return "none";
        }
    };

    // Card border radius class
    const getCardRadiusClass = () => {
        const tailwindRadius = getTailwindRadiusValue(cardRadius);
        return `rounded-${tailwindRadius} overflow-hidden`;
    };

    // Image border radius class (now uses cardRadius instead of imageRadius)
    const getImageRadiusClass = () => {
        const radius = getTailwindRadiusValue(cardRadius);
        if (radius === "none") return "";

        if (type !== "borderless") {
            return `rounded-${radius}`;
        }

        // Custom corner rounding logic for borderless type
        switch (orientation) {
            case "vertical":
                return `rounded-t-${radius} rounded-b-none`;
            case "reverse":
                return `rounded-r-${radius} rounded-l-none`;
            case "horizontal":
            default:
                return `rounded-l-${radius} rounded-r-none`;
        }
    };

    // Get text alignment class
    const getTextAlignClass = () => {
        switch (textAlign) {
            case "center":
                return "text-center";
            case "right":
                return "text-right";
            case "left":
            default:
                return "text-left";
        }
    };

    // Get box style based on boxStyle prop and cardColor
    const getBoxStyle = () => {
        console.log("DESIGN STYLE:", designStyle, isManual);
        if (!isManual && designStyle) {
            let radius = "";
            if (type === "normal") {
                radius = designStyle.borderRadius === "small" ? "8px" : designStyle.borderRadius === "medium" ? "16px" : designStyle.borderRadius === "full" ? "calc(infinity * 1px)" : "0px";
            }
            else {
                radius = designStyle.borderRadius === "small" ? "8px" : designStyle.borderRadius === "medium" ? "16px" : designStyle.borderRadius === "full" ? "20px" : "0px";
            }
            return {
                backgroundColor: designStyle.backgroundColor || "#ffffff",
                fontFamily: designStyle.fontFamily || "Monserrat",
                color: designStyle.color || "#000000",
                borderRadius: radius || "0px",
                boxShadow: designStyle.boxShadow || "none",
            }
        };

        const baseStyle = {
            fontFamily: fontFamily,
            color: textColor,
            // borderRadius removed so Tailwind class applies
        };

        switch (boxStyle) {
            case "solid":
                return {
                    ...baseStyle,
                    backgroundColor: cardColor,
                };
            case "stroked":
                return {
                    ...baseStyle,
                    backgroundColor: "transparent",
                    border: `2px solid ${cardColor}`,
                };
            case "soft-shadow":
                return {
                    ...baseStyle,
                    backgroundColor: cardColor,
                    boxShadow: "0 4px 6px rgba(0, 0, 0, .9)",
                };
            case "hard-shadow":
                return {
                    ...baseStyle,
                    backgroundColor: cardColor,
                    boxShadow: "4px 4px 0px rgba(0, 0, 0, 0.9)",
                };
            default:
                return {
                    ...baseStyle,
                    backgroundColor: cardColor,
                };
        }
    };
    switch (type) {

        case "normal":
            // Determine alignment classes for flex and text
            let alignItems = "justify-center";
            let textAlignClass = "text-center";
            if (textAlign === "left") {
                alignItems = "justify-start";
                textAlignClass = "text-left";
            } else if (textAlign === "right") {
                alignItems = "justify-end";
                textAlignClass = "text-right";
            }
            return (
                <Tag
                    href={isBlur ? undefined : href || "#"}
                    target={isBlur ? undefined : "_blank"}
                    rel={isBlur ? undefined : "noopener noreferrer"}
                    className={`flex flex-row items-center p-4 w-full min-h-[58px] ${getCardRadiusClass()} ${noUnderlineClass} ${isBlur ? 'cursor-pointer' : ''}`}
                    style={getBoxStyle()}
                    onClick={onClick}
                >
                    {image && (
                        <img
                            src={image}
                            alt={title || "Link image"}
                            className={`w-12 h-12 object-cover mr-3 ${getImageRadiusClass()}`}
                            style={{ borderRadius: getBoxStyle().borderRadius }}
                        />
                    )}
                    <div
                        className={`flex flex-col justify-center ${alignItems} flex-1 min-w-0`}
                    >
                        <div className={`flex ${alignItems} w-full min-w-0`}>
                            <span
                                className={`block w-full ${textAlignClass}`}
                                style={{
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    wordBreak: "break-word",
                                    ...(textColor ? { color: textColor } : {}),
                                }}
                            >
                                {title}
                            </span>
                        </div>
                        {caption && caption !== "No Caption" && (
                            <div className={`flex ${alignItems} w-full`}>
                                <span
                                    className={`block opacity-80 w-full ${textAlignClass}`}
                                    style={{
                                        fontSize: "12px",
                                        fontWeight: 500,
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        wordBreak: "break-word",
                                        ...(textColor ? { color: textColor } : {}),
                                    }}
                                >
                                    {caption}
                                </span>
                            </div>
                        )}
                    </div>
                    {isBlur && (
                        <div className="relative group/lock ml-auto pl-2 flex-shrink-0">
                            <LockIcon />
                        </div>
                    )}
                </Tag>
            );
        case "bordered":
            let flexDirection = orientation;
            switch (orientation) {
                case "horizontal":
                    flexDirection = "flex-row";
                    break;
                case "vertical":
                    flexDirection = "flex-col";
                    break;
                case "reverse":
                    flexDirection = "flex-row-reverse";
                    break;
                default:
                    flexDirection = "flex-row";
                    break;
            }
            // Alignment logic for bordered
            let borderedAlignItems = "justify-center";
            let borderedTextAlignClass = "text-center";
            if (textAlign === "left") {
                borderedAlignItems = "justify-start";
                borderedTextAlignClass = "text-left";
            } else if (textAlign === "right") {
                borderedAlignItems = "justify-end";
                borderedTextAlignClass = "text-right";
            }
            return (
                <a
                    href={href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex ${flexDirection} p-2 w-full ${orientation === "vertical" ? "flex-col justify-start items-stretch" : "justify-center items-center"} ${getCardRadiusClass()} ${noUnderlineClass}`}
                    style={{
                        ...getBoxStyle(),
                        ...(cardHeight
                            ? { height: cardHeight }
                            : {
                                height:
                                    orientation === "vertical"
                                        ? "200px"
                                        : "150px",
                            }),
                    }}
                    onClick={onClick}
                >
                    {image ? (
                        <img
                            src={image}
                            alt={title || "Link image"}
                            className={`${orientation === "vertical" ? "w-full h-3/4" : "w-1/2 h-full"} object-cover ${getImageRadiusClass()}`}
                            style={{
                                borderRadius: getBoxStyle().borderRadius,
                                ...(orientation === "vertical" ? { height: "75%" } : {})
                            }}
                        />
                    ) : (
                        <div
                            className={`${orientation === "vertical" ? "w-full h-3/4" : "w-1/2 h-full"} flex items-center justify-center bg-gray-100 border border-gray-300 ${getImageRadiusClass()}`}
                            style={
                                {
                                    borderRadius: getBoxStyle().borderRadius,
                                    ...(orientation === "vertical" ? { height: "75%" } : { width: "50%", height: "100%" })
                                }
                            }
                        >
                            <span className="text-xs text-gray-400 text-center">
                                No image selected
                            </span>
                        </div>
                    )}
                    <div
                        className={`overflow-y-auto scrollbar-hidden px-2 py-2 flex flex-col ${borderedAlignItems} ${orientation === "vertical" ? "w-full flex-[1]" : "w-1/2 h-full justify-center"} min-w-0`}
                        style={
                            orientation === "vertical"
                                ? { flex: 1, height: "25%", width: "100%" }
                                : { width: "50%", height: "100%" }
                        }
                    >
                        <div className={`flex ${borderedAlignItems} min-w-0`}>
                            <span
                                className={`${orientation === "vertical" ? "w-full" : "w-auto"} block ${borderedTextAlignClass}`}
                                style={{
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    wordBreak: "break-word",
                                    lineHeight: "1.4",
                                    ...(textColor ? { color: textColor } : {}),
                                }}
                            >
                                {title}
                            </span>
                        </div>
                        {caption && caption !== "No Caption" && (
                            <div className={`flex ${borderedAlignItems}`}>
                                <span
                                    className={`${orientation === "vertical" ? "w-full" : "w-auto"} opacity-80 block ${borderedTextAlignClass}`}
                                    style={{
                                        fontSize: "12px",
                                        fontWeight: 500,
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        wordBreak: "break-word",
                                        lineHeight: "1.3",
                                        ...(textColor
                                            ? { color: textColor }
                                            : {}),
                                    }}
                                >
                                    {caption}
                                </span>
                            </div>
                        )}
                    </div>
                </a>
            );

        case "borderless":
            let borderlessFlexDirection = orientation;
            switch (orientation) {
                case "horizontal":
                    borderlessFlexDirection = "flex-row";
                    break;
                case "vertical":
                    borderlessFlexDirection = "flex-col";
                    break;
                case "reverse":
                    borderlessFlexDirection = "flex-row-reverse";
                    break;
                default:
                    borderlessFlexDirection = "flex-row";
                    break;
            }
            // Alignment logic for borderless
            let borderlessAlignItems = "justify-center";
            let borderlessTextAlignClass = "text-center";
            if (textAlign === "left") {
                borderlessAlignItems = "justify-start";
                borderlessTextAlignClass = "text-left";
            } else if (textAlign === "right") {
                borderlessAlignItems = "justify-end";
                borderlessTextAlignClass = "text-right";
            }
            // Image fills 4/5 of parent height, starts at top, no imageHeight prop
            return (
                <a
                    href={href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex ${borderlessFlexDirection} w-full ${orientation === "vertical" ? "relative" : ""} gap-2 ${orientation === "vertical" ? "justify-start items-start" : "justify-center items-center"} ${getCardRadiusClass()} ${noUnderlineClass}`}
                    style={{
                        ...getBoxStyle(),
                        ...(cardHeight
                            ? { height: cardHeight }
                            : {
                                height:
                                    orientation === "vertical"
                                        ? "250px"
                                        : "150px",
                            }),
                    }}
                    onClick={onClick}
                >
                    {image ? (
                        orientation === "vertical" ? (
                            <img
                                src={image}
                                alt={title || "Link image"}
                                className={`object-cover ${getImageRadiusClass()} w-full absolute top-0 left-0 m-0 p-0 h-3/4`}
                                style={{
                                    marginTop: 0,
                                    paddingTop: 0,
                                    display: "block",
                                }}
                            />
                        ) : (
                            <img
                                src={image}
                                alt={title || "Link image"}
                                className={`object-cover ${getImageRadiusClass()} w-1/2 h-full m-0 p-0`}
                                style={{
                                    marginTop: 0,
                                    paddingTop: 0,
                                    display: "block",
                                }}
                            />
                        )
                    ) : orientation === "vertical" ? (
                        <div
                            className={`w-full absolute top-0 left-0 m-0 p-0 h-3/4 bg-gray-100 border border-gray-300 ${getImageRadiusClass()}`}
                            style={{
                                marginTop: 0,
                                paddingTop: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <span className="text-xs text-gray-400 text-center">
                                No image selected
                            </span>
                        </div>
                    ) : (
                        <div
                            className={`w-1/2 h-full m-0 p-0 bg-gray-100 border border-gray-300 ${getImageRadiusClass()}`}
                            style={{
                                marginTop: 0,
                                paddingTop: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <span className="text-xs text-gray-400 text-center">
                                No image selected
                            </span>
                        </div>
                    )}
                    <div
                        className={`overflow-y-auto scrollbar-hidden px-2 py-2 flex flex-col ${orientation === "vertical" ? "w-full h-1/4 justify-start absolute left-0 bottom-0 z-10" : "w-1/2 h-full justify-center"} min-w-0`}
                        style={
                            orientation === "vertical"
                                ? { height: "25%", width: "100%" }
                                : { width: "50%", height: "100%" }
                        }
                    >
                        <div className={`flex ${borderlessAlignItems} min-w-0`}>
                            <span
                                className={`${orientation === "vertical" ? "w-full" : "w-auto"} block ${borderlessTextAlignClass}`}
                                style={{
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    wordBreak: "break-word",
                                    lineHeight: "1.4",
                                    ...(textColor ? { color: textColor } : {}),
                                }}
                            >
                                {title}
                            </span>
                        </div>
                        {caption && caption !== "No Caption" && (
                            <div className={`flex ${borderlessAlignItems}`}>
                                <span
                                    className={`${orientation === "vertical" ? "w-full" : "w-auto"} opacity-80 block ${borderlessTextAlignClass}`}
                                    style={{
                                        fontSize: "12px",
                                        fontWeight: 500,
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        wordBreak: "break-word",
                                        lineHeight: "1.3",
                                        ...(textColor
                                            ? { color: textColor }
                                            : {}),
                                    }}
                                >
                                    {caption}
                                </span>
                            </div>
                        )}
                    </div>
                </a>
            );

        default:
            let defaultAlignItems = "justify-center";
            let defaultTextAlignClass = "text-center";
            if (textAlign === "left") {
                alignItems = "justify-start";
                textAlignClass = "text-left";
            } else if (textAlign === "right") {
                alignItems = "justify-end";
                textAlignClass = "text-right";
            }
            return (
                <a
                    href={href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-row p-2 w-full h-full ${getCardRadiusClass()} ${noUnderlineClass}`}
                    style={getBoxStyle()}
                    onClick={onClick}
                >
                    {image ? (
                        <img
                            src={image}
                            alt={title || "Link image"}
                            className={`w-10 h-10 object-cover mr-6 ${getImageRadiusClass()}`}
                        />
                    ) : (
                        <div
                            className={`w-10 h-10 mr-6 flex items-center justify-center bg-gray-100 border border-gray-300 ${getImageRadiusClass()}`}
                        >
                            <Image className="w-6 h-6 text-gray-400" />
                        </div>
                    )}
                    <div
                        className={`flex flex-col justify-center ${defaultAlignItems} flex-1 min-w-0`}
                    >
                        <div className={`flex ${defaultAlignItems} w-full min-w-0`}>
                            <span
                                className={`block w-2/3 truncate ${defaultTextAlignClass}`}
                                style={{
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    ...(textColor ? { color: textColor } : {}),
                                }}
                            >
                                {title}
                            </span>
                        </div>
                        {caption && caption !== "No Caption" && (
                            <div className={`flex ${defaultAlignItems} w-full`}>
                                <span
                                    className={`block opacity-80 w-2/3 truncate ${defaultTextAlignClass}`}
                                    style={{
                                        fontSize: "12px",
                                        fontWeight: 500,
                                        ...(textColor
                                            ? { color: textColor }
                                            : {}),
                                    }}
                                >
                                    {caption}
                                </span>
                            </div>
                        )}
                    </div>
                </a>
            );
    }
};
// Add a style tag for .no-underline if not already present
if (
    typeof document !== "undefined" &&
    !document.getElementById("linkcard-no-underline-style")
) {
    const style = document.createElement("style");
    style.id = "linkcard-no-underline-style";
    style.innerHTML = ".no-underline { text-decoration: none !important; }";
    document.head.appendChild(style);
}

export default LinkCard;
