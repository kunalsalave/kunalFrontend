import React, { useState, useEffect, useRef } from 'react';

const ConnectUrlBar = ({ client_username, employee_username, card_id, disabled }) => {
    // State to manage the full URL, set on the client-side to safely access window.origin
    const [url, setUrl] = useState('');
    // State to provide visual feedback when the URL is copied
    const [isCopied, setIsCopied] = useState(false);

    const [showTooltip, setShowTooltip] = useState(false);
    const timeoutRef = useRef(null);
    
    console.log("form mode,", disabled);

    // useEffect runs on the client-side, making it safe to access `window`
    useEffect(() => {
        if (typeof window !== 'undefined' && client_username) {
            setUrl(`${window.origin}/${client_username}/${employee_username || 'username'}`);
        }
    }, [client_username, employee_username]); // Re-run if the client_username changes

    // --- Handlers ---

    // Opens the generated URL in a new browser tab
    const handleOpen = () => {
        if (url) {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    // Copies the URL to the user's clipboard and provides feedback
    const handleCopy = () => {
        if (!disabled && url && !isCopied) { // Prevent re-copying while feedback is active
            navigator.clipboard.writeText(url).then(() => {
                setIsCopied(true);
                // Reset the icon back to normal after 2 seconds
                setTimeout(() => setIsCopied(false), 2000);
            });
        }
    };

    // To avoid rendering an empty bar during server-side rendering or before the effect runs
    if (!url) {
        return null;
    }

    

    const handleClick = (e) => {
        if (disabled) {
            e.preventDefault();
            setShowTooltip(true);

            clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                setShowTooltip(false);
            }, 2000);
        } else {
            handleOpen();
        }
    };


    return (
        <div className="bg-transparent shrink-0 flex items-center justify-between px-3 my-4 gap-3">
            <span className="text-gray-500 truncate px-3 py-2 bg-[#F4F4F5] w-full rounded-2xl" title={url}>
                {/* Display the URL without the http(s):// prefix for a cleaner look */}
                {url.replace(/^https?:\/\//, '')}
            </span>
            <div className="flex items-center space-x-2 px-2 border border-gray-300 rounded-2xl bg-[#F4F4F5] h-full min-h-full">
                {/* Open Link Button */}
                <div className="relative">
                    <button onClick={handleClick} aria-label="Open link in new tab" className="p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </button>
                    {showTooltip && (
                        <div className="absolute z-20 top-10 left-1/2 -translate-x-1/2 w-32 py-2 text-sm text-white bg-black/80 rounded-lg shadow-lg flex justify-center items-center text-center">
                        Add a card first
                        <div className="absolute left-1/2 -top-1 -translate-x-1/2 w-2 h-2 bg-black/80 rotate-45" />
                        </div>
                    )}
                </div>
                {/* Copy Button with conditional feedback */}
                <div className='h-full w-px bg-gray-300' />
                <button onClick={handleCopy} aria-label="Copy link" className="p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center ">
                    {isCopied ? (
                        // Success/Checkmark icon after copying
                        <svg className="w-6 h-6 text-green-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 11.917 9.724 16.5 19 7.5" />
                        </svg>

                    ) : (
                        <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 6.5V4.16683C6 3.23341 6 2.76635 6.18166 2.40983C6.34144 2.09623 6.59623 1.84144 6.90983 1.68166C7.26635 1.5 7.73341 1.5 8.66683 1.5H13.3335C14.2669 1.5 14.7334 1.5 15.0899 1.68166C15.4035 1.84144 15.6587 2.09623 15.8185 2.40983C16.0002 2.76635 16.0002 3.23306 16.0002 4.16648V8.83317C16.0002 9.76659 16.0002 10.2333 15.8185 10.5898C15.6587 10.9034 15.4033 11.1587 15.0897 11.3185C14.7335 11.5 14.2675 11.5 13.3359 11.5H11M6 6.5H3.66683C2.73341 6.5 2.26635 6.5 1.90983 6.68166C1.59623 6.84144 1.34144 7.09623 1.18166 7.40983C1 7.76635 1 8.23341 1 9.16683V13.8335C1 14.7669 1 15.2334 1.18166 15.5899C1.34144 15.9035 1.59623 16.1587 1.90983 16.3185C2.266 16.5 2.73249 16.5 3.66409 16.5H8.33629C9.26789 16.5 9.73373 16.5 10.0899 16.3185C10.4035 16.1587 10.6587 15.9033 10.8185 15.5897C11 15.2335 11 14.7675 11 13.8359V11.5M6 6.5H8.3335C9.26692 6.5 9.73338 6.5 10.0899 6.68166C10.4035 6.84144 10.6587 7.09623 10.8185 7.40983C11 7.766 11 8.2325 11 9.16412L11 11.5" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
};
export default ConnectUrlBar;