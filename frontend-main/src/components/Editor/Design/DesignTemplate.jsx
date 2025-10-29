import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Trash2 } from "lucide-react";
import { useDesign } from "../../../contexts/DesignContext";
import { designApi } from "../../../services/design";
import TemplateDisplayer from "./TemplateDisplayer.jsx";
import showToast from '../../../utils/showToast.js';
import UpgradeToPro from '../../common/UpgradeToPro';
import { Button } from "@heroui/react";
import { templateAPI } from "../../../services/template.js";
import { useProfile } from "../../../contexts/ProfileContext.jsx";

export default function DesignTemplate() {
  const { profile } = useProfile();
  const { updateDesignConfig, designConfig, saveDesign } = useDesign();
  const [activeFilter, setActiveFilter] = useState("Saved");
  const [savedTemplates, setSavedTemplates] = useState([]);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [designName, setDesignName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [clientId, setClientId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const canSaveThemes = useSelector(
    (state) => state.auth.userSettings?.save_theme
  );

  const [selectedTemplateId, setSelectedTemplateId] = useState(null);

  const [suggestedTemplates, setSuggestedTemplates] = useState([])

  const getDesignProps = (designConfig) => {
        if (!designConfig){ return { bgProps: null, headerTextIcons: null, svgColor: null, }};

        const { appearance, page_props, desktop_background } = designConfig;
        const backgroundType = appearance?.background;

        console.log("Hello how are you", designConfig)

        let bgProps = null;

        if (backgroundType === "solid") {
            bgProps = {
            type: "solid",
            color: page_props?.background,
            };
        }

        if (backgroundType === "gradient") {
            bgProps = {
            type: "gradient",
            colors: page_props?.background,
            gradientType: page_props?.gradient_type || "linear",
            };
        }

        if (backgroundType === "dualColor") {
            bgProps = {
            type: "dual",
            colors: page_props?.background,
            gradientType: page_props?.gradient_type || "linear",
            };
        }

        if (backgroundType === "image") {
            bgProps = {
            type: "image",
            imageUrl: appearance?.background_image_url || designConfig?.background_source_url || "",
            };
        }

        if (backgroundType === "video") {
            bgProps = {
            type: "video",
            videoUrl: appearance?.background_video_url || designConfig?.background_mediaUrl || "",
            thumbnail: appearance?.background_thumbnail || "",
            };
        }

        if (backgroundType === "animation") {
            bgProps = {
            type: "animation",
            animationType: page_props?.animation,
            backgroundColor: page_props?.background,
            };
        }

        function getContrastColor(hex) {
            // Remove hash if present
            hex = hex.replace("#", "");

            // Convert shorthand form (#fff) to full form (#ffffff)
            if (hex.length === 3) {
                hex = hex.split("").map(c => c + c).join("");
            }

            // Convert to RGB
            const r = parseInt(hex.substr(0, 2), 16);
            const g = parseInt(hex.substr(2, 2), 16);
            const b = parseInt(hex.substr(4, 2), 16);

            // Calculate luminance
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

            // Return black or white based on luminance threshold
            return luminance > 0.5 ? "#000000" : "#ffffff";
        }

        const headerTextIconsClr = page_props ? page_props["header-text-icons"] : undefined;
        const socialIconsSVGColor = headerTextIconsClr ? getContrastColor(headerTextIconsClr) : undefined;

        return {
            bgProps,
            headerTextIcons: headerTextIconsClr || "black",
            svgColor: socialIconsSVGColor || "white",
        };
  };

  const getOuterBackgroundStyle = (designProps) => {
    if (!designProps?.bgProps) return {};
    if (designProps?.bgProps?.type === "video") return {};
    switch (designProps?.bgProps?.type) {
      case "solid":
        return { backgroundColor: designProps?.bgProps?.color[0] };
      case "gradient": {
        if (designProps?.bgProps.gradientType === "radial") {
          return {
            backgroundImage: `radial-gradient(circle at center, ${designProps?.bgProps?.colors.join(", ")})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "110% 110%", // make it larger than box
            backgroundPosition: "center",
          };
        }
        if (designProps?.bgProps?.gradientType === "diagonal") {
          return {
            backgroundImage: `linear-gradient(45deg, ${designProps?.bgProps?.colors.join(", ")})`, // 45° diagonal
          };
        }
        return {
          backgroundImage: `linear-gradient(${designProps?.bgProps?.colors.join(", ")})`,
        };
      }
      case "dual":
        return {
          backgroundImage: `linear-gradient(${designProps?.bgProps?.colors.join(", ")})`,
        };
      case "image":
        return {
          backgroundImage: `url(${designProps?.bgProps?.imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        };
      default:
        return {};
    }
  };

  useEffect(() => {
    const getSuggestedTemplates = async () => {
      const res = await templateAPI.getSuggestions();
      console.log("sugg", res.data.templates);
      if(res.success){

        const mappedTemplates = res?.data?.templates?.map(template => {
            const design = template.design_json?.design;
            const design_props = design ? getDesignProps(design) : {};
            const bgVar = design_props ? getOuterBackgroundStyle(design_props) : {};

            return {
                design_id: template.suggested_design_id,
                category: template?.design_json?.description?.split(" ")?.[0] || "General",
                backgroundImage: design?.appearance?.background_image_url || "/assets/Backgrounds.svg",
                profileName: profile?.profileName || "Title",
                profileTitle: template?.design_json?.components?.[0]?.props?.description || template.name,
                profileImage: profile?.profileImage || profile?.avatar,
                sections: template?.design_json?.components
                ?.filter(comp => comp?.props?.title || comp?.props?.videoTitle)
                ?.map(comp => comp?.props?.title || comp?.props?.videoTitle) || [],
                design,
                template_name: template?.name,
                description: template?.description,
                outerBgStyle: bgVar
            };
        }); 

        setSuggestedTemplates(mappedTemplates);
      }
    }

    getSuggestedTemplates()
  }, [profile])
  
      
  const handleSaveThemeClick = () => {
    if (canSaveThemes) {
      // If user has permission, show the regular save modal
      setShowSaveModal(true);
    } else {
      // Otherwise, show the upgrade modal
      setShowUpgradeModal(true);
    }
  };

  const filters = ["All", "Saved", "Recommended"];

  useEffect(() => {
    const fetchClientId = async () => {
      setClientId("mock_client_id"); // Replace with actual auth logic
    };
    fetchClientId();
  }, []);

  useEffect(() => {
    if (!clientId) return;
    const fetchSavedDesigns = async () => {
      const response = await designApi.getSavedDesigns();
      console.log("saved templates", response)
      if (response.success) {
        setSavedTemplates(
          response.data.map((item) => ({
            ...item.design_json,
            design_id: item.design_id,
          })) || []
        );
      } else {
        console.warn("No saved designs found:", response.message);
      }
    };
    fetchSavedDesigns();
  }, [clientId]);

  const getFilteredTemplates = () => {
    if (activeFilter === "All") return [...savedTemplates, ...suggestedTemplates];
    if (activeFilter === "Saved") return savedTemplates;
    if (activeFilter.toLowerCase() === "recommended") return suggestedTemplates;
    return savedTemplates.filter(
      (template) => template.category?.toLowerCase() === activeFilter.toLowerCase()
    );
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  // const handleSaveTemplate = () => {
  //   setShowSaveModal(true);
  // };

  const confirmSaveTemplate = async () => {
    if (!designName.trim()) {
      setErrorMessage("Please enter a name for the design.");
      showToast({
        title: 'Error',
        description: 'Please enter a name for the design.',
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      return;
    }
    if (!clientId) {
      setErrorMessage("Client ID is not available.");
      showToast({
        title: 'Error',
        description: 'Client ID is not available.',
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      return;
    }

    const designData = {
      design_id: `saved_${Date.now()}`,
      name: designName,
      category: null,
      backgroundImage:
        designConfig.appearance?.background === "image"
          ? designConfig.appearance?.background_image_url
          : null,
      backgroundColor: designConfig.page_props?.background || "#F4F4F5",
      profileName: designConfig.template?.profileName || "Custom Profile",
      profileTitle: designConfig.template?.profileTitle || "Custom Title",
      profileImage: designConfig.template?.profileImage || null,
      sections: designConfig.template?.sections || ["Demo Link"],
      design: {
        ...designConfig,
        template: {
          category: null,
          profileName: designConfig.template?.profileName || "Custom Profile",
          profileTitle: designConfig.template?.profileTitle || "Custom Title",
          sections: designConfig.template?.sections || ["Demo Link"],
          backgroundImage: designConfig.appearance?.background === "image" ? designConfig.appearance?.background_image_url : null,
          backgroundColor: designConfig.page_props?.background || "#F4F4F5",
        },
      },
    };

    const response = await saveDesign(designData);
    if (response.success) {
      setSavedTemplates([...savedTemplates, designData]);
      setShowSaveModal(false);
      setDesignName("");
      setErrorMessage("");
      showToast({
        title: 'Success',
        description: `Design "${designName}" saved successfully.`,
        color: 'success',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
    } else {
      setErrorMessage(response.message || "Failed to save design.");
      showToast({
        title: 'Error',
        description: response.message || 'Failed to save design.',
        color: 'danger',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
    }
  };

  const handleApplyTheme = (design_id) => {
  setSelectedTemplateId(design_id); // mark as selected

  // const 

  const template = templatesToShow.find((t) => t.design_id === design_id);
  if (template) {
    const designToApply = {
        ...template.design,
        template: {
          profileName: template.profileName,
          profileTitle: template.profileTitle,
          sections: template.sections,
          backgroundImage: template.backgroundImage,
          backgroundColor: template.backgroundColor,
        },
        appearance: {
          ...template.design.appearance,
          background: template?.design?.appearance?.background || "solid",
          background_image_url: template?.backgroundImage || template.design.appearance?.background_image_url,
          background_video_url: template?.design?.appearance?.background_video_url,
          background_thumbnail: template?.design?.appearance?.background_thumbnail,
        },
        page_props: {
          ...template?.design?.page_props,
          background: template?.backgroundColor || template?.design?.page_props?.background || "#F4F4F5",
          gradient_type: template?.design?.page_props?.gradient_type || "linear",
          filter: template?.design?.page_props?.filter || "none",
        },
      };
    updateDesignConfig(designToApply);
    showToast({
      title: 'Success',
      description: `Theme "${template.name}" applied successfully.`,
      color: 'success',
      shouldShowTimeoutProgress: true,
      timeout: 3000,
    });
  }
};

  // const handleApplyTheme = (design_id) => {
  //   const template = savedTemplates.find((t) => t.design_id === design_id);
  //   if (template) {
  //     const designToApply = {
  //       ...template.design,
  //       template: {
  //         profileName: template.profileName,
  //         profileTitle: template.profileTitle,
  //         sections: template.sections,
  //         backgroundImage: template.backgroundImage,
  //         backgroundColor: template.backgroundColor,
  //       },
  //       appearance: {
  //         ...template.design.appearance,
  //         background: template.design.appearance?.background || "solid",
  //         background_image_url: template.backgroundImage || template.design.appearance?.background_image_url,
  //         background_video_url: template.design.appearance?.background_video_url,
  //         background_thumbnail: template.design.appearance?.background_thumbnail,
  //       },
  //       page_props: {
  //         ...template.design.page_props,
  //         background: template.backgroundColor || template.design.page_props?.background || "#F4F4F5",
  //         gradient_type: template.design.page_props?.gradient_type || "linear",
  //         filter: template.design.page_props?.filter || "none",
  //       },
  //     };
  //     updateDesignConfig(designToApply);
  //     showToast({
  //       title: 'Success',
  //       description: `Theme "${template.name}" applied successfully.`,
  //       color: 'success',
  //       shouldShowTimeoutProgress: true,
  //       timeout: 3000,
  //     });
  //   }
  // };

  const handleDeleteTemplate = (design_id) => {
    setShowDeleteModal(design_id);
  };

  const confirmDeleteTemplate = async () => {
    if (showDeleteModal && clientId) {
      const templateToDelete = savedTemplates.find(t => t.design_id === showDeleteModal);
      const response = await designApi.deleteSavedDesign(showDeleteModal);
      if (response.success) {
        setSavedTemplates(savedTemplates.filter((t) => t.design_id !== showDeleteModal));
        showToast({
          title: 'Success',
          description: `Design "${templateToDelete.name}" deleted successfully.`,
          color: 'success',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
      } else {
        setErrorMessage(response.message || "Failed to delete design.");
        showToast({
          title: 'Error',
          description: response.message || 'Failed to delete design.',
          color: 'danger',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
      }
      setShowDeleteModal(null);
    }
  };

  const templatesToShow = getFilteredTemplates();

  return (
    <div className=" bg-gray-50 w-full">
      <div className="max-w-7xl mx-auto py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-800 p-0">Theme</div>
          <Button
            onPress={handleSaveThemeClick}
            className="flex h-10 items-center justify-center gap-2 rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-200"
            data-focus='border bg-[#F4F4F5] hover:bg-gray-200'
          >
            <span>Save Theme</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.1667 16.5002L4.83333 16.5M13.1667 16.5002L13.8359 16.5C14.7675 16.5 15.2333 16.5 15.5895 16.3185C15.9031 16.1587 16.1587 15.9036 16.3185 15.59C16.5 15.2338 16.5 14.7675 16.5 13.8359V6.68296C16.5 6.30894 16.5 6.12101 16.4601 5.94255C16.4245 5.78333 16.366 5.63043 16.286 5.48829C16.1972 5.33061 16.0725 5.19212 15.8274 4.91982L13.5314 2.36868C13.2474 2.05312 13.1035 1.89317 12.9307 1.77832C12.7752 1.675 12.6035 1.59882 12.4227 1.55239C12.2188 1.5 11.9998 1.5 11.5625 1.5H4.16683C3.23341 1.5 2.76635 1.5 2.40983 1.68166C2.09623 1.84144 1.84144 2.09623 1.68166 2.40983C1.5 2.76635 1.5 3.23341 1.5 4.16683V13.8335C1.5 14.7669 1.5 15.233 1.68166 15.5895C1.84144 15.9031 2.09623 16.1587 2.40983 16.3185C2.766 16.5 3.23249 16.5 4.16409 16.5H4.83333M13.1667 16.5002V13.3308C13.1667 12.3992 13.1667 11.9327 12.9852 11.5765C12.8254 11.2629 12.5698 11.0081 12.2562 10.8483C11.8996 10.6667 11.4336 10.6667 10.5002 10.6667H7.50016C6.56674 10.6667 6.09968 10.6667 5.74316 10.8483C5.42956 11.0081 5.17478 11.2629 5.01499 11.5765C4.83333 11.933 4.83333 12.4001 4.83333 13.3335V16.5M11.5 4.83333H6.5"
                stroke="black"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </Button>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto pt-2 pb-12">
        <div className="mb-4">
          <div className="flex flex-wrap gap-2 border-gray-200">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterClick(filter)}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${activeFilter === filter
                    ? "text-black bg-white rounded-full shadow-sm "
                    : "text-[#71717A] hover:text-gray-700"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="templates-grid-container max-w-6xl mx-auto bg-white rounded-[20px] p-6 border border-[#E4E4E7]">
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 overflow-x-auto sm:overflow-y-auto sm:max-h-[485px] p-2 sm:p-0 scrollbar-hide">
            {templatesToShow.map((template) => (
              <div key={template.design_id} className="flex flex-col items-center" style={{ width: 250 }}>
                <div
                  className={`group relative cursor-pointer transition-all duration-300 hover:scale-102 flex-shrink-0 w-[250px] sm:w-[250px] rounded-lg ${selectedTemplateId === template.design_id ? "border-2 border-[#605BFF]" : "border border-transparent"}`}
                  onClick={() => handleApplyTheme(template.design_id)}
                  style={{ minHeight: 360, minWidth: 250, maxWidth: 250 }}
                >
                  {/* Delete button absolutely positioned at top right of card */}
                  <button
                    onClick={e => { e.stopPropagation(); setShowDeleteModal(template.design_id); }}
                    className="absolute top-2 right-2 z-20 bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-red-700"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                  <TemplateDisplayer template={template} />
                </div>
                {/* Name outside the card outline */}
                <div className="mt-2 text-center text-sm font-medium text-gray-700 w-full">
                  {template.name}
                </div>
              </div>
            ))}
          </div>
        {templatesToShow.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No templates found for "{activeFilter}"</p>
            <p className="text-gray-400 text-sm mt-2">Try selecting a different category</p>
          </div>
        )}
        </div>

      </div>

      {showSaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Save Design</h3>
            <input
              type="text"
              value={designName}
              onChange={(e) => setDesignName(e.target.value)}
              placeholder="Enter design name"
              className="w-full px-3 py-2 border rounded mb-4"
            />
            {errorMessage && <p className="text-red-500 text-sm mb-4">{errorMessage}</p>}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowSaveModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmSaveTemplate}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Delete Design</h3>
            <p className="text-sm text-gray-600 mb-4">Are you sure you want to delete this design?</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowDeleteModal(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteTemplate}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      <UpgradeToPro
        show={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        description="Saving custom themes is a Pro feature. Please upgrade your plan to unlock this and more."
      />
    </div>
  );
}