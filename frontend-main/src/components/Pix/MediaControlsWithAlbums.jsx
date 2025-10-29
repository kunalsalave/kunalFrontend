import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, Image, Video, FolderPlus, Edit2, Trash2, Calendar, PlayCircle, X, Upload, Minimize2, Eye, EyeOff, ChevronDown, CheckCircle, ChevronLeft } from 'lucide-react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { toast } from 'react-hot-toast';
// import SecurityGroups from '../CollectionsArea/SecurityGroups';
import ScheduleComponent from '../CollectionsArea/pixScheduleComponent';
import { pixAPI } from '../../services/pix';
import useDebounce from '../../hooks/useDebounce';
import { LayoutIcon, CalendarIcon, SecurityIcon, AnalyticsIcon } from '../Editor/Content/FooterIcons';
import { Switch } from '@heroui/switch';
import { current } from '@reduxjs/toolkit';
import PixIcons from './PixIcons';
// import { image, link } from '@heroui/theme';
import AlbumThumbnail from '../common/AlbumThumbnail';
// ...existing imports...
import CropModal from './CropModal';
import SecurityGroupsComp from '../CollectionsArea/SecurityGroupsComp';
import UpgradeToPro from '../common/UpgradeToPro';
import { Input, Checkbox } from '@heroui/react';
// import showToast from '../../utils/showToast';
import showToast from "../../utils/toast";
import { useSelector, useDispatch } from "react-redux";
import { setPageSettings, fetchClientStorage } from '../../redux/actions/authActions';
import ProBadge from '../common/ProBadge';
import { editorApi } from '../../services/editor';
import { Button } from '@heroui/react';

const MAX_TITLE_LENGTH = 60;
const MAX_CAPTION_LENGTH = 250;

