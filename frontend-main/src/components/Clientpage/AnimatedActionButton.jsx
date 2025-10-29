import React, { useState, useEffect, useRef } from 'react';
import { Bell } from 'lucide-react';

const AnimatedActionButton = ({
    text,
    onClick,
    isDisabled = false,
    style,
    padding,
}) => {
    const [isExpanded, setIsExpanded] = useState(true);
    const timerRef = useRef(null);

    // This effect runs once to set the auto-collapse timer
    useEffect(() => {
        timerRef.current = setTimeout(() => {
            setIsExpanded(false);
        }, 2000);
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    // Handlers to control the expanded state
    const handleMouseEnter = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        setIsExpanded(true);
    };

    const handleMouseLeave = () => {
        setIsExpanded(false);
    };

    // The shared visual content of the button (icon and text)
    const buttonContent = (
    <>
        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.833374 14.8334V13.1667H2.50004V7.33341C2.50004 6.18064 2.84726 5.1598 3.54171 4.27091C4.23615 3.36814 5.13893 2.77786 6.25004 2.50008V1.91675C6.25004 1.56953 6.3681 1.27786 6.60421 1.04175C6.85421 0.791748 7.15282 0.666748 7.50004 0.666748C7.84726 0.666748 8.13893 0.791748 8.37504 1.04175C8.62504 1.27786 8.75004 1.56953 8.75004 1.91675V2.50008C9.86115 2.77786 10.7639 3.36814 11.4584 4.27091C12.1528 5.1598 12.5 6.18064 12.5 7.33341V13.1667H14.1667V14.8334H0.833374ZM7.50004 17.3334C7.04171 17.3334 6.64587 17.1737 6.31254 16.8542C5.9931 16.5209 5.83337 16.1251 5.83337 15.6667H9.16671C9.16671 16.1251 9.00004 16.5209 8.66671 16.8542C8.34726 17.1737 7.95837 17.3334 7.50004 17.3334ZM4.16671 13.1667H10.8334V7.33341C10.8334 6.41675 10.507 5.63203 9.85421 4.97925C9.20143 4.32647 8.41671 4.00008 7.50004 4.00008C6.58337 4.00008 5.79865 4.32647 5.14587 4.97925C4.4931 5.63203 4.16671 6.41675 4.16671 7.33341V13.1667Z" fill="#1D1B20"/>
        </svg>
        <span
            aria-hidden={!isExpanded}
            className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
                isExpanded ? 'max-w-xs ml-2' : 'max-w-0 ml-0'
            }`}
        >
            {text}
        </span>
    </>
);

    // If the button is NOT disabled, we render it normally with event handlers.
    if (!isDisabled) {
        return (
            <button
                className={`flex items-center text-xs ${padding}`}
                style={style}
                onClick={onClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onFocus={handleMouseEnter}
                onBlur={handleMouseLeave}
            >
                {buttonContent}
            </button>
        );
    }

    // **THE FIX**: If the button IS disabled, we wrap it in a div.
    // The event handlers are on the div, which can receive them.
    return (
        <div
            className="inline-block" // Use inline-block to make the wrapper fit the button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <button
                className={`flex items-center text-xs ${padding} bg-white text-gray-500 cursor-default`}
                style={style}
                disabled
                // The button itself has no mouse handlers, as they would be blocked
            >
                {buttonContent}
            </button>
        </div>
    );
};

export default AnimatedActionButton;