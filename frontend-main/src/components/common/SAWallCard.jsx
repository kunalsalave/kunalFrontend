import React from 'react'

const SAWallCard = (
    {
        content = '',
        designStyle = {},
        cardType = 'solid',  // solid, gradient, image, board, trnasparent
        bgColor = 'white',
        gradientType = 'linear',  // linear, radial, or diagonal
        gradientColors = ['#ffffff', '#000000'], // Default colors for the gradient
        imageSrc = '',
        borderRadius = 'none',
        frameColor = "#ffffff",
        boardColor = "#000000",
        props = {}
    }
) => {

    console.log('SAWallCard props:', {
        content,
        designStyle,
        cardType,
        bgColor,
        gradientType,
        gradientColors,
        imageSrc,
        borderRadius,
        frameColor,
        boardColor
    })
    // console.log('SAWallCard props:', {
    //     ...props
    // })


    const getBorderRadiusClass = (radius) => {
        if (radius === "full") {
            // For type 'normal', use 'full', else use 'xl'
            return "xl";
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
    }
    const renderContent = () => {
        const linkStyle = (
            <style>{`
                .prose a {
                    text-decoration: underline !important;
                    color: #605bff !important;
                }
            `}</style>
        );
        if (typeof content === 'string') {
            return (
                <>
                    {linkStyle}
                    <div
                        dangerouslySetInnerHTML={{ __html: content }}
                        style={{
                            wordWrap: 'break-word',
                            wordBreak: 'break-word',
                            overflowWrap: 'break-word',
                            whiteSpace: 'pre-wrap'
                        }}
                        className="prose prose-sm max-w-none [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:ml-6 [&_ol]:ml-6 [&_li]:mb-1"
                    />
                </>
            );
        }
        return (
            <>
                {linkStyle}
                <div
                    style={{
                        wordWrap: 'break-word',
                        wordBreak: 'break-word',
                        overflowWrap: 'break-word',
                        whiteSpace: 'pre-wrap'
                    }}
                    className="prose prose-sm max-w-none [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:ml-6 [&_ol]:ml-6 [&_li]:mb-1"
                >
                    {content}
                </div>
            </>
        );
    };

    switch (cardType) {
        case 'solid':
            return (
                <div
                    className={`rounded-${getBorderRadiusClass(borderRadius)} p-4 w-full`}
                    style={{ ...designStyle, background: bgColor }}
                >
                    {renderContent()}
                </div>
            );
        case 'gradient': {
            let background = '';
            if (gradientType === 'linear') {
                background = `linear-gradient(${gradientColors.join(', ')})`;
            } else if (gradientType === 'radial') {
                background = `radial-gradient(circle, ${gradientColors.join(', ')})`;
            } else if (gradientType === 'diagonal') {
                background = `linear-gradient(135deg, ${gradientColors.join(', ')})`;
            } else {
                background = `linear-gradient(${gradientColors.join(', ')})`;
            }
            return (
                <div
                    className={`rounded-${getBorderRadiusClass(borderRadius)} p-4 w-full`}
                    style={{
                        ...designStyle,
                        background,
                    }}
                >
                    {renderContent()}
                </div>
            );
        }
        case 'image':
            return (
                <div
                    className={`rounded-${getBorderRadiusClass(borderRadius)} p-3 w-full`}
                    style={{
                        ...designStyle,
                        backgroundImage: imageSrc ? `url(${imageSrc})` : undefined,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                >
                    <div
                        className={`bg-white bg-opacity-100 rounded-${getBorderRadiusClass(borderRadius)} w-full h-full p-4`}
                    >
                        {renderContent()}
                    </div>
                </div>
            );
        case 'board':
            // Function to darken the frame color
            const darkenColor = (color, amount = 0.15) => {
                // Remove # if present
                const hex = color.replace('#', '');

                // Parse RGB values
                const r = parseInt(hex.substr(0, 2), 16);
                const g = parseInt(hex.substr(2, 2), 16);
                const b = parseInt(hex.substr(4, 2), 16);

                // Darken each component
                const darkenedR = Math.max(0, Math.floor(r * (1 - amount)));
                const darkenedG = Math.max(0, Math.floor(g * (1 - amount)));
                const darkenedB = Math.max(0, Math.floor(b * (1 - amount)));

                // Convert back to hex
                return `#${darkenedR.toString(16).padStart(2, '0')}${darkenedG.toString(16).padStart(2, '0')}${darkenedB.toString(16).padStart(2, '0')}`;
            };

            const darkerFrameColor = darkenColor(frameColor);

            return (
                // <div
                //     className={`p-0 w-full rounded-${getBorderRadiusClass(borderRadius)}`}
                //     style={{
                //         border: `3px solid ${darkerFrameColor}`,
                //     }}
                // >
                // </div>
                <div className={`w-full rounded-${getBorderRadiusClass(borderRadius)} p-[10px] flex justify-center items-center`} style={{ background: `${frameColor}`, border: `3px solid ${darkerFrameColor}` }}>
                    <div
                        className={`p-4 w-full rounded-${getBorderRadiusClass(borderRadius)}`}
                        style={{
                            ...designStyle,
                            background: boardColor,
                            border: `3px solid ${darkerFrameColor}`,
                        }}
                    >
                        {renderContent()}
                    </div>
                </div>
            );

        case 'transparent':
            return (
                <div
                    className={`p-4 w-full rounded-${getBorderRadiusClass(borderRadius)} bg-none`}
                    style={{
                        ...designStyle,
                        background: 'transparent',
                    }}
                >
                    {renderContent()}
                </div>
            );
        case "classic":
            return (
                <div
                    className={`rounded-${getBorderRadiusClass(borderRadius)} p-4 w-full`}
                    style={{ ...designStyle, background: bgColor }}
                >
                    {renderContent()}
                </div>
            );

        default:
            return (
                <div
                    className={`rounded-${getBorderRadiusClass(borderRadius)} p-4 w-full`}
                    style={{ ...designStyle, background: bgColor }}
                >
                    {renderContent()}
                </div>
            );
    }
}

export default SAWallCard