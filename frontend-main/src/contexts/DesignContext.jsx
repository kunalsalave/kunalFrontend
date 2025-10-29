import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { designApi } from "../services/design";
import _ from "lodash";
import showToast from '../utils/showToast';
import { ToastProvider } from "@heroui/toast";

const DesignContext = createContext();

export function DesignProvider({ children, client_id, username }) {
  const initialDesignConfig = {
    client_id: client_id,
    header_design: {
      Layout: "banner",
      "social-icon-style": "solid"
    },
    color_palate: {
      "palettes": [
        {
          "name": "Warm",
          "primary": "#000000",
          "secondary": "#FF6B6B",
          "tertiary": "#FFFFFF"
        },
        {
          "name": "Classy",
          "primary": "#FFA500",
          "secondary": "#000000",
          "tertiary": "#FFFFFF"
        },
        {
          "name": "Cool",
          "primary": "#00D4AA",
          "secondary": "#FF6B6B",
          "tertiary": "#FFFFFF"
        },
        {
          "name": "Light",
          "primary": "#8BC34A",
          "secondary": "#4A5D23",
          "tertiary": "#FFFFFF"
        },
        {
          "name": "Logo Color",
          "primary": "#8B5CF6",
          "secondary": "#8B4513",
          "tertiary": "#FFFFFF"
        },
        {
          "name": "Logo Color Alt",
          "primary": "#9CA3AF",
          "secondary": "#EF4444",
          "tertiary": "#FFFFFF"
        }
      ],
      "appliedPalette": {
          "name": "Classy",
          "primary": "#FFA500",
          "secondary": "#000000",
          "tertiary": "#FFFFFF"
      },
      "currentPaletteIndex": 2
    },
    appearance: {
      background: "image",
      media_source: null,
      background_library_id: null,
      image_title: null,
      video_title: null,
      video_type: null,
      background_image_url: "",
      background_video_url: "",
      background_thumbnail: ""
    },
    page_props: {
      background: "#F4F4F5",
      "header-text-icons": "#080808",
      gradient_type: "linear",
      color_count: 2,
      filter: "none",
      animation: "snow-confetti"
    },
    link_block: {
      text: "#FFFFFF",
      background: "#FF6B6B"
    },
    card_block: {
      text: "#FFFFFF",
      background: "#FF6B6B",
      "button-text": "#FFFFFF",
      "button-background": "#000000"
    },
    desktop_background: {
      type: "solid",
      background: "#000000",
      gradient_type: "linear",
      color_count: 2
    },
    card_design: {
      style: "stroked",
      radius: "small"
    },
    button_design: {
      style: "soft-shadow",
      radius: "no-radius"
    },
    text_props: {
      titles: "inter",
      subtitles: "montserrat"
    },
    banner_library_id: null,
    background_library_id: null,
    background_source_url: null,
    banner_source_url: null,
    banner_media_url: null,
    background_mediaUrl: null,
    background_thumbnail: null,
    template: {
      id: "default",
      category: "Default",
      backgroundImage: null,
      backgroundColor: "#F4F4F5",
      profileName: "Default Profile",
      profileTitle: "Default Title",
      profileImage: null,
      sections: []
    }
  };

  const [designConfig, setDesignConfig] = useState(initialDesignConfig);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDesign = useCallback(async () => {
    if (!client_id) {
      console.log("No client_id found, using initial design config");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      console.log("Fetching design for clientId:", client_id, "username:", username);
      const response = await designApi.getClientDesign(username);
      console.log("Fetched design response:", response);
      if (response.success && response.data) {
        setDesignConfig(_.merge({}, initialDesignConfig, response.data));
      } else {
        setError(response.message || "Failed to fetch design");
        showToast({
          title: 'Error',
          description: response.message || 'Failed to fetch design',
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
      }
    } catch (err) {
      setError("Failed to fetch design");
      showToast({
        title: 'Error',
        description: 'Network error fetching design',
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      console.error("Error fetching design:", err);
    } finally {
      setIsLoading(false);
    }
  }, [client_id, username]);

  useEffect(() => {
    fetchDesign();
  }, [fetchDesign]);

  const updateClientDesign = useCallback(async (config) => {
    try {
      console.log("Sending update to API with config:", config);
      const response = await designApi.updateClientDesign(config);
      console.log("Update API response:", response);
      if (!response.success) {
        showToast({
          title: 'Error',
          description: response.message || 'Failed to update design',
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        return response;
      }
    } catch (err) {
      console.error("Error updating design:", err);
      showToast({
        title: 'Error',
        description: `Network error: ${err.message}`,
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      return { success: false, message: err.message };
    }
  }, []);

  const debouncedUpdate = useCallback(
    _.debounce((config) => {
      updateClientDesign(config);
    }, 500, { leading: false, trailing: true }),
    [updateClientDesign]
  );

  const updateDesignConfig = useCallback((updates) => {
    setDesignConfig((prev) => {
      const newConfig = _.merge({}, prev, updates);
      console.log("Updating design config with:", updates);
      debouncedUpdate(newConfig);
      return newConfig;
    });
  }, [debouncedUpdate]);

  const saveDesign = useCallback(async (designData) => {
    try {
      console.log("Saving design with data:", designData);
      const response = await designApi.saveClientDesign(designData);
      console.log("Save API response:", response);
      if (!response.success) {
        showToast({
          title: 'Error',
          description: response.message || 'Failed to save design',
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
      }
      return response;
    } catch (err) {
      console.error("Error saving design:", err);
      showToast({
        title: 'Error',
        description: `Network error: ${err.message}`,
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      return { success: false, message: err.message };
    }
  }, []);

  return (
      <DesignContext.Provider
        value={{ designConfig, updateDesignConfig, saveDesign, isLoading, error }}
      >
        {children}
    </DesignContext.Provider>
  );
}

export const useDesign = () => useContext(DesignContext);