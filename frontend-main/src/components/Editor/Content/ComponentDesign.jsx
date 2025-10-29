import React, { useState, useEffect, useRef } from "react";
import { Shield, Calendar, Layout, X, Image, Edit3 } from "lucide-react";
import useDebounce from "../../../hooks/useDebounce.js";
import { editorApi } from "../../../services/editor.js";
import { Switch } from "@heroui/switch";
import { Slider } from "@heroui/react";
import { useDesign } from "../../../contexts/DesignContext.jsx";
import {
  LayoutIcon,
  CalendarIcon,
  SecurityIcon,
  AnalyticsIcon,
} from "./FooterIcons";
import TiptapEditor from "../TipTap/TipTap.jsx";
import showToast from "../../../utils/toast.js";

const MAX_TITLE_LENGTH = 60;
const MAX_CAPTION_LENGTH = 250;

// Drag handle SVG component
const DragHandleSvg = () => (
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

// Convert common Google Drive sharing URLs to an embeddable preview URL
const toPreviewLink = (url) => {
  if (!url) return null;
  try {
    // match /file/d/<id>/ or /d/<id>/ or ?id=<id> or open?id=<id>
    const driveIdMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/) || url.match(/open\?id=([a-zA-Z0-9_-]+)/);
    const id = driveIdMatch ? driveIdMatch[1] : null;
    if (id) return `https://drive.google.com/file/d/${id}/preview`;
    return null;
  } catch (e) {
    return null;
  }
};

