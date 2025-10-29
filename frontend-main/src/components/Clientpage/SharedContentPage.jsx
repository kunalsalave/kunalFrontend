import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { clientpageAPI } from '../../services/clientpage';
import { clientpageHomeAPI } from '../../services/clientpagehome';
import { ChevronLeft, X, Share2, Download, Link as LinkIcon, Copy, MessageCircle } from 'lucide-react';
import { trackGAEvent, getDeviceType, getUserLocation } from '../../utils/analytics';
import { ColoredSocialIcons,SocialIcons } from '../common/SocialIcons'; // Update this path if needed

const SharedContentPage = () => {
    const { username, shareId } = useParams();
    const navigate = useNavigate();
    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userLocation, setUserLocation] = useState({});
    const [webPage, setWebPage] = useState(null);
    const [design, setDesign] = useState(null);
    const [showShareModal, setShowShareModal] = useState(false);
    const [shareUrl, setShareUrl] = useState(null);
    const [shareError, setShareError] = useState(null);
    const [copied, setCopied] = useState(false);
    const baseUrl = window.location.origin;
    const usernameLower = (username|| 'username').toLowerCase();
    console.log('Rendering SharedContentPage for:', usernameLower, shareId);
    useEffect(() => {
        (async () => {
            const loc = await getUserLocation();
            setUserLocation(loc || {});
            trackGAEvent({
                event: 'shared_content_view',
                params: { share_id: shareId, device_type: getDeviceType(), usernameLower, ...loc },
            });
        })();
    }, [shareId, usernameLower]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [contentResponse, webPageResponse, designResponse] = await Promise.all([
                    clientpageAPI.getSharedContent(shareId),
                    clientpageHomeAPI.getClientWebPage(usernameLower),
                    clientpageHomeAPI.getClientDesign(usernameLower),
                ]);
                if (contentResponse.success) {
                    setContent(contentResponse.data.content);
                } else {
                    setError(contentResponse.unauthorized ? 'Please log in to view this content' : contentResponse.message);
                }
                setWebPage(webPageResponse.data || null);
                setDesign(designResponse.data || null);
            } catch (err) {
                setError('Failed to load shared content.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [shareId, usernameLower]);
    const canDownload = content?.canDownload||false;
    
    const getSource = () => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('utm_source')) return params.get('utm_source');
        if (document.referrer.includes('facebook.com')) return 'facebook';
        if (document.referrer.includes('instagram.com')) return 'instagram';
        return 'direct';
    }

    const isYouTubeLink = (url) => url && (url.includes('youtube.com') || url.includes('youtu.be'));
    const isVimeoLink = (url) => url && url.includes('vimeo.com');

    const getYouTubeVideoId = (url) => {
        if (!url) return null;
        const patterns = [/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/];
        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match) return match[1];
        }
        return null;
    };

    const getVimeoVideoId = (url) => (url.match(/vimeo.com\/(?:video\/)?(\d+)/) || [])[1] || '';
    const getYouTubeEmbedUrl = (url) => getYouTubeVideoId(url) ? `https://www.youtube.com/embed/${getYouTubeVideoId(url)}?rel=0&controls=1` : '';
    const getVimeoEmbedUrl = (url) => getVimeoVideoId(url) ? `https://player.vimeo.com/video/${getVimeoVideoId(url)}` : '';

    const getBackgroundStyle = () => {
        return { backgroundColor: design?.page_props?.background?.[0] || '#F4F4F5', minHeight: '100vh' };
    };
    const headerTextColor = design?.page_props?.["header-text-icons"] || "#374151";

    // const handleDownload = async () => {
    //     if (!content) return;
    //     trackGAEvent({ event: 'pix_download', params: { pix_id: content.contentId, device_type: getDeviceType(), usernameLower } });
    //     try {
    //         const response = await clientpageAPI.getDownloadUrl(content.contentId);
    //         const url = response?.url || response?.data?.url;
    //         if (!url) return alert('Failed to generate download link.');
    //         const link = document.createElement('a');
    //         link.href = url;
    //         link.setAttribute('download', `content_${content.contentId}`);
    //         document.body.appendChild(link);
    //         link.click();
    //         document.body.removeChild(link);
    //     } catch (error) {
    //         alert('Error initiating download.');
    //     }
    // };

    const handlePixLinkClick = () => {
        if (content?.link) {
            trackGAEvent({ event: 'pix_link_click', params: { pix_id: content.contentId, url: content.link, usernameLower } });
            window.open(content.link, '_blank', 'noopener,noreferrer');
        }
    };

    const handleSocialShare = async (platform) => {
        const finalShareUrl = shareUrl || window.location.href;
        const shareText = `Check out this content from ${webPage?.title || usernameLower}!`;

        if (platform === 'local_share') {
            if (navigator.share) {
                try {
                    await navigator.share({ title: content?.title || 'Shared Content', text: shareText, url: finalShareUrl });
                } catch (error) {
                    console.log('User cancelled share or error:', error);
                }
            } else {
                navigator.clipboard.writeText(finalShareUrl);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            }
            return;
        }

        const urls = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(finalShareUrl)}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(finalShareUrl)}`,
            whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + finalShareUrl)}`,
            email: `mailto:?subject=${encodeURIComponent(content?.title || 'Check this out!')}&body=${encodeURIComponent(shareText + ' ' + finalShareUrl)}`,
            twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(finalShareUrl)}&text=${encodeURIComponent(shareText)}`,
        };

        if (platform === 'instagram') {
            alert('To share on Instagram, please copy the link and paste it in your post or story.');
            navigator.clipboard.writeText(finalShareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } else if (urls[platform]) {
            window.open(urls[platform], '_blank', 'noopener,noreferrer');
        }
    };
    
    const renderShareModal = () => {
        if (!showShareModal) return null;
        const displayUrl = shareUrl || window.location.href;
        const socialPlatforms = [
            { platform: 'instagram' }, { platform: 'facebook' }, { platform: 'snapchat' },
            { platform: 'linkedin' }, { platform: 'x' }, { platform: 'whatsapp' },
            { platform: 'messenger' }, { platform: 'email' },
        ];
        const handleCopy = () => {
            navigator.clipboard.writeText(displayUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        };

        return (
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-lg transition-opacity duration-300" onClick={() => setShowShareModal(false)}>
                <div className="relative bg-white/95 w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-xl p-6 pt-4 transform transition-transform duration-300 ease-out" style={{ transform: showShareModal ? 'translateY(0)' : 'translateY(100%) sm:translateY(0)' }} onClick={(e) => e.stopPropagation()}>
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full sm:hidden" />
                    <button onClick={() => setShowShareModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 hidden sm:block"><X size={20} /></button>
                    <h3 className="text-xl font-semibold mb-4 text-black text-center mt-2 sm:mt-0">Share</h3>
                    <div className="flex items-center justify-between bg-gray-100 rounded-lg pl-4 pr-2 py-2 mb-4">
                        <p className="text-sm text-gray-600 truncate">{displayUrl}</p>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            {copied && <span className="text-xs text-green-600 transition-opacity duration-300">Copied!</span>}
                            <button onClick={handleCopy} className="p-2 rounded-md hover:bg-gray-200 transition-colors" title="Copy link"><Copy size={18} className="text-gray-700" /></button>
                        </div>
                    </div>
                    <button onClick={() => handleSocialShare('local_share')} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors mb-5 text-base font-semibold flex items-center justify-center gap-2"><Share2 size={18} />Share</button>
                    <div className="flex items-start gap-4 overflow-x-auto pb-2 -mx-6 px-6">
                        {socialPlatforms.map((social) => (
                            <div key={social.platform} className="flex flex-col items-center gap-1.5 flex-shrink-0 text-center w-14">
                                <button onClick={() => handleSocialShare(social.platform)} className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition">
                                    <ColoredSocialIcons type={social.platform} size={24}/>
                                </button>
                                <span className="text-xs capitalize text-gray-600">{social.platform}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center" style={getBackgroundStyle()}><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div></div>;
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4" style={getBackgroundStyle()}>
                <div className="flex flex-col items-center gap-4 bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg max-w-sm text-center">
                    
                    <h2 className="text-2xl font-bold text-gray-800">Page Not Found</h2>
                    <img 
                        src="/assets/ClientPage/page_not_found.png" 
                        alt="Invalid Link Illustration"
                        className="w-48 h-48 object-contain my-4"
                    />

                    <p className="text-red-600 font-semibold">
                        This link appears to be invalid or not active
                    </p>
                    <button 
                        onClick={() => navigate(`/${username}`)}
                        className="mt-6 px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full hover:bg-gray-300 transition-colors"
                    >
                        Back to Profile
                    </button>
                </div>
            </div>
        );
    }
    
    if (!content) return null;

    const mediaUrl = content.url || content.imageUrl;
    const isYouTube = isYouTubeLink(mediaUrl);
    const isVimeo = isVimeoLink(mediaUrl);
    const hasLink = content.link && content.contentType !== 'album';

    return (
        <div className="min-h-screen" style={getBackgroundStyle()}>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
                <div className="relative">
                    <button onClick={() => navigate(`/${usernameLower}`)} className="absolute -top-3 -right-3 z-20 bg-white rounded-full p-1.5 shadow-lg hover:bg-gray-200 transition">
                        <X className="w-6 h-6 text-black" />
                    </button>
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-auto">
                            {isYouTube ? (
                                <div className="w-full max-w-screen-md aspect-video bg-black rounded-lg shadow-2xl">
                                    <iframe src={getYouTubeEmbedUrl(mediaUrl)} title="YouTube video" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen frameBorder="0" className="w-full h-full rounded-lg" />
                                </div>
                            ) : isVimeo ? (
                                <div className="w-full max-w-screen-md aspect-video bg-black rounded-lg shadow-2xl">
                                    <iframe src={getVimeoEmbedUrl(mediaUrl)} title="Vimeo video" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen frameBorder="0" className="w-full h-full rounded-lg" />
                                </div>
                            ) : (
                                <img src={mediaUrl} alt="Content" className="block w-auto h-auto max-w-[90vw] max-h-[65vh] rounded-lg shadow-2xl" onError={(e) => { e.target.src = '/assets/default-image.jpg'; }} />
                            )}
                        </div>
                       <div className="w-full text-left mt-4">
                                                {content.title && (
                                                    <h3 className="text-xl font-bold" style={{ color: headerTextColor }}>
                                                        {content.title.length > 50
                                                            ? `${content.title.slice(0, 50)}...`
                                                            : content.title || 'Content'}
                                                    </h3>)}
                       
                                                {content.caption && (
                                                    <p className="text-bas mt-1 max-w-md truncate " style={{ color: headerTextColor }}>
                                                        {content.caption.length > 50
                                                            ? `${content.caption.slice(0, 50)}...`
                                                            : content.caption}
                                                    </p>)}
                       
                                                {/* Action Buttons
                                                <div className="flex items-center gap-3 mt-4">
                                                    {canDownload && <button
                                                        onClick={() => handleDownload(content)}
                                                        className="p-3 bg-white hover:bg-white/50 rounded-full text-black transition"
                                                        title="Download"
                                                    >
                                                        <Download className="w-5 h-5" />
                                                    </button>}
                                                    <button
                                                        onClick={() => handleShare(content)}
                                                        className="p-3 bg-white hover:bg-white/50 rounded-full text-black transition"
                                                        title="Share"
                                                    >
                                                        <Share2 className="w-5 h-5" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleAndShare("whatsapp", content)}
                                                        className="p-3 bg-white hover:bg-white/50 rounded-full text-black transition"
                                                        title="WhatsApp"
                                                    >
                                                        <div className="w-5 h-5 flex items-center justify-center overflow-hidden">
                                                            <SocialIcons type="whatsapp" size={20} />
                                                        </div>
                                                    </button>
                                                    {hasLink && (
                                                        <button
                                                            onClick={() => handlePixLinkClick(content)}
                                                            className="p-3 bg-white hover:bg-white/50 rounded-full text-black transition"
                                                            title="Link"
                                                        >
                                                            <LinkIcon className="w-5 h-5" />
                                                        </button>
                                                    )}
                                                </div> */}
                                            </div>
                    </div>
                </div>
            </div>
            {showShareModal && renderShareModal()}
        </div>
    );
};

export default SharedContentPage;