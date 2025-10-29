import axios from "axios";

const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    // 	console.log(
    // 		"Using API base URL from window.CONFIG:",
    // 		window.CONFIG.API_BASE_URL
    // 	);
    // 	return window.CONFIG.API_BASE_URL || "http://localhost:8000/api";
    // }

    // const hostname =
    // 	typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    // 	return "http://localhost:8000/api";
    // } else if (hostname.includes("staging")) {
    // 	return "https://staging-api.yourapp.com/api";
    // } else {
    // 	return "http://stage.socialaddress.ai/api";
    // }

    return `${import.meta.env.VITE_API_URL}`;
};

const API_BASE_URL = getApiBaseUrl();

const apiCall = async (endpoint, options = {}) => {
    try {
        const config = {
            url: `${API_BASE_URL}${endpoint}`,
            method: options.method || "GET",
            headers: {
                "Content-Type": options.isMultipart
                    ? "multipart/form-data"
                    : "application/json",
                ...options.headers,
            },
            data: options.body,
            withCredentials: true, // for session cookies
        };

        if (config.method.toUpperCase() === "GET") {
            delete config.data;
        }

        const response = await axios(config);
        console.log(`API call to ${endpoint} succeeded:`, response.data);
        return {
            success: true,
            ...response.data,
            status: response.status,
        };
    } catch (error) {
        if (error.response) {
            const { status, data } = error.response;
            console.error(`API call to ${endpoint} failed:`, { status, data });
            return {
                success: false,
                message: data.message || "Request failed",
                status,
                errorType: data.errorType || null,
                errors: data.errors || {},
                validationError: status === 422,
                clientError: status === 400,
                notFound: status === 404,
                unauthorized: status === 401,
                notVerified:
                    status === 403 && data.errorType === "not_verified",
            };
        }
        console.error(`API call to ${endpoint} error:`, error);
        throw new Error(error.message || "Network error");
    }
};