export default function ComponentDesign({
  collection,
  index,
  deleteCollection,
  updateCollection,
  handleImageUpload,
  handleAudioUpload,
  fileInputRefs,
  openSecurityGroupIndex,
  setOpenSecurityGroupIndex,
  openCalendarIndex,
  setOpenCalendarIndex,
  openLayoutIndex,
  setOpenLayoutIndex,
  collections,
  setCollections,
  dragHandleProps,
  handleRemoveImage,
  handleRemoveAudio,
  activeCollectionId,
  setActiveCollectionId,
  openQuickAnalytics,
  setOpenQuickAnalytics,
  clicks,
  setClicks,
}) {
  const [showColorPicker, setShowColorPicker] = useState(null);
  // const [sawallFont, setSawallFont] = useState("")
  const { designConfig } = useDesign();
  const [title, setTitle] = useState(
    collection.props.title ||
    collection.props.videoTitle ||
    collection.props.imageTitle ||
    collection.props.audioTitle ||
    ""
  );
  const [caption, setCaption] = useState(collection.props.caption || "");
  const [link, setLink] = useState(
    collection.props.link ||
    collection.props.videoLink ||
    collection.props.feedLink ||
    ""
  );
  const [description, setDescription] = useState(
    collection.props.description || ""
  );
  const [content, setContent] = useState(collection.props.content || "");
  const debouncedContent = useDebounce(content, 500);

  // Local state for sliders to avoid repeatedly calling updateCollection while
  // dragging which caused UI lag. We debounce the updateCollection call.
  const [localLineThickness, setLocalLineThickness] = useState(
    collection.props.lineThickness || 0
  );
  const [showSpacingDropdown, setShowSpacingDropdown] = useState(false);
  const debouncedLineThickness = useDebounce(localLineThickness, 250);

  console.log("collection brother", collection)

  // Update field on blur to avoid frequent API calls while typing
  const handleInputBlur = (field, value) => {
    const { type, props } = collection;
    if (type === 'video' && field === 'link' && value.trim() !== '') {
      const isValidVideoUrl = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be|vimeo\.com|drive\.google\.com)\//i.test(value);
      if (!isValidVideoUrl) {
        showToast({
          title: "Invalid URL",
          description: "Please use a valid YouTube, Vimeo, or Google Drive link.",
          color: "danger",
        });
        // Revert the input to its previous valid state to avoid saving bad data
        setLink("");
        return; // Stop the update process
      }
    }
    let key = null;
    if (field === "title") {
      if (type === "link") key = "title";
      else if (type === "video") key = "videoTitle";
      else if (type === "image") key = "imageTitle";
      else if (type === "audio") key = "audioTitle";
    } else if (field === "caption") {
      key = "caption";
    } else if (field === "link") {
      if (type === "link") key = "link";
      else if (type === "video") key = "videoLink";
      else if (type === "feed") key = "feedLink";
    } else if (field === "description") {
      key = "description";
    }

    if (key !== null) {
      if (props[key] === value) {
        return;
      }
      if (props.isNew) {
        props.isNew = false;
      }
      updateCollection(collection.component_id, key, value);
    }
  };

  const latestValues = useRef({ title, caption, link, description, collection });

  // Keep ref up to date
  useEffect(() => {
    latestValues.current = { title, caption, link, description, collection };
  }, [title, caption, link, description, collection]);

  useEffect(() => {
    console.log("this collection might be new")

    return () => {
      const { title, caption, link, description, collection } = latestValues.current;
      const { type, props } = collection;
      const updates = {};

      if (type === "link" && title && title !== props.title) {
        updates.title = title;
      }
      if (type === "video" && title && title !== props.videoTitle) {
        updates.videoTitle = title;
      }
      if (type === "image" && title && title !== props.imageTitle) {
        updates.imageTitle = title;
      }
      if (type === "audio" && title && title !== props.audioTitle) {
        updates.audioTitle = title;
      }
      if (caption && caption !== props.caption && caption !== "No Caption") {
        updates.caption = caption;
      }
      if (type === "link" && link && link !== props.link) {
        updates.link = link;
      }
      if (type === "video" && link && link !== props.videoLink) {
        updates.videoLink = link;
      }
      if (type === "feed" && link && link !== props.feedLink) {
        updates.feedLink = link;
      }
      if (type === "sawall" && description && description !== props.description) {
        updates.description = description;
      }

      if (Object.keys(updates).length > 0) {
        console.log("Cleanup updates:", updates);
        Object.entries(updates).forEach(([key, value]) => {
          updateCollection(collection.component_id, key, value);
        });
      }
    };
    // 👇 no deps → only runs cleanup on unmount
  }, [updateCollection]);

  useEffect(() => {
    // Only check if the collection is currently visible (enabled)
    if (!collection.is_visible) return;

    const { type, props, mediaUrl } = collection;
    let shouldDisable = false;

    // Check if required content is missing based on collection type
    if (type === "link" && !props.link) {
      shouldDisable = true;
    } else if (type === "video" && !props.videoLink) {
      shouldDisable = true;
    } else if (type === "image" && !mediaUrl) {
      shouldDisable = true;
    } else if (type === "audio" && !mediaUrl) {
      shouldDisable = true;
    } else if (type === "feed" && !props.feedLink) {
      shouldDisable = true;
    } else if (type === "sawall" && (props.content === '<p style="font-family: Montserrat, sans-serif;">Start typing your content here...</p>' || props.content === "<p></p>")) {
      shouldDisable = true;
    }

    // If content is missing and toggle is currently enabled, disable it
    if (shouldDisable) {
      updateCollection(collection.component_id, "is_visible", false);
      showToast({
        title: "Content Removed",
        description: "Toggle disabled because required content was removed.",
        color: "warning",
      });
    }
  }, [
    collection,
    collection.is_visible,
    collection.type,
    collection.props.link,
    collection.props.videoLink,
    collection.props.feedLink,
    collection.props.content,
    collection.mediaUrl,
    collection.component_id,
    updateCollection
  ]);


  const handleToggle = async () => {
    const newEnabled = !collection.is_visible;

    console.log("newenabled", newEnabled, collection);

    if (newEnabled) {
      console.log("something", collection);
      const { type, props, mediaUrl } = collection;
      let isInvalid = false;
      let message = "";

      if (type === "link" && !props.link) {
        isInvalid = true;
        message = "Please add a URL before enabling this link.";
      } else if (type === "video" && !props.videoLink) {
        isInvalid = true;
        message = "Please add a video URL before enabling.";
      } else if (type === "image" && !mediaUrl) {
        isInvalid = true;
        message = "Please upload an image before enabling.";
      } else if (type === "audio" && !mediaUrl) {
        isInvalid = true;
        message = "Please upload an audio file before enabling.";
      } else if (type === "feed" && !props.feedLink) {
        isInvalid = true;
        message = "Please add a feed URL before enabling.";
      } else if (type === "sawall" && props.content === '<p style="font-family: Montserrat, sans-serif;">Start typing your content here...</p>') {
        isInvalid = true;
        message = "Please add a description before enabling.";
      }

      if (isInvalid) {
        showToast({
          title: "Missing Information",
          description: message,
          color: "warning",
        });
        return;
      }
    }

    const originalCollections = collections;
    const newCollections = originalCollections.map((c, i) =>
      i === index ? { ...c, is_visible: newEnabled } : c
    );
    setCollections(newCollections);

    try {
      const response = await editorApi.updateComponent(collection.component_id, {
        is_visible: newEnabled,
      });

      console.log("resforvisible", response, newEnabled)

      if (!response.success) {
        throw new Error(response.message || "Failed to update visibility.");
      }

      showToast({
        title: "Success",
        description: `Module visibility updated`,
        color: "success",
      });
    } catch (err) {
      setCollections(originalCollections);
      showToast({
        title: "Error",
        description: err.message,
        color: "danger",
      });
    }
  };

  useEffect(() => {
    const updateFields = async () => {
      if (
        collection.type === "sawall" &&
        debouncedContent &&
        debouncedContent !== collection.props.content &&
        debouncedContent !== '<p style="font-family: Montserrat, sans-serif;">Start typing your content here...</p>'
      ) {
        console.log("Updating content for sawall:", debouncedContent);
        await updateCollection(collection.component_id, "content", debouncedContent);
      }
    };
    updateFields();
  }, [debouncedContent, collection, updateCollection]);

  // When the debounced slider value changes, persist it to the server
  useEffect(() => {
    if (debouncedLineThickness !== collection.props.lineThickness) {
      updateCollection(
        collection.component_id,
        "lineThickness",
        debouncedLineThickness
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedLineThickness]);

  // Handle click outside to close spacing dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showSpacingDropdown && !event.target.closest('.spacing-dropdown-container')) {
        setShowSpacingDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSpacingDropdown]);

  const colorPalette = [
    [
      "#000000",
      "#404040",
      "#606060",
      "#808080",
      "#A0A0A0",
      "#C0C0C0",
      "#E0E0E0",
      "#F0F0F0",
      "#F8F8F8",
      "#FFFFFF",
    ],
    [
      "#FF0000",
      "#FF4444",
      "#FF8800",
      "#FFFF00",
      "#00FF00",
      "#00FFFF",
      "#4488FF",
      "#0000FF",
      "#8844FF",
      "#FF00FF",
    ],
    [
      "#FFE0E0",
      "#FFE0C0",
      "#FFF0C0",
      "#FFFFF0",
      "#E0FFE0",
      "#E0F8FF",
      "#E0E8FF",
      "#E0E0FF",
      "#F0E0FF",
      "#FFE0F0",
    ],
    [
      "#CC8888",
      "#CC9988",
      "#CCAA88",
      "#CCCC88",
      "#88CC88",
      "#88CCCC",
      "#8899CC",
      "#8888CC",
      "#9988CC",
      "#CC88CC",
    ],
    [
      "#AA4444",
      "#AA6644",
      "#AA8844",
      "#AAAA44",
      "#44AA44",
      "#44AAAA",
      "#4466AA",
      "#4444AA",
      "#6644AA",
      "#AA44AA",
    ],
    [
      "#884444",
      "#886644",
      "#888844",
      "#888844",
      "#448844",
      "#448888",
      "#444488",
      "#444488",
      "#664488",
      "#884488",
    ],
    [
      "#442222",
      "#443322",
      "#444422",
      "#444422",
      "#224422",
      "#224444",
      "#222244",
      "#222244",
      "#332244",
      "#442244",
    ],
  ];

  const customColors = [
    "#808080",
    "#A0A0A0",
    "#00AA44",
    "#CC8866",
    "#88CCFF",
    "#002244",
    "#004488",
    "#0066AA",
    "#0088CC",
  ];

  const isContentValid = (content) => {
    if (!content) return false;

    // Remove whitespace and HTML tags
    const plainText = content.replace(/<[^>]+>/g, "").trim();

    // Check if it's empty or just the placeholder
    return plainText.length > 0 && plainText !== "Start typing your content here...";
  };


  const ColorPicker = () => (
    <div
      className="color-picker absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-50 no-drag"
      style={{ width: "280px" }}
    >
      <div className="grid grid-cols-10 gap-1 mb-3">
        {colorPalette.map((row, rowIndex) =>
          row.map((color, colIndex) => (
            <button
              key={`${rowIndex}-${colIndex}`}
              className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
              onClick={() => {
                updateCollection(
                  collection.component_id,
                  "selectedColor",
                  color
                );
                setShowColorPicker(null);
              }}
            />
          ))
        )}
      </div>
      <div className="border-t pt-3">
        <div className="text-xs font-semibold text-gray-600 mb-2">CUSTOM</div>
        <div className="flex flex-wrap gap-1">
          {customColors.map((color, idx) => (
            <button
              key={idx}
              className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
              onClick={() => {
                updateCollection(
                  collection.component_id,
                  "selectedColor",
                  color
                );
                setShowColorPicker(null);
              }}
            />
          ))}
          <button className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 1V11M1 6H11"
                stroke="#71717A"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <button className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50">
            <Edit3 className="w-3 h-3 text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  );

  const CollectionHeader = ({ collection }) => (
    <div className="flex flex-col p-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={collection.selectedContent.imagePath}
            alt={collection.selectedContent.name}
            className="w-8 h-8 rounded-lg"
          />
          <span className="text-lg font-semibold text-gray-800">
            {collection.selectedContent.name}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
          <button
            onClick={() => deleteCollection(collection.component_id)}
            className="no-drag w-10 h-10 rounded-lg flex items-center justify-center transition-all text-center"
            aria-label="Delete Collection"
          >
            <svg
              width="16"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.66536 7.33333V13.1667M6.33203 7.33333V13.1667M2.9987 4V13.8333C2.9987 14.7668 2.9987 15.2331 3.18035 15.5897C3.34014 15.9033 3.59493 16.1587 3.90853 16.3185C4.2647 16.5 4.73119 16.5 5.66279 16.5H10.3346C11.2662 16.5 11.732 16.5 12.0882 16.3185C12.4018 16.1587 12.6574 15.9033 12.8172 15.5897C12.9987 15.2335 12.9987 14.7675 12.9987 13.8359V4M2.9987 4H4.66536M2.9987 4H1.33203M4.66536 4H11.332M4.66536 4C4.66536 3.22343 4.66536 2.83534 4.79223 2.52905C4.96139 2.12067 5.28563 1.79602 5.69401 1.62687C6.0003 1.5 6.3888 1.5 7.16536 1.5H8.83203C9.6086 1.5 9.99688 1.5 10.3032 1.62687C10.7115 1.79602 11.0359 2.12067 11.2051 2.52905C11.3319 2.83534 11.332 3.22343 11.332 4M11.332 4H12.9987M12.9987 4H14.6654"
                stroke="#71717A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="flex flex-col items-center">
            <Switch
              isSelected={collection.is_visible}
              size="sm"
              color="primary"
              onChange={handleToggle}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const CollectionFooter = ({ collection, index, isActive }) => {
    const handleLayoutClick = () => {
      const newIndex = openLayoutIndex === index ? null : index;
      setOpenLayoutIndex(newIndex);
      if (newIndex !== null) {
        setOpenCalendarIndex(null);
        setOpenSecurityGroupIndex(null);
        setOpenQuickAnalytics(null);
      }
    };

    const handleCalendarClick = () => {
      const newIndex = openCalendarIndex === index ? null : index;
      setOpenCalendarIndex(newIndex);
      if (newIndex !== null) {
        setOpenLayoutIndex(null);
        setOpenSecurityGroupIndex(null);
        setOpenQuickAnalytics(null);
      }
    };

    const handleSecurityClick = () => {
      const newIndex = openSecurityGroupIndex === index ? null : index;
      setOpenSecurityGroupIndex(newIndex);
      if (newIndex !== null) {
        setOpenLayoutIndex(null);
        setOpenCalendarIndex(null);
        setOpenQuickAnalytics(null);
      }
    };

    const handleQuickAnalyticsClick = () => {
      const newIndex = openQuickAnalytics === index ? null : index;
      setOpenQuickAnalytics(newIndex);
      setClicks(null)
      if (newIndex !== null) {
        setOpenLayoutIndex(null);
        setOpenCalendarIndex(null);
        setOpenSecurityGroupIndex(null);
      }
    }

    return (
      <div className="flex items-center justify-between px-8 py-2 border-t border-gray-200">
        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center justify-center gap-3">
            {["sawall", "image", "link"].includes(collection.type) && (
              <button
                onClick={handleLayoutClick}
                className={`rounded-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center p-2 ${(openLayoutIndex === index || isActive.layout)
                  ? "bg-[#605BFF]"
                  : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                <LayoutIcon
                  className="w-4 h-4 lg:w-5 lg:h-5"
                  active={(openLayoutIndex === index || isActive.layout)}
                />
              </button>
            )}
            <button
              onClick={handleCalendarClick}
              className={`rounded-xl p-2 transition-all duration-300 transform hover:scale-110 flex items-center justify-center ${(openCalendarIndex === index || isActive.schedule)
                ? "bg-[#605BFF]"
                : "text-gray-500 hover:text-gray-700"
                }`}
            >
              <CalendarIcon
                className="w-4 h-4 lg:w-5 lg:h-5"
                active={(openCalendarIndex === index || isActive.schedule)}
              />
            </button>
            <button
              onClick={handleSecurityClick}
              className={`rounded-xl p-2 transition-all duration-300 transform hover:scale-110 flex items-center justify-center ${(openSecurityGroupIndex === index || isActive.security)
                ? "bg-[#605BFF]"
                : "text-gray-500 hover:text-gray-700"
                }`}
            >
              <SecurityIcon
                className="w-4 h-4 lg:w-5 lg:h-5"
                active={(openSecurityGroupIndex === index || isActive.security)}
              />
            </button>
            {collection.type === 'link' && (
              <button
                className={`rounded-xl p-2 transition-all duration-300 transform hover:scale-110 flex items-center justify-center ${(openQuickAnalytics === index)
                  ? "bg-[#605BFF]"
                  : "text-gray-500 hover:text-gray-700"
                  }`}
                onClick={handleQuickAnalyticsClick}
              >
                <AnalyticsIcon
                  className="w-4 h-4 lg:w-5 lg:h-5"
                  active={(openQuickAnalytics === index)}
                />
                {/* {clicks != null && (
                  <div className="text-white ml-2">{clicks} {clicks === 1 ? "click" : "clicks"}</div>
                )} */}
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center gap-3">
          <svg
            width="14"
            height="9"
            viewBox="0 0 14 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`transition-all duration-300 transform hover:scale-110 ${openLayoutIndex === index || openCalendarIndex === index || openSecurityGroupIndex === index
              ? 'rotate-180'
              : ''
              }`}
          >
            <path
              d="M12.8332 1.5L6.99984 7.33333L1.1665 1.5"
              stroke="#71717A"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    );
  };

  const ToolbarButton = ({
    children,
    active = false,
    onClick,
    className = "",
  }) => (
    <button
      className={`no-drag w-8 h-8 rounded flex items-center justify-center transition-all hover:bg-gray-100 ${active ? "bg-purple-600 text-white" : "text-gray-600"
        } ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );

  const BoldIcon = () => (
    <svg
      width="10"
      height="14"
      viewBox="0 0 10 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.66699 6.99935H5.41699M1.66699 6.99935V1.16602H5.41699C7.02782 1.16602 8.33366 2.47185 8.33366 4.08268C8.33366 5.69351 7.02782 6.99935 5.41699 6.99935M1.66699 6.99935V12.8327H6.25033C7.86116 12.8327 9.16699 11.5268 9.16699 9.91602C9.16699 8.30518 7.86116 6.99935 6.25033 6.99935H5.41699"
        stroke="#71717A"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const ItalicIcon = () => (
    <svg
      width="10"
      height="14"
      viewBox="0 0 10 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.66699 12.8327H3.33366M3.33366 12.8327H5.00033M3.33366 12.8327L6.66699 1.16602M5.00033 1.16602H6.66699M6.66699 1.16602H8.33366"
        stroke="#71717A"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const UnderlineIcon = () => (
    <svg
      width="12"
      height="14"
      viewBox="0 0 12 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 12.8327H11M2.66667 1.16602V6.16602C2.66667 8.00696 4.15905 9.49935 6 9.49935C7.84095 9.49935 9.33333 6.16602V1.16602"
        stroke="#71717A"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const renderCollectionFields = () => {
    switch (collection.type) {
      case "link":
        return (
          <div
            className={`flex flex-col w-full rounded-[20px] bg-white border border-[#E4E4E7] ${openSecurityGroupIndex === index ||
              openCalendarIndex === index ||
              openLayoutIndex === index ||
              openQuickAnalytics === index
              ? "border-b-0 rounded-b-none" // remove bottom border
              : "" // normal full border
              }`}
            onClick={() => { setActiveCollectionId(collection.component_id) }}
          >
            <div className="flex items-center justify-start px-3 py-3 gap-3">
              <div {...dragHandleProps} className="cursor-grab">
                <DragHandleSvg />
              </div>
              <div className="w-full">
                <CollectionHeader collection={collection} index={index} />
                <div className="px-3 w-full flex justify-between items-start">
                  <div className="flex flex-col justify-start items-start gap-1">
                    <div className="flex items-center w-full">
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onBlur={(e) => handleInputBlur("title", e.target.value)}
                        placeholder="Click to add title"
                        className="text-base font-semibold bg-transparent border-none w-[140px] pl-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 md:pl-1 truncate md:w-[300px]"
                        maxLength={MAX_TITLE_LENGTH}
                      />
                    </div>
                    <div className="flex items-center w-full text-sm text-gray-500">
                      <input
                        type="text"
                        value={caption}
                        placeholder="No Caption"
                        onChange={(e) => setCaption(e.target.value)}
                        onBlur={(e) => handleInputBlur("caption", e.target.value)}
                        className="bg-transparent border-none px-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 w-[140px] truncate md:w-[300px]"
                        maxLength={MAX_CAPTION_LENGTH}
                      />
                    </div>
                    <div className="flex items-center text-sm text-gray-500 w-full">
                      <input
                        type="text"
                        value={link}
                        placeholder="Link"
                        onChange={(e) => setLink(e.target.value)}
                        onBlur={(e) => handleInputBlur("link", e.target.value)}
                        className="bg-transparent border-none px-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 w-[140px] truncate md:w-[300px]"
                      />
                    </div>
                  </div>
                  {collection.mediaUrl ? (
                    <div className="relative w-[72px] h-[72px] mt-3 ml-auto">
                      <img
                        src={collection.mediaUrl}
                        alt={`${collection.type} Thumbnail`}
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <button
                        onClick={() => handleRemoveImage(collection.component_id)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <div
                      className="w-[72px] h-[72px] bg-gray-100 rounded-lg flex items-center justify-center mt-3 ml-auto cursor-pointer"
                      onClick={() => handleImageUpload(collection.component_id)}
                    >
                      <Image size={24} className="text-gray-400" />
                    </div>
                  )}
                </div>
              </div>
            </div>
            <CollectionFooter collection={collection} index={index} isActive={{ layout: collection.manual_edit, schedule: collection.schedule_enabled, security: collection.is_secured || collection.allow_all_subscribers }} />
          </div>
        );
      case "video":
        return (
          <div
            // className="flex flex-col w-full rounded-[20px] border border-gray-200 bg-white" 
            className={`flex flex-col w-full rounded-[20px] bg-white border border-[#E4E4E7] ${openSecurityGroupIndex === index ||
              openCalendarIndex === index ||
              openLayoutIndex === index ||
              openQuickAnalytics === index
              ? "border-b-0 rounded-b-none" // remove bottom border
              : "" // normal full border
              }`}
            onClick={() => setActiveCollectionId(collection.component_id)}
          >
            <div className="flex items-center justify-start px-3 py-3 gap-3">
              <div {...dragHandleProps} className="cursor-grab">
                <DragHandleSvg />
              </div>
              <div className="w-full">
                <CollectionHeader collection={collection} index={index} />
                <div className="px-3 pb-3">
                  <div className="flex-1">
                    <div className="flex items-center w-full">
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onBlur={(e) => handleInputBlur("title", e.target.value)}
                        placeholder="Click to add title"
                        className="text-base font-semibold bg-transparent border-none px-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 w-[140px] truncate md:w-[300px]"
                        maxLength={MAX_TITLE_LENGTH}
                      // style={{ width: `${Math.max(title.length || 8, 8)}ch` }}
                      />
                    </div>
                    <div className="flex items-center w-full text-sm text-gray-500">
                      <input
                        type="text"
                        value={caption}
                        placeholder="No Caption"
                        onChange={(e) => setCaption(e.target.value)}
                        onBlur={(e) => handleInputBlur("caption", e.target.value)}
                        className="bg-transparent border-none px-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 w-[140px] truncate md:w-[300px]"
                        maxLength={MAX_CAPTION_LENGTH}
                      // style={{ width: `${Math.max((caption || 'No Caption').length, 8)}ch` }}
                      />
                    </div>
                    <div className="flex items-center text-sm text-gray-500 w-full">
                      <input
                        type="text"
                        value={link}
                        placeholder="Link"
                        onChange={(e) => setLink(e.target.value)}
                        onBlur={(e) => handleInputBlur("link", e.target.value)}
                        className="bg-transparent border-none px-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 w-[140px] truncate md:w-[300px]"
                      // style={{ width: `${Math.max((link || 'Link').length, 8)}ch` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <CollectionFooter collection={collection} index={index} isActive={{ layout: null, schedule: collection.schedule_enabled, security: collection.is_secured || collection.allow_all_subscribers }} />
          </div>
        );
      case "image":
        return (
          <div
            // className="bg-white flex flex-col justify-center items-center rounded-[20px] border border-gray-200"
            className={`flex flex-col w-full rounded-[20px] bg-white border border-[#E4E4E7] ${openSecurityGroupIndex === index ||
              openCalendarIndex === index ||
              openLayoutIndex === index ||
              openQuickAnalytics === index
              ? "border-b-0 rounded-b-none" // remove bottom border
              : "" // normal full border
              }`}
            onClick={() => setActiveCollectionId(collection.component_id)}
          >
            <div className="flex justify-center items-center w-full gap-3 sm:gap-5 p-3">
              <div className="flex items-center justify-center">
                <div className="cursor-move" {...dragHandleProps}>
                  <DragHandleSvg />
                </div>
              </div>
              <div className="flex flex-col justify-between w-full gap-3 sm:gap-4">
                <div className="flex items-center justify-between w-full pr-1 sm:pr-2">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#F5A524] rounded-lg sm:rounded-xl flex items-center justify-center p-1">
                      <Image className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-base sm:text-lg font-semibold text-gray-900 p-0 justify-center">Image</h2>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className='w-px h-9 bg-gray-300'></div>
                    <button
                      onClick={() => deleteCollection(collection.component_id)}
                      className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="Delete Collection"
                    >
                      <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500">
                        <path d="M9.66536 7.33333V13.1667M6.33203 7.33333V13.1667M2.9987 4V13.8333C2.9987 14.7668 2.9987 15.2331 3.18035 15.5897C3.34014 15.9033 3.59493 16.1587 3.90853 16.3185C4.2647 16.5 4.73119 16.5 5.66279 16.5H10.3346C11.2662 16.5 11.732 16.5 12.0882 16.3185C12.4018 16.1587 12.6574 15.9033 12.8172 15.5897C12.9987 15.2335 12.9987 14.7675 12.9987 13.8359V4M2.9987 4H4.66536M2.9987 4H1.33203M4.66536 4H11.332M4.66536 4C4.66536 3.22343 4.66536 2.83534 4.79223 2.52905C4.96139 2.12067 5.28563 1.79602 5.69401 1.62687C6.0003 1.5 6.3888 1.5 7.16536 1.5H8.83203C9.6086 1.5 9.99688 1.5 10.3032 1.62687C10.7115 1.79602 11.0359 2.12067 11.2051 2.52905C11.3319 2.83534 11.332 3.22343 11.332 4M11.332 4H12.9987M12.9987 4H14.6654" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <div className="flex flex-col items-center">
                      <Switch
                        isSelected={collection.is_visible}
                        size="sm"
                        color="primary"
                        onChange={handleToggle}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-row gap-3 sm:gap-4">
                  <div className="flex justify-start md:flex-shrink-0">
                    <div className="h-[72px] sm:h-[96px] aspect-[1.75] bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg sm:rounded-xl overflow-hidden relative border group cursor-pointer"
                      onClick={() => handleImageUpload(collection.component_id)}
                    >
                      {collection.mediaUrl?.includes('drive.google.com') ? (
                        (() => {
                          const previewUrl = toPreviewLink(collection.mediaUrl);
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
                              onError={() => console.error('Failed to load Google Drive preview iframe')}
                            />
                          ) : (
                            <div className="text-xs text-center text-gray-500 p-4">Invalid Google Drive link.</div>
                          );
                        })()
                      ) : collection.mediaUrl ? (
                        <img src={collection.mediaUrl} alt="Uploaded image" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <Image size={24} className="text-gray-400" />
                        </div>
                      )}
                      {collection.mediaUrl && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleRemoveImage(collection.component_id) }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 px-1 sm:px-0">
                    <div className="flex items-center gap-1 sm:gap-2 mb-2">
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onBlur={(e) => handleInputBlur("title", e.target.value)}
                        className="text-[16px] lg:text-xl font-semibold text-gray-900 w-full border-b border-transparent focus:outline-none focus:border-0 focus:ring-0 max-w-[100px] md:max-w-[270px] truncate"
                        placeholder="Click to add title"
                        maxLength={MAX_TITLE_LENGTH}
                      />
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2 mb-2">
                      <input
                        type="text"
                        value={caption}
                        placeholder="No Caption"
                        onChange={(e) => setCaption(e.target.value)}
                        onBlur={(e) => handleInputBlur("caption", e.target.value)}
                        className="text-[12px] text-gray-500 w-full border-b border-transparent focus:outline-none focus:border-0 focus:ring-0 max-w-[100px] md:max-w-[270px] truncate"
                        maxLength={MAX_CAPTION_LENGTH}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <CollectionFooter collection={collection} index={index} isActive={{ layout: collection.manual_edit, schedule: collection.schedule_enabled, security: collection.is_secured || collection.allow_all_subscribers }} />
            </div>
          </div>
        );
      case "audio":
        return (
          <div
            // className="flex flex-col w-full rounded-[20px] border border-gray-200 bg-white" 
            className={`flex flex-col w-full rounded-[20px] bg-white border border-[#E4E4E7] ${openSecurityGroupIndex === index ||
              openCalendarIndex === index ||
              openLayoutIndex === index ||
              openQuickAnalytics === index
              ? "border-b-0 rounded-b-none" // remove bottom border
              : "" // normal full border
              }`}
            onClick={() => setActiveCollectionId(collection.component_id)}
          >
            <div className="flex items-center justify-start px-3 py-3 gap-3">
              <div {...dragHandleProps} className="cursor-grab">
                <DragHandleSvg />
              </div>
              <div className="w-full">
                <CollectionHeader collection={collection} index={index} />
                <div className="px-3 pb-3">
                  <div className="flex-1">
                    <div className="flex items-center w-full">
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onBlur={(e) => handleInputBlur("title", e.target.value)}
                        placeholder="Click to add title"
                        className="text-base font-semibold bg-transparent border-none px-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 w-[140px] truncate md:w-[300px]"
                        maxLength={MAX_TITLE_LENGTH}
                      // style={{ width: `${Math.max(title.length || 8, 8)}ch` }}
                      />
                    </div>
                    <div className="mt-3">
                      {collection.mediaUrl ? (
                        <div className="flex items-center gap-2">
                          <audio controls className="w-full">
                            <source
                              src={collection.mediaUrl}
                              type="audio/mpeg"
                            />
                            Your browser does not support the audio element.
                          </audio>
                          <button
                            onClick={() => handleRemoveAudio(collection.component_id)}
                            className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <label
                          htmlFor={`audio-upload-${index}`}
                          className="w-full bg-[#605BFF] rounded-lg p-3 flex items-center justify-center cursor-pointer text-white"
                        >
                          Upload MP3
                          <input
                            id={`audio-upload-${index}`}
                            type="file"
                            accept="audio/mpeg,audio/mp3"
                            className="hidden"
                            onChange={(e) => handleAudioUpload(collection.component_id, e)}
                            ref={(el) => (fileInputRefs.current[`audio-${index}`] = el)}
                          />
                        </label>

                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <CollectionFooter collection={collection} index={index} isActive={{layout:null, schedule:collection.schedule_enabled, security:collection.is_secured || collection.allow_all_subscribers}}/>
          </div>
        );
      case "space":
        return (
          <div className="flex flex-col w-full rounded-[20px] border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 bg-white" onClick={() => setActiveCollectionId(collection.component_id)}>
            <div className="flex items-center justify-start px-3 py-3 gap-3">
              <div {...dragHandleProps} className="cursor-grab">
                <DragHandleSvg />
              </div>
              <div className="w-full">
                <CollectionHeader collection={collection} index={index} />
                <div className="px-3 pb-3">
                  <div className="p-4 rounded-lg flex flex-col w-full gap-5">
                    {/* <h3 className="text-base font-medium text-gray-700 mb-3">
                      Spacing Options
                    </h3> */}
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
                      <Slider
                        className=""
                        value={localLineThickness}
                        defaultValue={collection.props.lineThickness || 50}
                        minValue={0}
                        maxValue={600}
                        step={1}
                        color="primary"
                        showTooltip={true}
                        size="sm"
                        onChange={(value) => setLocalLineThickness(value)}
                        classNames={{
                          track: "w-full sm:w-[80%] flex-shrink"
                        }}
                      />
                      <div className="w-full sm:w-auto relative spacing-dropdown-container">
                        <div
                          onClick={() => setShowSpacingDropdown(!showSpacingDropdown)}
                          className="py-2 px-3 border border-[#E4E4E7] rounded-xl text-sm bg-[#F4F4F5] cursor-pointer text-gray-700 focus:outline-none focus:ring-0 flex items-center justify-between w-full sm:w-[174px]"
                        >
                          <span>{localLineThickness}px</span>
                          <svg
                            width="14"
                            height="9"
                            viewBox="0 0 14 9"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className={`transition-transform duration-200 ml-2 ${showSpacingDropdown ? 'rotate-180' : ''}`}
                          >
                            <path
                              d="M12.8332 1.5L6.99984 7.33333L1.1665 1.5"
                              stroke="#A1A1AA"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>

                        {showSpacingDropdown && (
                          <div className="absolute top-full left-0 mt-1 w-full bg-white border-[#E4E4E7] rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                            {[8, 16, 32, 64, 128, 256, 512].map((val) => (
                              <div
                                key={val}
                                onClick={() => {
                                  setLocalLineThickness(val);
                                  updateCollection(
                                    collection.component_id,
                                    "lineThickness",
                                    val
                                  );
                                  setShowSpacingDropdown(false);
                                }}
                                className={`px-3 py-2 hover:bg-[#E4E4E7] text-sm bg-[#F4F4F5]`}
                              >
                                {val}px
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      {/* <span className="text-sm text-gray-500">
                        Current: {localLineThickness}px
                      </span> */}
                    </div>
                    <div className="flex flex-col gap-10">
                      <div className="flex items-center justify-center sm:justify-start gap-4">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                          {["thin", "thick", "dash", "none"].map((type) => (
                            <label
                              key={type}
                              className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                            >
                              <input
                                type="radio"
                                name="lineStyle"
                                value={type}
                                checked={collection.props.lineType === type}
                                onChange={() =>
                                  updateCollection(
                                    collection.component_id,
                                    "lineType",
                                    type
                                  )
                                }
                                className="accent-[#605BFF] outline-none focus:outline-none focus-visible:outline-none focus:ring-0"
                              />
                              {type.charAt(0).toUpperCase() + type.slice(1)}{" "}
                              Line
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case "feed":
        return (
          <div className="flex flex-col w-full rounded-[20px] border border-gray-200 bg-white" onClick={() => setActiveCollectionId(collection.component_id)}>
            <div className="flex items-center justify-start px-3 py-3 gap-3">
              <div {...dragHandleProps} className="cursor-grab">
                <DragHandleSvg />
              </div>
              <div className="w-full">
                <CollectionHeader collection={collection} index={index} />
                <div className="px-3 pb-3">
                  <div className="flex-1">
                    <div className="flex items-center text-sm text-gray-500 w-full">
                      <input
                        type="text"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        onBlur={(e) => handleInputBlur("link", e.target.value)}
                        className="bg-transparent border-none px-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 w-[140px] truncate md:w-[300px]"
                        placeholder="Enter Feed URL"
                      // style={{
                      //   width: `${Math.max(
                      //     (link || "Enter Feed URL").length,
                      //     8
                      //   )}ch`,
                      // }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case "sawall":
        return (
          <div
            // className="flex flex-col w-full rounded-[20px] border border-gray-200 bg-white" 
            className={`flex flex-col w-full rounded-[20px] bg-white border border-[#E4E4E7] ${openSecurityGroupIndex === index ||
              openCalendarIndex === index ||
              openLayoutIndex === index ||
              openQuickAnalytics === index
              ? "border-b-0 rounded-b-none" // remove bottom border
              : "" // normal full border
              }`}
            onClick={() => setActiveCollectionId(collection.component_id)}
          >
            <div className="flex items-center justify-center px-3 py-3 gap-3">
              <div {...dragHandleProps} className="flex cursor-grab pt-3">
                <DragHandleSvg />
              </div>
              <div className="w-full">
                <CollectionHeader collection={collection} index={index} />
                <div className="px-3 pb-3">
                  <div className="flex flex-col gap-2 mb-1">
                    <div className="flex items-center w-full">
                      <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        onBlur={(e) => handleInputBlur("description", e.target.value)}
                        placeholder="Click to add description"
                        className="text-[16px] lg:text-xl font-semibold w-full text-gray-800 bg-transparent border-none px-1 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 max-w-[50%] truncate"
                      />
                    </div>
                    <TiptapEditor
                      content={
                        content ||
                        '<p style="font-family: Montserrat, sans-serif;">Start typing your content here...</p>'
                      }
                      onChange={setContent}
                      font={designConfig.text_props?.titles}
                      textColor={collection.props.selectedColor || "#000000"}
                      // setFont={setSawallFont}
                      updateCollection={updateCollection}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200 w-full"></div>
            <CollectionFooter collection={collection} index={index} isActive={{ layout: collection.manual_edit, schedule: collection.schedule_enabled, security: collection.is_secure || collection.allow_all_subscribers }} />
          </div>
        );
      default:
        return null;
    }
  };

  return renderCollectionFields();
}