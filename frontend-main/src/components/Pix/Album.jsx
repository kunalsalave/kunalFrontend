import React, { useState, useEffect, useRef } from 'react';
import {
  Trash2, Edit2, Plus, Home, Shield, PieChart, Users, Share2, X, User, LogOut,
  Settings, Copy, Menu, Bell, LayoutDashboard, ChevronLeft, FolderPlus, Image, Video, PlayCircle, Upload, Minimize2, Eye, EyeOff, ChevronDown, CheckCircle
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from '../pix-editor-utils/Sidebar';
import Header from '../pix-editor-utils/Header';
import MobilePreview from '../pix-editor-utils/MobilePreview';
import MediaControlsWithAlbums from './MediaControlsWithAlbums';
import { pixAPI } from '../../services/pix';
import useDebounce from '../../hooks/useDebounce';
// import { toast } from 'react-hot-toast';
import AlbumThumbnail from '../common/AlbumThumbnail';
import CropModal from './CropModal';
import showToast from '../../utils/showToast';

export default function Album() {
  // Show update thumbnail modal state (store albumId like MediaControlsWithAlbums)
  const [showUpdateThumbnailModal, setShowUpdateThumbnailModal] = useState(null);
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState('Album');
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [editingTitle, setEditingTitle] = useState(false);
  const [editingDescription, setEditingDescription] = useState(false);
  const [orderedItems, setOrderedItems] = useState([]);
  const [showPixTab, setShowPixTab] = useState(true);
  const [error, setError] = useState(null);
  const titleInputRef = useRef(null);
  const descriptionInputRef = useRef(null);
  const navigate = useNavigate();
  const { albumId } = useParams();
  const { username, fullName } = useSelector((state) => state.auth);

  const [profileUsername, setProfileUsername] = useState(username || 'durgesh_tekale');
  const [fullNameState, setFullName] = useState(fullName || 'UI UX Designer');
  const [userProfile, setUserProfile] = useState({
    name: username || 'durgesh_tekale',
    title: fullName || 'UI UX Designer'
  });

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

  const fetchContent = async () => {
    if (!albumId || !username) {
      setError('Missing album ID or username');
      // toast.error('Missing album ID or username');
      showToast({
        title: 'Missing album ID or username',
        color: 'danger',
      })
      return;
    }

    try {
      const albumResponse = await pixAPI.getAlbumById(albumId);
      if (albumResponse.success) {
        setSelectedAlbum({
          id: albumResponse.data.id,
          title: albumResponse.data.title || 'Untitled Album',
          description: albumResponse.data.description || '',
          bannerImages: albumResponse.data.bannerImages || [],
        });
      } else {
        setError('Failed to load album details');
        showToast({
          title: 'Failed to load album details',
          color: 'danger',
        })
        return;
      }

      const contentResponse = await pixAPI.getAlbumContent(username, albumId);
      if (contentResponse.success) {
        const { data } = contentResponse;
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
        const contentItems = data.map(item => ({
        id: item.contentId,
        title: item.title || '',
        subText: item.caption || '',
        imageUrl: item.type === 'image' ? item.url : undefined,
        videoLink: item.type === 'video' ? item.url : undefined,
        thumbnail: item.type === 'video' ? getVideoThumbnail(item.url) : undefined,
        is_visible: item.is_visible,
        display_order: item.displayOrder,
        link_in_caption: item.link || '',
        clicks: '0 clicks',
        type: item.type,
        scheduled: item.scheduled || false,
        schedule_start: item.scheduleStart || null,
        schedule_end: item.scheduleEnd || null,
        allowallsubscribers: item.allowAllSubscribers || false,
        is_blur: item.is_blur,
        securityGroupIds: item.securityGroups || []
    }))
    .filter(item => {
        if (!item) return false;
        if (item.id == null) { 
            console.warn("Filtering out item with null ID:", item);
            return false;
        }
        if (!item.type) { 
            console.warn("Filtering out item with null type:", item);
            return false;
        }
        return true;
    });


        setOrderedItems(contentItems);
      } else {
        setError('Failed to load album content');
        showToast({
          title: 'Failed to load album content',
          color: 'danger',
        })
      }
    } catch (err) {
      console.error('Error fetching album:', err);
      setError('An unexpected error occurred while loading the album');
      showToast({
        title: 'An unexpected error occurred',
        color: 'danger',
      })
    }
  };

  useEffect(() => {
    fetchContent();
  }, [albumId, username]);


  const debouncedAlbum = useDebounce(selectedAlbum, 500);
  useEffect(() => {
    if (!debouncedAlbum || (!editingTitle && !editingDescription)) return;
    const updateMetadata = async () => {
      try {
        const response = await pixAPI.updateAlbumMetadata(debouncedAlbum.id, {
          title: debouncedAlbum.title,
          description: debouncedAlbum.description
        });
        if (response.success) {
          showToast({
            title: 'Album metadata updated successfully',
            color: 'success',
          })
        } else {
          console.error('Failed to update album metadata:', response.message);
          showToast({
            title: 'Failed to update album metadata',
            color: 'danger',
          })
        }
      } catch (err) {
        console.error('Error updating album metadata:', err);
        showToast({
          title: 'Error updating album metadata',
          color: 'danger',
        })
      }
    };
    updateMetadata();
  }, [debouncedAlbum, editingTitle, editingDescription]);

  const handleTitleChange = (e) => {
    setSelectedAlbum({ ...selectedAlbum, title: e.target.value });
    setEditingTitle(true);
  };

  const handleDescriptionChange = (e) => {
    setSelectedAlbum({ ...selectedAlbum, description: e.target.value });
    setEditingDescription(true);
  };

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

  // UpdateThumbnailModal component (copied from MediaControlsWithAlbums)
  const UpdateThumbnailModal = ({ onClose, onThumbnailUpdated, currentThumbnail, currentContentIds }) => {
    // ...existing code...

    const [showAlbumContent, setShowAlbumContent] = useState(false);
    const [selectedThumbnailIndex, setSelectedThumbnailIndex] = useState(0);
    const [draggedIndex, setDraggedIndex] = useState(null);
    const [thumbnailData, setThumbnailData] = useState([]);

    useEffect(() => {
      // ...existing code...

      const initialThumbnails = [];

      if (currentThumbnail && Array.isArray(currentThumbnail) &&
        currentContentIds && Array.isArray(currentContentIds)) {

        const maxLength = Math.max(
          currentThumbnail.length,
          currentContentIds.length
        );

        for (let i = 0; i < maxLength; i++) {
          initialThumbnails.push({
            libraryId: i < currentContentIds.length ? currentContentIds[i] : null,
            url: i < currentThumbnail.length ? currentThumbnail[i] : '',
            position: i + 1
          });
        }
      } else if (currentThumbnail && Array.isArray(currentThumbnail)) {
        for (let i = 0; i < currentThumbnail.length; i++) {
          initialThumbnails.push({
            libraryId: null,
            url: currentThumbnail[i],
            position: i + 1
          });
        }
      }

      // ...existing code...
      setThumbnailData(initialThumbnails);
    }, [currentThumbnail, currentContentIds]);

    const handleDragStart = (index) => {
      setDraggedIndex(index);
    };

    const handleDragOver = (e, index) => {
      e.preventDefault();
    };

    const handleDrop = (e, index) => {
      e.preventDefault();
      if (draggedIndex === null || draggedIndex === index) return;
      swapThumbnails(draggedIndex, index);
      setDraggedIndex(null);
    };

    const [touchStartIndex, setTouchStartIndex] = useState(null);
    const [touchOverIndex, setTouchOverIndex] = useState(null);

    const handleTouchStart = (index) => {
      setTouchStartIndex(index);
    };

    const handleTouchMove = (e) => {
      const touch = e.touches[0];
      const elements = document.elementsFromPoint(touch.clientX, touch.clientY);
      const thumbEls = elements.filter(el => el.dataset && el.dataset.thumbIndex !== undefined);
      if (thumbEls.length > 0) {
        const overIdx = parseInt(thumbEls[0].dataset.thumbIndex, 10);
        if (!isNaN(overIdx)) setTouchOverIndex(overIdx);
      }
    };

    const handleTouchEnd = () => {
      if (
        touchStartIndex !== null &&
        touchOverIndex !== null &&
        touchStartIndex !== touchOverIndex
      ) {
        swapThumbnails(touchStartIndex, touchOverIndex);
      }
      setTouchStartIndex(null);
      setTouchOverIndex(null);
    };

    const swapThumbnails = (fromIdx, toIdx) => {
      const newData = [...thumbnailData];
      const temp = newData[toIdx];
      newData[toIdx] = newData[fromIdx];
      newData[fromIdx] = temp;
      for (let i = 0; i < newData.length; i++) {
        newData[i].position = i + 1;
      }
      setThumbnailData(newData);
    };

    const handleThumbnailUpdate = (imageData, index) => {
      const newThumbnailData = [...thumbnailData];

      while (newThumbnailData.length < 3) {
        newThumbnailData.push({
          libraryId: null,
          url: '',
          position: newThumbnailData.length + 1
        });
      }

      const { id: libraryId, src: url } = imageData;
      newThumbnailData[index] = {
        libraryId: libraryId,
        url: url,
        position: index + 1
      };
      setThumbnailData(newThumbnailData);
      // ...existing code...
    };

    const AlbumContent = ({ onClose, albumId, username, fetchContent, onImageSelect, thumbnailIndex, currentImage, onCancel }) => {
      const [albumContent, setAlbumContent] = useState([]);
      const [loading, setLoading] = useState(true);
      const [selectedImage, setSelectedImage] = useState(null);
      const [showCropModal, setShowCropModal] = useState(false);

      const showToast = ({ title, description, color, shouldShowTimeoutProgress = false, timeout = 3000 }) => {
        if (color === 'success') {
          // toast.success(`${title}: ${description}`);
          showToast({
            title: `${title}: ${description}`,
            color: 'success',
          })
        } else if (color === 'danger') {
          // toast.error(`${title}: ${description}`);
          showToast({
            title: `${title}: ${description}`,
            color: 'danger',
          })
        } else if (color === 'warning') {
          // toast(`${title}: ${description}`, {
          //   icon: '⚠️',
          // });
          showToast({
            title: `${title}: ${description}`,
            color: 'warning',
          })
        } else {
          // toast(`${title}: ${description}`);
          showToast({
            title: `${title}: ${description}`,
          })
        }
      };

      useEffect(() => {
        const getAlbumContent = async () => {
          setLoading(true);
          try {
            const response = await pixAPI.getAlbumContent(username, albumId);
            console.log("Album content response in album content:", response);
            if (response.success) {
              setAlbumContent(response.data.map(item => ({
                id: item.libraryId,
                src: item.url,
                type: item.type,
                title: item.title || 'Album image'
              })));
              if (currentImage) {
                const matchingImage = response.data.find(item => item.url === currentImage);
                if (matchingImage) {
                  setSelectedImage(matchingImage.contentId);
                }
              }
            } else {
              showToast({ title: 'Error', description: 'Failed to fetch album content', color: 'danger' });
            }
          } catch (error) {
            showToast({ title: 'Error', description: 'Error loading album content', color: 'danger' });
          } finally {
            setLoading(false);
          }
        };
        getAlbumContent();
      }, [albumId, username, currentImage]);

      // Set the selected image
      const handleImageSelect = (imageId) => {
        if (imageId === "none") {
          setSelectedImage("none");
          setShowCropModal(false);
        } else {
          setSelectedImage(imageId);
          setShowCropModal(true);
        }
      };

      // Crop modal is just for viewing, does not change anything
      const handleCropComplete = async (blob) => {
        setShowCropModal(false);
        if (blob) {
          console.log("Cropped image blob:", blob);
          const response = await pixAPI.uploadBannerImage(showUpdateThumbnailModal, blob);
          console.log("Crop response:", response);
          if (response.success && response.data && response.data.libraryId && response.data.url) {
            // Set the new thumbnail at the current position (thumbnailIndex)
            const banners = [{
              libraryId: response.data.libraryId,
              position: thumbnailIndex + 1 // 1-based index
            }];
            // Call setAlbumBanner to update the album's thumbnail at this position
            const setBannerResp = await pixAPI.setAlbumBanner(showUpdateThumbnailModal, banners);
            console.log("Set album banner response:", setBannerResp);
            if (setBannerResp.success) {
              showToast({ title: 'Success', description: 'Thumbnail updated successfully', color: 'success' });
              // Optionally, refresh content or update UI here
              if (typeof fetchContent === 'function') {
                await fetchContent();
              }
            } else {
              showToast({ title: 'Error', description: 'Failed to set album banner: ' + (setBannerResp.message || 'Unknown error'), color: 'danger' });
            }
          } else {
            showToast({ title: 'Error', description: 'Failed to upload cropped image', color: 'danger' });
          }
        }
      };

      const handleProceed = () => {
        if (selectedImage === "none") {
          onImageSelect({ id: null, src: null, isNoThumbnail: true });
          return;
        }
        if (!selectedImage) {
          showToast({
            title: 'Warning',
            description: 'Please select an image first',
            color: 'warning',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
          return;
        }
        // If crop modal is open, just close it (no-op for parent)
        if (showCropModal) return;
        // Just pass the selected image as is
        const selectedImg = albumContent.find(img => img.id === selectedImage);
        if (selectedImg && onImageSelect) {
          onImageSelect(selectedImg);
        } else {
          showToast({ title: 'Error', description: "Error selecting image", color: 'danger' });
        }
      };

      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-0">
          <div className="bg-white rounded-lg w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-4xl max-h-[90vh] sm:max-h-[85vh] md:max-h-[80vh] lg:max-h-[75vh] xl:max-h-[70vh] shadow-xl flex flex-col overflow-hidden m-0">
            <div className="flex items-center justify-between border-b border-gray-200 py-4 px-3 relative">
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
                <ChevronLeft />
              </button>
              <h2 className="p-0 absolute left-1/2 transform -translate-x-1/2 text-lg">
                Select Thumbnail {thumbnailIndex + 1} Image
              </h2>
              <div className="flex items-center gap-4">
                <button onClick={() => onCancel && onCancel()} className="text-black bg-[#F4F4F8] border border-[#D4D4D8] rounded-[14px] px-4 py-2">Cancel</button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 scrollbar-default scrollbar-thumb-rounded scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              {loading ? (
                <div className="flex items-center justify-center h-40">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                </div>
              ) : albumContent.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <Image size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600 font-medium mb-2">No images in this album</p>
                  <p className="text-sm text-gray-500">Add images to the album first</p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 max-h-[60vh]">
                  {albumContent.map(image =>
                    image.type === "image" && (
                      <div
                        key={image.id}
                        className={`group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 cursor-pointer transition-all shadow-md hover:shadow-lg ${selectedImage === image.id ? 'border-[#605BFF]' : 'border-transparent hover:border-[#605BFF]'} `}
                        onClick={() => handleImageSelect(image.id)}
                      >
                        {currentImage === image.src && !selectedImage && (
                          <div className="absolute top-0 left-0 right-0 bg-green-600 bg-opacity-75 text-white text-xs font-bold py-1 text-center">
                            Current Thumbnail
                          </div>
                        )}
                        <img
                          src={image.src}
                          alt={image.title}
                          className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                        />
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-200">
              <button
                onClick={handleProceed}
                disabled={selectedImage === null && selectedImage !== "none"}
                className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {selectedImage === "none" ? "Set No Thumbnail" : `Set as Thumbnail ${thumbnailIndex + 1}`}
              </button>
            </div>
            {/* Crop Modal integration (view only, does not change parent image) */}
            {showCropModal && selectedImage && (
              <CropModal
                imageSrc={(() => {
                  const img = albumContent.find(img => img.id === selectedImage);
                  return img ? img.url || img.src : '';
                })()}
                aspectRatio={thumbnailIndex === 0 ? 2 / 3 : 3 / 2}
                cropShape={thumbnailIndex === 0 ? 'vertical' : 'horizontal'}
                onClose={() => setShowCropModal(false)}
                onCropComplete={handleCropComplete}
              />
            )}
          </div>
        </div>
      );
    };

    // Update on close instead of button
    const handleUpdateOnClose = async () => {
      if (!showUpdateThumbnailModal) {
        onClose();
        return;
      }
      if (!thumbnailData || thumbnailData.length === 0) {
        onClose();
        return;
      }
      if (thumbnailData.length > 3) {
        // toast.error("Too many thumbnails. Maximum allowed is 3.");
        showToast({
          title: "Too many thumbnails. Maximum allowed is 3.",
          color: 'danger',
        })
        onClose();
        return;
      }
      const validBanners = thumbnailData
        .filter(item => item && item.libraryId && item.position >= 1 && item.position <= 3)
        .map(({ libraryId, position }) => ({ libraryId, position }));
      if (validBanners.length === 0) {
        onClose();
        return;
      }
      const sortedBanners = validBanners.map(banner => {
        const originalItem = thumbnailData.find(item => item.libraryId === banner.libraryId);
        return {
          ...banner,
          position: originalItem ? originalItem.position : banner.position
        };
      });
      sortedBanners.sort((a, b) => a.position - b.position);
      sortedBanners.forEach((banner, index) => {
        banner.position = index + 1;
      });
      try {
        const response = await pixAPI.setAlbumBanner(showUpdateThumbnailModal, sortedBanners);
        if (response.success) {
          const updatedThumbnailUrls = thumbnailData
            .filter(item => item && item.libraryId && item.url && item.url.trim() !== '')
            .map(item => item.url);
          if (typeof onThumbnailUpdated === 'function') {
            onThumbnailUpdated(updatedThumbnailUrls);
          }
          // toast.success('Album thumbnails updated successfully');
          showToast({
            title: 'Album thumbnails updated successfully',
            color: 'success',
          })
          if (typeof fetchContent === 'function') {
            await fetchContent();
          }
        } else {
          // toast.error(`Failed to update thumbnails: ${response.message || 'Unknown error'}`);
          showToast({
            title: `Failed to update thumbnails: ${response.message || 'Unknown error'}`,
            color: 'danger',
          })
        }
      } catch (error) {
        // toast.error(`Error updating thumbnails: ${error.message || 'Unknown error'}`);
        showToast({
          title: `Error updating thumbnails: ${error.message || 'Unknown error'}`,
          color: 'danger',
        })
      }
      onClose();
    };

    return (
      <div className="fixed inset-0 h-screen bg-black bg-opacity-50 flex items-center justify-center z-[100]" style={{ margin: 0, padding: 0 }}>
        <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-6 max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-3xl w-11/12 sm:w-4/5 mx-0 sm:mx-0 shadow-2xl flex flex-col justify-center items-center gap-2 sm:gap-3 md:gap-4">
          <div className="flex items-center justify-between w-full mb-3 sm:mb-4 md:mb-5">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">Update Album Thumbnail</h2>
            <button onClick={handleUpdateOnClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0" style={{ outline: 'none' }}>
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
          <div className='w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-96 h-48 sm:h-56 md:h-64'>
            <div className='w-full h-full flex flex-row justify-center items-center gap-1'>
              <div
                className='w-1/2 h-full'
                draggable
                onDragStart={() => handleDragStart(0)}
                onDragOver={e => handleDragOver(e, 0)}
                onDrop={e => handleDrop(e, 0)}
                data-thumb-index={0}
                onTouchStart={() => handleTouchStart(0)}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                style={{ opacity: draggedIndex === 0 || touchStartIndex === 0 ? 0.5 : 1, cursor: 'grab' }}
              >
                {thumbnailData[0]?.url ? (
                  <img
                    src={thumbnailData[0].url}
                    alt=""
                    className='w-full h-full object-cover rounded-lg cursor-pointer'
                    onClick={() => {
                      setSelectedThumbnailIndex(0);
                      setShowAlbumContent(true);
                    }}
                  />
                ) : (
                  <div
                    className='w-full h-full bg-gray-100 flex items-center justify-center rounded-lg cursor-pointer hover:bg-gray-200 transition-colors'
                    onClick={() => {
                      setSelectedThumbnailIndex(0);
                      setShowAlbumContent(true);
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <Plus size={24} className="text-gray-400 mb-1" />
                      <p className="text-xs text-gray-500">Thumbnail 1</p>
                    </div>
                  </div>
                )}
              </div>

              <div className='flex flex-col w-1/2 h-full gap-1'>
                <div
                  className='w-full h-1/2'
                  draggable
                  onDragStart={() => handleDragStart(1)}
                  onDragOver={e => handleDragOver(e, 1)}
                  onDrop={e => handleDrop(e, 1)}
                  data-thumb-index={1}
                  onTouchStart={() => handleTouchStart(1)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  style={{ opacity: draggedIndex === 1 || touchStartIndex === 1 ? 0.5 : 1, cursor: 'grab' }}
                >
                  {thumbnailData[1]?.url ? (
                    <img
                      src={thumbnailData[1].url}
                      alt=""
                      className='w-full h-full object-cover rounded-lg cursor-pointer'
                      onClick={() => {
                        setSelectedThumbnailIndex(1);
                        setShowAlbumContent(true);
                      }}
                    />
                  ) : (
                    <div
                      className='w-full h-full bg-gray-100 flex items-center justify-center rounded-lg cursor-pointer hover:bg-gray-200 transition-colors'
                      onClick={() => {
                        setSelectedThumbnailIndex(1);
                        setShowAlbumContent(true);
                      }}
                    >
                      <div className="flex flex-col items-center">
                        <Plus size={18} className="text-gray-400 mb-1" />
                        <p className="text-xs text-gray-500">Thumbnail 2</p>
                      </div>
                    </div>
                  )}
                </div>
                <div
                  className='w-full h-1/2'
                  draggable
                  onDragStart={() => handleDragStart(2)}
                  onDragOver={e => handleDragOver(e, 2)}
                  onDrop={e => handleDrop(e, 2)}
                  data-thumb-index={2}
                  onTouchStart={() => handleTouchStart(2)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  style={{ opacity: draggedIndex === 2 || touchStartIndex === 2 ? 0.5 : 1, cursor: 'grab' }}
                >
                  {thumbnailData[2]?.url ? (
                    <img
                      src={thumbnailData[2].url}
                      alt=""
                      className='w-full h-full object-cover rounded-lg cursor-pointer'
                      onClick={() => {
                        setSelectedThumbnailIndex(2);
                        setShowAlbumContent(true);
                      }}
                    />
                  ) : (
                    <div
                      className='w-full h-full bg-gray-100 flex items-center justify-center rounded-lg cursor-pointer hover:bg-gray-200 transition-colors'
                      onClick={() => {
                        setSelectedThumbnailIndex(2);
                        setShowAlbumContent(true);
                      }}
                    >
                      <div className="flex flex-col items-center">
                        <Plus size={18} className="text-gray-400 mb-1" />
                        <p className="text-xs text-gray-500">Thumbnail 3</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="text-xs text-gray-600 text-center mb-2 sm:mb-3 md:mb-4 px-2">
            Click on any thumbnail above to change it
          </div>
          {showAlbumContent && (
            <AlbumContent
              onClose={() => setShowAlbumContent(false)}
              albumId={showUpdateThumbnailModal}
              username={username}
              fetchContent={fetchContent}
              thumbnailIndex={selectedThumbnailIndex}
              currentImage={thumbnailData[selectedThumbnailIndex]?.url}
              onCancel={() => setShowAlbumContent(false)}
              onImageSelect={(imageData) => {
                handleThumbnailUpdate(imageData, selectedThumbnailIndex);
                setShowAlbumContent(false);
                // toast.success('Thumbnail image updated successfully');
                showToast({
                  title: "Thumbnail image updated successfully",
                  color: 'success',
                })
              }}
            />
          )}
        </div>
      </div>
    );
  };

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-[rgb(250,250,250)]">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-600">Error</h2>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => navigate('/Pix')}
            className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ChevronLeft size={20} />
            Back to Pix
          </button>
        </div>
      </div>
    );
  }

  if (!selectedAlbum) {
    return (
      <div className="flex h-screen items-center justify-center bg-[rgb(250,250,250)]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-600">Loading album...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[rgb(250,250,250)] overflow-hidden">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />
      <div className="flex-1 flex flex-col overflow-hidden bg-[rgb(250,250,250)]">
        <Header
          title={`Album - ${selectedAlbum.title}`}
          showMobilePreview={showMobilePreview}
          setShowMobilePreview={handleMobilePreviewToggle}
        />
        <div className="flex flex-1 overflow-hidden flex-col md:flex-row bg-[rgb(250,250,250)]">
          <div className="flex-1 overflow-y-auto border-r border-gray-200 bg-[rgb(250,250,250)] scrollbar-hide">
            <div className="p-4 pb-20">
              <button
                onClick={() => navigate('/Pix')}
                className="flex items-center gap-2 px-4 py-2 mb-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <ChevronLeft size={20} />
                Back to Pix
              </button>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                      <FolderPlus className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 p-0">Album - {selectedAlbum.title}</h2>
                  </div>
                  <div className="text-gray-600">
                    <span className="font-semibold">{orderedItems.length}</span> PIX
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="relative group w-full max-w-[18rem] min-w-0">
                    <div className="w-full max-w-[18rem] min-w-1 h-48 rounded-2xl overflow-hidden relative flex items-center justify-center bg-gray-100">
                      <AlbumThumbnail
                        bannerUrls={selectedAlbum.bannerImages?.map(item2 => item2.url) || []}
                        className="w-full h-full"
                        imageClassName="rounded-2xl"
                        showPlaceholder={true}
                        placeholderClassName="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300"
                        alt={selectedAlbum.title || 'Album thumbnail'}
                      />
                      <div className="absolute inset-1 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black bg-opacity-30 rounded-2xl">
                        <button
                          onClick={() => setShowUpdateThumbnailModal(selectedAlbum.id)}
                          className="bg-white p-2 sm:p-3 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                        >
                          <Edit2 className="w-5 h-5 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    {/* ...existing code... */}

                    {editingTitle ? (
                      <input
                        ref={titleInputRef}
                        value={selectedAlbum.title}
                        onChange={handleTitleChange}
                        onBlur={() => setEditingTitle(false)}
                        className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0 truncate max-w-[100px] md:max-w-[270px]"
                        autoFocus
                      />
                    ) : (
                      <h3
                        className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 truncate max-w-[100px] md:max-w-[270px] p-0"
                        onClick={() => setEditingTitle(true)}
                        style={{ cursor: 'pointer' }}
                      >{selectedAlbum.title}</h3>
                    )}
                    {editingDescription ? (
                      <input
                        ref={descriptionInputRef}
                        value={selectedAlbum.description}
                        onChange={handleDescriptionChange}
                        onBlur={() => setEditingDescription(false)}
                        className="text-gray-500 mb-6 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0"
                        autoFocus
                      />
                    ) : (
                      <span
                        className="text-gray-500 mb-6 truncate max-w-[100px] md:max-w-[270px]"
                        onClick={() => setEditingDescription(true)}
                        style={{ cursor: 'pointer' }}
                      >{selectedAlbum.description}</span>
                    )}
                  </div>
                </div>
              </div>
              <MediaControlsWithAlbums
                fetchContent={fetchContent}
                orderedItems={orderedItems}
                setOrderedItems={setOrderedItems}
                showPixTab={showPixTab}
                setShowPixTab={setShowPixTab}
                isAlbumView={true}
                albumId={albumId}
                username={username}
                navigate={navigate}
              />

              {/* Update Album Thumbnail Modal */}
              {showUpdateThumbnailModal && (
                <UpdateThumbnailModal
                  onClose={() => setShowUpdateThumbnailModal(null)}
                  onThumbnailUpdated={(thumbnailUrls) => {
                    setSelectedAlbum(prev => ({
                      ...prev,
                      bannerImages: thumbnailUrls.map((url, idx) => ({
                        url,
                        libraryId: null,
                        position: idx + 1
                      }))
                    }));
                    setShowUpdateThumbnailModal(null);
                    fetchContent();
                  }}
                  currentThumbnail={selectedAlbum.bannerImages?.map(img => img.url) || []}
                  currentContentIds={selectedAlbum.bannerImages?.map(img => img.libraryId) || []}
                />
              )}
            </div>
          </div>
          {/* Desktop/Laptop MobilePreview - Always visible on xl screens and above */}
          <div className="hidden xl:flex xl:w-1/4 xl:items-center xl:justify-center">
            <MobilePreview
              profileUsername={profileUsername}
              fullName={fullNameState}
              socialIcons={socialIcons}
              getIconImage={getIconImage}
              albums={[selectedAlbum]}
              orderedItems={orderedItems}
              currentTab={'Album'}
              showPixTab={showPixTab}
              userProfile={userProfile}
            />
          </div>
        </div>

        {/* Overlay Sidebar Preview - Triggered by Eye button on screens below xl */}
        {showMobilePreview && (
          <div className="fixed inset-0 z-50 xl:hidden">
            {/* Backdrop */}
            <div
              className={`absolute inset-0 bg-black transition-opacity duration-500 ease-in-out ${isAnimating ? 'bg-opacity-50' : 'bg-opacity-0'
                }`}
              onClick={() => handleMobilePreviewToggle(false)}
            />

            {/* Sidebar Overlay - Responsive width: 11/12 for small screens, 5/6 for md+ */}
            <div
              className={`absolute top-0 right-0 h-full w-full bg-white shadow-2xl transform transition-transform duration-500 ease-in-out flex flex-col ${isAnimating ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
              <div className="flex items-center justify-between p-4 border-b bg-gray-50 flex-shrink-0">
                <button
                  onClick={() => handleMobilePreviewToggle(false)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h3 className="text-lg font-semibold text-gray-900">Album Editor</h3>
                <div className="relative">
                  <button
                    onClick={() => setShowShareModal(prev => !prev)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <img src="/assets/Share.svg" alt="Share" className="w-5 h-5" />
                  </button>
                  {showShareModal && (
                    <div className="absolute right-0 top-12 mt-2 z-50">
                      {/* You can use SocialAddressCard or any share modal here */}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex-1 overflow-y-auto bg-[rgb(250,250,250)] flex items-center justify-center">
                <div className="w-full flex justify-center mt-16">
                  <MobilePreview
                    profileUsername={profileUsername}
                    fullName={fullNameState}
                    socialIcons={socialIcons}
                    getIconImage={getIconImage}
                    albums={[selectedAlbum]}
                    orderedItems={orderedItems}
                    currentTab={currentTab}
                    showPixTab={showPixTab}
                    userProfile={userProfile}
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