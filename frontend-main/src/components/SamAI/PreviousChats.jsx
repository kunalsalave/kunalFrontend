import React, { useState } from 'react'
import { samApi } from '../../services/sam';
import { set } from 'lodash';
import { Button } from '@heroui/react';

const PreviousChats = ({ allChats = [], onSelectChat, client_id, onNewChat, setAllChats }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);


    const handleChatSelect = (sessionId, client_id) => {
        // console.log("Selected chat:", sessionId, client_id);
        if (onSelectChat) {
            onSelectChat(sessionId, client_id);
        }
        handleSidebarClose(); // Close sidebar with animation after selecting a chat
    };

    const handleNewChat = () => {
        console.log("Starting new chat");
        if (onNewChat) {
            onNewChat();
        }
        handleSidebarClose(); // Close sidebar with animation after starting new chat
    };

    const handleChatDelete = async (sessionId) => {
        // console.log("Deleting chat with session ID:", sessionId);
        const response = await samApi.deleteChat(sessionId);
        if (response.success) {
            // console.log("Chat deleted successfully:", sessionId);
            setAllChats(prevChats => prevChats.filter(chat => chat.session_id !== sessionId));
            // refresh chat list here
            onNewChat(); // Optionally trigger new chat to refresh the list
        } else {
            console.error("Failed to delete chat:", response.message);
        }
    };

    const handleSidebarOpen = () => {
        setIsSidebarOpen(true);
        setTimeout(() => setIsAnimating(true), 10); // Small delay to trigger animation
    };

    const handleSidebarClose = () => {
        setIsAnimating(false);
        setTimeout(() => setIsSidebarOpen(false), 400); // Wait for animation to complete
    };

    const formatChatTitle = (chat) => {
        // If chat has a title, use it, otherwise use first few words of first message
        if (chat.title) return chat.title;
        if (chat.messages && chat.messages.length > 0) {
            const firstMessage = chat.messages[0];
            return firstMessage.message?.substring(0, 50) + (firstMessage.message?.length > 50 ? '...' : '') || 'Untitled Chat';
        }
        return 'Untitled Chat';
    };

    const formatChatDate = (chat) => {
        if (chat.created_at) {
            return new Date(chat.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        }
        return '';
    };

    const SourceIcon = ({ source }) => {
        switch (source) {
            case "chat":
                return (<></>);
            case "whatsapp":
                return (
                    <svg className="w-6 h-6 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path fill="currentColor" fill-rule="evenodd" d="M12 4a8 8 0 0 0-6.895 12.06l.569.718-.697 2.359 2.32-.648.379.243A8 8 0 1 0 12 4ZM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.96 9.96 0 0 1-5.016-1.347l-4.948 1.382 1.426-4.829-.006-.007-.033-.055A9.958 9.958 0 0 1 2 12Z" clip-rule="evenodd" />
                        <path fill="currentColor" d="M16.735 13.492c-.038-.018-1.497-.736-1.756-.83a1.008 1.008 0 0 0-.34-.075c-.196 0-.362.098-.49.291-.146.217-.587.732-.723.886-.018.02-.042.045-.057.045-.013 0-.239-.093-.307-.123-1.564-.68-2.751-2.313-2.914-2.589-.023-.04-.024-.057-.024-.057.005-.021.058-.074.085-.101.08-.079.166-.182.249-.283l.117-.14c.121-.14.175-.25.237-.375l.033-.066a.68.68 0 0 0-.02-.64c-.034-.069-.65-1.555-.715-1.711-.158-.377-.366-.552-.655-.552-.027 0 0 0-.112.005-.137.005-.883.104-1.213.311-.35.22-.94.924-.94 2.16 0 1.112.705 2.162 1.008 2.561l.041.06c1.161 1.695 2.608 2.951 4.074 3.537 1.412.564 2.081.63 2.461.63.16 0 .288-.013.4-.024l.072-.007c.488-.043 1.56-.599 1.804-1.276.192-.534.243-1.117.115-1.329-.088-.144-.239-.216-.43-.308Z" />
                    </svg>
                );
        }
    }

    return (
        <>
            <button
                onClick={handleSidebarOpen}
                // isIconOnly
                data-focus='border-gray-400/50 border'
                className='ml-2 flex flex-col items-center justify-center p-2 border-gray-400/50 border bg-white/20 backdrop-blur-md rounded-xl w-8 h-8 cursor-pointer hover:bg-white/30 transition-all duration-200 shadow-lg focus:outline-none focus:ring-0'
            >
                <svg width="14" height="12" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.16663 10.1673H12.8333M1.16663 6.00065H12.8333M1.16663 1.83398H12.8333" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {/* Sidebar Overlay */}
            {isSidebarOpen && (
                <>
                    {/* Full screen overlay for mobile (below sm) */}
                    <div className="sm:hidden fixed inset-0 z-50">
                        {/* Backdrop with glass blur effect */}
                        <div
                            className={`absolute inset-0 transition-all duration-[400ms] ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
                            onClick={handleSidebarClose}
                        />
                        {/* Sidebar - Glass morphism design with slide-in animation */}
                        <div className={`absolute top-0 left-0 h-full w-full bg-white/10 backdrop-blur-xl border-r border-white/20 shadow-2xl transform transition-transform duration-[400ms] ease-in-out flex flex-col ${isAnimating ? 'translate-x-0' : '-translate-x-full'}`}>
                            {/* Sidebar Header */}
                            <div className="flex items-center justify-between p-4 border-b border-white/20 bg-white/5 backdrop-blur-sm flex-shrink-0">
                                <h3 className="text-lg font-semibold text-gray-900">Previous Chats</h3>
                                <Button
                                    onPress={handleSidebarClose}
                                    isIconOnly
                                    className="p-2 hover:bg-white/20 bg-inherit rounded-lg transition-all duration-200 backdrop-blur-sm"
                                >
                                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </Button>
                            </div>

                            {/* Chat List */}
                            <div className="flex-1 overflow-y-auto p-4 bg-white/5 backdrop-blur-sm">
                                {/* New Chat Button */}
                                <div className="mb-4">
                                    <Button
                                        onPress={handleNewChat}
                                        data-focus='border-2 border-dashed border-[#605BFF]/50'
                                        className="w-full p-3 rounded-lg border-2 border-dashed border-[#605BFF]/50 bg-[#605BFF]/10 hover:bg-[#605BFF]/20 cursor-pointer transition-all duration-200 group flex items-center justify-center gap-2 backdrop-blur-sm"
                                    >
                                        <svg className="w-4 h-4 text-[#605BFF]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                        <span className="text-sm font-medium text-[#605BFF] group-hover:text-[#4F46E5]">
                                            New Chat
                                        </span>
                                    </Button>
                                </div>

                                {allChats.length === 0 ? (
                                    <div className="text-center text-gray-500 mt-8">
                                        <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                        </svg>
                                        <p>No previous chats found</p>
                                        <p className="text-sm mt-1">Start a conversation with Sam to see your chat history here</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {allChats.map((chat, index) => (
                                            <div
                                                key={chat.session_id}
                                                onClick={() => handleChatSelect(chat.session_id, client_id)}
                                                className="p-3 rounded-lg border hover:bg-black/20 cursor-pointer transition-all duration-200 group bg-white/10 backdrop-blur-sm hover:backdrop-blur-md"
                                            >
                                                <div className="flex items-start justify-between gap-5">
                                                    <SourceIcon source={chat.source}/>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-sm font-medium text-gray-900 truncate group-hover:text-[#605BFF] p-0 px-2">
                                                            {formatChatTitle(chat)}
                                                        </h4>
                                                        {chat.messages && chat.messages.length > 0 && (
                                                            <p className="text-xs text-gray-500 mt-1 truncate text-md">
                                                                {chat.messages.length} message{chat.messages.length !== 1 ? 's' : ''}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <button className="flex-shrink-0 ml-2 bg-inherit"
                                                        // isIconOnly
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleChatDelete(chat.session_id);
                                                        }}>
                                                        <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M11 8V15M7 8V15M3 4V15.8C3 16.9201 3 17.4798 3.21799 17.9076C3.40973 18.2839 3.71547 18.5905 4.0918 18.7822C4.5192 19 5.07899 19 6.19691 19H11.8031C12.921 19 13.48 19 13.9074 18.7822C14.2837 18.5905 14.5905 18.2839 14.7822 17.9076C15 17.4802 15 16.921 15 15.8031V4M3 4H5M3 4H1M5 4H13M5 4C5 3.06812 5 2.60241 5.15224 2.23486C5.35523 1.74481 5.74432 1.35523 6.23438 1.15224C6.60192 1 7.06812 1 8 1H10C10.9319 1 11.3978 1 11.7654 1.15224C12.2554 1.35523 12.6447 1.74481 12.8477 2.23486C12.9999 2.6024 13 3.06812 13 4M13 4H15M15 4H17" stroke="#F31260" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Overlay within main content area for sm and above */}
                    <div className="hidden sm:block fixed inset-0 z-50">
                        {/* Backdrop with glass blur effect */}
                        <div
                            className={`absolute inset-0 transition-all duration-[400ms] ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
                            onClick={handleSidebarClose}
                        />
                        {/* Sidebar - Glass morphism design with slide-in animation */}
                        <div className={`fixed top-0 left-0 h-screen w-96 bg-white/10 backdrop-blur-xl border-r border-white/20 shadow-2xl transform transition-transform duration-[400ms] ease-in-out flex flex-col ${isAnimating ? 'translate-x-0' : '-translate-x-full'}`}>
                            {/* Sidebar Header */}
                            <div className="flex items-center justify-between p-4 border-b border-white/20 bg-white/5 backdrop-blur-sm flex-shrink-0">
                                <h3 className="text-lg font-semibold text-gray-900">Previous Chats</h3>
                                <Button
                                    onPress={handleSidebarClose}
                                    size='sm'
                                    isIconOnly
                                    className="p-2 hover:bg-white/20 bg-inherit rounded-lg transition-all duration-200 backdrop-blur-sm"
                                >
                                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </Button>
                            </div>

                            {/* Chat List */}
                            <div className="flex-1 overflow-y-auto p-4 bg-white/5 backdrop-blur-sm">
                                {/* New Chat Button */}
                                <div className="mb-4">
                                    <Button
                                        onPress={handleNewChat}
                                        className="w-full p-3 rounded-lg border-2 border-dashed border-[#605BFF]/50 bg-[#605BFF]/10 hover:bg-[#605BFF]/20 cursor-pointer transition-all duration-200 group flex items-center justify-center gap-2 backdrop-blur-sm"
                                        data-focus='border-2 border-dashed border-[#605BFF]/50'
                                    >
                                        <svg className="w-4 h-4 text-[#605BFF]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                        <span className="text-sm font-medium text-[#605BFF] group-hover:text-[#4F46E5]">
                                            New Chat
                                        </span>
                                    </Button>
                                </div>

                                {allChats.length === 0 ? (
                                    <div className="text-center text-gray-500 mt-8">
                                        <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                        </svg>
                                        <p>No previous chats found</p>
                                        <p className="text-sm mt-1">Start a conversation with Sam to see your chat history here</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {allChats.map((chat, index) => (
                                            <div
                                                key={chat.session_id}
                                                onClick={() => handleChatSelect(chat.session_id, client_id)}
                                                className="p-3 rounded-lg border border-white/30 hover:bg-black/20 cursor-pointer transition-all duration-200 group bg-white/10 backdrop-blur-sm hover:backdrop-blur-md"
                                            >
                                                <div className="flex items-center justify-between gap-5">
                                                    <SourceIcon source={chat.source}/>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-sm font-medium text-gray-900 truncate group-hover:text-[#605BFF] p-0 px-2">
                                                            {formatChatTitle(chat)}
                                                        </h4>
                                                        {chat.messages && chat.messages.length > 0 && (
                                                            <p className="text-xs text-gray-500 mt-1 truncate text-md">
                                                                {chat.messages.length} message{chat.messages.length !== 1 ? 's' : ''}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <Button className="flex-shrink-0 ml-2 bg-inherit"
                                                        isIconOnly
                                                        onPress={(e) => {

                                                            handleChatDelete(chat.session_id);
                                                        }}>
                                                        <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M11 8V15M7 8V15M3 4V15.8C3 16.9201 3 17.4798 3.21799 17.9076C3.40973 18.2839 3.71547 18.5905 4.0918 18.7822C4.5192 19 5.07899 19 6.19691 19H11.8031C12.921 19 13.48 19 13.9074 18.7822C14.2837 18.5905 14.5905 18.2839 14.7822 17.9076C15 17.4802 15 16.921 15 15.8031V4M3 4H5M3 4H1M5 4H13M5 4C5 3.06812 5 2.60241 5.15224 2.23486C5.35523 1.74481 5.74432 1.35523 6.23438 1.15224C6.60192 1 7.06812 1 8 1H10C10.9319 1 11.3978 1 11.7654 1.15224C12.2554 1.35523 12.6447 1.74481 12.8477 2.23486C12.9999 2.6024 13 3.06812 13 4M13 4H15M15 4H17" stroke="#F31260" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                        </svg>
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}

export default PreviousChats