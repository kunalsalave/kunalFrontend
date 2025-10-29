import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux"; //
import { useLocation, useNavigate } from "react-router-dom";
import ProBadge from "../../common/ProBadge";
import UpgradeToPro from "../../common/UpgradeToPro";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import SecurityGroups from "../../CollectionsArea/SecurityGroups";
import ScheduleComponent from "../../CollectionsArea/ScheduleComponent";
import LayoutSelector from "../../CollectionsArea/LayoutSelector";
import {
  Shield,
  Calendar,
  Layout,
  X,
  Image,
  ChevronDown,
  Plus,
} from "lucide-react";
import ComponentDesign from "./ComponentDesign";
import { editorApi } from "../../../services/editor.js";
import { pixAPI } from "../../../services/pix.js";
import { CalendarDate } from "@internationalized/date";
import showToast from "../../../utils/toast.js";
import ImageUpload from "../../common/ImageUpload.jsx";
import { useDesign } from '../../../contexts/DesignContext';
import QuickAnalytics from "../../CollectionsArea/QuickAnalytics.jsx";
import { fetchClientStorage, fetchClientLimits } from "../../../redux/actions/authActions.js";


// Convert JS Date to CalendarDate

const contentTypes = [
  {
    id: "link",
    name: "Link",
    imagePath: "/assets/AddContentButton/Linkicon.svg",
    color: "bg-blue-500",
  },
  {
    id: "video",
    name: "Video",
    imagePath: "/assets/AddContentButton/Vedioicon.svg",
    color: "bg-green-500",
  },
  {
    id: "image",
    name: "Image",
    imagePath: "/assets/AddContentButton/Imageicon.svg",
    color: "bg-orange-500",
  },
  {
    id: "audio",
    name: "Audio",
    imagePath: "/assets/AddContentButton/MusicIcon.svg",
    color: "bg-red-500",
  },
  {
    id: "space",
    name: "Space",
    imagePath: "/assets/AddContentButton/Spacicon.svg",
    color: "bg-indigo-500",
  },
  {
    id: "feed",
    name: "Feed",
    imagePath: "/assets/AddContentButton/Feedicon.svg",
    color: "bg-purple-500",
  },
  {
    id: "sawall",
    name: "SA Wall",
    imagePath: "/assets/AddContentButton/SAwall.png",
    color: "bg-pink-500",
  },
];


