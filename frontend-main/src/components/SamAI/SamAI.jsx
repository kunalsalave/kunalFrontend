import React, { useEffect, useState } from "react";
import Sidebar from "../pix-editor-utils/Sidebar";
import Header from "../pix-editor-utils/Header";
import { useNavigate } from "react-router-dom";
import ChatInterface from "./ChatInterface"; // Import ChatInterface component
import SamDescription from "./SamDescription"; // Import SamDescription component
import ChatArea from "./ChatArea"; // Import ChatArea component
import PreviousChats from "./PreviousChats"; // Import PreviousChats component
import { samApi } from "../../services/sam";
import { useSelector } from "react-redux";
import SamMobilePreview from "./SamMobilePreview";
import { useDesign } from "../../contexts/DesignContext";
import { Button } from "@heroui/react";
import UsagePopup from "./UsagePopup";
import { fetchSamCreditLimits } from "../../redux/actions/authActions";
import { useDispatch } from "react-redux";
import showToast from "../../utils/showToast";

const SamAI = () => {
    const dispatch = useDispatch();
    const [isAgentLoading, setIsAgentLoading] = useState(false);
    const navigate = useNavigate();
    const [currentTab, setCurrentTab] = useState("AskSam");
    const [showMobilePreview, setShowMobilePreview] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [startedChat, setStartedChat] = useState(false);
    const [messages, setMessages] = useState([]);
    const [showSamDescription, setShowSamDescription] = useState(true);
    const [sessionId, setSessionId] = useState(null);
    const [allChats, setAllChats] = useState([]); // Store all previous chats
    const { client_id, username } = useSelector((state) => state.auth);
    const [collections, setCollections] = useState([]); // Store collections if needed
    const { designConfig: publishedDesign } = useDesign();
    // console.log("Published Design:", publishedDesign);
    const [designConfig, setDesignConfig] = useState(publishedDesign); // Store design configuration
    const [socialIcons, setSocialIcons] = useState([]); // Store social icons if needed
    const [pageSettings, setPageSettings] = useState({
        showSubscribe: true,
        showShareButton: true,
        showPWA: true,
    }); // Function to fetch all chats
    const [profileDescription, setProfileDescription] = useState("");
    const [selectedUploadFiles, setSelectedUploadFiles] = useState([]);
    const objectUrlsRef = React.useRef(new Set()); // Track object URLs for cleanup
    const [orderedItems, setOrderedItems] = useState([]);
    const [selectedLibraryImages, setSelectedLibraryImages] = useState([]); // New state for selected library images
    // Clear selectedUploadFiles when sessionId changes

    const [canPublish, setCanPublish] = useState(false);
    const [canRevert, setCanRevert] = useState(false);

    useEffect(() => {
        setSelectedUploadFiles([]);
    }, [sessionId]);

    // Cleanup object URLs when component unmounts
    useEffect(() => {
        return () => {
            // Cleanup all tracked object URLs when component unmounts
            objectUrlsRef.current.forEach((url) => {
                URL.revokeObjectURL(url);
            });
            objectUrlsRef.current.clear();
        };
    }, []);

    const fetchPreviewData = async () => {
        try {
            if (!sessionId) {
                console.log("Trying to fetch preview data without sessionId");
            }
            // console.log("Fetching preview data for session:", sessionId);
            const response = await samApi.getPreview(sessionId);
            // console.log("Response from getPreview:", response);
            // console.log("Fetched preview data:", response);
            // console.log("Design", response.data.data.design);
            // console.log("Components", response.data.data.components);
            // console.log("Pix Content", typeof response.data.data.pix_content, typeof response.data.data.pix_albums);
            if (response.success) {
                // console.log("Preview data fetched successfully:", response);
                // Handle preview data if needed
                // Ensure all collections have a type property set to component_type
                if (Array.isArray(response.data.data.components)) {
                    response.data.data.components.forEach((col) => {
                        if (col.component_type && !col.type) {
                            col.type = col.component_type;
                        }
                    });
                }
                setDesignConfig(response.data.data.design || {});
                setCollections(response.data.data.components || []);
                setProfileDescription(
                    response.data.data.webpage.description || ""
                );
                // Combine pix_content and pix_albums into orderedItems
                const pixContent = Array.isArray(response.data.data.pix_content)
                    ? response.data.data.pix_content
                    : [];
                const pixAlbums = Array.isArray(response.data.data.pix_albums)
                    ? response.data.data.pix_albums
                    : [];
                const combinedItems = [...pixContent, ...pixAlbums];
                // console.log("Combined Pix items:", pixAlbums, pixContent);
                setOrderedItems(combinedItems);
                // console.log(
                //     "Social Icons:",
                //     response.data.data.webpage.social_icons
                // );
                // Set social icons and page
                setSocialIcons(response.data.data.webpage.social_icons || []);
                setPageSettings(
                    response.data.data.webpage.page_settings || {
                        showSubscribe: true,
                        showShareButton: true,
                        showPWA: true,
                    }
                );
                setCanPublish(response.data.hasModifications || false);
                setCanRevert(response.data.canRevert || false);
            } else {
                console.log("Else issue");
                console.error(
                    "Failed to fetch preview data:",
                    response.message
                );
                // Clear data on error
            }
        } catch (error) {
            console.error("Error fetching preview data:", error);
            // Clear data on error
            setCollections([]);
        }
    };

    useEffect(() => {
        fetchPreviewData();
    }, [sessionId]);

    useEffect(() => {
        const displaySelectedFiles = () => {
            // console.log("Selected files:", selectedUploadFiles);
        };

        displaySelectedFiles();
    }, [selectedUploadFiles, setSelectedUploadFiles]);

    const handlePublish = async () => {
        // console.log("Publishing draft for session:", sessionId);
        if (!sessionId) {
            console.error("No session ID available for publish");
            return;
        }
        try {
            const response = await samApi.publishDraft(sessionId);
            // console.log("Publish response:", response);
            if (response.success) {
                // Optionally refresh preview data after publish
                showToast({
                    title: "Draft published successfully",
                    message: "Your changes have been published.",
                    color: "success",
                });
                // console.log("Draft published successfully");
                fetchPreviewData();
            }
        } catch (error) {
            showToast({
                title: "Error publishing draft",
                message: "There was an error publishing your draft.",
                color: "danger",
            });
            console.error("Error publishing draft:", error);
        }
    };

    const handleRevert = async () => {
        // console.log("Reverting draft for session:", sessionId);
        if (!sessionId) {
            console.error("No session ID available for revert");
            return;
        }
        try {
            const response = await samApi.revertSession(sessionId);
            // console.log("Revert response:", response);
            if (response.success) {
                showToast({
                    title: "Changes reverted",
                    message:
                        "Your changes have been reverted to the last published state.",
                    color: "success",
                });
                // Refresh preview data after successful revert
                fetchPreviewData();
            } else {
                showToast({
                    title: "Failed to revert changes",
                    message: response.message || "Unknown error",
                    color: "danger",
                });
            }
        } catch (error) {
            showToast({
                title: "Error reverting changes",
                message: "There was an error reverting your changes.",
                color: "danger",
            });
            console.error("Error reverting draft:", error);
        }
    };

    const fetchAllChats = async () => {
        const response = await samApi.getAllChats(client_id);
        if (response.success) {
            setAllChats(response.data.chats);
        } else {
            // Optionally show error
            console.error("Failed to fetch chats:", response.message);
        }
        // console.log("Fetched all chats:", response);
    };

    // Fetch all previous chats for the user (replace with your API if needed)
    useEffect(() => {
        const fetchAllChats = async () => {
            const response = await samApi.getAllChats(client_id);
            if (response.success) {
                setAllChats(response.data.chats);
            } else {
                // Optionally show error
                console.error("Failed to fetch chats:", response.message);
            }
            console.log("Fetched all chats:", response);
        };
        fetchAllChats();
    }, [client_id]);

    // Fetch chat history for a session
    const fetchChatHistory = async (sessionIdToLoad, clientId) => {
        // console.log(
        //     "Fetching chat history for session:",
        //     sessionIdToLoad,
        //     clientId
        // );
        if (!sessionIdToLoad || !clientId) return;
        const response = await samApi.getChatHistory(sessionIdToLoad, clientId);
        // console.log(
        //     "Fetched chat history for session:",
        //     sessionIdToLoad,
        //     response
        // );
        if (response.success) {
            setMessages(response.data.messages);
            console.log("response in chat", response)
            setSessionId(sessionIdToLoad);
            setStartedChat(true);
            setShowSamDescription(false);
            // console.log("Drafts", response.data.drafts);
            // console.log(
            //     "Currently Running SESSION ID TO LOAD:",
            //     sessionIdToLoad
            // );
        } else {
            // Optionally show error
        }
    };

    // Handle mobile preview open/close with animation (same as Pix.jsx)
    const handleMobilePreviewToggle = (show) => {
        if (show) {
            setShowMobilePreview(true);
            setTimeout(() => setIsAnimating(true), 10);
        } else {
            setIsAnimating(false);
            setTimeout(() => setShowMobilePreview(false), 500);
        }
    };

    // Handler to start chat (pass to ChatInterface)
    const handleStartChat = async (messageText) => {
        // Allow starting a chat if there's text, uploaded files, or library images selected
        if (
            (messageText && messageText.trim()) ||
            selectedUploadFiles.length > 0 ||
            (selectedLibraryImages && selectedLibraryImages.length > 0)
        ) {
            // console.log("Started chat : ", messageText, selectedUploadFiles[0]);
            const trimmedMessage =
                messageText && typeof messageText === "string"
                    ? messageText.trim()
                    : "";

            // Create images array for the user message: include uploaded files and any selected library images
            const uploadedUserImages =
                selectedUploadFiles.length > 0
                    ? selectedUploadFiles.map((file) => {
                        const objectUrl = URL.createObjectURL(file);
                        objectUrlsRef.current.add(objectUrl); // Track for cleanup
                        return {
                            url: objectUrl,
                            id: Date.now() + Math.random(), // temporary ID
                        };
                    })
                    : [];

            const libraryUserImages =
                selectedLibraryImages && selectedLibraryImages.length > 0
                    ? selectedLibraryImages.map((item) => {
                        // support both shapes: { id, url } or primitive url/id
                        const url =
                            item && typeof item === "object"
                                ? item.url
                                : item;
                        const id =
                            item && typeof item === "object" ? item.id : item;
                        return {
                            url,
                            id: id || `library-${Math.random()}`,
                        };
                    })
                    : [];

            const userImages = [...uploadedUserImages, ...libraryUserImages];

            const newMessage = {
                message: trimmedMessage,
                sender: "user",
                timestamp: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
                images: userImages, // Add images to user message
            };

            setMessages((prev) => [...prev, newMessage]);

            // Only set chat as started and hide description if this is the first message
            if (!startedChat) {
                setStartedChat(true);
                setTimeout(() => setShowSamDescription(false), 700);
            }

            setIsAgentLoading(true); // Show loading

            // Decide whether to send a new uploaded image or reference an existing library image
            const imageToSend =
                selectedUploadFiles &&
                    selectedUploadFiles.length > 0 &&
                    (!selectedLibraryImages || selectedLibraryImages.length === 0)
                    ? selectedUploadFiles[0]
                    : null;
            // backend expects a single libraryId (if referencing existing media)
            const libraryIdToSend =
                selectedLibraryImages && selectedLibraryImages.length > 0
                    ? selectedLibraryImages[0].id
                    : null;

            // console.log(
            //     "Librart to SAM agent SAMAI.jsx:",
            //     messageText || " ",
            //     sessionId,
            //     imageToSend,
            //     libraryIdToSend
            // );
            const response = await samApi.agentChat(
                messageText || " ",
                sessionId,
                imageToSend,
                libraryIdToSend
            );
            if (response.success) {
                console.log("Chat session started successfully:", response);
                setSessionId(response.data.sessionId);
                fetchAllChats();
                fetchPreviewData();
                // Clear selected files and library images after successful send
                setSelectedUploadFiles([]);
                setSelectedLibraryImages([]);
                dispatch(fetchSamCreditLimits());
            } else {
                console.error(
                    "Failed to start chat session:",
                    response.message
                );
                setIsAgentLoading(false);
                return;
            }

            setTimeout(() => {
                // Handle agent response with potential images
                const samResponse = {
                    message:
                        response.data.reply ??
                        (response.data.analytics_reply?.message && response.data.analytics_reply?.analytics_data?.[0]?.purpose
                        ? `Interpretation: ${response.data.analytics_reply.analytics_data[0].purpose}\n\n${response.data.analytics_reply.message}`
                        : ""),
                    sender: "agent",
                    timestamp: new Date().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    }),
                    images: response.data.images || [], // Include images from response if any
                    data: response.data.analyticsData || [],
                    visualization_metadata: response.data.analytics_reply.visualization_metadata || []
                };
                setMessages((prev) => [...prev, samResponse]);
                setIsAgentLoading(false); // Hide loading
            }, 1000);
        } else {
            // Only set chat as started if this is the first interaction
            if (!startedChat) {
                setStartedChat(true);
                setTimeout(() => setShowSamDescription(false), 700);
            }
        }
    };

    // Handler to start a new chat (reset to initial state)
    const handleNewChat = () => {
        // Cleanup tracked object URLs when starting a new chat
        objectUrlsRef.current.forEach((url) => {
            URL.revokeObjectURL(url);
        });
        objectUrlsRef.current.clear();

        setMessages([]);
        setStartedChat(false);
        setShowSamDescription(true);
        setSessionId(null);
        // console.log("New chat started - reset to initial state");
    };

    return (
        <main className="flex flex-col md:flex-row bg-[rgb(250,250,250)] min-h-screen h-screen overflow-y-auto gap-0 md:gap-0">
            <Sidebar
                currentTab={currentTab}
                setCurrentTab={setCurrentTab}
                navigate={navigate}
            />
            <div className="flex-1 flex flex-col overflow-hidden bg-[rgb(250,250,250)] gap-2 md:gap-0">
                <Header
                    title={currentTab}
                    showMobilePreview={showMobilePreview}
                    setShowMobilePreview={handleMobilePreviewToggle}
                />


                <div className="flex flex-1 overflow-hidden flex-col md:flex-row bg-[rgb(250,250,250)] h-[100vh] pb-20 md:pb-0 relative md:gap-0">
                    {/* Mobile layout: Previous Chats at top right using flex */}
                    <div className="flex flex-col md:flex-row w-full h-full">
                        {/* Previous Chats - flex positioned at top right on mobile, left sidebar on md+ */}


                        {/* Main content area */}
                        <div className="flex-1 min-w-0 flex flex-col xl:w-[72%] overflow-y-auto border-r border-gray-200 bg-[rgb(250,250,250)] scrollbar-hide pt-2 pb-5 px-4 md:px-0 relative h-full">
                            {/* Main SamAI content goes here */}

                            <div className="h-full w-full flex flex-col items-center overflow-y-auto md:pt-0">
                                {/* Animate SamDescription exit, delay unmount for smoothness */}
                                <div className="flex justify-start w-full h-auto mb-2">
                                    <div className="flex justify-between w-full">
                                        <PreviousChats
                                            allChats={allChats}
                                            onSelectChat={fetchChatHistory}
                                            client_id={client_id}
                                            onNewChat={handleNewChat}
                                            setAllChats={setAllChats}
                                        />
                                        <UsagePopup />
                                    </div>
                                </div>

                                {showSamDescription && (
                                    <div
                                        className={`w-full transition-all duration-300 ease-in-out ${startedChat
                                            ? "opacity-0 -translate-y-10 pointer-events-none"
                                            : "opacity-100 translate-y-0"
                                            }`}
                                        style={{
                                            willChange: "transform, opacity",
                                        }}
                                    >
                                        <SamDescription />
                                    </div>
                                )}
                                {/* <div className="absolute right-2 top-0 md:right-4">
                                    <UsagePopup />
                                </div> */}

                                {startedChat && (
                                    <div className="w-full h-full flex flex-col gap-3 md:gap-4 overflow-hidden">
                                        <ChatArea
                                            messages={messages}
                                            isAgentLoading={isAgentLoading}
                                            selectedUploadFiles={
                                                selectedUploadFiles
                                            }
                                        />
                                    </div>
                                )}
                                {/* Pass handleStartChat to ChatInterface so it can trigger startedChat */}
                                <div className="w-full flex justify-center">
                                    <ChatInterface
                                        onStartChat={handleStartChat}
                                        selectedUploadFiles={
                                            selectedUploadFiles
                                        }
                                        setSelectedUploadFiles={
                                            setSelectedUploadFiles
                                        }
                                        selectedLibraryImages={
                                            selectedLibraryImages
                                        }
                                        setSelectedLibraryImages={
                                            setSelectedLibraryImages
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Desktop/Laptop MobilePreview - Always visible on xl screens and above */}
                    <div className="hidden xl:flex xl:w-[27%] xl:items-center xl:justify-center px-2">
                        <div>
                            <SamMobilePreview
                                username={username}
                                profileDescription={profileDescription}
                                handlePublish={handlePublish}
                                handleRevert={handleRevert}
                                designConfig={designConfig} // Pass designConfig prop
                                collections={collections}
                                socialIcons={socialIcons}
                                pageSettings={pageSettings} // Pass pageSettings prop
                                orderedItems={orderedItems}
                                canPublish={canPublish}
                                canRevert={canRevert}
                            />
                        </div>
                    </div>
                </div>

                {/* Overlay Sidebar Preview - Triggered by Eye button on screens below xl */}
                {showMobilePreview && (
                    <div className="fixed inset-0 z-50 xl:hidden">
                        {/* Backdrop */}
                        <div
                            className={`absolute inset-0 bg-black transition-opacity duration-500 ease-in-out ${isAnimating ? "bg-opacity-50" : "bg-opacity-0"
                                }`}
                            onClick={() => handleMobilePreviewToggle(false)}
                        />
                        {/* Sidebar Overlay */}
                        <div
                            className={`absolute top-0 right-0 h-full w-full bg-white shadow-2xl transform transition-transform duration-500 ease-in-out flex flex-col ${isAnimating
                                ? "translate-x-0"
                                : "translate-x-full"
                                }`}
                        >
                            <div className="flex items-center justify-between p-2 border-b bg-gray-50 flex-shrink-0">
                                <Button
                                    onPress={() =>
                                        handleMobilePreviewToggle(false)
                                    }
                                    className="p-2 hover:bg-gray-200 bg-inherit rounded-lg transition-colors"
                                    isIconOnly
                                >
                                    {/* ChevronLeft icon (inline SVG) */}
                                    <svg
                                        className="w-5 h-5 text-gray-600"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M15 19l-7-7 7-7"
                                        />
                                    </svg>
                                </Button>
                                <h3 className="text-lg font-semibold text-gray-900 p-0">
                                    Ask Sam
                                </h3>
                                <div className="w-8" />{" "}
                                {/* Spacer for alignment */}
                            </div>
                            <div className="flex-1 overflow-y-auto bg-[rgb(250,250,250)] flex justify-center p-4 md:p-0">
                                <div className="w-full flex justify-center">
                                    <SamMobilePreview
                                        canPublish={canPublish}
                                        canRevert={canRevert}
                                        username={username}
                                        profileDescription={profileDescription}
                                        handlePublish={handlePublish}
                                        handleRevert={handleRevert}
                                        designConfig={designConfig} // Pass designConfig prop
                                        collections={collections}
                                        socialIcons={socialIcons}
                                        pageSettings={pageSettings} // Pass pageSettings prop
                                        orderedItems={orderedItems}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
};

export default SamAI;
