import { useState, useEffect, useRef } from 'react';
import {
  Trash2, Edit2, Plus, Home, Shield, PieChart, Users, Share2, X, User, LogOut,
  Settings, Copy, Menu, Bell, LayoutDashboard, ChevronLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from '../pix-editor-utils/Sidebar';
import Header from '../pix-editor-utils/Header';
import MobilePreview from '../pix-editor-utils/MobilePreview';
import MediaControlsWithAlbums from './MediaControlsWithAlbums';
import { pixAPI } from '../../services/pix';
import SocialAddressCard from '../ShareArea/SocialAddressCard';

export default function Pix() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pixScrollRef = useRef(null);
  const [currentTab, setCurrentTab] = useState('PIX');
  const [showPixTab, setShowPixTab] = useState(false);
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [orderedItems, setOrderedItems] = useState([]);
  const navigate = useNavigate();
  const { username, fullName, profile_url } = useSelector((state) => state.auth);
  const [hasMore, setHasMore] = useState(false);

  const [profileUsername, setProfileUsername] = useState(username || 'username');
  const [fullNameState, setFullName] = useState(fullName || 'Full Name');
  const [userProfile, setUserProfile] = useState({
    name: username || 'username',
    title: fullName || 'title',
  });

  const [activeCollectionId, setActiveCollectionId] = useState(null);

  useEffect(() => {
    if (username) {
      setProfileUsername(username);
      setUserProfile((prev) => ({ ...prev, name: username }));
    }
    if (fullName) {
      setFullName(fullName);
      setUserProfile((prev) => ({ ...prev, title: fullName }));
    }
  }, [username, fullName]);

  // Append mode for infinite scroll
  const fetchContent = async (page = 1, limit = 10, append = false) => {
    if (!username) return [];
    const response = await pixAPI.getMainPixContent(username, page, limit);
    console.log('Pix content response:', response);

    if (response.success) {
      const { data } = response;
      const getVideoThumbnail = (url) => {
        if (!url) return 'https://via.placeholder.com/480x320.png?text=Video+Thumbnail';
        const youtubeMatch = url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?([a-zA-Z0-9_-]+)/);
        if (youtubeMatch) {
          return `https://img.youtube.com/vi/${youtubeMatch[1]}/hqdefault.jpg`;
        }
        const vimeoMatch = url.match(/(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(\d+)/);
        if (vimeoMatch) {
          return 'https://via.placeholder.com/480x320.png?text=Vimeo+Thumbnail';
        }
        return 'https://via.placeholder.com/480x320.png?text=Video+Thumbnail';
      };
      setHasMore(data.hasMore || false);

      const allItems = data.cards.map(item => {
        if (item.type === 'album') {
          return {
            id: item.id,
            title: item.title,
            description: item.description || '',
            bannerImages: Array.isArray(item.bannerImages)
              ? item.bannerImages.map(img => ({
                  libraryId: img.libraryId,
                  url: img.url
                }))
              : [],
            bannerMode: item.bannerMode || 'auto',
            is_visible: item.bannerImages.length < 1 ? false : item.is_visible,
            display_order: item.displayOrder,
            clicks: '0 clicks',
            type: 'album',
            scheduled: item.scheduled || false,
            scheduleStart: item.scheduleStart || null,
            scheduleEnd: item.scheduleEnd || null,
            scheduleStartLocal: item.scheduleStartLocal || null,
            scheduleEndLocal: item.scheduleEndLocal || null,
            allowAllSubscribers: item.allowAllSubscribers || false,
            is_blur: item.is_blur,
            securityGroupIds: item.securityGroups || [],
          };
        } else if (item.type === 'content') {
          return {
            id: item.id,
            title: item.title || '',
            subText: item.caption || '',
            imageUrl: item.contentType === 'image' ? item.url : undefined,
            videoLink: item.contentType === 'video' ? item.url : undefined,
            thumbnail: item.contentType === 'video' ? getVideoThumbnail(item.url) : undefined,
            is_visible: item.is_visible,
            display_order: item.displayOrder,
            link_in_caption: item.link || '',
            clicks: '0 clicks',
            type: item.contentType,
            scheduled: item.scheduled || false,
            scheduleStart: item.scheduleStart || null,
            scheduleEnd: item.scheduleEnd || null,
            scheduleStartLocal: item.scheduleStartLocal || null,
            scheduleEndLocal: item.scheduleEndLocal || null,
            allowAllSubscribers: item.allowAllSubscribers || false,
            is_blur: item.is_blur,
            securityGroupIds: item.securityGroups || [],
          };
        }
        return null;
      }).filter(item => item && item.type && item.id);

      console.log('Fetched Pix content:', allItems);
      if (append) {
        setOrderedItems(prev => {
          const prevIds = new Set(prev.map(item => `${item.type}-${item.id}`));
          const newItems = allItems.filter(item => !prevIds.has(`${item.type}-${item.id}`));
          return [...prev, ...newItems];
        });
      } else {
        setOrderedItems(allItems);
      }
      return allItems;
    } else {
      console.error('Failed to fetch Pix content:', response.message);
      return [];
    }
  };

  useEffect(() => {
    fetchContent(1, 10, false);
  }, [username]);

  // useEffect(() => {
  //   const displayActiveCollectionId = () => {
  //     console.log('Active Collection ID:', activeCollectionId);
  //   }
  //   displayActiveCollectionId();
  // }, [activeCollectionId]);

  const socialIconTypes = [
    { value: 'facebook', label: 'Facebook', logo: '/assets/AddSocialiconButton/Facebook.png', icon: '/assets/Icons/Facebookicon.svg' },
    { value: 'instagram', label: 'Instagram', logo: '/assets/AddSocialiconButton/Instagram.png', icon: '/assets/Icons/Instagramicon.svg' },
    { value: 'x', label: 'X', logo: '/assets/AddSocialiconButton/Twitter.png', icon: '/assets/Icons/twitter-icon.png' },
    { value: 'email', label: 'Email', logo: '/assets/AddSocialiconButton/Mail.png', icon: '/assets/Icons/email-icon.png' },
    { value: 'youtube', label: 'Youtube', logo: '/assets/AddSocialiconButton/Youtube.png', icon: '/assets/Icons/Youtubeicon.svg' },
    { value: 'whatsapp', label: 'WhatsApp', logo: '/assets/AddSocialiconButton/Whatsapp.png', icon: '/assets/Icons/whatsapp-icon.png' },
    { value: 'mobile', label: 'Mobile No.', logo: '/assets/AddSocialiconButton/Phone.png', icon: '/assets/Icons/phone-icon.png' }
  ];

  const [socialIcons, setSocialIcons] = useState([
    { type: 'youtube', url: 'https://www.youtube.com/', enabled: true },
    { type: 'facebook', url: 'https://www.facebook.com/', enabled: true },
    { type: 'instagram', url: 'https://www.instagram.com/', enabled: true }
  ]);

  const getIconImage = (type) => {
    const iconType = socialIconTypes.find(icon => icon.value === type);
    return iconType ? iconType.icon : '/default-icon.png';
  };

  // Handle mobile preview open/close with animation
  const handleMobilePreviewToggle = (show) => {
    if (show) {
      setShowMobilePreview(true);
      setTimeout(() => setIsAnimating(true), 10); // Small delay to trigger animation
    } else {
      setIsAnimating(false);
      setTimeout(() => setShowMobilePreview(false), 500); // Wait for animation to complete
    }
  };

  return (
    <div className="flex h-screen bg-[rgb(250,250,250)] overflow-hidden">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />
      <div className="flex-1 flex flex-col overflow-hidden bg-[rgb(250,250,250)]">
        <Header 
          title="Pix Editor" 
          showMobilePreview={showMobilePreview}
          setShowMobilePreview={handleMobilePreviewToggle}
        />
        <div className="flex flex-1 overflow-hidden flex-col md:flex-row bg-[rgb(250,250,250)]">
          <div
            className="flex-1 xl:w-[70%] overflow-y-auto border-r border-gray-200 bg-[rgb(250,250,250)] scrollbar-hide px-4 pb-24 md:pb-8"
            ref={pixScrollRef}
          >
            <MediaControlsWithAlbums
              fetchContent={fetchContent}
              orderedItems={orderedItems}
              setOrderedItems={setOrderedItems}
              showPixTab={showPixTab}
              setShowPixTab={setShowPixTab}
              navigate={navigate}
              username={username}
              hasMore={hasMore}
              scrollContainerRef={pixScrollRef}
              setActiveCollectionId={setActiveCollectionId}
              activeCollectionId={activeCollectionId}
            />
          </div>
          
          {/* Desktop/Laptop MobilePreview - Always visible on xl screens and above */}
          <div className="hidden xl:flex xl:w-[27%] items-start justify-center">
            <MobilePreview
              profileUsername={profileUsername}
              fullName={fullNameState}
              socialIcons={socialIcons}
              getIconImage={getIconImage}
              orderedItems={orderedItems}
              currentTab={currentTab}
              showPixTab={showPixTab}
              userProfile={userProfile}
              activeCollectionId={activeCollectionId}
            />
          </div>
        </div>

        {/* Overlay Sidebar Preview - Triggered by Eye button on screens below xl */}
        {showMobilePreview && (
          <div className="fixed inset-0 z-50 xl:hidden">
            {/* Backdrop */}
            <div 
              className={`absolute inset-0 bg-black transition-opacity duration-500 ease-in-out ${
                isAnimating ? 'bg-opacity-50' : 'bg-opacity-0'
              }`}
              onClick={() => handleMobilePreviewToggle(false)}
            />
            
            {/* Sidebar Overlay - Responsive width: 11/12 for small screens, 5/6 for md+ */}
            <div 
              className={`absolute top-0 right-0 h-full w-full bg-white shadow-2xl transform transition-transform duration-500 ease-in-out flex flex-col ${
                isAnimating ? 'translate-x-0' : 'translate-x-full'
              }`}
            >
              <div className="flex items-center justify-between p-4 border-b bg-gray-50 flex-shrink-0">
                <button
                  onClick={() => handleMobilePreviewToggle(false)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h3 className="text-lg font-semibold text-gray-900 p-0">Pix Editor</h3>
                <div className="relative">
                  <button
                    onClick={() => setShowShareModal(prev => !prev)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <img src="/assets/Share.svg" alt="Share" className="w-5 h-5" />
                  </button>
                  {showShareModal && (
                    <div className="absolute right-0 top-12 mt-2 z-50">
                      <SocialAddressCard />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto bg-[rgb(250,250,250)] flex justify-center">
                <div className="w-full flex justify-center">
                  <MobilePreview
                    profileUsername={profileUsername}
                    fullName={fullNameState}
                    socialIcons={socialIcons}
                    getIconImage={getIconImage}
                    orderedItems={orderedItems}
                    currentTab={Pix}
                    showPixTab={showPixTab}
                    userProfile={userProfile}
                    activeCollectionId={activeCollectionId}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}