export default function ContentTypes({
  collections,
  setCollections,
  onDragEnd,
  scrollContainerRef,
  libraryImages,
  setLibraryImages,
  activeCollectionId,
  setActiveCollectionId,
  username,
}) {
  const { designConfig } = useDesign();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userSettings, usedStorage, totalStorage, videoCurrent, videoLimit } = useSelector((state) => state.auth);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showContentDropdown, setShowContentDropdown] = useState(false);
  const [showMobileContentSheet, setShowMobileContentSheet] = useState(false);
  const [selectedContent, setSelectedContent] = useState(null);
  const [openSecurityGroupIndex, setOpenSecurityGroupIndex] = useState(null);
  const [openCalendarIndex, setOpenCalendarIndex] = useState(null);
  const [openLayoutIndex, setOpenLayoutIndex] = useState(null);
  const [openQuickAnalytics, setOpenQuickAnalytics] = useState(null);
  const fileInputRefs = useRef({});
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const lastFetchedPageRef = useRef(1);
  const containerRef = useRef(null);
  const seventhElementRef = useRef(null);
  const [isImageUploadOpen, setIsImageUploadOpen] = useState(false); // New state for ImageUpload
  const [selectedComponentId, setSelectedComponentId] = useState(null); // Track component_id for upload
  const componentRefs = useRef({}); // Store references to component elements
  const [upgradetoprodescription, setUpgrade] = useState("This module is a Pro feature. Please upgrade your plan to add it to your page.")
  // const [libraryImages, setLibraryImages] = useState([]);
  const [clicks, setClicks] = useState(null)

  // console.log("Prining lib images : ", libraryImages.length)
  const handleSelectContent = (type) => {
    let isAllowed = userSettings?.[type.id] || false;
    let message = "This module is a Pro feature. Please upgrade your plan to add it to your page.";

    if (type.id === 'video') {
      const isLimitReached = videoLimit > 0 && videoCurrent >= videoLimit;
      if (isLimitReached) {
        isAllowed = false;
        message = `You have reached your limit of ${videoLimit} videos. Upgrade your plan to add more.`;
      }
    }
    if (isAllowed) {
      setSelectedContent(type);
      setShowContentDropdown(false);
      setShowMobileContentSheet(false);
    } else {
      setUpgrade(message);
      setShowUpgradeModal(true);
    }
  };

  // Handle scroll to component based on navigation state
  useEffect(() => {
    // Only trigger if we have specific navigation state from security groups
    if (location.state?.scrollToComponent &&
      location.state?.componentData &&
      location.state?.fromSecurityGroups &&
      collections.length > 0) {

      const componentData = location.state.componentData;
      const componentType = location.state.componentType;

      console.log("Attempting to scroll to component from security groups:", componentData);

      // Clear the navigation state immediately to prevent re-triggering
      if (window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }

      // Give some time for components to render and refs to be set
      const scrollTimeout = setTimeout(() => {
        let targetComponent = null;

        // Try to find the component by different matching criteria
        if (componentData.component_id) {
          // First try: exact component_id match
          targetComponent = collections.find(c => c.component_id === componentData.component_id);
        }

        if (!targetComponent && componentData.id) {
          // Second try: match by id field
          targetComponent = collections.find(c => c.id === componentData.id);
        }

        if (!targetComponent && componentData.props) {
          // Third try: match by content properties (title, etc.)
          targetComponent = collections.find(c => {
            if (c.type === componentType || c.component_type === componentType) {
              // Match by title for different component types
              const targetTitle = componentData.props?.title ||
                componentData.props?.imageTitle ||
                componentData.props?.videoTitle ||
                componentData.props?.audioTitle ||
                componentData.data?.title;
              const componentTitle = c.props?.title ||
                c.props?.imageTitle ||
                c.props?.videoTitle ||
                c.props?.audioTitle;
              return targetTitle && componentTitle && targetTitle === componentTitle;
            }
            return false;
          });
        }

        if (!targetComponent && componentType) {
          // Fourth try: match by type and mediaUrl
          targetComponent = collections.find(c => {
            if (c.type === componentType || c.component_type === componentType) {
              if (componentData.mediaUrl && c.mediaUrl) {
                return componentData.mediaUrl === c.mediaUrl;
              }
              if (componentData.data?.url && c.mediaUrl) {
                return componentData.data.url === c.mediaUrl;
              }
            }
            return false;
          });
        }

        if (targetComponent) {
          console.log("Found target component:", targetComponent);

          // Get the component element reference
          const componentElement = componentRefs.current[targetComponent.component_id];

          if (componentElement && scrollContainerRef?.current) {
            console.log("Scrolling to component element");

            // Scroll within the scroll container
            const container = scrollContainerRef.current;
            const containerRect = container.getBoundingClientRect();
            const elementRect = componentElement.getBoundingClientRect();

            // Calculate scroll position to center the element
            const scrollTop = container.scrollTop + elementRect.top - containerRect.top - (containerRect.height / 2) + (elementRect.height / 2);

            container.scrollTo({
              top: Math.max(0, scrollTop),
              behavior: 'smooth'
            });

            // Add a highlight effect
            componentElement.style.transition = 'all 0.3s ease';
            componentElement.style.boxShadow = '0 0 20px rgba(96, 91, 255, 0.5)';
            componentElement.style.transform = 'scale(1.02)';

            // Remove highlight after 2 seconds
            setTimeout(() => {
              componentElement.style.boxShadow = '';
              componentElement.style.transform = '';
            }, 2000);

            showToast({
              title: "Component Located",
              description: `Scrolled to ${targetComponent.type} component`,
              color: "success",
            });
          } else {
            console.log("Component element reference not found");
          }
        } else {
          console.log("Target component not found in collections");
          showToast({
            title: "Component Not Found",
            description: "The component you're looking for might not be loaded yet or may not exist.",
            color: "warning",
          });
        }
      }, 1000); // Wait 1 second for components to fully render

      return () => clearTimeout(scrollTimeout);
    }
  }, [location.state?.scrollToComponent, location.state?.fromSecurityGroups, collections.length, scrollContainerRef]);

  const sortedContentTypes = useMemo(() => {
    if (!userSettings) {
      return contentTypes;
    }
    return [...contentTypes].sort((a, b) => {
      const isAllowedA = userSettings[a.id] || false;
      const isAllowedB = userSettings[b.id] || false;

      if (!isAllowedA && isAllowedB) {
        return 1;
      }
      if (isAllowedA && !isAllowedB) {
        return -1;
      }
      return 0;
    });
  }, [userSettings]);
  // useEffect(() => {
  //   const fetchLibraryImages = async () => {
  //     const { designConfig } = useDesign(); // Assuming useDesign is available
  //     if (!designConfig?.client_id) return;
  //     try {
  //       const response = await pixAPI.getLibrary(designConfig.client_id);
  //       if (response.success && response.data) {
  //         setLibraryImages(
  //           response.data
  //             .filter((item) => item.type === "image")
  //             .map((item) => ({ id: item.libraryId, src: item.url, title: item.filename }))
  //         );
  //       }
  //     } catch (err) {
  //       console.error("Failed to fetch library images:", err);
  //     }
  //   };
  //   fetchLibraryImages();
  // }, [designConfig?.client_id]);
  const handleImageUpload = async (component_id) => {
    setSelectedComponentId(component_id); // Set the component_id for upload
    setIsImageUploadOpen(true); // Open ImageUpload component
  };

  const handleImagesUploaded = (media) => {

    if (!media || !(media.mediaUrl || media.url || media.imageUrl) || !selectedComponentId) {
      showToast({
        title: "Error",
        description: "Could not update the image in the UI.",
        color: "danger",
      });
      return;
    }

    // Use the first available URL from the standardized response
    const newImageUrl = media.mediaUrl || media.url || media.imageUrl;

    // Find the specific component in your 'collections' array and update its image URL.
    setCollections(prevCollections =>
      prevCollections.map(collection =>
        collection.component_id === selectedComponentId
          ? { ...collection, mediaUrl: newImageUrl } // Update the mediaUrl for the correct component
          : collection
      )
    );

    showToast({
      title: "Success",
      description: "Image updated successfully!",
      color: "success",
    });

    // Clean up the state and close the modal
    setIsImageUploadOpen(false);
    setSelectedComponentId(null);
  };

  const handleRemoveImage = async (component_id) => {
    try {
      const response = await editorApi.removeImgformTarget("component", component_id);
      if (response.success) {
        const newCollections = [...collections];
        const index = newCollections.findIndex((c) => c.component_id === component_id);
        if (index !== -1) {
          newCollections[index].mediaUrl = null; // Clear mediaUrl
          setCollections(newCollections);
        }
        showToast({
          title: "Success",
          description: "Image removed.",
          color: "success",
        });
      } else {
        throw new Error(response.message || "Could not remove image.");
      }
    } catch (err) {
      showToast({
        title: "Error",
        description: err.message || "Failed to remove image.",
        color: "danger",
      });
    }
  };

  const handleRemoveAudio = async (component_id) => {
    try {
      const response = await editorApi.removeImgformTarget("component", component_id);
      if (response.success) {
        const newCollections = [...collections];
        const index = newCollections.findIndex((c) => c.component_id === component_id);
        if (index !== -1) {
          newCollections[index].mediaUrl = null;
          setCollections(newCollections);
        }
        showToast({
          title: "Success",
          description: "Audio removed.",
          color: "success",
        });
      } else {
        throw new Error(response.message || "Could not remove audio.");
      }
    } catch (err) {
      showToast({
        title: "Error",
        description: err.message || "Failed to remove audio.",
        color: "danger",
      });
    }
  };

  const addCollection = async () => {
    if (!selectedContent) return;

    let newCollection;
    switch (selectedContent.id) {
      case "link":
        newCollection = {
          type: "link",
          props: {
            title: "Link Title",
            caption: "No Caption",
            link: "",
            image: null,
            isNew: true, // ✅ track new
          },
          display_order: collections.length + 1,
          enabled: false,
          schedule_enabled: false,
          securityGroupIds: [],
          manual_props: {},
          selectedContent: selectedContent,
        };
        break;
      case "video":
        newCollection = {
          type: "video",
          props: {
            videoTitle: "Video Title",
            caption: "No Caption",
            videoLink: "",
            isNew: true, // ✅ track new
          },
          display_order: collections.length + 1,
          enabled: false,
          schedule_enabled: false,
          securityGroupIds: [],
          manual_props: {},
          selectedContent: selectedContent,
        };
        break;
      case "image":
        newCollection = {
          type: "image",
          layout: "image",
          layout_props: {
            textAlignment: 'left',
            filter: 'crossed',
            aspectRatio: 'natural'
          },
          props: {
            imageTitle: "Image Title",
            caption: "No Caption",
            image: null,
            isNew: true,
          },
          display_order: collections.length + 1,
          enabled: false,
          schedule_enabled: false,
          securityGroupIds: [],
          manual_props: {},
          selectedContent: selectedContent,
        };
        break;
      case "audio":
        newCollection = {
          type: "audio",
          props: { audioTitle: "Audio Title", audioFile: null, isNew: true, },
          display_order: collections.length + 1,
          enabled: false,
          schedule_enabled: false,
          securityGroupIds: [],
          manual_props: {},
          selectedContent: selectedContent,
        };
        break;
      case "space":
        newCollection = {
          type: "space",
          props: { lineType: "thick", lineThickness: 32 },
          display_order: collections.length + 1,
          enabled: true,
          schedule_enabled: false,
          securityGroupIds: [],
          manual_props: {},
          selectedContent: selectedContent,
        };
        break;
      case "feed":
        newCollection = {
          type: "feed",
          props: { feedLink: "", isNew: true, },
          display_order: collections.length + 1,
          enabled: false,
          schedule_enabled: false,
          securityGroupIds: [],
          manual_props: {},
          selectedContent: selectedContent,
        };
        break;
      case "sawall":
        newCollection = {
          type: "sawall",
          props: {
            title: "SA Wall",
            description: "Mobile Apps",
            font: "Montserrat",
            content: '<p style="font-family: Montserrat, sans-serif;">Start typing your content here...</p>',
            selectedColor: "#000000",
          },
          display_order: collections.length + 1,
          enabled: false,
          schedule_enabled: false,
          layout: "solid",
          securityGroupIds: [],
          manual_props: {},
          selectedContent: selectedContent,
        };
        break;
      default:
        return; // Prevent adding invalid types
    }

    try {
      const response = await editorApi.addComponent({
        component_type: newCollection.type,
        props: newCollection.props,
        layout_props: newCollection.layout_props || {},
        layout: newCollection.layout || "classic",
        schedule_enabled: newCollection.schedule_enabled,
        securityGroupIds: newCollection.securityGroupIds,
        manual_props: newCollection.manual_props,
      });

      if (response.success) {
        const addedComponent = {
          ...newCollection,
          component_id: response.component_id,
          props: response.component?.props || newCollection.props, // Prefer backend props
          enabled: response.component?.is_visible ?? newCollection.enabled,
          is_visible: response.component?.is_visible ?? newCollection.enabled,
          schedule_start: response.component?.schedule_start || null,
          schedule_end: response.component?.schedule_end || null,
          schedule_start_local: response.component?.schedule_start || null,
          schedule_end_local: response.component?.schedule_end || null,
          mediaUrl: response.component?.mediaUrl || null,
          allow_all_subscribers: response.component?.allow_all_subscribers || false,
          is_blur: response.component?.is_blur ?? true,
        };
        setCollections((prev) => [addedComponent, ...prev]);
        setSelectedContent(null);
        setShowContentDropdown(false);
        setShowMobileContentSheet(false);
        showToast({
          title: "Success",
          description: `New ${newCollection.type} added`,
          color: "success",
        });
        if (newCollection.type === 'video') {
          dispatch(fetchClientLimits());
        }
      } else {
        showToast({
          title: "Error",
          description: response.message || "Failed to add component",
          color: "danger",
        });
      }
    } catch (err) {
      showToast({
        title: "Error",
        description: err.message || "Failed to add component",
        color: "danger",
      });
    }
  };

  const deleteCollection = async (component_id) => {
    if (!component_id) {
      console.warn("No component_id, skipping delete.");
      return;
    }
    try {
      console.log("Component", component_id);
      const response = await editorApi.deleteComponent(component_id);
      console.log(response.status);
      const componentToDelete = collections.find((col) => col.component_id === component_id);
      if (response.success) {
        setCollections((prev) =>
          prev.filter((col) => col.component_id !== component_id)
        );
        showToast({
          title: "Success",
          description: `Module Deleted Sucessfully`,
          color: "success",
        });
        if (componentToDelete && (componentToDelete.type === 'video' || componentToDelete.type === 'link')) {  //link for resetting the image-grid count
          dispatch(fetchClientLimits());
        }
      } else {
        showToast({
          title: "Error",
          description: response.message || "Failed to Delete Component",
          color: "danger",
        });
      }
    } catch (err) {
      showToast({
        title: "Error",
        description: err || "Failed to Delete component",
        color: "danger",
      });
    }
  };

  const updateCollection = useCallback(
    async (component_id, field, value) => {
      let isManual = true;
      if (!component_id) {
        console.warn("No component_id, skipping update.");
        return;
      }

      const newCollections = [...collections];
      const index = newCollections.findIndex(
        (c) => c.component_id === component_id
      );
      if (index === -1) {
        console.warn("Collection not found:", component_id);
        return;
      }

      const collection = newCollections[index];

      // ✅ If this collection is newly added, override isManual to false
      if (collection.props.isNew) {
        console.log("did this happen??")
        isManual = false;
        // After the first update, mark it as no longer new
        // newCollections[index].props = {
        //   ...newCollections[index].props,
        //   isNew: false,
        // };

      }

      // Handle is_visible separately
      let updateData;
      if (field === "is_visible") {
        updateData = { is_visible: value };
      } else {
        const newProps = { ...collection.props, [field]: value };
        updateData = { props: newProps };
      }

      // Call backend API
      const response = await editorApi.updateComponent(component_id, updateData);

      console.log("whats the res", response);

      if (response.success) {
        if (field === "is_visible") {
          newCollections[index].is_visible = value;
          console.log("this should happen", field, value, newCollections[index].is_visible)
        } else {
          newCollections[index].props = {
            ...collection.props,
            [field]: value,
          };
        }
        setCollections(newCollections);

        console.log('came to success', collection)

        // Show toast only for manual updates
        if (isManual && (field !== "is_visible" || value === true)) {
          showToast({
            title: "Success",
            description: `${collection.type} Meta Data Updated Successfully`,
            color: "success",
          });
        }
      } else {
        if (isManual) {
          showToast({
            title: "Error",
            description: response.message || "Failed to update component",
            color: "danger",
          });
        }
      }
    },
    [collections, setCollections]
  );


  const updateSecurityGroups = async (component_id, { allowAllSubscribers, security_group_ids, is_blur, type, is_secured }) => {
    try {
      const response = await editorApi.addSecurityGroup(
        component_id,
        security_group_ids,
        allowAllSubscribers,
        is_blur,
      );
      if (response.success) {
        const updatedCollections = collections.map((collection) => {
          if (collection.component_id === component_id) {
            return {
              ...collection,
              securityGroupIds: security_group_ids,
              allow_all_subscribers: allowAllSubscribers,
              is_blur: is_blur,
              is_secured: is_secured,
            };
          }
          return collection;
        });
        setCollections(updatedCollections);
        showToast({
          title: "Success",
          description: `Security settings updated for ${type}`,
          color: "success",
        });
        return { success: true };
      } else {
        showToast({
          title: "Error",
          description: response.message || "Failed to update security settings",
          color: "danger",
        });
        return { success: false, message: response.message };
      }
    } catch (error) {
      showToast({
        title: "Error",
        description: error.message || "Failed to update security settings",
        color: "danger",
      });
      return {
        success: false,
        message: error.message || "Failed to update security settings",
        status: error.status || 500,
      };
    }
  };


  const handleAudioUpload = async (component_id, event) => {
    const file = event.target.files[0];
    if (!file) {
      showToast({
        title: "Warning",
        description: "No file selected.",
        color: "warning",
      });
      return;
    }

    // --- START: New Storage Check Logic ---
    const audioSizeMB = file.size / (1024 * 1024);
    const availableStorageMB = totalStorage - usedStorage;

    if (audioSizeMB > availableStorageMB) {
      showToast({
        title: "Storage Limit Exceeded",
        description: `This upload (${audioSizeMB.toFixed(
          2
        )} MB) would exceed your storage limit.`,
        color: "danger",
      });

      if (userSettings?.upgrade_storage) {
        // User can upgrade, so navigate them to the settings page's storage tab
        navigate('/settings', { state: { activeTab: 'storage' } });
      } else {
        // User cannot upgrade directly, show the Pro modal
        setUpgrade("You've run out of storage space. Upgrade to Pro to upload more audio files.");
        setShowUpgradeModal(true);
      }
      return; // Important: Stop the upload process here
    }
    // --- END: New Storage Check Logic ---

    const component = collections.find((c) => c.component_id === component_id);

    if (!component) {
      showToast({
        title: "Error",
        description: "Component not found.",
        color: "danger",
      });
      return;
    }

    try {
      const urlResponse = await editorApi.getUploadUrl(file.type, component_id);

      if (!urlResponse.success) {
        throw new Error(urlResponse.message || "Failed to get upload URL.");
      }

      const uploadUrl = urlResponse.url;
      const s3Key = urlResponse.s3Key;

      const uploadResponse = await fetch(uploadUrl, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload audio to S3.");
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));

      const targetType = "component";
      const targetId = component_id;

      const notifyResponse = await editorApi.uploadData(
        targetType,
        targetId,
        "audio",
        s3Key
      );

      if (notifyResponse.success) {
        dispatch(fetchClientStorage());
        fetchCollections(); // Refreshes the collections list
      }
      showToast({
        title: "Success",
        description: `Audio uploaded successfully!`,
        color: "success",
      });
    } catch (err) {
      showToast({
        title: "Error",
        description: "Audio upload failed",
        color: "danger",
      });
    }
  };

  const handleScheduleSave = async ({
    component_id,
    schedule_enabled,
    schedule_start,
    schedule_end,
  }) => {
    // console.log("Schedule enabled value before saving:", schedule_enabled);
    const response = await editorApi.updateComponent(component_id, {
      schedule_enabled,
      schedule_start,
      schedule_end,
    });
    if (response.success) {
      console.log("Success schedule:", response);
      setCollections((prevCollections) =>
        prevCollections.map((collection) =>
          collection.component_id === component_id
            ? {
              ...collection,
              schedule_enabled,
              schedule_start,
              schedule_end,
              schedule_start_local: schedule_start,
              schedule_end_local: schedule_end,
            }
            : collection
        )
      );
      showToast({
        title: "Success",
        description: `Module Scheduled Successfully`,
        color: "success",
      });
      // Keep the schedule editor open after successful save
    } else {
      showToast({
        title: "Error",
        description: `Failed to Update Schedule`,
        color: "danger",
      });
    }
  };

  const fetchCollections = async (page = 1, limit = 10) => {
    try {
      const response = await editorApi.getComponentForOwner(page, limit);
      console.log("GET COMPONENTS FOR OWNER : ", response);
      setHasMore(response.hasMore || false);
      if (response.success) {
        const contentTypesMap = Object.fromEntries(
          contentTypes.map((type) => [type.id, type])
        );

        const normalizedCollections = (response.components || []).map(
          (component) => {
            const typeInfo = contentTypesMap[component.component_type] || {};
            return {
              ...component,
              props: component.props || component.properties || {},
              type: component.component_type,
              selectedContent: {
                id: typeInfo.id,
                name: typeInfo.name,
                imagePath: typeInfo.imagePath,
                color: typeInfo.color,
              },
              enabled: component.is_visible,
            };
          }
        );

        // If page === 1, replace; else, append
        if (page === 1) {
          setCollections(normalizedCollections);
        } else {
          setCollections((prev) => [...prev, ...normalizedCollections]);
        }

        console.log("Normalized Collections:", normalizedCollections);
      } else {
        showToast({
          title: "Error",
          description: "Failed to fetch components",
          color: "danger",
        });
      }
    } catch (err) {
      showToast({
        title: "Error",
        description: "Failed to fetch components",
        color: "danger",
      });
    }
  };

  // Handle scroll event to detect when 7th element comes into view
  const handleScroll = () => {
    if (!seventhElementRef.current || !scrollContainerRef?.current) return;

    const container = scrollContainerRef.current;
    const seventhElement = seventhElementRef.current;

    const containerRect = container.getBoundingClientRect();
    const elementRect = seventhElement.getBoundingClientRect();

    // Check if the 7th element is in view
    const isInView = elementRect.top >= containerRect.top &&
      elementRect.bottom <= containerRect.bottom;

    // To load page n, scroll through 7th element of page n-1
    // So, if collections.length >= (page-1)*10+7, then 7th element of previous page is visible
    const triggerIndex = (page - 1) * 10 + 6; // 0-based index for 7th element of previous page
    if (isInView && hasMore && triggerIndex < collections.length) {
      // Only fetch if we haven't already fetched this page
      if (lastFetchedPageRef.current === page) {
        const nextPage = page + 1;
        lastFetchedPageRef.current = nextPage;
        setPage(nextPage);
        fetchCollections(nextPage, 10);
        console.log("7th element of page", page, "in view! Fetching page", nextPage);
      }
    }
  };

  useEffect(() => {
    fetchCollections();
  }, [setCollections]); // Only run on mount

  // Set up scroll event listener on the provided scroll container
  useEffect(() => {
    const scrollContainer = scrollContainerRef?.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => {
        scrollContainer.removeEventListener('scroll', handleScroll);
      };
    }
  }, [collections, hasMore, scrollContainerRef]);

  return (
    <>
      <div className="mb-6">
        <div className="hidden sm:flex items-center justify-center gap-4 relative">
          <div className="relative w-full">
            <button
              type="button"
              className="w-full flex items-center justify-between bg-[#F4F4F5] rounded-xl px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onClick={() => setShowContentDropdown(!showContentDropdown)}
            >
              <span className="flex items-center gap-2">
                {selectedContent ? (
                  <div className="flex items-center gap-2 py-1.5">
                    <img
                      src={selectedContent.imagePath}
                      alt={selectedContent.name}
                      className="w-6 h-6 rounded-full"
                    />
                    {selectedContent.name}
                  </div>
                ) : (
                  <div className="flex flex-col items-start justify-start">
                    <span className="text-xs text-[#52525B]">Content</span>
                    <div className="text-sm text-[#11181C]">Select modules to add</div>
                  </div>
                )}
              </span>
              <ChevronDown size={24} strokeWidth={1.5}
                className={`transform transition-transform duration-300 ${showContentDropdown ? "rotate-180" : "rotate-0"
                  }`}
              />
            </button>
            {showContentDropdown && (
              <div className="absolute z-10 mt-1 w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-y-auto max-h-[587px]">
                <div className="p-4 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-bold">Module Type</div>
                    <button
                      onClick={() => setShowContentDropdown(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="overflow-y-auto flex-grow">
                    <div className="flex flex-col gap-1">
                      {sortedContentTypes.map((type) => {
                        let isAllowed = userSettings?.[type.id] || false;
                        if (type.id === 'video') {
                          const isLimitReached = videoLimit > 0 && videoCurrent >= videoLimit;
                          if (isLimitReached) {
                            isAllowed = false;
                          }
                        }

                        return (
                          <div
                            key={type.id}
                            className={`flex items-center justify-between py-2 px-3 rounded-lg transition-all duration-300 ${!isAllowed
                              ? "opacity-60 cursor-not-allowed"
                              : selectedContent?.id === type.id
                                ? "bg-blue-100 ring-1 ring-blue-500"
                                : "hover:bg-gray-100 cursor-pointer"
                              }`}
                            onClick={() => handleSelectContent(type)}
                          >
                            <div className="flex items-center gap-3">
                              <div className="rounded-full w-10 h-10 flex items-center justify-center">
                                {type.imagePath ? (
                                  <img
                                    src={type.imagePath}
                                    alt={type.name}
                                    className="w-10 h-10 rounded-full"
                                  />
                                ) : (
                                  <div
                                    className={`w-10 h-10 ${type.color} rounded-full flex items-center justify-center text-white`}
                                  >
                                    {type.name.charAt(0)}
                                  </div>
                                )}
                              </div>
                              <span className="text-sm font-medium">{type.name}</span>
                            </div>
                            {!isAllowed && <ProBadge />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <button
            onClick={addCollection}
            className="w-2/6 lg:w-2/6 bg-[rgb(96,91,255)] hover:brightness-105 text-white rounded-[14px] px-3 h-[48px] transition-all duration-300 transform hover:scale-105"
            disabled={!selectedContent}
          >
            Add Module
          </button>
        </div>
        <div className="flex sm:hidden">
          <button
            onClick={() => setShowMobileContentSheet(true)}
            className="flex-1 bg-[rgb(96,91,255)] text-white font-semibold rounded-[14px] h-12 flex items-center justify-center shadow-lg hover:bg-[rgb(86,81,245)] transition-all duration-300"
          >
            + Add Module
          </button>
        </div>
      </div>
      {showMobileContentSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:hidden"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowMobileContentSheet(false);
              setSelectedContent(null);
            }
          }}
        >
          <div
            className="bg-white rounded-t-lg w-full p-4 max-h-[80vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center">
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mb-4"></div>
            </div>
            <div className="mb-4 text-center font-bold text-lg">
              Select Module Type
            </div>
            <div className="flex flex-col gap-2">
              {sortedContentTypes.map((type) => {
                const isAllowed = userSettings?.[type.id] || false;

                return (
                  <div
                    key={type.id}
                    className={`flex items-center justify-between py-2 px-3 rounded-lg transition-all duration-300 ${!isAllowed
                      ? "opacity-60 cursor-not-allowed"
                      : selectedContent?.id === type.id
                        ? "bg-blue-100 ring-1 ring-blue-500"
                        : "hover:bg-gray-100 cursor-pointer"
                      }`}
                    onClick={() => handleSelectContent(type)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-full w-10 h-10 flex items-center justify-center">
                        {type.imagePath ? (
                          <img
                            src={type.imagePath}
                            alt={type.name}
                            className="w-10 h-10 rounded-full"
                          />
                        ) : (
                          <div
                            className={`w-10 h-10 ${type.color} rounded-full flex items-center justify-center text-white`}
                          >
                            {type.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <span className="text-sm font-medium">{type.name}</span>
                    </div>

                    {!isAllowed && <ProBadge />}
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => {
                addCollection();
                setShowMobileContentSheet(false);
              }}
              className="mt-6 w-full bg-[rgb(96,91,255)] hover:brightness-105 text-white font-semibold rounded-[14px] h-12 transition-all duration-300"
              disabled={!selectedContent}
            >
              + Add Module
            </button>
          </div>
        </div>
      )}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="collections">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={(el) => {
                provided.innerRef(el);
                containerRef.current = el;
              }}
              className="w-full flex flex-col gap-4"
            >
              {collections.map((collection, index) => (
                <Draggable
                  key={collection.component_id}
                  draggableId={String(collection.component_id)}
                  index={index}
                >
                  {(provided) => (
                    <div
                      key={collection.component_id}
                      ref={(el) => {
                        provided.innerRef(el);
                        // Store component reference for scrolling
                        if (el) {
                          componentRefs.current[collection.component_id] = el;
                        }
                        if (index === (page - 1) * 10 + 6) {
                          seventhElementRef.current = el;
                        }
                      }}
                      {...provided.draggableProps}
                      className=""
                      data-component-id={collection.component_id}
                      data-component-type={collection.type || collection.component_type}
                    >
                      <div className="flex">
                        {/* <div
                          {...provided.dragHandleProps}
                          className="w-10 flex items-center justify-center bg-gray-50 rounded-l-xl"
                        >
                          <svg
                            width="10"
                            height="16"
                            viewBox="0 0 10 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle cx="2" cy="2" r="1" fill="#71717A" />
                            <circle cx="8" cy="2" r="1" fill="#71717A" />
                            <circle cx="2" cy="8" r="1" fill="#71717A" />
                            <circle cx="8" cy="8" r="1" fill="#71717A" />
                            <circle cx="2" cy="14" r="1" fill="#71717A" />
                            <circle cx="8" cy="14" r="1" fill="#71717A" />
                          </svg>
                        </div> */}
                        <div
                          className={`flex flex-col w-full  ${openSecurityGroupIndex === index ||
                              openCalendarIndex === index ||
                              openLayoutIndex === index ||
                              openQuickAnalytics === index
                              ? "border-b-0 rounded-b-none"
                              : ""
                            }`}
                        >
                          <ComponentDesign
                            collection={collection}
                            index={index}
                            deleteCollection={deleteCollection}
                            updateCollection={updateCollection}
                            handleImageUpload={handleImageUpload}
                            handleAudioUpload={handleAudioUpload}
                            fileInputRefs={fileInputRefs}
                            openSecurityGroupIndex={openSecurityGroupIndex}
                            setOpenSecurityGroupIndex={
                              setOpenSecurityGroupIndex
                            }
                            openCalendarIndex={openCalendarIndex}
                            setOpenCalendarIndex={setOpenCalendarIndex}
                            openLayoutIndex={openLayoutIndex}
                            setOpenLayoutIndex={setOpenLayoutIndex}
                            collections={collections}
                            setCollections={setCollections}
                            dragHandleProps={provided.dragHandleProps}
                            handleRemoveImage={handleRemoveImage}
                            handleRemoveAudio={handleRemoveAudio}
                            activeCollectionId={activeCollectionId}
                            setActiveCollectionId={setActiveCollectionId}
                            openQuickAnalytics={openQuickAnalytics}
                            setOpenQuickAnalytics={setOpenQuickAnalytics}
                            clicks={clicks}
                            setClicks={setClicks}
                          />

                          {openSecurityGroupIndex === index && (
                            <div className="w-full border border-[#E4E4E7] border-t-0 rounded-b-[20px] bg-white">
                              <SecurityGroups
                                collectionId={collection.component_id}
                                // securityGroupIds={
                                //   collection.securityGroupIds || []
                                // }
                                allowAllSubscribers={
                                  collection.allow_all_subscribers || false
                                }
                                is_blur={collection.is_blur ?? true}
                                // setSecurityGroupIds={(ids) => {
                                // 	const newCollections = [...collections];
                                // 	newCollections[index].securityGroupIds = ids;
                                // 	setCollections(newCollections);
                                // }}
                                onUpdateSecurity={updateSecurityGroups}
                                updateComponent={editorApi.updateComponent}
                              />
                            </div>
                          )}

                          {openCalendarIndex === index && (
                            <div className="w-full border border-[#E4E4E7] border-t-0 rounded-b-[20px] bg-white">
                              <ScheduleComponent
                                component_id={collection.component_id}
                                onScheduleSave={handleScheduleSave}
                                initialStartDate={
                                  collection.schedule_start_local
                                    ? new Date(collection.schedule_start_local)
                                    : new Date() // today if null
                                }
                                initialEndDate={
                                  collection.schedule_end_local
                                    ? new Date(collection.schedule_end_local)
                                    : null // keep empty if null
                                }
                                initialStartTime={
                                  collection.schedule_start_local
                                    ? {
                                      hour: new Date(collection.schedule_start_local).getHours(),
                                      minute: new Date(collection.schedule_start_local).getMinutes(),
                                    }
                                    : (() => {
                                      const now = new Date();
                                      const nextHour = new Date(now.getTime() + 60 * 60 * 1000);
                                      return { hour: nextHour.getHours(), minute: 0 };
                                    })()
                                }
                                initialEndTime={
                                  collection.schedule_end_local
                                    ? {
                                      hour: new Date(collection.schedule_end_local).getHours(),
                                      minute: new Date(collection.schedule_end_local).getMinutes(),
                                    }
                                    : { hour: 23, minute: 59 }
                                }
                                scheduleEnabled={collection.schedule_enabled}
                                setScheduleEnabled={(enabled) => {
                                  const newCollections = [...collections];
                                  newCollections[index].schedule_enabled =
                                    enabled;
                                  setCollections(newCollections);
                                }}
                              />
                            </div>
                          )}

                          {openLayoutIndex === index && (
                            <div className="w-full border border-[#E4E4E7] border-t-0 rounded-b-[20px] bg-white">
                              <LayoutSelector
                                layout={collection.layout || "classic"}
                                layoutProps={collection.layout_props || {}}
                                setLayout={async (layout) => {
                                  const originalLayout = collection.layout;
                                  const originalLayoutProps = collection.layout_props;

                                  setCollections(prev =>
                                    prev.map((c, i) =>
                                      i === index ? { ...c, layout } : c
                                    )
                                  );

                                  try {
                                    const response = await editorApi.updateComponent(collection.component_id, { layout });

                                    if (!response.success) {
                                      const errorMessage = response?.message || 'Layout change was rejected by the server.';
                                      if (response.status === 403) {
                                        setUpgrade(errorMessage);
                                        setShowUpgradeModal(true);
                                      }
                                      showToast({
                                        title: 'Update Failed',
                                        description: errorMessage,
                                        color: 'danger',
                                      });

                                      // Revert UI change
                                      console.log('Reverting layout to:', originalLayout);
                                      setCollections(prev =>
                                        prev.map((c, i) =>
                                          i === index
                                            ? { ...c, layout: originalLayout, layout_props: originalLayoutProps }
                                            : c
                                        )
                                      );
                                      return;
                                    }

                                    // Success path
                                    if (response.component) {
                                      setCollections(prev =>
                                        prev.map((c, i) =>
                                          i === index
                                            ? {
                                              ...c,
                                              layout: response.component.layout || layout,
                                              layout_props: response.component.layout_props || c.layout_props,
                                            }
                                            : c
                                        )
                                      );
                                    }
                                  } catch (error) {
                                    const errorMessage = error.message || 'An unexpected error occurred.';
                                    console.log('Error during layout update:', errorMessage);
                                    showToast({
                                      title: 'Update Failed',
                                      description: errorMessage,
                                      color: 'danger',
                                    });

                                    // Revert UI change on network error
                                    console.log('Reverting layout to:', originalLayout);
                                    setCollections(prev =>
                                      prev.map((c, i) =>
                                        i === index
                                          ? { ...c, layout: originalLayout, layout_props: originalLayoutProps }
                                          : c
                                      )
                                    );
                                  }
                                }}



                                manualEdit={collection.manual_edit}
                                manualProps={collection.manual_props || {}}
                                setManualEdit={async (enabled) => {
                                  const newCollections = [...collections];
                                  newCollections[index].manual_edit = enabled;
                                  setCollections(newCollections);
                                  if (!enabled) {
                                    await editorApi.deleteManualEdit(collection.component_id);
                                    newCollections[index].manual_props = {};
                                    setCollections(newCollections);
                                  }
                                }}
                                setManualProps={async (props) => {
                                  if (Object.keys(props).length === 0) {
                                    const newCollections = collections.map((c, i) =>
                                      i === index ? { ...c, manual_props: {} } : c
                                    );
                                    setCollections(newCollections);
                                    return;
                                  }

                                  // If props are NOT empty, proceed with the update.
                                  const originalProps = collection.manual_props || {};

                                  // Optimistically update the UI
                                  const optimisticCollections = collections.map((c, i) =>
                                    i === index ? { ...c, manual_props: props } : c
                                  );
                                  setCollections(optimisticCollections);

                                  try {
                                    // Attempt to save the changes
                                    const response = await editorApi.updateManualEdit(collection.component_id, props);
                                    if (!response.success) {
                                      throw new Error(response.message || "Failed to update component design.");
                                    }
                                  } catch (error) {
                                    // If it fails, show an error and revert the UI
                                    showToast({
                                      title: "Update Failed",
                                      description: error.message,
                                      color: "danger",
                                    });
                                    const revertedCollections = collections.map((c, i) =>
                                      i === index ? { ...c, manual_props: originalProps } : c
                                    );
                                    setCollections(revertedCollections);
                                  }
                                }}
                                setLayoutProps={async (props) => {
                                  // Update layout_props in backend and local state
                                  const newCollections = [...collections];
                                  newCollections[index].layout_props = props;
                                  setCollections(newCollections);
                                  await editorApi.updateComponent(collection.component_id, { layout_props: props });
                                }}
                                contentType={collection.type}
                                component_id={collection.component_id}
                                imgSrc={collection.mediaUrl}
                                fetchCollections={fetchCollections}
                                setLibraryImages={setLibraryImages}
                                libraryImages={libraryImages}
                              />
                            </div>
                          )}

                          {openQuickAnalytics === index && (
                            <div className="w-full border border-[#E4E4E7] border-t-0 rounded-b-[20px] bg-white">
                              <QuickAnalytics
                                componentId={collection.component_id}
                                username={username}
                                canAccess={userSettings["quick_analytics"]}
                                setClicks={setClicks}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      {isImageUploadOpen && (
        <ImageUpload
          onClose={() => {
            setIsImageUploadOpen(false);
            setSelectedComponentId(null);
          }}
          onImagesUploaded={handleImagesUploaded}
          libraryImages={libraryImages}
          setLibraryImages={setLibraryImages}
          targetType="component"
          targetId={selectedComponentId}
        />
      )}
      <UpgradeToPro
        show={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        description={upgradetoprodescription}
      />
    </>
  );
}