export const editorApi = {
    addComponent: async ({
        component_type,
        props,
        layout_props,
        layout,
        schedule_enabled,
        schedule_start,
        schedule_end,
        securityGroupIds,
        manual_props,
    }) => {
        try {
            const payload = {
                component_type,
                props,
                layout_props,
                layout,
                schedule_enabled,
                schedule_start,
                schedule_end,
                securityGroupIds,
                manual_props,
            };

            const response = await apiCall("/editor/components", {
                method: "POST",
                body: payload,
            });

            return response;
        } catch (err) {
            console.error("Error in addComponent:", err);
            return {
                success: false,
                message: err.message || "Failed to add component",
                status: err.status || 500,
            };
        }
    },

    deleteComponent: async (componentId) => {
        try {
            const response = await apiCall(
                `/editor/components/${componentId}`,
                {
                    method: "DELETE",
                }
            );

            return response;
        } catch (err) {
            console.error("Error in deleteComponent:", err);
            return {
                success: false,
                message: err.message || "Failed to delete component",
                status: err.status || 500,
            };
        }
    },

    updateComponent: async (componentId, updates) => {
        console.log("Updates in component", updates, componentId)
        try {
            const response = await apiCall(
                `/editor/components/${componentId}`,
                {
                    method: "PATCH",
                    body: updates,
                }
            );

            return response;
        } catch (err) {
            console.error("Error in updateComponent", err);
            return {
                success: false,
                message: err.message || "Failed to update component",
                status: err.status || 500,
            };
        }
    },

    reorderComponents: async (items) => {
        try {

            console.log("Reorder items:", items);
            const response = await apiCall("/editor/components/reorder", {
                method: "POST",
                body: items,
            });

            return response;
        } catch (err) {
            console.error("Error in reorderComponents", err);
            return {
                success: false,
                message: err.message || "Failed to reorder",
                status: err.status || 500,
            };
        }
    },

    getUploadUrl: async (contentType, component_id) => {
        try {
            if (!contentType) {
                return {
                    success: false,
                    message: "Filename and contentType are required",
                    status: 400,
                };
            }

            const response = await apiCall(
                `/editor/components/${component_id}/getupload-url?contentType=${encodeURIComponent(
                    contentType
                )}`,
                {
                    method: "GET",
                }
            );

            return response;
        } catch (err) {
            console.error("Error in getUploadUrl", err);
            return {
                success: false,
                message: err.message || "Failed to get upload URL",
                status: err.status || 500,
            };
        }
    },

    uploadData: async (targetType, targetId, contentType, s3Key) => {
        try {
            if (!targetType || !targetId || !contentType || !s3Key) {
                return {
                    success: false,
                    message:
                        "targetType, targetId, contentType, and s3Key are required",
                    status: 400,
                };
            }

            const response = await apiCall(
                `/editor/${targetType}/${targetId}/upload-data`,
                {
                    method: "POST",
                    body: {
                        contentType,
                        s3Key,
                    },
                }
            );

            return response;
        } catch (err) {
            console.error("Error in uploadData", err);
            return {
                success: false,
                message: err.message || "Failed to upload data",
                status: err.status || 500,
            };
        }
    },

    uploadFromLibrary: async (targetType, libraryId, targetId) => {
        try {
            const response = await apiCall(
                `/editor/${targetType}/${targetId}/${libraryId}/uploadfromLib`,
                {
                    method: "POST",
                }
            );

            return response;
        } catch (err) {
            console.error("Error in uploadFromLibrary", err);
            return {
                success: false,
                message: err.message || "Failed to upload from library",
                status: err.status || 500,
            };
        }
    },
    removeImgformTarget: async (targetType, targetId) => {
        try {
            const response = await apiCall(
                `/editor/${targetType}/${targetId}/removeImage`,
                {
                    method: "POST",
                }
            );
            return response;
        } catch (err) {
            console.error("Error in removeImgformTarget:", err);
            return {
                success: false,
                message: err.message || "Failed to remove image",
                status: err.status || 500,
            };
        }
    },
    deletepopupImage: async (webpageId) => {
        try {
            const response = await apiCall(
                `/editor/webpages/${webpageId}/popup`,
                {
                    method: "DELETE",
                }
            );
            return response;
        } catch (err) {
            console.error("Error in deletepopupImage:", err);
            return {
                success: false,
                message: err.message || "Failed to delete popup image",
                status: err.status || 500,
            };
        }
    },

    getSecurityGroupsForComponent: async (component_id) => {
        try {
            const response = await apiCall(
                `/editor/components/${component_id}/security-groups`,
                {
                    method: "GET",
                }
            );

            return response;
        } catch (err) {
            console.error("Error in getSecurityGroupsForComponent", err);
            return {
                success: false,
                message:
                    err.message ||
                    "Failed to get security groups for component",
                status: err.status || 500,
            };
        }
    },

    addSecurityGroup: async (
        componentId,
        groupIds,
        allowAllSubscribers,
        is_blur
    ) => {
        try {
            const response = await apiCall(
                `/editor/components/${componentId}`,
                {
                    method: "POST",
                    body: { groupIds, allowAllSubscribers, is_blur },
                }
            );

            return response;
        } catch (err) {
            console.error("Error in addSecurityGroup", err);
            return {
                success: false,
                message: err.message || "Failed to add a security group",
                status: err.status || 500,
            };
        }
    },

    removeSecurityGroup: async (componentId, groupIds) => {
        console.log("Removing security groups module comeon:", groupIds);
        try {
            const response = await apiCall(
                `/editor/components/${componentId}/removesecuritygroup`,
                {
                    method: "POST",
                    body: { groupIds },
                }
            );

            return response;
        } catch (err) {
            console.error("Error in deleteSecurityGroup", err);
            return {
                success: false,
                message: err.message || "Failed to remove a security group",
                status: err.status || 500,
            };
        }
    },

    getComponentForOwner: async (page = 1, limit = 10) => {
        try {
            const response = await apiCall(
                `/editor/components?page=${page}&limit=${limit}`,
                {
                    method: "GET",
                }
            );

            return response;
        } catch (err) {
            console.error("Error in getComponentForOwner", err);
            return {
                success: false,
                message: err.message || "Failed to get components for owner",
                status: err.status || 500,
            };
        }
    },
    getWebPage: async (userName) => {
        try {
            console.log("In getWebPage with userName:", userName);
            const response = await apiCall(
                `/editor/${userName}/Owner/Webpage`,
                {
                    method: "GET",
                }
            );

            return response;
        } catch (err) {
            console.error("Error in getWebPage", err);
            return {
                success: false,
                message: err.message || "Failed to get webpage",
                status: err.status || 500,
            };
        }
    },
    updateWebPage: async (updates) => {
        try {
            console.log("UpdateWebpage upfates", updates);
            const response = await apiCall("/editor/webpage", {
                method: "PATCH",
                body: updates,
            });

            return response;
        } catch (err) {
            console.error("Error in updateWebPage", err);
            return {
                success: false,
                message: err.message || "Failed to update webpage",
                status: err.status || 500,
            };
        }
    },

    createWebPage: async ({
        page_settings,
        header,
        title,
        description,
        social_icons,
        popup_status,
        popup_props,
        schedule_start,
        schedule_end,
    }) => {
        try {
            const response = await apiCall("/editor/webpage", {
                method: "POST",
                body: {
                    page_settings: page_settings || {
                        showSubscribe: true,
                        showShareButton: true,
                        showPWA: true,
                    },
                    header: header || null,
                    title: title || null,
                    description: description || null,
                    social_icons: social_icons || null,
                    popup_props: popup_props || null,
                    popup_status: popup_status || false,
                    schedule_start: schedule_start || null,
                    schedule_end: schedule_end || null,
                },
            });

            return response;
        } catch (err) {
            console.error("Error in createWebPage", err);
            return {
                success: false,
                message: err.message || "Failed to create webpage",
                status: err.status || 500,
            };
        }
    },

    addtoDesignTable: async ({
        header_design,
        color_palate,
        appearance,
        page_props,
        link_block,
        card_block,
        desktop_background,
        card_design,
        button_design,
        text_props,
    }) => {
        try {
            const response = await apiCall("/editor/design", {
                method: "POST",
                body: {
                    header_design,
                    color_palate,
                    appearance,
                    page_props,
                    link_block,
                    card_block,
                    desktop_background,
                    card_design,
                    button_design,
                    text_props,
                },
            });

            return response;
        } catch (err) {
            console.error("Error in addtoDesignTable", err);
            return {
                success: false,
                message: err.message || "Failed to add to design table",
                status: err.status || 500,
            };
        }
    },

    updateClientDesign: async (updates) => {
        try {
            const response = await apiCall("/editor/design", {
                method: "PATCH",
                body: updates,
            });

            return response;
        } catch (err) {
            console.error("Error in updateClientDesign", err);
            return {
                success: false,
                message: err.message || "Failed to update client design",
                status: err.status || 500,
            };
        }
    },

    saveClientDesign: async (design_json) => {
        try {
            const response = await apiCall("/editor/save-design", {
                method: "POST",
                body: design_json,
            });

            return response;
        } catch (err) {
            console.error("Error in saveClientDesign", err);
            return {
                success: false,
                message: err.message || "Failed to save client design",
                status: err.status || 500,
            };
        }
    },
    deleteSavedDesign: async (designId) => {
        try {
            const response = await apiCall(`/${designId}/saved-design`, {
                method: "DELETE",
            });

            return response;
        } catch (err) {
            console.error("Error in deleteSavedDesign", err);
            return {
                success: false,
                message: err.message || "Failed to delete saved design",
                status: err.status || 500,
            };
        }
    },

    getManualEdit: async (componentId) => {
        try {
            const response = await apiCall(
                `/editor/components/${componentId}/manual-edit`,
                {
                    method: "GET",
                }
            );
            return response;
        } catch (err) {
            console.error("Error in getManualEdit", err);
            return {
                success: false,
                message: err.message || "Failed to get manual edit",
                status: err.status || 500,
            };
        }
    },

    createManualEdit: async (componentId, properties) => {
        try {
            const response = await apiCall(
                `/editor/components/${componentId}/manual-edit`,
                {
                    method: "POST",
                    body: { properties },
                }
            );
            return response;
        } catch (err) {
            console.error("Error in createManualEdit", err);
            return {
                success: false,
                message: err.message || "Failed to create manual edit",
                status: err.status || 500,
            };
        }
    },

    updateManualEdit: async (componentId, properties) => {
        try {
            const response = await apiCall(
                `/editor/components/${componentId}/manual-edit`,
                {
                    method: "PATCH",
                    body: { properties },
                }
            );
            return response;
        } catch (err) {
            console.error("Error in updateManualEdit", err);
            return {
                success: false,
                message: err.message || "Failed to update manual edit",
                status: err.status || 500,
            };
        }
    },

    deleteManualEdit: async (componentId) => {
        try {
            const response = await apiCall(
                `/editor/components/${componentId}/manual-edit`,
                {
                    method: "DELETE",
                }
            );
            return response;
        } catch (err) {
            console.error("Error in deleteManualEdit", err);
            return {
                success: false,
                message: err.message || "Failed to delete manual edit",
                status: err.status || 500,
            };
        }
    },

    getComponentById: async (componentId) => {
        console.log("why error bro from get")
        try {
            const response = await apiCall(
                `/editor/components/${componentId}`,
                {
                    method: "GET",
                }
            );
            return response;
        } catch (err) {
            console.error("Error in getComponentById", err);
            return {
                success: false,
                message: err.message || "Failed to get component by ID",
                status: err.status || 500,
            };
        }
    },
    getPopUpForOwner: async (userName) => {
        try {
            const response = await apiCall(`/editor/${userName}/Owner/Popup`, {
                method: "GET",
            });
            console.log("popup for owner", response);
            return response;
        } catch (err) {
            console.error("Error in getPopUpByUserName", err);
            return {
                success: false,
                message: err.message || "Failed to get popupinfo",
                status: err.status || 500,
            };
        }
    },
    updatePopupInfo: async (data) => {
    console.log("updating popup info with data:", data);
    try {
        const response = await apiCall(`/editor/webpages/popup`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        console.log("Popup update response:", response);
        return response;

    } catch (err) {
        console.error("Error in updatePopupInfo:", err);
        return {
            success: false,
            message: err.message || "Failed to update popup info",
        };
    }
},
    addPopupSecurityGroups: async (webPageId, security_group_ids,allowAllSubscribers) => {
        try {
            const response = await apiCall(
                `/editor/webpages/${webPageId}/popupSecurityGroup`,
                {
                    method: "POST",
                    body: {
                    security_group_ids: Array.isArray(security_group_ids) ? security_group_ids : [],
                    allowAllSubscribers: !!allowAllSubscribers,
                },
                }
            );
            return response;
        } catch (err) {
            console.error("Error in addPopupSecurityGroups", err);
            return {
                success: false,
                message: err.message || "Failed to add security groups",
                status: err.status || 500,
            };
        }
    },
    removePopupSecurityGroups: async (webPageId, security_group_ids) => {
        try {
            const response = await apiCall(
                `/editor/webpages/${webPageId}/popupSecurityGroup`,
                {
                    method: "DELETE",
                    body: { security_group_ids },
                }
            );
            return response;
        } catch (err) {
            console.error("Error in removePopupSecurityGroups", err);
            return {
                success: false,
                message: err.message || "Failed to remove security groups",
                status: err.status || 500,
            };
        }
    },
};
