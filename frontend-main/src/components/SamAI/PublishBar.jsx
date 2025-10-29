import React from "react";
import { useState, useEffect } from "react";
import { Button } from "@heroui/react";

const PublishBar = ({
    username,
    onPublish,
    onRevert,
    canPublish,
    canRevert,
}) => {
    // console.log("Can publish in PublishBar", canPublish, canRevert);
    const [url, setUrl] = useState("");
    // State to provide visual feedback when the URL is copied
    const [isCopied, setIsCopied] = useState(false);

    // useEffect runs on the client-side, making it safe to access `window`
    useEffect(() => {
        if (typeof window !== "undefined" && username) {
            setUrl(`${window.origin}/${username}`);
        }
    }, [username]); // Re-run if the username changes

    // --- Handlers ---

    // Opens the generated URL in a new browser tab
    const handleOpen = () => {
        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        }
    };

    const handleCopy = () => {
        if (url && !isCopied) {
            // Prevent re-copying while feedback is active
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

    return (
        <div className="flex flex-row justify-center items-center gap-2 mb-2">
            <div className="flex items-center space-x-2 px-2 border border-gray-300 rounded-2xl h-full min-h-full">
                {/* Open Link Button */}
                <Button
                    onPress={handleOpen}
                    aria-label="Open link in new tab"
                    className=" rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center bg-[#F4F4F5]"
                    isIconOnly
                    size="sm"
                    disableRipple
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-black cursor-pointer"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                    </svg>
                </Button>
                {/* Copy Button with conditional feedback */}
                <div className="h-full w-px bg-gray-300" />
                <Button
                    onPress={handleCopy}
                    aria-label="Copy link"
                    className="p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center bg-[#F4F4F5]"
                    isIconOnly
                    size="sm"
                    disableRipple
                >
                    {isCopied ? (
                        // Success/Checkmark icon after copying
                        <svg
                            className="w-5 h-5 text-green-500"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 11.917 9.724 16.5 19 7.5"
                            />
                        </svg>
                    ) : (
                        <svg
                            width="17"
                            height="18"
                            viewBox="0 0 17 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4 text-black cursor-pointer"
                        >
                            <path
                                d="M6 6.5V4.16683C6 3.23341 6 2.76635 6.18166 2.40983C6.34144 2.09623 6.59623 1.84144 6.90983 1.68166C7.26635 1.5 7.73341 1.5 8.66683 1.5H13.3335C14.2669 1.5 14.7334 1.5 15.0899 1.68166C15.4035 1.84144 15.6587 2.09623 15.8185 2.40983C16.0002 2.76635 16.0002 3.23306 16.0002 4.16648V8.83317C16.0002 9.76659 16.0002 10.2333 15.8185 10.5898C15.6587 10.9034 15.4033 11.1587 15.0897 11.3185C14.7335 11.5 14.2675 11.5 13.3359 11.5H11M6 6.5H3.66683C2.73341 6.5 2.26635 6.5 1.90983 6.68166C1.59623 6.84144 1.34144 7.09623 1.18166 7.40983C1 7.76635 1 8.23341 1 9.16683V13.8335C1 14.7669 1 15.2334 1.18166 15.5899C1.34144 15.9035 1.59623 16.1587 1.90983 16.3185C2.266 16.5 2.73249 16.5 3.66409 16.5H8.33629C9.26789 16.5 9.73373 16.5 10.0899 16.3185C10.4035 16.1587 10.6587 15.9033 10.8185 15.5897C11 15.2335 11 14.7675 11 13.8359V11.5M6 6.5H8.3335C9.26692 6.5 9.73338 6.5 10.0899 6.68166C10.4035 6.84144 10.6587 7.09623 10.8185 7.40983C11 7.766 11 8.2325 11 9.16412L11 11.5"
                                stroke="black"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    )}
                </Button>
            </div>

            <Button
                className={`text-center inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4D4D8] transition-colors ${
                    canRevert
                        ? "bg-[#F4F4F5] text-gray-800 hover:bg-gray-200"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
                onPress={onRevert}
                data-focus="border border-[#D4D4D8] bg-[#F4F4F5]"
                size="sm"
                disabled={!canRevert}
            >
                <span className="text-xs">Revert</span>
                <svg
                    width="15"
                    height="17"
                    viewBox="0 0 15 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M5.58335 5.66667H1.41669V1.5M1.6592 12.6308C2.43572 13.8265 3.57514 14.7418 4.91017 15.2423C6.24521 15.7428 7.70585 15.802 9.07706 15.4114C10.4483 15.0208 11.6578 14.2011 12.5287 13.0723C13.3996 11.9434 13.8859 10.565 13.9157 9.13957C13.9456 7.71412 13.5176 6.31668 12.6948 5.15234C11.8719 3.98801 10.6972 3.11833 9.34353 2.67065C7.98987 2.22298 6.52842 2.22083 5.1736 2.66496C3.81879 3.10909 2.64218 3.97579 1.81626 5.13796"
                        stroke="black"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </Button>

            <Button
                className={`text-center text-xs bg-[#605BFF] text-white rounded-xl focus:outline-none focus:ring-0 focus:ring-none ${
                    canPublish
                        ? "bg-[#605BFF] text-white hover:bg-[#4C46E0]"
                        : "bg-[#17C964] text-white cursor-not-allowed"
                }`}
                onPress={onPublish}
                disabled={!canPublish}
                size="sm"
            >
                {canPublish ? "Publish" : "Published"}
            </Button>
        </div>
    );
};

export default PublishBar;
