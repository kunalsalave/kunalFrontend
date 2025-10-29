import axios from "axios";

const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //   console.log("Using API base URL from window.CONFIG:", window.CONFIG.API_BASE_URL);
    //   return window.CONFIG.API_BASE_URL || "http://localhost:8000/api";
    // }
    // const hostname = typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //   return "http://localhost:8000/api";
    // } else if (hostname.includes("staging")) {
    //   return "https://staging-api.yourapp.com/api";
    // } else {
    //   return "http://stage.socialaddress.ai/api";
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
            data: response.data,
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
        return {
            success: false,
            message: error.message || "Network error",
            status: 500,
        };
    }
};

export const designApi = {
    getClientDesign: async (userName) => {
        try {
            console.log("In getClientDesign with userName:", userName);
            const response = await apiCall(`/view/${userName}/design`, {
                method: "GET",
            });
            return {
                success: response.success,
                data: response.success ? response.data : null,
                message: response.success
                    ? "Design fetched successfully"
                    : response.message,
                status: response.status,
            };
        } catch (err) {
            console.error("Error in getClientDesign:", err);
            return {
                success: false,
                message: err.message || "Failed to fetch client design",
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
        template,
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
                    template,
                },
            });
            return {
                success: response.success,
                data: response.success ? response.data : null,
                message: response.success
                    ? "Design added successfully"
                    : response.message,
                status: response.status,
            };
        } catch (err) {
            console.error("Error in addtoDesignTable:", err);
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
            return {
                success: response.success,
                data: response.success ? response.data : null,
                message: response.success
                    ? "Design updated successfully"
                    : response.message,
                status: response.status,
            };
        } catch (err) {
            console.error("Error in updateClientDesign:", err);
            return {
                success: false,
                message: err.message || "Failed to update client design",
                status: err.status || 500,
            };
        }
    },

    saveClientDesign: async (designData) => {
        try {
            const response = await apiCall("/editor/save-design", {
                method: "POST",
                body: {
                    id: designData.id,
                    name: designData.name,
                    design: designData.design, // Full designConfig
                    category: designData.category,
                    backgroundImage: designData.backgroundImage,
                    backgroundColor: designData.backgroundColor,
                    profileName: designData.profileName,
                    profileTitle: designData.profileTitle,
                    profileImage: designData.profileImage,
                    sections: designData.sections,
                },
            });
            return {
                success: response.success,
                data: response.success ? response.data : null,
                message: response.success
                    ? "Design saved successfully"
                    : response.message,
                status: response.status,
            };
        } catch (err) {
            console.error("Error in saveClientDesign:", err);
            return {
                success: false,
                message: err.message || "Failed to save client design",
                status: err.status || 500,
            };
        }
    },

    getSuggestedDesigns: async (clientId) => {
        try {
            const response = await apiCall(
                `/editor/suggested-designs/${clientId}`,
                {
                    method: "GET",
                }
            );
            return {
                success: response.success,
                data: response.success ? response.data : [],
                message: response.success
                    ? "Suggested designs fetched successfully"
                    : response.message,
                status: response.status,
            };
        } catch (err) {
            console.error("Error in getSuggestedDesigns:", err);
            return {
                success: false,
                message: err.message || "Failed to fetch suggested designs",
                status: err.status || 500,
            };
        }
    },

    deleteSavedDesign: async (designId) => {
        try {
            const response = await apiCall(`/editor/${designId}/saved-design`, {
                method: "DELETE",
            });
            return {
                success: response.success,
                data: response.success ? response.data : null,
                message: response.success
                    ? "Design deleted successfully"
                    : response.message,
                status: response.status,
            };
        } catch (err) {
            console.error("Error in deleteSavedDesign:", err);
            return {
                success: false,
                message: err.message || "Failed to delete saved design",
                status: err.status || 500,
            };
        }
    },

    getSavedDesigns: async () => {
        try {
            const response = await apiCall("/editor/saved-design", {
                method: "GET",
            });
            console.log("saved design", response);
            return {
                success: response.success,
                data: response.success ? response.data : [],
                message: response.success
                    ? "Saved designs fetched successfully"
                    : response.message,
                status: response.status,
            };
        } catch (err) {
            console.error("Error in getSavedDesigns:", err);
            return {
                success: false,
                message: err.message || "Failed to fetch saved designs",
                status: err.status || 500,
            };
        }
    },

    applyClientDesign: async (designId) => {
        try {
            const response = await apiCall(`/editor/saved-design/${designId}`, {
                method: "GET",
            });
            return {
                success: response.success,
                data: response.success ? response.data : null,
                message: response.success
                    ? "Design fetched successfully"
                    : response.message,
                status: response.status,
            };
        } catch (err) {
            console.error("Error in applyClientDesign:", err);
            return {
                success: false,
                message: err.message || "Failed to apply design",
                status: err.status || 500,
            };
        }
    },
    getUploadUrl: async (filename, contentType) => {
        console.log("getting data as this", filename, contentType);
        try {
            const response = await apiCall(
                `/editor/components/1/getupload-url?contentType=${encodeURIComponent(contentType)}`,
                {
                    method: "GET",
                }
            );
            return response;
        } catch (err) {
            console.error("Error in getUploadUrl:", err);
            return {
                success: false,
                message: err.message || "Failed to get upload URL",
                status: err.status || 500,
            };
        }
    },

    uploadData: async (targetType, targetId, data) => {
        try {
            const response = await apiCall(
                `/editor/${targetType}/${targetId}/upload-data`,
                {
                    method: "POST",
                    body: data,
                }
            );
            return response;
        } catch (err) {
            console.error("Error in uploadData:", err);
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
            console.error("Error in uploadFromLibrary:", err);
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

    getMediaLibrary: async (clientId) => {
        try {
            const response = await apiCall(
                `/editor/media-library/${clientId}`,
                {
                    method: "GET",
                }
            );
            return response;
        } catch (err) {
            console.error("Error in getMediaLibrary:", err);
            return {
                success: false,
                message: err.message || "Failed to fetch media library",
                status: err.status || 500,
            };
        }
    },
};