const MediaControlsWithAlbums = ({ orderedItems, setOrderedItems, isAlbumView = false, onTotalPixChange, albumId, username, fetchContent, hasMore, scrollContainerRef, activeCollectionId, setActiveCollectionId }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { userSettings, pageSettings, usedStorage, totalStorage } = useSelector((state) => state.auth);
  const pixPermissions = userSettings.navbar.pix;
  const [upgradeDescription, setUpgradeDescription] = useState("Upgrade to Pro to start adding images, creating albums, and showcasing your visual content. Enhance your profile with high-quality media and build a stunning gallery for your audience.");
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [showLibrary, setShowLibrary] = useState(false);
  const [libraryImages, setLibraryImages] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showVideoLinkInput, setShowVideoLinkInput] = useState(false);
  const [showUpdateThumbnailModal, setShowUpdateThumbnailModal] = useState(null);
  const [openSecurityGroupIndex, setOpenSecurityGroupIndex] = useState(null);
  const [openCalendarIndex, setOpenCalendarIndex] = useState(null);
  const [thumbnailAspectRatio, setThumbnailAspectRatio] = useState('16:9');
  const itemRefs = useRef({}); // Store references to pix items for scrolling
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const toPreviewLink = (driveUrl) => {
    const match = driveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
    return null;
  };


  // Fetch library images
  useEffect(() => {
    const fetchLibrary = async () => {
      const response = await pixAPI.getLibrary();
      if (response.success) {
        setLibraryImages(
          response.data
            .filter((item) => item.type === "image")
            .map((item) => ({
              id: item.libraryId,
              src: item.url,
            }))
        );
      } else {
        showToast({ title: 'Error', description: 'Failed to fetch media library', color: 'danger' });
      }
    };
    fetchLibrary();
  }, []);

  // Update total Pix count
  console.log("ordered items", orderedItems);
  // useEffect(() => {
  //   const totalPix = orderedItems.filter(item => item.type === 'image' || item.type === 'video').length;
  //   if (onTotalPixChange) {
  //     onTotalPixChange(totalPix);
  //   }
  // }, [orderedItems, onTotalPixChange]);

  const handleShowPixTabToggle = async () => {
    if (!userSettings || pageSettings === null) {
      showToast({ title: "Info", description: "Settings are still loading, please wait.", color: "primary" });
      return;
    }

    const currentValue = pageSettings.showPixtab;
    const canUsePix = userSettings.navbar?.pix;

    // Check if user is trying to turn the tab ON, but their plan doesn't allow it.
    if (!currentValue && !canUsePix) {
      setShowUpgradeModal(true);
      return; // Block the action
    }

    // If the check passes, optimistically update UI and call the backend
    const newSettings = { ...pageSettings, showPixtab: !currentValue };
    dispatch(setPageSettings(newSettings)); // Optimistic UI update

    try {
      const response = await editorApi.updateWebPage({ page_settings: newSettings });
      if (response.success) {
        showToast({
          title: "Success",
          description: `Pix Tab ${!currentValue ? 'enabled' : 'disabled'}`,
          color: "success"
        });
      } else {
        dispatch(setPageSettings(pageSettings)); // Revert on failure
        showToast({ title: "Error", description: response.message || "Failed to update setting.", color: "danger" });
      }
    } catch (err) {
      dispatch(setPageSettings(pageSettings)); // Revert on error
      showToast({ title: "Error", description: err.message || "An error occurred.", color: "danger" });
    }
  };

  // Handle scroll to pix item based on navigation state
  useEffect(() => {
    // Only trigger if we have specific navigation state from security groups
    if (location.state?.scrollToComponent &&
      location.state?.componentData &&
      location.state?.fromSecurityGroups &&
      orderedItems.length > 0) {

      const componentData = location.state.componentData;
      const componentType = location.state.componentType;

      console.log("Attempting to scroll to pix item from security groups:", componentData);

      // Clear the navigation state immediately to prevent re-triggering
      if (window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }

      // Give some time for items to render and refs to be set
      const scrollTimeout = setTimeout(() => {
        let targetItem = null;

        // Try to find the pix item by different matching criteria
        if (componentData.id) {
          // First try: exact id match
          targetItem = orderedItems.find(item => item.id === componentData.id);
        }

        if (!targetItem && componentData.data?.id) {
          // Second try: match by data.id
          targetItem = orderedItems.find(item => item.id === componentData.data.id);
        }

        if (!targetItem && componentData.data) {
          // Third try: match by content properties
          targetItem = orderedItems.find(item => {
            // For pix_image, pix_album, pix_video
            if (componentType === "pix_image" && item.type === "image") {
              return (componentData.data.title && item.title === componentData.data.title) ||
                (componentData.data.url && item.url === componentData.data.url);
            }
            if (componentType === "pix_album" && item.type === "album") {
              return (componentData.data.title && item.title === componentData.data.title) ||
                (componentData.data.description && item.description === componentData.data.description);
            }
            if (componentType === "pix_video" && item.type === "video") {
              return (componentData.data.title && item.title === componentData.data.title) ||
                (componentData.data.caption && item.caption === componentData.data.caption);
            }
            return false;
          });
        }

        if (!targetItem && componentType) {
          // Fourth try: match by type and basic properties
          const targetType = componentType.replace('pix_', ''); // Remove pix_ prefix
          targetItem = orderedItems.find(item => {
            if (item.type === targetType) {
              // Match by URL/filename for images and videos
              if (componentData.data?.url && item.url) {
                return componentData.data.url.includes(item.url) || item.url.includes(componentData.data.url);
              }
              if (componentData.mediaUrl && item.url) {
                return componentData.mediaUrl.includes(item.url) || item.url.includes(componentData.mediaUrl);
              }
            }
            return false;
          });
        }

        if (targetItem) {
          console.log("Found target pix item:", targetItem);

          // Get the item element reference
          const itemElement = itemRefs.current[`${targetItem.type}-${targetItem.id}`];

          if (itemElement && scrollContainerRef?.current) {
            console.log("Scrolling to pix item element");

            // Scroll within the scroll container
            const container = scrollContainerRef.current;
            const containerRect = container.getBoundingClientRect();
            const elementRect = itemElement.getBoundingClientRect();

            // Calculate scroll position to center the element
            const scrollTop = container.scrollTop + elementRect.top - containerRect.top - (containerRect.height / 2) + (elementRect.height / 2);

            container.scrollTo({
              top: Math.max(0, scrollTop),
              behavior: 'smooth'
            });

            // Add a highlight effect
            itemElement.style.transition = 'all 0.3s ease';
            itemElement.style.boxShadow = '0 0 20px rgba(96, 91, 255, 0.5)';
            itemElement.style.transform = 'scale(1.02)';

            // Remove highlight after 2 seconds
            setTimeout(() => {
              itemElement.style.boxShadow = '';
              itemElement.style.transform = '';
            }, 2000);

            showToast({
              title: "Pix Item Located",
              description: `Scrolled to ${targetItem.type} item`,
              color: "success",
            });
          } else {
            console.log("Pix item element reference not found");
          }
        } else {
          console.log("Target pix item not found in orderedItems");
          showToast({
            title: "Pix Item Not Found",
            description: "The pix item you're looking for might not be loaded yet or may not exist.",
            color: "warning",
          });
        }
      }, 1000); // Wait 1 second for items to fully render

      return () => clearTimeout(scrollTimeout);
    }
  }, [location.state?.scrollToComponent, location.state?.fromSecurityGroups, orderedItems.length, scrollContainerRef]);


  const ImageLibrary = ({ isOpen, onClose, onSelectImages, libraryImages, setLibraryImages, isSingleSelect = false, onCloseLibrary }) => {
    const [selectedImages, setSelectedImages] = useState([]);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    // const handleImageSelect = async() => {
    //   // if (isSingleSelect) {
    //   //   setSelectedImages([imageSrc]);
    //   // } else {
    //   //   setSelectedImages(prev => prev.includes(imageSrc) ? prev.filter(src => src !== imageSrc) : [...prev, imageSrc]);
    //   // }
    //   if (selectedImages.length === 0) return;
    //   for (const imageId of selectedImages) {
    //     const response = await pixAPI.uploadFromLibrary(imageId);
    //     console.log(response);
    //     if (response.success) {
    //       setLibraryImages(prev => prev.filter(img => img.id !== imageId));
    //       toast.success('Image added from library successfully');
    //     } else {
    //       toast.error('Failed to delete image');
    //     }
    //   }
    //   setSelectedImages([]);
    //   fetchContent();
    // };

    const handleDeleteImages = async () => {
      if (selectedImages.length === 0) return;
      for (const imageId of selectedImages) {
        const response = await pixAPI.deleteMedia(imageId);
        console.log("delete library response", response);
        if (response.success) {
          setLibraryImages(prev => prev.filter(img => img.id !== imageId));
          dispatch(fetchClientStorage());
          showToast({ title: 'Success', description: 'Image deleted successfully', color: 'success' });
        } else {
          showToast({ title: 'Error', description: 'Failed to delete image', color: 'danger' });
        }
      }
      setSelectedImages([]);
      fetchContent();
    };
    const handleProceed = async () => {
      if (selectedImages.length === 0) return;

      const imagesToUpload = libraryImages.filter(libImg => selectedImages.includes(libImg.id));
      const newUploadItems = imagesToUpload.map(img => ({
        id: `lib-${img.id}-${Math.random()}`,
        name: `Library Image`, // Simplified name for the modal
        progress: 0,
        status: 'queued',
        error: null,
        libraryId: img.id
      }));

      setUploadingFiles(prev => [...prev, ...newUploadItems]);
      onCloseLibrary();
      onClose();

      for (const item of newUploadItems) {
        try {
          setUploadingFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'uploading', progress: 50 } : f));

          const response = await pixAPI.uploadFromLibrary(item.libraryId, albumId || null);

          if (response.success) {
            setUploadingFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'success', progress: 100 } : f));
            dispatch(fetchClientStorage());
          } else {
            throw new Error(response.message || 'Failed to add from library');
          }
        } catch (error) {
          setUploadingFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'failed', error: error.message, progress: 100 } : f));

        }
      }

      await fetchContent();

      setTimeout(() => {
        setUploadingFiles([]);

        const successCount = results.filter(res => res.status === 'fulfilled').length;
        const totalCount = results.length;

        showToast({
          title: "Upload Complete",
          description: `${successCount} of ${totalCount} files uploaded successfully.`,
          color: successCount === totalCount ? "success" : (successCount > 0 ? "warning" : "danger"),
        });
      }, 2000);
    };
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-0">
        <div className="bg-white rounded-lg w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-4xl max-h-[90vh] sm:max-h-[85vh] md:max-h-[80vh] lg:max-h-[75vh] xl:max-h-[70vh] shadow-xl flex flex-col overflow-hidden m-0">
          <div className="flex items-center justify-between border-b border-gray-200 py-4 px-3">
            <button onClick={onCloseLibrary} className="text-gray-400 hover:text-gray-600 p-1">
              <ChevronLeft />
            </button>
            <h2 className=" p-0 absolute left-1/2 transform -translate-x-1/2 text-lg">My Library</h2>
            <div className="flex items-center gap-1">
              {selectedImages.length > 0 && (
                <button onClick={handleDeleteImages} className="p-2 hover:bg-gray-100 rounded-lg">
                  <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.66536 7.33333V13.1667M6.33203 7.33333V13.1667M2.9987 4V13.8333C2.9987 14.7668 2.9987 15.2331 3.18035 15.5897C3.34014 15.9033 3.59493 16.1587 3.90853 16.3185C4.2647 16.5 4.73119 16.5 5.66279 16.5H10.3346C11.2662 16.5 11.732 16.5 12.0882 16.3185C12.4018 16.1587 12.6574 15.9033 12.8172 15.5897C12.9987 15.2335 12.9987 14.7675 12.9987 13.8359V4M2.9987 4H4.66536M2.9987 4H1.33203M4.66536 4H11.332M4.66536 4C4.66536 3.22343 4.66536 2.83534 4.79223 2.52905C4.96139 2.12067 5.28563 1.79602 5.69401 1.62687C6.0003 1.5 6.3888 1.5 7.16536 1.5H8.83203C9.6086 1.5 9.99688 1.5 10.3032 1.62687C10.7115 1.79602 11.0359 2.12067 11.2051 2.52905C11.3319 2.83534 11.332 3.22343 11.332 4M11.332 4H12.9987M12.9987 4H14.6654" stroke="#F31260" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
              <button onClick={onCloseLibrary} className="text-black bg-[#F4F4F8] border border-[#D4D4D8] rounded-[14px] px-4 py-2">Cancel</button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 scrollbar-default scrollbar-thumb-rounded scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {libraryImages.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <Upload size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600 font-medium mb-2">No images in your library</p>
                <p className="text-sm text-gray-500">Upload images to start building your collection</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 max-h-[60vh]">
                {libraryImages.map(image => (
                  <div
                    key={image.id}
                    className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-[#605BFF] cursor-pointer transition-all"
                    onClick={() => setSelectedImages(prev => prev.includes(image.id) ? prev.filter(id => id !== image.id) : [...prev, image.id])}
                  >
                    <img src={image.src} alt="Library image" className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform" />
                    <div className="absolute top-2 right-2">
                      <Checkbox
                        isSelected={selectedImages.includes(image.id)}
                        onValueChange={() => setSelectedImages(prev => prev.includes(image.id) ? prev.filter(id => id !== image.id) : [...prev, image.id])}
                        onClick={e => e.stopPropagation()}
                        classNames={{
                          base: "p-1",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={handleProceed}
              disabled={selectedImages.length === 0}
              className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Proceed ({selectedImages.length} selected)
            </button>
          </div>
        </div>
      </div>
    );
  };

  const UploadProgressModal = ({ items, onClose }) => {
    const [isMinimized, setIsMinimized] = useState(false);
    const toastShownRef = useRef(false);

    const successCount = items.filter(item => item.status === 'success').length;
    const totalCount = items.length;
    const allFinished = items.every(item => item.status === 'success' || item.status === 'failed');


    if (isMinimized) {
      return (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2 z-[100]">
          <span className="text-sm font-medium text-gray-900">
            {allFinished ? `Uploaded ${successCount}/${totalCount}` : `Uploading ${successCount}/${totalCount}...`}
          </span>
          <button onClick={() => setIsMinimized(false)} className="p-1 hover:bg-gray-100 rounded">
            <ChevronUp className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      );
    }

    return (
      <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 w-80 z-[100] flex flex-col max-h-[50vh]">
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          <h2 className="text-sm font-medium text-gray-900">
            {allFinished ? `Uploaded ${successCount}/${totalCount}` : `Uploading ${successCount}/${totalCount}...`}
          </h2>
          <div className="flex gap-2">
            {/* <button onClick={() => setIsMinimized(true)} className="p-1 hover:bg-gray-100 rounded">
              <Minimize2 className="w-4 h-4 text-gray-500" />
            </button> */}
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto pr-2 min-h-0 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
          {items.map(item => {
            const progress = item.progress || 0;
            const isComplete = item.status === 'success';
            const isFailed = item.status === 'failed';

            let statusIcon;
            if (isComplete) {
              statusIcon = (<div className="absolute inset-0 flex items-center justify-center bg-white rounded-full"><CheckCircle className="w-4 h-4 text-green-500" /></div>);
            } else if (isFailed) {
              statusIcon = (<div className="absolute inset-0 flex items-center justify-center bg-white rounded-full"><X className="w-4 h-4 text-red-500" /></div>);
            }

            return (
              <div key={item.id} className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-500 rounded-md flex items-center justify-center flex-shrink-0">
                  <Image className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-medium text-gray-900 truncate block" title={item.name}>{item.name}</span>
                  {isFailed && <span className="text-xs text-red-500 truncate block">{item.error || 'Upload failed'}</span>}
                </div>
                <div className="relative w-6 h-6 flex-shrink-0">
                  <svg className="w-6 h-6 transform -rotate-90" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="#e5e7eb" strokeWidth="2" />
                    <circle cx="12" cy="12" r="10" fill="none" stroke={isComplete ? "#10b981" : isFailed ? "#f31260" : "#17C964"} strokeWidth="2" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 10}`} strokeDashoffset={`${2 * Math.PI * 10 * (1 - progress / 100)}`} className="transition-stroke-dashoffset duration-300" />
                  </svg>
                  {statusIcon}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const UpdateThumbnailModal = ({ onClose, onThumbnailUpdated, currentThumbnail, currentContentIds }) => {
    const [showAlbumContent, setShowAlbumContent] = useState(false);
    const [selectedThumbnailIndex, setSelectedThumbnailIndex] = useState(0);
    // For drag-and-drop
    const [draggedIndex, setDraggedIndex] = useState(null);
    // Store both URLs and content IDs in a structured format
    const [thumbnailData, setThumbnailData] = useState([]);

    // Initialize with currentThumbnail and currentContentIds data
    useEffect(() => {
      console.log("Current thumbnail URLs received:", currentThumbnail);
      console.log("Current library IDs received:", currentContentIds);

      // Create a structured array with both contentId and url
      const initialThumbnails = [];

      // If we have both thumbnail URLs and content IDs, combine them
      if (currentThumbnail && Array.isArray(currentThumbnail) &&
        currentContentIds && Array.isArray(currentContentIds)) {

        // Determine the max length of the two arrays
        const maxLength = Math.max(
          currentThumbnail.length,
          currentContentIds.length
        );

        // Create an array of objects with both contentId and url
        for (let i = 0; i < maxLength; i++) {
          initialThumbnails.push({
            libraryId: i < currentContentIds.length ? currentContentIds[i] : null,
            url: i < currentThumbnail.length ? currentThumbnail[i] : '',
            position: i + 1  // API expects 1-based positions
          });
        }
      }
      // If we only have URLs but no content IDs
      else if (currentThumbnail && Array.isArray(currentThumbnail)) {
        for (let i = 0; i < currentThumbnail.length; i++) {
          initialThumbnails.push({
            libraryId: null,  // We don't have content IDs
            url: currentThumbnail[i],
            position: i + 1
          });
        }
      }

      console.log("Initialized thumbnail data:", initialThumbnails);
      setThumbnailData(initialThumbnails);
    }, [currentThumbnail, currentContentIds]);

    // Drag and drop handlers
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

    // Touch support for mobile drag-and-drop
    const [touchStartIndex, setTouchStartIndex] = useState(null);
    const [touchOverIndex, setTouchOverIndex] = useState(null);

    const handleTouchStart = (index) => {
      setTouchStartIndex(index);
    };

    const handleTouchMove = (e) => {
      // Find which thumbnail is currently under the touch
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

    // Helper to swap and update positions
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

    // Handle updating a specific thumbnail at the given index
    const handleThumbnailUpdate = (imageData, index) => {
      console.log(`Updating thumbnail at index ${index} with image:`, imageData);

      // Create a fresh copy of the array
      const newThumbnailData = [...thumbnailData];
      console.log("Before update new thumbnail data:", newThumbnailData);

      // Ensure array has space for all potential thumbnails (up to 3)
      while (newThumbnailData.length < 3) {
        newThumbnailData.push({
          libraryId: null,
          url: '',
          position: newThumbnailData.length + 1
        });
      }

      // Check if this is the "no thumbnail" option
      if (imageData.isNoThumbnail) {
        // For "no thumbnail", remove the entry at the specified index
        // We'll do this by setting contentId to null so it's filtered out later
        newThumbnailData[index] = {
          libraryId: null,
          url: '',
          position: index + 1
        };
      } else {
        // Normal case - update with image data
        const { id: libraryId, src: url } = imageData;

        // Update only the specified index with both url and contentId
        newThumbnailData[index] = {
          libraryId: libraryId,
          url: url,
          position: index + 1  // API expects 1-based positions
        };
      }

      // Update state
      setThumbnailData(newThumbnailData);

      console.log("Updated thumbnail data:", newThumbnailData);
    };

    // const fetchAlbumContent = async () => {
    //   // console.log("Fetching album content for albumId:", showUpdateThumbnailModal, "username:", username);
    //   const response = await pixAPI.getAlbumContent(username, showUpdateThumbnailModal);
    //   if (response.success) {
    //     console.log("Album content fetched successfully", response.data);
    //   }
    //   else {
    //     console.error("Failed to fetch album content", response.message);
    //     // toast.error('Failed to fetch album content');
    //   }
    // }

    // --- CROP MODAL INTEGRATION ---
    // Import your CropModal at the top of the file:
    // import CropModal from '../common/CropModal';
    const AlbumContent = ({ onClose, albumId, username, fetchContent, onImageSelect, thumbnailIndex, currentImage, onCancel }) => {
      const [albumContent, setAlbumContent] = useState([]);
      const [loading, setLoading] = useState(true);
      const [selectedImage, setSelectedImage] = useState(null);
      const [showCropModal, setShowCropModal] = useState(false);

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
              dispatch(fetchClientStorage());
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
                <button onClick={() => onCancel()} className="text-black bg-[#F4F4F8] border border-[#D4D4D8] rounded-[14px] px-4 py-2">Cancel</button>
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

    const handleUpdate = async () => {
      // Use the updated thumbnail data which contains all changes
      if (!showUpdateThumbnailModal) {
        console.error("Album ID is not available");
        showToast({ title: 'Error', description: 'Album ID is not available. Cannot update thumbnails.', color: 'danger' });
        return;
      }

      if (!thumbnailData || thumbnailData.length === 0) {
        console.warn("No thumbnails to update");
        showToast({ title: 'Warning', description: 'No thumbnails to update. Please select at least one image.', color: 'warning' });
        return;
      }

      if (thumbnailData.length > 3) {
        console.error("Too many thumbnails. Maximum allowed is 3.");
        showToast({ title: 'Error', description: 'Too many thumbnails. Maximum allowed is 3.', color: 'danger' });
        return;
      }

      // Filter out any invalid entries and ensure all required fields are present
      const validBanners = thumbnailData
        .filter(item => item && item.libraryId && item.position >= 1 && item.position <= 3)
        .map(({ libraryId, position }) => ({ libraryId, position }));

      console.log("Valid banners to submit:", validBanners);
      console.log("Thumbnail data original:", thumbnailData);
      if (validBanners.length === 0) {
        showToast({ title: 'Error', description: 'No valid thumbnails selected', color: 'danger' });
        return;
      }

      // Sort banners by the original position in thumbnailData to maintain order
      const sortedBanners = validBanners.map(banner => {
        // Find the original item in thumbnailData to preserve the exact same position
        const originalItem = thumbnailData.find(item => item.libraryId === banner.libraryId);
        return {
          ...banner,
          position: originalItem ? originalItem.position : banner.position
        };
      });

      // Ensure positions are valid (1, 2, 3) without gaps
      sortedBanners.sort((a, b) => a.position - b.position);
      sortedBanners.forEach((banner, index) => {
        banner.position = index + 1;
      });

      console.log("Submitting album banner data to backend:", {
        albumId: showUpdateThumbnailModal,
        banners: sortedBanners
      });

      try {
        const response = await pixAPI.setAlbumBanner(showUpdateThumbnailModal, sortedBanners);
        console.log("Valid banners sent to backend:", sortedBanners);
        console.log("Backend response:", response);

        if (response.success) {
          // Extract just the valid URLs for the parent component
          // Filter out empty strings, null values, etc.
          const updatedThumbnailUrls = thumbnailData
            .filter(item => item && item.contentId && item.url && item.url.trim() !== '')
            .map(item => item.url);

          console.log("Update successful, sending URLs to parent for UI update:", updatedThumbnailUrls);

          // Call the callback with updated thumbnails for UI display
          if (typeof onThumbnailUpdated === 'function') {
            onThumbnailUpdated(updatedThumbnailUrls);
          }

          showToast({ title: 'Success', description: 'Album thumbnails updated successfully', color: 'success' });

          // Refresh content if fetchContent is available
          if (typeof fetchContent === 'function') {
            await fetchContent();
          }

          onClose();
        } else {
          console.error("Failed to update album banner:", response);
          showToast({ title: 'Error', description: `Failed to update thumbnails: ${response.message || 'Unknown error'}`, color: 'danger' });
        }
      } catch (error) {
        console.error("Error updating album banner:", error);
        showToast({ title: 'Error', description: `Error updating thumbnails: ${error.message || 'Unknown error'}`, color: 'danger' });
      }
    };

    return (
      <div className="fixed inset-0 h-screen bg-black bg-opacity-50 flex items-center justify-center z-50" style={{ margin: 0, padding: 0 }}>
        <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-6 max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-3xl w-11/12 sm:w-4/5 mx-0 sm:mx-0 shadow-2xl flex flex-col justify-center items-center gap-2 sm:gap-3 md:gap-4">
          <div className="relative flex items-center w-full mb-3 sm:mb-4 md:mb-5">
            <button
              onClick={onClose}
              className="absolute left-0 p-1.5 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
              style={{ outline: 'none' }}
            >
              <ChevronLeft className="w-5 h-5 text-gray-500" />
            </button>
            <div className="flex-1 flex justify-center">
              <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 p-0 text-center">Update Album Thumbnail</h2>
            </div>
            <button
              onClick={
                !thumbnailData || thumbnailData.length === 0
                  ? onClose
                  : async () => { await handleUpdate(); }
              }
              className="absolute right-0 p-1.5 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
              style={{ outline: 'none' }}
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
          <div className='w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-96 h-48 sm:h-56 md:h-64'>
            {/* Manual drag-and-drop for thumbnails */}
            <div className='w-full h-full flex flex-row justify-center items-center gap-1'>
              {/* Left (Thumbnail 1) */}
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

              {/* Right (Thumbnails 2 & 3) */}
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
          {/* Removed Update Album Thumbnail button. Update now happens on close. */}
          <div className="text-xs text-gray-600 text-center mb-2 sm:mb-3 md:mb-4 px-2">
            Click on any thumbnail above to change it
          </div>
          {
            showAlbumContent && (
              <AlbumContent
                onClose={() => setShowAlbumContent(false)}
                albumId={showUpdateThumbnailModal}
                username={username}
                fetchContent={fetchContent}
                thumbnailIndex={selectedThumbnailIndex}
                currentImage={thumbnailData[selectedThumbnailIndex]?.url}
                onImageSelect={(imageData) => {
                  console.log("Image selected:", imageData);
                  console.log("Current selectedThumbnailIndex:", selectedThumbnailIndex);

                  // Update the thumbnail at the correct index
                  handleThumbnailUpdate(imageData, selectedThumbnailIndex);

                  // Close the modal after selection and show success message
                  setShowAlbumContent(false);
                  showToast({ title: 'Success', description: 'Thumbnail image updated successfully', color: 'success' });
                }}
                onCancel={onClose}
              />
            )
          }
        </div>
      </div>
    );
  };

  const VideoLinkInputModal = ({ onClose, onSubmit }) => {
    const [videoUrl, setVideoUrl] = useState('');
    const [error, setError] = useState('');

    // Helper to check if URL is YouTube or Vimeo
    const isYouTubeOrVimeoorDrive = (url) => {
      return (
        /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be|vimeo\.com|drive.google.com)\//i.test(url)
      );
    };

    const handleSubmit = async () => {
      setError('');
      if (!videoUrl.trim()) return;
      if (!isYouTubeOrVimeoorDrive(videoUrl.trim())) {
        setError('Please enter a valid YouTube or Vimeo link only.');
        return;
      }
      const response = await pixAPI.uploadData({
        contentType: 'video',
        source_url: videoUrl,
        title: 'Video from URL',
        caption: 'Added via link',
        albumId: albumId || null,
        isPublic: true,
        display_order: orderedItems.length + 1
      });
      if (response.success) {
        onSubmit(videoUrl);
        showToast({ title: 'Success', description: 'Video added successfully', color: 'success' });
        await fetchContent();
        onClose();
      } else {
        showToast({ title: 'Error', description: 'Failed to add video', color: 'danger' });
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]" style={{ margin: 0, padding: 0 }}>
        <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-6 max-w-xs sm:max-w-sm md:max-w-md w-11/12 sm:w-full mx-0 sm:mx-0 shadow-2xl">
          <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-5">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 p-0">Add Video Link</h2>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
              style={{ outline: 'none' }}
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
          <div className="mb-3 sm:mb-4 md:mb-5">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
              Video URL <span className="text-xs text-gray-500">(YouTube,Vimeo & Public Drive Videos only)</span>
            </label>
            <input
              type="url"
              placeholder="Paste the YouTube or Vimeo link here"
              value={videoUrl}
              onChange={(e) => {
                setVideoUrl(e.target.value);
                setError('');
              }}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            {error && (
              <div className="text-xs text-red-600 mt-2">{error}</div>
            )}
          </div>
          <button
            onClick={handleSubmit}
            disabled={!videoUrl.trim()}
            className="w-full px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-xs sm:text-sm focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
            style={{ outline: 'none' }}
          >
            Add Video
          </button>
        </div>
      </div>
    );
  };

  const ImageUpload = ({ onClose, albumId, libraryImages, setLibraryImages, setUploadingFiles, orderedItems, fetchContent, totalStorage, usedStorage, userSettings, navigate, setUpgradeDescription, setShowUpgradeModal }) => {
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [imageUrl, setImageUrl] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [uploadingItems, setUploadingItems] = useState([]);
    const [showUploadProgress, setShowUploadProgress] = useState(false);
    const [showLibrary, setShowLibrary] = useState(false);
    const [error, setError] = useState('');
    const [showCropModal, setShowCropModal] = useState(false);
    const [croppingIndex, setCroppingIndex] = useState(null);
    const [croppedFiles, setCroppedFiles] = useState([]);
    const [croppedPreviewUrls, setCroppedPreviewUrls] = useState([]);
    // Static import for CropModal
    console.log("ALBUM ID in Image upload: ", albumId);
    // Helper to close both modals
    const handleCloseAll = () => {
      setShowLibrary(false);
      if (onClose) onClose();
    };

    const handleCloseLibrary = () => {
      setShowLibrary(false);
      setSelectedFiles([]);
      setPreviewUrls([]);
      setError('');
      setImageUrl('');
      setUploadingItems([]);
      setShowUploadProgress(false);
      setShowImageUpload(true);
    };

    const handleFileSelect = (event) => {
      const files = Array.from(event.target.files);
      processFiles(files);
    };

    const processFiles = (files) => {
      const totalUploadSize = files.reduce((acc, file) => acc + file.size, 0);
      const fileToUploadSizeMB = totalUploadSize / (1024 * 1024);

      const availableStorageMB = totalStorage - usedStorage;

      if (fileToUploadSizeMB > availableStorageMB) {
        showToast({
          title: "Storage Limit Exceeded",
          description: `This upload (${fileToUploadSizeMB.toFixed(2)} MB) would exceed your available storage of ${availableStorageMB.toFixed(2)} MB.`,
          color: "danger",
        });

        if (userSettings?.upgrade_storage) {
          navigate('/settings', { state: { activeTab: 'storage' } });
          onClose();
        } else {
          setUpgradeDescription("You've run out of storage space. Please upgrade your plan to continue uploading.");
          setShowUpgradeModal(true);
          onClose();
        }

        return;
      }

      const validFiles = files.filter(file =>
        file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024 // 5MB limit
      );
      if (validFiles.length < files.length) {
        setError('Some files were ignored due to size limit (5MB) or invalid type');
      }
      setSelectedFiles(validFiles);
      const urls = validFiles.map(file => URL.createObjectURL(file));
      setPreviewUrls(urls);
    };

    const handleDrop = (event) => {
      event.preventDefault();
      setIsDragging(false);
      const files = Array.from(event.dataTransfer.files).filter(file =>
        file.type.startsWith('image/')
      );
      if (files.length > 0) {
        processFiles(files);
      }
    };

    const handleDragOver = (event) => {
      event.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = () => {
      setIsDragging(false);
    };

    // Helper to check if URL is from video platforms (YouTube, Vimeo, etc.) or has video file extensions
    const isVideoUrl = (url) => {
      // Check for video platforms
      const videoPlatforms = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be|vimeo\.com|dailymotion\.com|twitch\.tv|tiktok\.com)\//i.test(url);

      // Check for video file extensions
      const videoExtensions = /\.(mp4|mov|avi|wmv|flv|webm|mkv|m4v|3gp|ogv)(\?|$)/i.test(url);

      return videoPlatforms || videoExtensions;
    };

    const handleUrlUpload = async () => {
      if (!imageUrl.trim()) return;
      if (isVideoUrl(imageUrl.trim())) {
        setError('Video URLs are not allowed. Please upload image URLs only.');
        return;
      }

      const uniqueId = `url-${Date.now()}`;
      const newItem = {
        id: uniqueId,
        name: 'Image from URL',
        progress: 0,
        status: 'uploading',
        error: null,
      };

      setUploadingFiles(prev => [...prev, newItem]);
      onClose();

      try {
        const response = await pixAPI.uploadData({
          contentType: 'image',
          source_url: imageUrl,
          title: 'Image from URL',
          caption: 'Uploaded via link',
          albumId: albumId || null,
          isPublic: true,
          display_order: orderedItems.length + 1
        });

        if (response.success) {
          setUploadingFiles(prev => prev.map(f => f.id === uniqueId ? { ...f, status: 'success', progress: 100 } : f));
          await fetchContent();
        } else {
          throw new Error(response.message || "Failed to upload from URL");
        }
      } catch (error) {
        setUploadingFiles(prev => prev.map(f => f.id === uniqueId ? { ...f, status: 'failed', error: error.message, progress: 100 } : f));
      }
    };

    const handleFileUpload = async () => {
      const filesToUpload = selectedFiles;
      if (!filesToUpload.length) return;

      const newUploadItems = filesToUpload.map((file) => ({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        file,
        name: file.name || `Image`,
        progress: 0,
        status: 'queued',
        error: null,
      }));

      setUploadingFiles(prev => [...prev, ...newUploadItems]);
      onClose(); // Close the selection modal immediately

      const uploadPromises = newUploadItems.map(item => {
        return (async () => {
          try {
            setUploadingFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'uploading', progress: 10 } : f));
            const filename = item.file.name ? item.file.name.replace(/\s+/g, '_') : `image_${Date.now()}.jpg`;
            const contentType = item.file.type || 'image/jpeg';
            const uploadUrlResponse = await pixAPI.getUploadUrl(filename, contentType);

            if (!uploadUrlResponse.success) throw new Error(`Failed to get upload URL`);

            const { url, s3Key } = uploadUrlResponse.data;

            setUploadingFiles(prev => prev.map(f => f.id === item.id ? { ...f, progress: 50 } : f));
            const s3Response = await fetch(url, { method: 'PUT', body: item.file, headers: { 'Content-Type': contentType } });
            if (!s3Response.ok) throw new Error(`Upload to storage failed`);

            setUploadingFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'processing', progress: 90 } : f));
            const titleWithoutExtension = filename.substring(0, filename.lastIndexOf('.')) || filename;
            const notifyResponse = await pixAPI.uploadData({
              contentType: 'image', s3Key, title: titleWithoutExtension, caption: 'Uploaded image',
              albumId: albumId || null, isPublic: true, display_order: orderedItems.length + 1
            });

            if (notifyResponse.success) {
              setUploadingFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'success', progress: 100 } : f));
              dispatch(fetchClientStorage());
              return { success: true }; // Return a success marker
            } else {
              throw new Error(notifyResponse.message || 'Processing failed');
            }
          } catch (error) {
            setUploadingFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'failed', progress: 100, error: error.message } : f));
            throw error; // Re-throw the error to be caught by Promise.allSettled as 'rejected'
          }
        })();
      });


      const results = await Promise.allSettled(uploadPromises);

      await fetchContent();

      setTimeout(() => {
        setUploadingFiles([]); // This closes the modal

        const successCount = results.filter(res => res.status === 'fulfilled').length;
        const totalCount = results.length;

        showToast({
          title: "Upload Complete",
          description: `${successCount} of ${totalCount} files uploaded successfully.`,
          color: successCount === totalCount ? "success" : (successCount > 0 ? "warning" : "danger"),
        });
      }, 2000); // 2-second delay
    };

    const handleLibraryImageSelect = async (imageSrcs) => {
      console.log('Selected images from library:', imageSrcs);
      try {
        const newUrls = [];
        for (const imageId of selectedFiles) {
          const response = await pixAPI.uploadFromLibrary(imageId);
          console.log(response);
          if (response.success) {
            setLibraryImages(prev => prev.filter(img => img.id !== imageId));
            showToast({ title: 'Success', description: 'Image deleted successfully', color: 'success' });
          } else {
            showToast({ title: 'Error', description: 'Failed to delete image', color: 'danger' });
          }
        }
        // for (const imageSrc of imageSrcs) {
        //   const response = await pixAPI.upload({
        //     contentType: 'image',
        //     source_url: imageSrc,
        //     title: 'Image from library',
        //     caption: 'Selected from library',
        //     albumId: albumId || null,
        //     isPublic: true,
        //     display_order: orderedItems.length + newUrls.length + 1
        //   });

        // if (response.success) {
        //   newUrls.push(imageSrc);
        //   toast.success('Image selected from library successfully');
        // } else {
        //   setError(`Failed to select library image: ${response.message}`);
        //   toast.error('Failed to select library image');
        // }
        // }
        // if (newUrls.length > 0) {
        //   onImagesUploaded(newUrls);
        //   await fetchContent();
        //   setShowLibrary(false);
        //   onClose();
        // }
      } catch (error) {
        setError('Failed to select image from library');
        showToast({ title: 'Error', description: 'Failed to select image from library', color: 'danger' });
      }
    };

    return (
      <>
        {/* {showCropModal && croppingIndex !== null && previewUrls[croppingIndex] && (
          <CropModal
            imageSrc={previewUrls[croppingIndex]}
            aspectRatio={1}
            cropShape="rect"
            onClose={() => {
              // If user closes crop modal, skip cropping for this image
              if (croppingIndex < selectedFiles.length - 1) {
                setCroppingIndex(croppingIndex + 1);
              } else {
                setShowCropModal(false);
                setCroppingIndex(null);
              }
            }}
            onCropComplete={async (blob) => {
              // Convert blob to File object
              const file = new File([blob], selectedFiles[croppingIndex]?.name || `cropped_image_${croppingIndex + 1}.jpg`, { type: 'image/jpeg' });
              setCroppedFiles(prev => [...prev, file]);
              const url = URL.createObjectURL(file);
              setCroppedPreviewUrls(prev => [...prev, url]);
              if (croppingIndex < selectedFiles.length - 1) {
                setCroppingIndex(croppingIndex + 1);
              } else {
                setShowCropModal(false);
                setCroppingIndex(null);
              }
            }}
          />
        )} */}
        {/* {!showCropModal && ( */}
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" style={{ margin: 0, padding: 0 }}>
          <div className="bg-white rounded-xl p-3 sm:p-4 md:p-6 max-w-[836px] w-full sm:w-full mx-2 sm:mx-4 max-h-[90vh] sm:max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-5">
              <div className="relative w-full flex items-center justify-between">
                <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 p-0">Upload Image</h2>
                <button
                  onClick={handleCloseAll}
                  className="absolute right-0 p-1.5 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                  style={{ outline: 'none' }}
                >
                  <Plus className="w-4 h-4 text-gray-500 rotate-45" />
                </button>
              </div>
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <div
              className={`border-1 border-dashed border-[#605BFF] rounded-xl py-10 px-6 text-center mb-5 transition-colors ${isDragging ? 'border-blue-400 bg-blue-50' : ""}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <svg width="40" height="26" viewBox="0 0 40 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.9993 19.6666V9.66659M19.9993 9.66659L14.9993 12.9999M19.9993 9.66659L24.9993 12.9999M38.3327 17.9999C38.3327 14.318 35.3479 11.3333 31.666 11.3333C31.6266 11.3333 31.5881 11.3336 31.5488 11.3343C30.7406 5.67996 25.8772 1.33325 19.9993 1.33325C15.3383 1.33325 11.3163 4.06665 9.44759 8.01795C5.10279 8.30233 1.66602 11.9163 1.66602 16.333C1.66602 20.9354 5.39698 24.6667 9.99935 24.6667L31.666 24.6666C35.3479 24.6666 38.3327 21.6818 38.3327 17.9999Z" stroke="#A1A1AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              <h3 className="text-base font-medium text-gray-900 mb-1 w-full text-center p-0">
                Choose an Image or Drag and Drop Here
              </h3>
              <p className="text-sm text-gray-500 mb-3">
                Upload Image File · Up to 5MB
              </p>
              <label className="inline-flex items-center px-4 py-2.5 bg-[#F4F4F5] border border-[#D4D4D8] rounded-[14px] text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
                <span>Browse File</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>
            </div>
            {/* {(croppedPreviewUrls.length > 0 ? croppedPreviewUrls : previewUrls).length > 0 && ( */}
            {previewUrls.length > 0 && (
              <div className="mb-5">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Images:</h3>
                <div className="grid grid-cols-3 gap-2">
                  {/* {(croppedPreviewUrls.length > 0 ? croppedPreviewUrls : previewUrls).slice(0, 6).map((url, index) => ( */}
                  {previewUrls.slice(0, 6).map((url, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden border">
                      <img
                        src={url}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleFileUpload}
                  className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Upload Selected Images
                </button>
              </div>
            )}
            <div className="flex items-center justify-center my-5">
              <hr className="flex-1 border-gray-300 border-t mx-2" />
              <span className="px-3 text-lg font-semibold text-gray-900">Or</span>
              <hr className="flex-1 border-gray-300 border-t mx-2" />
            </div>
            <div className="mb-5">
              <h3 className="text-base font-semibold text-gray-900 mb-3">Upload Image by Link</h3>
              <div className="flex items-stretch gap-2">
                <Input
                  type="url"
                  placeholder="Paste the image link here"
                  value={imageUrl}
                  onChange={e => { setImageUrl(e.target.value); setError(''); }}
                  size="lg"
                  classNames={{
                    input: "focus:outline-none focus:ring-0 focus:border-transparent h-full",
                    base: "flex-1 min-w-0"
                  }}
                  className="h-full"
                />
                <button
                  onClick={handleUrlUpload}
                  disabled={!imageUrl.trim()}
                  className="flex-shrink-0 md:w-auto py-0 px-3 h-auto bg-[#F4F4F5] border border-[#D4D4D8] disabled:cursor-not-allowed transition-colors flex items-center gap-1 justify-center text-sm text-black rounded-[14px]"
                >
                  <span>Upload Image</span>
                  <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.9987 10.3334V5.33342M9.9987 5.33342L7.4987 7.00008M9.9987 5.33342L12.4987 7.00008M19.1654 9.50008C19.1654 7.65913 17.673 6.16675 15.832 6.16675C15.8123 6.16675 15.7931 6.16692 15.7734 6.16726C15.3693 3.3401 12.9376 1.16675 9.9987 1.16675C7.66815 1.16675 5.65719 2.53345 4.72282 4.50909C2.55042 4.65129 0.832031 6.45826 0.832031 8.66663C0.832031 10.9678 2.69751 12.8335 4.9987 12.8335L15.832 12.8334C17.673 12.8334 19.1654 11.341 19.1654 9.50008Z" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center my-5">
              <hr className="flex-1 border-gray-300 border-t mx-2" />
              <span className="px-3 text-lg font-semibold text-gray-900">Or</span>
              <hr className="flex-1 border-gray-300 border-t mx-2" />
            </div>
            <button
              onClick={() => setShowLibrary(true)}
              className="mt-2 w-full flex items-center justify-between px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <div className="w-full flex items-center justify-between gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Image className="w-4 h-4 text-white" />
                </div>
                <span className="text-base font-medium text-gray-900">Choose From Library</span>
                <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
              </div>
            </button>
            {showLibrary && (
              <ImageLibrary
                isOpen={showLibrary}
                onClose={handleCloseAll}
                onSelectImages={handleLibraryImageSelect}
                libraryImages={libraryImages}
                setLibraryImages={setLibraryImages}
                onCloseLibrary={handleCloseLibrary}
              />
            )}
            {showUploadProgress && (
              <UploadProgressModal
                items={uploadingItems}
                onClose={() => setShowUploadProgress(false)}
              />
            )}
          </div>
        </div>
        {/* )} */}
      </>
    );
  };
  const handleSecurityUpdate = async (id, data) => {
    const { allowAllSubscribers, security_group_ids, is_blur, type } = data;
    const apiCall = type === 'album' ? pixAPI.addAlbumSecurity : pixAPI.addContentSecurity;
    const response = await apiCall(id, allowAllSubscribers, security_group_ids, is_blur);
    if (response.success) {
      setOrderedItems(prev =>
        prev.map(item =>
          item.id === id
            ? {
              ...item,
              allowAllSubscribers: data.allowAllSubscribers,
              securityGroupIds: data.security_group_ids,
              is_blur: data.is_blur,
            }
            : item
        )
      );
    }
  };
  const CollectionFooter = ({ collection, onUpdateSecurity: parentUpdateSecurity, onUpdateSchedule }) => {
    const [scheduleEnabled, setScheduleEnabled] = useState(collection.scheduled || false);
    const [isSecured, setIsSecured] = useState((collection.securityGroupIds || collection.allowAllSubscribers || collection.is_blur) || false);
    // console.log("CollectionFooter", { 
    //   collection, 
    //   scheduleEnabled,
    //   scheduleStartLocal: collection.scheduleStartLocal,
    //   scheduleEndLocal: collection.scheduleEndLocal
    // });
    // Update local state when collection.scheduled changes
    useEffect(() => {
      setScheduleEnabled(collection.scheduled || false);
    }, [collection.scheduled]);

    // Update isSecured state when collection security properties change
    useEffect(() => {
      setIsSecured(collection.is_blur || collection.allowAllSubscribers || (collection.securityGroupIds && collection.securityGroupIds.length > 0));
    }, [collection.is_blur, collection.allowAllSubscribers, collection.securityGroupIds]);

    const isSecurityOpen = globalOpenSecurityGroupIndex === collection.id;
    const isCalendarOpen = globalOpenCalendarIndex === collection.id;
    // console.log('CollectionFooter', { collection, isSecurityOpen, isCalendarOpen });

    const toggleSecurityGroups = () => {
      setGlobalOpenSecurityGroupIndex(isSecurityOpen ? null : collection.id);
      if (isCalendarOpen) setGlobalOpenCalendarIndex(null);
    };

    const toggleCalendar = () => {
      setGlobalOpenCalendarIndex(isCalendarOpen ? null : collection.id);
      if (isSecurityOpen) setGlobalOpenSecurityGroupIndex(null);
    };

    const handleScheduleSave = (scheduleData) => {
      // Update local state immediately for instant UI feedback
      setScheduleEnabled(scheduleData.schedule_enabled);
      onUpdateSchedule(collection.id, scheduleData);
      showToast({ title: 'Success', description: 'Schedule updated successfully', color: 'success' });
    };



    const scheduleType = collection.type === 'album' ? 'album' : 'content';

    return (
      <div className="w-full border-t py-2 px-4">
        <div className="flex items-center gap-2 relative">
          <button
            onClick={toggleCalendar}
            className={`flex items-center gap-2 rounded-xl p-2 w-auto h-auto focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 ${isCalendarOpen || scheduleEnabled ? 'bg-[#605BFF] text-white' : ''}`}
            style={{ outline: 'none' }}
          >
            <CalendarIcon active={isCalendarOpen || scheduleEnabled} className={"h-5 w-5"} />
          </button>
          <button
            onClick={toggleSecurityGroups}
            className={`flex items-center gap-2 rounded-xl p-2 w-auto h-auto focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 ${isSecurityOpen || isSecured ? 'bg-[#605BFF] text-white' : ''}`}
            style={{ outline: 'none' }}
          >
            <SecurityIcon active={isSecurityOpen || isSecured} className={"h-5 w-5"} />
          </button>
          {/* <span className="absolute right-0 top-1/2 -translate-y-1/2">
            {(isSecurityOpen || isCalendarOpen)
              ? <ChevronUp className="w-6 h-6 text-gray-500" />
              : <ChevronDown className="w-6 h-6 text-gray-500" />
            }
          </span> */}
        </div>
        {isSecurityOpen && collection && (
          <div className="mt-4">
            <SecurityGroupsComp
              onUpdateSecurity={handleSecurityUpdate}
              collectionId={collection.id}
              type={scheduleType}
              allowAllSubscribers={collection.allowAllSubscribers || false}
              securityGroupIds={collection.securityGroupIds || []}
              is_blur={collection.is_blur !== undefined ? collection.is_blur : true}
            // setIsSecured={setIsSecured}
            />
          </div>
        )}
        {isCalendarOpen && collection && (
          <div className="mt-4">
            <ScheduleComponent
              component_id={collection.id}
              type={scheduleType}
              onScheduleSave={handleScheduleSave}
              initialStartDate={collection.scheduleStartLocal ? new Date(collection.scheduleStartLocal) : null}
              initialEndDate={collection.scheduleEndLocal ? new Date(collection.scheduleEndLocal) : null}
              initialStartTime={collection.scheduleStartLocal
                ? { hour: new Date(collection.scheduleStartLocal).getHours(), minute: new Date(collection.scheduleStartLocal).getMinutes() }
                : null}
              initialEndTime={collection.scheduleEndLocal
                ? { hour: new Date(collection.scheduleEndLocal).getHours(), minute: new Date(collection.scheduleEndLocal).getMinutes() }
                : null}
              scheduleEnabled={scheduleEnabled}
              setScheduleEnabled={setScheduleEnabled}
            />
          </div>
        )}
      </div>
    );
  };

  const handleAddAlbum = async () => {
    if (!pixPermissions) {
      setShowUpgradeModal(true);
      return; // Block the action
    }
    // Reset scroll/load refs
    setPage(1);
    lastFetchedPageRef.current = 1;
    seventhElementRef.current = null;
    try {
      const response = await pixAPI.createAlbum({
        title: 'New Album',
        description: '',
        isPublic: true,
        display_order: orderedItems.length + 1
      });

      if (response.success) {
        showToast({ title: 'Success', description: 'Album created successfully', color: 'success' }); // ✅
        // Only call fetchContent to refresh the data from server
        await fetchContent();
      } else {
        console.error('Failed to create album:', response);
        showToast({ title: 'Error', description: `Failed to create album: ${response.message || 'Unknown error'}`, color: 'danger' });
      }
    } catch (error) {
      console.error('Error creating album:', error);
      showToast({ title: 'Error', description: `Error creating album: ${error.message || 'Network error'}`, color: 'danger' });
    }
  };

  const handleAddVideo = () => {
    if (!pixPermissions) {
      setShowUpgradeModal(true);
      return; // Block the action
    }
    // Reset scroll/load refs
    setPage(1);
    lastFetchedPageRef.current = 1;
    seventhElementRef.current = null;
    setShowVideoLinkInput(true);
  };

  const handleVideoSubmit = async (videoUrl) => {
    // const newVideo = {
    //   id: Date.now(),
    //   title: 'Video from URL',
    //   caption: 'Added via link',
    //   videoLink: videoUrl,
    //   thumbnail: 'https://via.placeholder.com/480x360.jpg?text=Video+Thumbnail',
    //   is_visible: true,
    //   display_order: orderedItems.length + 1
    // };
    // setOrderedItems([...orderedItems, newVideo]);
    setShowVideoLinkInput(false);
    fetchContent(); // Refresh content after adding video
  };

  const handleDeleteAlbum = async (albumId) => {
    const response = await pixAPI.deleteAlbum(albumId);
    if (response.success) {
      setOrderedItems(orderedItems => orderedItems.filter(item => item.id !== albumId || item.type !== 'album'));
      showToast({ title: 'Success', description: 'Album deleted successfully', color: 'success' });
    } else {
      showToast({ title: 'Error', description: 'Failed to delete album', color: 'danger' });
    }
  };

  const handleDeleteImageCard = async (imageId) => {
    const response = await pixAPI.deletePixContent(imageId, albumId);
    console.log("Image ID to delete:", imageId);
    console.log('Delete image response:', response);
    if (response.success) {
      setOrderedItems(orderedItems => orderedItems.filter(item => item.id !== imageId || item.type !== 'image'));
      showToast({ title: 'Success', description: 'Image deleted successfully', color: 'success' });
    } else {
      showToast({ title: 'Error', description: 'Failed to delete image', color: 'danger' });
    }
  };

  const handleDeleteVideoCard = async (videoId) => {
    const response = await pixAPI.deletePixContent(videoId, albumId);
    console.log("Video ID to delete:", videoId);
    if (response.success) {
      setOrderedItems(orderedItems => orderedItems.filter(item => item.id !== videoId || item.type !== 'video'));
      showToast({ title: 'Success', description: 'Video deleted successfully', color: 'success' });
    } else {
      showToast({ title: 'Error', description: 'Failed to delete video', color: 'danger' });
    }
  };

  const handleAddPixClick = () => {
    if (!pixPermissions) {
      setShowUpgradeModal(true);
      return; // Block the action
    }
    // Reset scroll/load refs
    setPage(1);
    lastFetchedPageRef.current = 1;
    seventhElementRef.current = null;
    setShowImageUpload(true);
  };

  const handleImagesUploaded = (imageUrls) => {
    // const newImageCards = imageUrls.map((url, index) => ({
    //   id: Date.now() + index,
    //   title: 'Uploaded Image',
    //   caption: 'Uploaded image',
    //   imageUrl: url,
    //   is_visible: true,
    //   display_order: orderedItems.length + index + 1,
    //   clicks: '0 clicks',
    //   type: 'image'
    // }));
    // setOrderedItems([...orderedItems, ...newImageCards]);
    setShowImageUpload(false);
    fetchContent();
  };

  const handleUpdateThumbnail = async (albumId, thumbnailUrl) => {
    setOrderedItems(orderedItems => orderedItems.map(item =>
      item.id === albumId && item.type === 'album' ? { ...item, thumbnail: thumbnailUrl } : item
    ));
  };

  const handleToggleVisibility = async (id, type) => {
    const item = orderedItems.find(item => item.id === id && item.type === type);
    console.log('Toggling visibility for item:', item);
    const isVisible = item.is_visible;
    const response = type === 'album' ?
      await pixAPI.updateAlbumMetadata(id, {
        title: item.title,
        description: item.description,
        is_visible: !isVisible
      }) :
      await pixAPI.updateContentMetadata(id, {
        title: item.title,
        caption: item.subText,
        is_visible: !isVisible,
        link: item.link_in_caption
      });

    console.log('Toggle visibility response:', response);
    if (response.success) {
      setOrderedItems(orderedItems => orderedItems.map(item =>
        item.id === id && item.type === type ? { ...item, is_visible: !isVisible } : item
      ));
      showToast({ title: 'Success', description: `${type.charAt(0).toUpperCase() + type.slice(1)} visibility updated`, color: 'success' });
    } else {
      showToast({ title: 'Error', description: `Failed to update ${type} visibility`, color: 'danger' });
    }
  };

  const handleUpdateSecurity = async (id, allowAllSubscribers, securityGroupIds, is_blur) => {
    const response = await pixAPI.addContentSecurity(id, allowAllSubscribers, securityGroupIds, is_blur);
    if (response.success) {
      showToast({ title: 'Success', description: 'Security groups updated successfully', color: 'success' });
    } else {
      showToast({ title: 'Error', description: 'Failed to update security groups', color: 'danger' });
    }
  };

  const handleUpdateSchedule = async (id, scheduleData) => {
    console.log('Updating schedule for ID:', id, 'with data:', scheduleData);
    const item = orderedItems.find(item => item.id === id);
    const contentType = item?.type;
    if (!contentType) return;

    let response;
    if (scheduleData.schedule_enabled) {
      response = await pixAPI.scheduleItem(
        contentType,
        id,
        scheduleData.schedule_start,
        scheduleData.schedule_end
      );
    } else {
      response = await pixAPI.unscheduleItem(contentType, id);
    }

    if (response.success) {
      showToast({ title: 'Success', description: scheduleData.schedule_enabled ? 'Schedule updated successfully' : 'Schedule removed', color: 'success' });
    } else {
      showToast({ title: 'Error', description: 'Failed to update schedule', color: 'danger' });
    }
  };

  // Global state for managing collection footer tabs
  const [globalOpenSecurityGroupIndex, setGlobalOpenSecurityGroupIndex] = useState(null);
  const [globalOpenCalendarIndex, setGlobalOpenCalendarIndex] = useState(null);


  const onDragEnd = async (result) => {
    const { source, destination } = result;
    if (!destination || (destination.droppableId === source.droppableId && destination.index === source.index)) {
      return;
    }

    const updatedList = [...orderedItems];
    const [moved] = updatedList.splice(source.index, 1);
    updatedList.splice(destination.index, 0, moved);
    const reorderedItems = updatedList.map((item, index) => ({
      ...item,
      display_order: index + 1
    }));
    setOrderedItems(reorderedItems);

    // Send reorder request to backend
    const payload = reorderedItems.map(item => ({
      id: item.id,
      type: item.type === 'image' || item.type === 'video' ? 'content' : item.type
    }));

    try {
      const response = await pixAPI.reorderPixContent(payload, albumId);
      if (response.success) {
        showToast({ title: 'Success', description: 'Content reordered successfully', color: 'success' });
      } else {
        showToast({ title: 'Error', description: 'Failed to reorder content', color: 'danger' });
      }
    } catch (error) {
      showToast({ title: 'Error', description: 'Error reordering content', color: 'danger' });
    }
  };

  const DragIcon = () => (
    <svg
      width="10"
      height="16"
      viewBox="0 0 10 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 14C7 14.5523 7.44772 15 8 15C8.55228 15 9 14.5523 9 14C9 13.4477 8.55228 13 8 13C7.44772 13 7 13.4477 7 14Z"
        stroke="#71717A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1 14C1 14.5523 1.44772 15 2 15C2.55228 15 3 14.5523 3 14C3 13.4477 2.55228 13 2 13C1.44772 13 1 13.4477 1 14Z"
        stroke="#71717A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 8C7 8.55228 7.44772 9 8 9C8.55228 9 9 8.55228 9 8C9 7.44772 8.55228 7 8 7C7.44772 7 7 7.44772 7 8Z"
        stroke="#71717A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1 8C1 8.55228 1.44772 9 2 9C2.55228 9 3 8.55228 3 8C3 7.44772 2.55228 7 2 7C1.44772 7 1 7.44772 1 8Z"
        stroke="#71717A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 2C7 2.55228 7.44772 3 8 3C8.55228 3 9 2.55228 9 2C9 1.44772 8.55228 1 8 1C7.44772 1 7 1.44772 7 2Z"
        stroke="#71717A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1 2C1 2.55228 1.44772 3 2 3C2.55228 3 3 2.55228 3 2C3 1.44772 2.55228 1 2 1C1.44772 1 1 1.44772 1 2Z"
        stroke="#71717A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  // Add these helper functions at the top of your file (outside the component)
  const getYouTubeVideoId = (url) => {
    const match = url.match(/(?:youtube\.com.*v=|youtu\.be\/)([^&?/]+)/);
    return match ? match[1] : '';
  };

  const getVimeoVideoId = (url) => {
    const match = url.match(/vimeo\.com\/(\d+)/);
    return match ? match[1] : '';
  };

  const getVimeoThumbnailUrl = (vimeoUrl) => {
    const videoId = getVimeoVideoId(vimeoUrl);
    console.log('Vimeo Video ID:', videoId);
    console.log('Vimeo Thumbnail URL:', `https://vumbnail.com/${videoId}.jpg`);
    return videoId ? `https://vumbnail.com/${videoId}.jpg` : '';
  };
  const VideoCard = ({ videoCard, index, dragHandleProps, handleToggleVisibility, handleSecurityUpdate, handleUpdateSchedule, showToast }) => {
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [isEditingCaption, setIsEditingCaption] = useState(false);
    const [title, setTitle] = useState(videoCard.title);
    const [caption, setCaption] = useState(videoCard.subText);
    const debouncedTitle = useDebounce(title, 500);
    const debouncedCaption = useDebounce(caption, 500);

    // Update metadata only when user finishes editing (on blur)
    const handleVideoMetadataBlur = async () => {
      try {
        const response = await pixAPI.updateContentMetadata(videoCard.id, {
          title: title,
          caption: caption,
          is_visible: videoCard.is_visible
        });
        if (response.success) {
          showToast({ title: 'Success', description: 'Video metadata updated successfully', color: 'success' });
          // Keep parent orderedItems in sync with latest metadata
          setOrderedItems(prev => prev.map(it => {
            if (it.id === videoCard.id && it.type === 'video') {
              return {
                ...it,
                title: title !== undefined && title !== null ? title : it.title,
                subText: caption !== undefined && caption !== null ? caption : it.subText
              };
            }
            return it;
          }));
        } else {
          showToast({ title: 'Error', description: 'Failed to update video metadata', color: 'danger' });
        }
      } catch (err) {
        showToast({ title: 'Error', description: err.message || 'Error updating video metadata', color: 'danger' });
      }
    };

    const handleTitleChange = (event) => {
      setTitle(event.target.value);
      setIsEditingTitle(true);
    };

    const handleCaptionChange = (event) => {
      setCaption(event.target.value);
      setIsEditingCaption(true);
    };

    const isVimeo = videoCard.videoLink && videoCard.videoLink.includes('vimeo.com');
    const isGoogleDrive = videoCard.videoLink && videoCard.videoLink.includes('drive.google.com');

    // Updated thumbnail source logic to use a public icon for Google Drive
    const thumbnailSource = isVimeo
      ? getVimeoThumbnailUrl(videoCard.videoLink)
      : isGoogleDrive
        ? 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google-drive/google-drive-original.svg' // Public CDN link
        : videoCard.thumbnail
          ? videoCard.thumbnail
          : '/assets/default-video-thumbnail.jpg';

    // The main visual element of the card, now conditional based on video type
    const videoContent = isGoogleDrive ? (
      (() => {
        const previewUrl = toPreviewLink(videoCard.videoLink);
        return previewUrl ? (
          <iframe
            src={previewUrl}
            title="Google Drive Video"
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            allow="autoplay; encrypted-media"
            allowTransparency="true"
            className="w-full h-full object-cover rounded-lg"
            style={{ border: 'none', visibility: 'visible' }}
          />
        ) : (
          <div className="text-xs text-center text-gray-500 p-4">Invalid Google Drive link.</div>
        );
      })()
    ) : (
      // For all other video types, show a static thumbnail
      <>
        <img
          src={thumbnailSource}
          alt="Video thumbnail"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <PlayCircle className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-white opacity-80" />
        </div>
      </>
    );

    return (
      <div className="bg-white flex flex-col justify-center items-center rounded-[20px] border border-gray-200 mb-4">
        <div className='flex justify-center items-center w-full gap-3 sm:gap-5 p-3 ml-1'>
          <div className="flex items-center justify-center">
            <div className="cursor-move" {...dragHandleProps}>
              <DragIcon />
            </div>
          </div>
          <div className='flex flex-col justify-between w-full gap-3 sm:gap-4'>
            <div className='flex items-center justify-between w-full pr-1 sm:pr-2'>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#17C964] rounded-lg sm:rounded-xl flex items-center justify-center p-1">
                  <img src={PixIcons.VideoWhite} alt="" srcset="" className='w-[22px] h-[22px]' />
                </div>
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 p-0 justify-center">Video</h2>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className='w-px h-9 bg-gray-300'></div>
                <button
                  onClick={() => handleDeleteVideoCard(videoCard.id)}
                  className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                </button>
                <Switch
                  checked={videoCard.is_visible}
                  onChange={() => handleToggleVisibility(videoCard.id, 'video')}
                  isSelected={videoCard.is_visible}
                  size='sm'
                />
              </div>
            </div>
            <div className="flex flex-row gap-3 sm:gap-4">
              <div className="flex justify-start md:flex-shrink-0">
                <div className="h-20 sm:h-[110px] aspect-[1.7] rounded-lg sm:rounded-xl overflow-hidden relative border flex items-center justify-center">
                  {videoContent}
                </div>
              </div>
              <div className="flex-1 min-w-0 px-1 sm:px-0">
                <div className="flex items-center gap-1 sm:gap-2 mb-2">
                  {isEditingTitle ? (
                    <input
                      value={title}
                      onChange={handleTitleChange}
                      onBlur={() => { setIsEditingTitle(false); handleVideoMetadataBlur(); }}
                      className="text-[16px] p-0 font-semibold text-gray-900 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0 max-w-[100px] md:max-w-[270px] truncate"
                      autoFocus
                      maxLength={MAX_TITLE_LENGTH}
                    />
                  ) : (
                    <p
                      className="text-[16px] font-semibold text-gray-900 truncate max-w-[100px] md:max-w-[270px] p-0"
                      onClick={() => setIsEditingTitle(true)}
                      style={{
                        cursor: 'pointer',
                        padding: 0
                      }}
                    >{title || 'Click to add title'}</p>
                  )}
                </div>
                <div className="flex items-center gap-1 sm:gap-2 mb-3">
                  {isEditingCaption ? (
                    <input
                      value={caption}
                      onChange={handleCaptionChange}
                      onBlur={() => { setIsEditingCaption(false); handleVideoMetadataBlur(); }}
                      className="text-[12px] text-gray-500 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0 max-w-[100px] md:max-w-[270px] truncate"
                      autoFocus
                      maxLength={MAX_CAPTION_LENGTH}
                    />
                  ) : (
                    <span
                      className="text-[12px] text-gray-500 truncate max-w-[100px] md:max-w-[270px] inline-block align-bottom"
                      onClick={() => setIsEditingCaption(true)}
                      style={{ cursor: 'pointer' }}
                    >{caption || 'Click to add description'}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[12px] text-gray-500 truncate max-w-[100px] md:max-w-[270px] inline-block align-bottom">{videoCard.videoLink}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CollectionFooter
          collection={{
            id: videoCard.id,
            type: 'content',
            securityGroupIds: videoCard.securityGroupIds || [],
            allowAllSubscribers: videoCard.allowAllSubscribers || false,
            is_blur: videoCard.is_blur !== undefined ? videoCard.is_blur : true,
            scheduleStartLocal: videoCard.scheduleStartLocal || null,
            scheduleEndLocal: videoCard.scheduleEndLocal || null,
            scheduled: videoCard.scheduled || false,
          }}
          onUpdateSecurity={handleSecurityUpdate}
          onUpdateSchedule={handleUpdateSchedule}
        />
      </div>
    );
  };

  const ImageCard = ({ imageCard, index, dragHandleProps, toPreviewLink }) => {
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [isEditingCaption, setIsEditingCaption] = useState(false);
    const [isEditingLink, setIsEditingLink] = useState(false);
    const [title, setTitle] = useState(imageCard.title);
    const [caption, setCaption] = useState(imageCard.subText || imageCard.caption);
    const [link, setLink] = useState(imageCard.link_in_caption || '');
    const [showPreviewModal, setShowPreviewModal] = useState(false);
    const debouncedTitle = useDebounce(title, 500);
    const debouncedCaption = useDebounce(caption, 500);
    const debouncedLink = useDebounce(link, 500);

    // Run metadata update only when user blurs the inputs
    const handleImageMetadataBlur = async () => {
      try {
        const response = await pixAPI.updateContentMetadata(imageCard.id, {
          title,
          caption,
          link,
          is_visible: imageCard.is_visible
        });
        if (response.success) {
          showToast({ title: 'Success', description: 'Image metadata updated successfully', color: 'success' });
          // Update parent orderedItems so list reflects edited metadata
          setOrderedItems(prev => prev.map(it => {
            if (it.id === imageCard.id && it.type === 'image') {
              return {
                ...it,
                title: title !== undefined && title !== null ? title : it.title,
                subText: caption !== undefined && caption !== null ? caption : it.subText,
                caption: caption !== undefined && caption !== null ? caption : it.caption,
                link_in_caption: link !== undefined && link !== null ? link : it.link_in_caption
              };
            }
            return it;
          }));
        } else {
          showToast({ title: 'Error', description: 'Failed to update image metadata', color: 'danger' });
        }
      } catch (err) {
        showToast({ title: 'Error', description: err.message || 'Error updating image metadata', color: 'danger' });
      }
    };

    const handleTitleChange = (e) => {
      setTitle(e.target.value);
      setIsEditingTitle(true);
    };

    const handleCaptionChange = (e) => {
      setCaption(e.target.value);
      setIsEditingCaption(true);
    };

    const handleLinkChange = (e) => {
      setLink(e.target.value);
      setIsEditingLink(true);
    };

    const handleReplaceImageCard = (imageId) => {
    }

    const ReplaceImageModal = ({ isOpen, onClose, id }) => {
      if (!isOpen) return null;

    }

    // const ImagePreviewModal = ({ isOpen, onClose, imageUrl, title }) => {
    //   if (!isOpen) return null;

    //   return (
    //     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    //       <div className="bg-white rounded-lg overflow-hidden shadow-lg max-w-xl">
    //         <div className="p-4">
    //           <div className='flex justify-between items-center'>
    //             <h2 className="text-lg font-semibold p-0">{title}</h2>
    //             <button onClick={onClose} className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-0">
    //               <Plus className='rotate-45'/>
    //             </button>
    //           </div>
    //           <img src={imageUrl} alt={title} className="mt-2 rounded-lg" />
    //         </div>
    //         <div className="flex gap-2 p-4 w-full justify-between items-center">
    //           <Button onPress={() => {onClose ; handleDeleteImageCard(imageCard.id)}} className="w-1/2 bg-gray-200 rounded-lg px-4 py-2 text-red-700">
    //             Delete
    //           </Button>
    //           <Button onPress={() => {onClose ; handleReplaceImageCard(imageCard.id)}} className="w-1/2 bg-[#605BFF] text-white rounded-lg px-4 py-2">
    //             Replace
    //           </Button>
    //         </div>
    //       </div>
    //     </div>
    //   );
    // };

    return (
      <div className="bg-white flex flex-col justify-center items-center rounded-[20px] border border-gray-200 mb-4">
        <div className='flex justify-center items-center w-full gap-3 sm:gap-5 px-3 ml-1'>
          <div className="flex items-center justify-center">
            <div
              className="cursor-move"
              {...dragHandleProps}
            >
              <DragIcon />
            </div>
          </div>
          <div className='flex flex-col justify-between w-full gap-3 sm:gap-4 py-3'>
            <div className='flex items-center justify-between w-full pr-1 sm:pr-2'>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#F5A524] rounded-lg sm:rounded-xl flex items-center justify-center p-1">
                  <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                    <path d="M1.00003 11.296C1 11.2529 1 11.2085 1 11.1627V3.42936C1 2.68263 1 2.30898 1.14532 2.02376C1.27316 1.77288 1.47698 1.56905 1.72786 1.44122C2.01308 1.2959 2.38673 1.2959 3.13346 1.2959H10.8668C11.6135 1.2959 11.9867 1.2959 12.2719 1.44122C12.5228 1.56905 12.727 1.77288 12.8548 2.02376C13 2.3087 13 2.68189 13 3.42717V11.1646C13 11.488 13 11.7412 12.9881 11.9475M1.00003 11.296C1.00055 11.9548 1.00891 12.2998 1.14532 12.5675C1.27316 12.8184 1.47698 13.0229 1.72786 13.1507C2.0128 13.2959 2.386 13.2959 3.13127 13.2959H10.8691C11.6143 13.2959 11.987 13.2959 12.2719 13.1507C12.5228 13.0229 12.727 12.8184 12.8548 12.5675C12.937 12.4062 12.9727 12.2167 12.9881 11.9475M1.00003 11.296L4.17865 7.58757L4.17959 7.58654C4.46151 7.25763 4.60271 7.0929 4.77018 7.03353C4.91729 6.98137 5.07791 6.98259 5.22428 7.03678C5.39109 7.09854 5.53004 7.26515 5.80794 7.59863L7.58872 9.73557C7.84597 10.0443 7.97534 10.1995 8.13242 10.2618C8.27097 10.3168 8.42377 10.323 8.56673 10.2808C8.72947 10.2328 8.87272 10.0895 9.15918 9.80306L9.49056 9.47168C9.78222 9.18002 9.92806 9.03429 10.0931 8.98665C10.2381 8.94482 10.3931 8.9538 10.5326 9.01139C10.6913 9.07697 10.8201 9.23748 11.0778 9.55957L12.9881 11.9475M12.9881 11.9475L13 11.9623M9 5.2959C8.63181 5.2959 8.33333 4.99742 8.33333 4.62923C8.33333 4.26104 8.63181 3.96257 9 3.96257C9.36819 3.96257 9.66667 4.26104 9.66667 4.62923C9.66667 4.99742 9.36819 5.2959 9 5.2959Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 p-0 justify-center">Image</h2>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className='w-px h-9 bg-gray-300'></div>
                <button
                  onClick={() => handleDeleteImageCard(imageCard.id)}
                  className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                </button>
                <Switch
                  checked={imageCard.is_visible}
                  onChange={() => handleToggleVisibility(imageCard.id, 'image')}
                  isSelected={imageCard.is_visible}
                  size='sm'
                />
              </div>
            </div>
            <div className="flex flex-row gap-3 sm:gap-4">
              <div className="flex justify-start md:flex-shrink-0">
                <div className="h-20 sm:h-[96px] aspect-[1.75] bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg sm:rounded-xl overflow-hidden relative border group">
                  {imageCard.imageUrl?.includes('drive.google.com') ? (
                    (() => {
                      const previewUrl = toPreviewLink(imageCard.imageUrl);
                      return previewUrl ? (
                        <iframe
                          src={previewUrl}
                          title="Google Drive Preview"
                          width="100%"
                          height="100%"
                          frameBorder="0"
                          scrolling="no"
                          allow="autoplay; encrypted-media"
                          allowTransparency="true"
                          className="w-full h-full object-cover"
                          style={{ border: 'none', visibility: 'visible' }}
                          onError={() => console.error("Failed to load Google Drive preview iframe")}
                        />
                      ) : (
                        <div className="text-xs text-center text-gray-500 p-4">Invalid Google Drive link.</div>
                      );
                    })()
                  ) : (
                    <img
                      src={imageCard.imageUrl}
                      alt="Uploaded image"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
              <div className="flex flex-col justify-start gap-1 px-1 ">
                <div className="flex items-center gap-1 sm:gap-2">
                  {isEditingTitle ? (
                    <input
                      value={title}
                      onChange={handleTitleChange}
                      onBlur={() => { setIsEditingTitle(false); handleImageMetadataBlur(); }}
                      className="text-[16px] p-0 font-semibold text-gray-900 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0 max-w-[100px] md:max-w-[270px] truncate"
                      autoFocus
                      maxLength={MAX_TITLE_LENGTH}
                    />
                  ) : (
                    <p
                      className="text-[16px] font-semibold text-gray-900 truncate max-w-[100px] md:max-w-[270px]"
                      onClick={() => setIsEditingTitle(true)}
                      style={{
                        cursor: 'pointer',
                        padding: 0
                      }}
                    >
                      {title || 'Click to add title'}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  {isEditingCaption ? (
                    <input
                      value={caption}
                      onChange={handleCaptionChange}
                      onBlur={() => { setIsEditingCaption(false); handleImageMetadataBlur(); }}
                      className="text-[12px] text-gray-500 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0 max-w-[100px] md:max-w-[270px] truncate"
                      autoFocus
                      maxLength={MAX_CAPTION_LENGTH}
                    />
                  ) : (
                    <span
                      className="text-[12px] text-gray-500 truncate max-w-[100px] md:max-w-[270px] inline-block align-bottom"
                      onClick={() => setIsEditingCaption(true)}
                      style={{ cursor: 'pointer' }}
                    >{caption || 'Click to add description'}</span>
                  )}
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  {isEditingLink ? (
                    <input
                      value={link}
                      onChange={handleLinkChange}
                      onBlur={() => { setIsEditingLink(false); handleImageMetadataBlur(); }}
                      className="text-xs sm:text-sm md:text-base text-gray-500 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0 max-w-[100px] md:max-w-[270px] truncate"
                      autoFocus
                      placeholder="Enter link URL"
                    />
                  ) : (
                    <span
                      className="text-[12px] text-gray-500 truncate max-w-[100px] md:max-w-[270px] inline-block align-bottom"
                      onClick={() => setIsEditingLink(true)}
                      style={{ cursor: 'pointer' }}
                    >{link || 'Add link'}</span>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
        {/* {
          console.log("ImageCard data:", {
            imageCard,
          })
        } */}
        <CollectionFooter
          collection={{
            id: imageCard.id,
            type: 'content',
            securityGroupIds: imageCard.securityGroupIds || [],
            allowAllSubscribers: imageCard.allowAllSubscribers || false,
            is_blur: imageCard.is_blur !== undefined ? imageCard.is_blur : true,
            scheduleStartLocal: imageCard.scheduleStartLocal || null,
            scheduleEndLocal: imageCard.scheduleEndLocal || null,
            scheduled: imageCard.scheduled || false,
          }}
          onUpdateSecurity={handleSecurityUpdate}
          onUpdateSchedule={handleUpdateSchedule}
        />
      </div>
    );
  };

  const AlbumCard = ({ album, index, dragHandleProps }) => {
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [isEditingDescription, setIsEditingDescription] = useState(false);
    const [title, setTitle] = useState(album.title);
    const [description, setDescription] = useState(album.description);
    const debouncedTitle = useDebounce(title, 500);
    const debouncedDescription = useDebounce(description, 500);

    // Update album metadata only when user blurs the inputs
    const handleAlbumMetadataBlur = async () => {
      try {
        const response = await pixAPI.updateAlbumMetadata(album.id, {
          title,
          description,
          is_visible: album.is_visible
        });
        if (response.success) {
          showToast({ title: 'Success', description: 'Album metadata updated successfully', color: 'success' });
          // Reflect changes in parent orderedItems
          setOrderedItems(prev => prev.map(it => {
            if (it.id === album.id && it.type === 'album') {
              return {
                ...it,
                title: title !== undefined && title !== null ? title : it.title,
                description: description !== undefined && description !== null ? description : it.description
              };
            }
            return it;
          }));
        } else {
          showToast({ title: 'Error', description: 'Failed to update album metadata', color: 'danger' });
        }
      } catch (err) {
        showToast({ title: 'Error', description: err.message || 'Error updating album metadata', color: 'danger' });
      }
    };

    const handleTitleChange = (e) => {
      setTitle(e.target.value);
      setIsEditingTitle(true);
    };

    const handleDescriptionChange = (e) => {
      setDescription(e.target.value);
      setIsEditingDescription(true);
    };

    return (
      <div className="bg-white flex flex-col justify-center items-center rounded-[20px] border border-gray-200 mb-4">
        <div className='flex justify-center items-center w-full gap-3 sm:gap-5 p-3 ml-1'>
          <div className="flex items-center justify-center">
            <div
              className="cursor-move"
              {...dragHandleProps}
            >
              <DragIcon />
            </div>

          </div>
          <div className='flex flex-col justify-between w-full gap-3 sm:gap-4'>
            <div className='flex items-center justify-between w-full pr-1 sm:pr-2'>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#605BFF] rounded-lg sm:rounded-xl flex items-center justify-center">
                  <img src={PixIcons.AlbumWhite} alt="" srcset="" className='h-[22px] w-[22px]' />
                </div>
                <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 p-0 justify-center">Album</h2>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className='w-px h-9 bg-gray-300'></div>
                <button
                  onClick={() => handleDeleteAlbum(album.id)}
                  className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                  style={{ outline: 'none' }}
                >
                  <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                </button>
                <Switch
                  checked={album.is_visible}
                  onChange={() => {
                    if (!album.bannerImages || album.bannerImages.length === 0) {
                      showToast({
                        title: "Empty Album",
                        description: "Add at least one image before making it visible",
                        color: "warning",
                      })
                      return;
                    }
                    handleToggleVisibility(album.id, "album");
                  }}
                  isSelected={album.is_visible}
                  size='sm'
                />
              </div>
            </div>
            <div className="flex flex-row gap-3 sm:gap-4 md:gap-6">
              <div className="flex justify-start md:flex-shrink-0 relative group">
                <div className="h-20 sm:h-[114px] aspect-[1.7] rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden relative flex items-center justify-center bg-gray-100">
                  {/* AlbumThumbnail component replaces previous thumbnail logic */}
                  <AlbumThumbnail
                    bannerUrls={album.bannerImages.map(item => item.url)}
                    className="w-full h-full"
                    imageClassName="rounded-md"
                    alt="Album thumbnail"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black bg-opacity-30 rounded-md sm:rounded-lg">
                    <button
                      onClick={() => setShowUpdateThumbnailModal(album.id)}
                      className="bg-white p-2 sm:p-3 rounded-full shadow-md hover:bg-gray-100 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                      style={{ outline: 'none' }}
                    >
                      <Edit2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-2 px-1 sm:px-0">
                <div className="flex items-center gap-1 sm:gap-2">
                  {isEditingTitle ? (
                    <input
                      value={title}
                      onChange={handleTitleChange}
                      onBlur={() => { setIsEditingTitle(false); handleAlbumMetadataBlur(); }}
                      className="text-[16px] font-semibold text-gray-900 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0 truncate max-w-[100px] md:max-w-[270px]"
                      autoFocus
                      maxLength={MAX_TITLE_LENGTH}
                    />
                  ) : (
                    <p
                      className="p-0 text-[16px] font-semibold text-gray-900 truncate max-w-[100px] md:max-w-[270px]"
                      onClick={() => setIsEditingTitle(true)}
                      style={{
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >{title || 'Click to add title'}</p>
                  )}
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  {isEditingDescription ? (
                    <input
                      value={description}
                      onChange={handleDescriptionChange}
                      onBlur={() => { setIsEditingDescription(false); handleAlbumMetadataBlur(); }}
                      className="text-[12px] text-gray-500 w-full border-b border-gray-300 focus:outline-none focus:border-0 focus:ring-0 truncate max-w-[100px] md:max-w-[270px]"
                      autoFocus
                      maxLength={MAX_CAPTION_LENGTH}
                    />
                  ) : (
                    <span
                      className="text-[12px] text-gray-500 truncate max-w-[100px] md:max-w-[270px] inline-block align-bottom"
                      onClick={() => setIsEditingDescription(true)}
                      style={{ cursor: 'pointer' }}
                    >{description || 'Click to add description'}</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/album/${album.id}`)}
                    className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-gray-100 rounded-md sm:rounded-lg hover:bg-gray-200 border border-gray-300 text-xs sm:text-sm font-medium text-gray-700 transition-colors"
                  >
                    <span>Add Pix</span>
                    <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CollectionFooter
          collection={{
            id: album.id,
            type: 'album',
            securityGroupIds: album.securityGroupIds || [],
            allowAllSubscribers: album.allowAllSubscribers || false,
            is_blur: album.is_blur !== undefined ? album.is_blur : true,
            scheduleStartLocal: album.scheduleStartLocal || null,
            scheduleEndLocal: album.scheduleEndLocal || null,
            scheduled: album.scheduled || false,
          }}
          onUpdateSecurity={handleSecurityUpdate}
          onUpdateSchedule={handleUpdateSchedule}
        />
      </div>
    );
  };

  // Add page state for pagination
  const [page, setPage] = useState(1);
  const limit = 10;

  // Ref for the 7th element of previous page
  const seventhElementRef = useRef(null);
  // Track last fetched page
  const lastFetchedPageRef = useRef(1);

  // Track loading state to prevent multiple fetches
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Handler for scroll event (debounced)
  const handleItemsScroll = () => {
    if (!scrollContainerRef?.current || isLoadingMore) return;
    const container = scrollContainerRef.current;
    if (!seventhElementRef.current) return;
    const containerRect = container.getBoundingClientRect();
    const elementRect = seventhElementRef.current.getBoundingClientRect();
    const isInView = elementRect.top >= containerRect.top && elementRect.bottom <= containerRect.bottom;
    // To load page n, scroll through 7th element of page n-1
    const triggerIndex = (page - 1) * limit + 6; // 0-based index for 7th element of previous page
    if (isInView && hasMore && triggerIndex < orderedItems.length) {
      if (lastFetchedPageRef.current === page) {
        setIsLoadingMore(true);
        const nextPage = page + 1;
        lastFetchedPageRef.current = nextPage;
        setPage(nextPage);
        fetchContent(nextPage, limit, true).then(() => {
          setIsLoadingMore(false);
        }).catch(() => setIsLoadingMore(false));
        // Optionally, log for debugging
        console.log("7th element of page", page, "in view! Fetching page", nextPage);
      }
    }
  };

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (container) {
      container.addEventListener('scroll', handleItemsScroll);
      return () => container.removeEventListener('scroll', handleItemsScroll);
    }
  }, [orderedItems, scrollContainerRef]);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="space-y-8">
        <div className="bg-transparent rounded-lg py-4">
          <div className="space-y-4">
            {/* Show Pix Tab Switch - First Line */}
            {!isAlbumView && (
              <div className="flex items-center gap-4">
                <Switch
                  isSelected={pageSettings?.showPixtab || false}
                  onValueChange={handleShowPixTabToggle}
                  size="sm"
                  color="primary"
                  className="flex items-center gap-3"
                />
                <span className="text-sm font-medium text-gray-600">Show Pix Tab</span>
                {!userSettings?.navbar?.pix && <ProBadge />}
              </div>
            )}

            {/* Action Buttons - Second Line */}
            <div className="flex items-center justify-between sm:items-start sm:justify-start gap-x-2 sm:gap-x-3 md:gap-x-4">
              {/* Album first */}
              {!isAlbumView && (
                <button
                  onClick={handleAddAlbum}
                  className="w-1/3 max-w-[200px] flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-6 py-2 sm:py-3 border border-gray-400 bg-gray-100 text-gray-700 rounded-[12px] sm:rounded-[14px] hover:bg-gray-200 transition-colors text-sm sm:text-base"
                >
                  <span className="text-xs sm:text-base">Add Album</span>
                  <img src={PixIcons.AddAlbum} alt="Add Album" className="w-5 h-4 sm:w-6 sm:h-6" />
                </button>
              )}
              {/* Pix second */}
              <button
                onClick={handleAddPixClick}
                className="w-1/3 max-w-[200px] flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-6 py-2 sm:py-3 border border-gray-400 bg-gray-100 text-gray-700 rounded-[12px] sm:rounded-[14px] hover:bg-gray-200 transition-colors text-sm sm:text-base"
              >
                <span className="text-xs sm:text-base">Add Pix</span>
                <img src={PixIcons.AddPix} alt="Add Pix" className="w-5 h-4 sm:w-6 sm:h-6" />
              </button>
              {/* Video third */}
              <button
                onClick={handleAddVideo}
                className="w-1/3 max-w-[200px] flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-6 py-2 sm:py-3 border border-gray-400 bg-gray-100 text-gray-700 rounded-[12px] sm:rounded-[14px] hover:bg-gray-200 transition-colors text-sm sm:text-base"
              >
                <span className="text-xs sm:text-base">Add Video</span>
                <img src={PixIcons.AddVideo} alt="Add Video" className="w-5 h-4 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>
        <UpgradeToPro
          show={showUpgradeModal}
          onClose={() => setShowUpgradeModal(false)}
          description={upgradeDescription}
        />
        {pixPermissions && (
          <Droppable droppableId="content" type="content">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-4"
              >
                {console.log("Debugging orderedItems:", orderedItems)}
                {orderedItems
                  .filter(item => item && item.id != null)
                  .map((item, index) => (
                    <Draggable key={`${item.type}-${item.id}`} draggableId={`${item.type}-${item.id}`} index={index}>
                      {(provided) => (
                        <div
                          ref={el => {
                            provided.innerRef(el);
                            // Store item reference for scrolling
                            if (el) {
                              itemRefs.current[`${item.type}-${item.id}`] = el;
                            }
                            // Set ref for 7th element of previous page
                            if (index === (page - 1) * limit + 6) {
                              seventhElementRef.current = el;
                            }
                          }}
                          {...provided.draggableProps}
                          data-ordered-item-index={index}
                          data-pix-item-id={`${item.type}-${item.id}`}
                          data-pix-item-type={item.type}
                          className='w-full h-auto'
                          onClick={() => setActiveCollectionId(item.id)}
                        >
                          {item.type === 'album' && <AlbumCard album={item} index={index} dragHandleProps={provided.dragHandleProps} draggableProps={provided.draggableProps} />}
                          {item.type === 'image' && <ImageCard imageCard={item} index={index} dragHandleProps={provided.dragHandleProps} draggableProps={provided.draggableProps} toPreviewLink={toPreviewLink} />}
                          {item.type === 'video' && <VideoCard videoCard={item} index={index} dragHandleProps={provided.dragHandleProps} draggableProps={provided.draggableProps} toPreviewLink={toPreviewLink} />}
                        </div>
                      )}
                    </Draggable>
                  ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        )}
        {showImageUpload && (
          <ImageUpload
            onClose={() => setShowImageUpload(false)}
            albumId={albumId}
            libraryImages={libraryImages}
            setLibraryImages={setLibraryImages}
            // Pass new state handlers
            uploadingFiles={uploadingFiles}
            setUploadingFiles={setUploadingFiles}
            orderedItems={orderedItems}
            fetchContent={fetchContent}
            // Pass storage/plan info for validation
            totalStorage={totalStorage}
            usedStorage={usedStorage}
            userSettings={userSettings}
            navigate={navigate}
            setUpgradeDescription={setUpgradeDescription}
            setShowUpgradeModal={setShowUpgradeModal}
          />
        )}
        {uploadingFiles.length > 0 && (
          <UploadProgressModal
            items={uploadingFiles}
            onClose={() => setUploadingFiles([])}
          />
        )}
        {showVideoLinkInput && (
          <VideoLinkInputModal
            onClose={() => setShowVideoLinkInput(false)}
            onSubmit={handleVideoSubmit}
          />
        )}
        {showUpdateThumbnailModal && (
          <UpdateThumbnailModal
            onClose={() => setShowUpdateThumbnailModal(null)}
            onThumbnailUpdated={(thumbnailUrl) =>
              handleUpdateThumbnail(showUpdateThumbnailModal, thumbnailUrl)
            }
            currentThumbnail={
              orderedItems.find((item) => item.id === showUpdateThumbnailModal && item.type === 'album')?.bannerImages?.map(img => img.url) || []
            }
            currentContentIds={
              orderedItems.find((item) => item.id === showUpdateThumbnailModal && item.type === 'album')?.bannerImages?.map(img => img.libraryId) || []
            }
          />
        )}
      </div>
    </DragDropContext>

  );
};

export default MediaControlsWithAlbums;