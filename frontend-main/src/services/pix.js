import axios from "axios";

// Helper function to get the API base URL for Pix
const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //   console.log("Using API base URL from window.CONFIG:", window.CONFIG.API_BASE_URL);
    //   return window.CONFIG.API_BASE_URL || "http://localhost:3000/api-pix";
    // }

    // const hostname = typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //   return "http://localhost:3000/api-pix";
    // } else {
    //   return "http://stage.socialaddress.ai/api-pix";
    // }

    return `${import.meta.env.VITE_PIX_URL}`;
};

const API_BASE_URL = getApiBaseUrl();
// console.log("API_BASE_URL:", API_BASE_URL);

// Helper function to make API calls with proper headers
const apiCall = async (endpoint, options = {}) => {
    try {
        const isFormData = options.body instanceof FormData;
        const config = {
            url: `${API_BASE_URL}${endpoint}`,
            method: options.method || "GET",
            headers: {
                ...(isFormData
                    ? {} // Let Axios set the Content-Type for FormData
                    : {
                          "Content-Type": options.isMultipart
                              ? "multipart/form-data"
                              : "application/json",
                      }),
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
            data: response.data, // Normalize response to include data
            status: response.status,
        };
    } catch (error) {
        if (error.response) {
            const { status, data } = error.response;
            console.error(`API call to ${endpoint} failed:`, { status, data });
            return {
                success: false,
                message: data.error || data.message || "Request failed",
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

// Pix API Services
export const pixAPI = {
    // Get signed URL for uploading a file to S3
    getUploadUrl: async (filename, contentType) => {
        console.log("Requesting upload URL for:", { filename, contentType });
        try {
            if (!filename || !contentType) {
                return {
                    success: false,
                    validationError: true,
                    message: "Filename and contentType are required",
                    status: 400,
                };
            }
            return await apiCall(
                `/pix/upload-url?filename=${encodeURIComponent(filename)}&contentType=${contentType}`,
                {
                    method: "GET",
                }
            );
        } catch (error) {
            console.error("Get upload URL error:", error);
            return {
                success: false,
                message: error.message || "Failed to get upload URL",
                status: error.status || 500,
            };
        }
    },

    // Notify backend about uploaded content
    uploadData: async (contentData) => {
        try {
            const {
                contentType,
                s3Key,
                source_url,
                albumId,
                title,
                caption,
                isPublic = true,
                scheduled = false,
                scheduleStart,
                scheduleEnd,
                securityGroupIds = [],
            } = contentData;

            if (!contentType || (!s3Key && !source_url)) {
                return {
                    success: false,
                    validationError: true,
                    message:
                        "contentType and either s3Key or source_url are required",
                    status: 400,
                };
            }
            if (s3Key && source_url) {
                return {
                    success: false,
                    validationError: true,
                    message: "Cannot provide both s3Key and source_url",
                    status: 400,
                };
            }
            if (!["image", "video", "audio"].includes(contentType)) {
                return {
                    success: false,
                    validationError: true,
                    message: "Invalid content type",
                    status: 400,
                };
            }

            return await apiCall("/pix/notify", {
                method: "POST",
                body: {
                    contentType,
                    s3Key,
                    source_url,
                    albumId,
                    title,
                    caption,
                    isPublic,
                    scheduled,
                    scheduleStart,
                    scheduleEnd,
                    securityGroupIds,
                },
            });
        } catch (error) {
            console.error("Upload data error:", error);
            return {
                success: false,
                message: error.message || "Failed to upload content",
                status: error.status || 500,
            };
        }
    },

    // Delete a content item
    deletePixContent: async (contentId, albumId = null) => {
        try {
            if (!contentId) {
                return {
                    success: false,
                    validationError: true,
                    message: "Content ID is required",
                    status: 400,
                };
            }
            const endpoint = albumId
                ? `/pix/${contentId}?albumId=${albumId}`
                : `/pix/${contentId}`;
            return await apiCall(endpoint, {
                method: "DELETE",
            });
        } catch (error) {
            console.error("Delete pix content error:", error);
            return {
                success: false,
                message: error.message || "Failed to delete content",
                status: error.status || 500,
            };
        }
    },

    // Delete a media file from media library
    deleteMedia: async (libraryId) => {
        console.log("Deleting media with ID:", libraryId);
        try {
            if (!libraryId) {
                return {
                    success: false,
                    validationError: true,
                    message: "Library ID is required",
                    status: 400,
                };
            }

            return await apiCall(`/media/${libraryId}`, {
                method: "DELETE",
            });
        } catch (error) {
            console.error("Delete media error:", error);
            return {
                success: false,
                message: error.message || "Failed to delete media",
                status: error.status || 500,
            };
        }
    },

    getPixById: async (pixId) => {
        try {
            const res = await apiCall(`/pix/content/${pixId}`, {
                method: "GET",
            });

            return res;
        } catch (err) {
            console.error("Error getting pix content by ID:", err);
            return {
                success: false,
                message: err.message || "Failed to get pix content",
                status: err.status || 500,
            };
        }
    },

    // Get main Pix page content
    getMainPixContent: async (userName, page = 1, limit = 10) => {
        try {
            if (!userName) {
                return {
                    success: false,
                    validationError: true,
                    message: "Username is required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/content?page=${page}&limit=${limit}`, {
                method: "GET",
            });
        } catch (error) {
            console.error("Get main pix content error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch main pix content",
                status: error.status || 500,
            };
        }
    },

    // Get content for a specific album
    getAlbumContent: async (userName, albumId) => {
        try {
            if (!userName || !albumId) {
                return {
                    success: false,
                    validationError: true,
                    message: "Username and album ID are required",
                    status: 400,
                };
            }
            console.log("Fetching album content for:", { userName, albumId });
            return await apiCall(`/${userName}/pix/album/${albumId}/content`, {
                method: "GET",
            });
        } catch (error) {
            console.error("Get album content error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch album content",
                status: error.status || 500,
            };
        }
    },

    // Create a new album
    createAlbum: async (albumData) => {
        try {
            const {
                title,
                description,
                bannerSelectionType = "auto",
                isPublic = true,
                scheduled = false,
                scheduleStart,
                scheduleEnd,
            } = albumData;

            if (!title) {
                return {
                    success: false,
                    validationError: true,
                    message: "Title is required",
                    status: 400,
                };
            }

            const response = await apiCall("/pix/album", {
                method: "POST",
                body: {
                    title,
                    description,
                    bannerSelectionType,
                    isPublic,
                    scheduled,
                    scheduleStart,
                    scheduleEnd,
                },
            });

            if (response.success) {
                return {
                    success: true,
                    data: {
                        album_id: response.data.album_id,
                        title: response.data.title || title,
                        description: response.data.description || description,
                        is_public: response.data.is_public ?? isPublic,
                        created_at:
                            response.data.created_at ||
                            new Date().toISOString(),
                        banner_selection_type:
                            response.data.banner_selection_type ||
                            bannerSelectionType,
                        scheduled: response.data.scheduled ?? scheduled,
                        schedule_start:
                            response.data.schedule_start || scheduleStart,
                        schedule_end: response.data.schedule_end || scheduleEnd,
                    },
                };
            }
            return response;
        } catch (error) {
            console.error("Create album error:", error);
            return {
                success: false,
                message: error.message || "Failed to create album",
                status: error.status || 500,
            };
        }
    },

    // Add security groups to content
    addContentSecurity: async (
        contentId,
        allowAllSubscribers,
        securityGroupIds,
        is_blur
    ) => {
        try {
            if (typeof allowAllSubscribers !== "boolean") {
                return {
                    success: false,
                    validationError: true,
                    message: "allowAllSubscribers must be true or false",
                    status: 400,
                };
            }
            if (!contentId || !Array.isArray(securityGroupIds)) {
                return {
                    success: false,
                    validationError: true,
                    message:
                        "Content ID and non-empty securityGroupIds array are required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/content/${contentId}/security-groups`, {
                method: "POST",
                body: { securityGroupIds, allowAllSubscribers, is_blur },
            });
        } catch (error) {
            console.error("Add content security error:", error);
            return {
                success: false,
                message:
                    error.message || "Failed to add content security groups",
                status: error.status || 500,
            };
        }
    },

    // Add security groups to an album
    addAlbumSecurity: async (
        albumId,
        allowAllSubscribers,
        securityGroupIds,
        is_blur
    ) => {
        try {
            if (typeof allowAllSubscribers !== "boolean") {
                return {
                    success: false,
                    validationError: true,
                    message: "allowAllSubscribers must be true or false",
                    status: 400,
                };
            }
            if (!albumId || !Array.isArray(securityGroupIds)) {
                return {
                    success: false,
                    validationError: true,
                    message:
                        "Album ID and non-empty securityGroupIds array are required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/album/${albumId}/security-groups`, {
                method: "POST",
                body: { securityGroupIds, allowAllSubscribers, is_blur },
            });
        } catch (error) {
            console.error("Add album security error:", error);
            return {
                success: false,
                message: error.message || "Failed to add album security groups",
                status: error.status || 500,
            };
        }
    },

    // Set manual banners for an album
    setAlbumBanner: async (albumId, banners) => {
        try {
            if (
                !albumId ||
                !Array.isArray(banners) ||
                banners.length === 0 ||
                banners.length > 3
            ) {
                return {
                    success: false,
                    validationError: true,
                    message: "Album ID and 1-3 banners are required",
                    status: 400,
                };
            }

            console.log(
                "Setting album banners for ID:",
                albumId,
                "with banners:",
                banners
            );
            return await apiCall(`/pix/album/${albumId}/banners`, {
                method: "POST",
                body: { banners },
            });
        } catch (error) {
            console.error("Set album banner error:", error);
            return {
                success: false,
                message: error.message || "Failed to set album banners",
                status: error.status || 500,
            };
        }
    },

    // Get all albums for the authenticated client
    getAllAlbums: async () => {
        try {
            const response = await apiCall("/pix/albums", {
                method: "GET",
            });
            if (response.success) {
                return {
                    success: true,
                    data: response.data.map((album) => ({
                        album_id: album.album_id,
                        title: album.title || "Untitled Album",
                        description: album.description || "",
                        is_public: album.is_public ?? true,
                        created_at:
                            album.created_at || new Date().toISOString(),
                        banner_selection_type:
                            album.banner_selection_type || "auto",
                        scheduled: album.scheduled ?? false,
                        schedule_start: album.schedule_start || null,
                        schedule_end: album.schedule_end || null,
                    })),
                };
            }
            return response;
        } catch (error) {
            console.error("Get all albums error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch albums",
                status: error.status || 500,
            };
        }
    },

    // Delete an album
    deleteAlbum: async (albumId) => {
        try {
            if (!albumId) {
                return {
                    success: false,
                    validationError: true,
                    message: "Album ID is required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/album/${albumId}`, {
                method: "DELETE",
            });
        } catch (error) {
            console.error("Delete album error:", error);
            return {
                success: false,
                message: error.message || "Failed to delete album",
                status: error.status || 500,
            };
        }
    },

    // Update album metadata
    updateAlbumMetadata: async (albumId, metadata) => {
        console.log(
            "Updating album metadata for ID:",
            albumId,
            "with data:",
            metadata
        );
        try {
            const { title, description, is_visible } = metadata;
            if (!albumId || !title) {
                return {
                    success: false,
                    validationError: true,
                    message:
                        "Album ID, title and is_visible are required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/album/${albumId}`, {
                method: "PUT",
                body: { title, description, is_visible },
            });
        } catch (error) {
            console.error("Update album metadata error:", error);
            return {
                success: false,
                message: error.message || "Failed to update album metadata",
                status: error.status || 500,
            };
        }
    },

    // Update content metadata
    updateContentMetadata: async (contentId, metadata) => {
        console.log(
            "Updating content metadata for ID:",
            contentId,
            "with data:",
            metadata
        );
        try {
            const { title, caption, is_visible, link } = metadata;
            console.log(
                "Content metadata to update:",
                title,
                caption,
                is_visible
            );
            if (!contentId || !title || !caption) {
                return {
                    success: false,
                    validationError: true,
                    message:
                        "Content ID, title,caption,link and is_visible are required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/content/${contentId}`, {
                method: "PATCH",
                body: { title, caption, is_visible, link },
            });
        } catch (error) {
            console.error("Update content metadata error:", error);
            return {
                success: false,
                message: error.message || "Failed to update content metadata",
                status: error.status || 500,
            };
        }
    },

    // Get album by ID
    getAlbumById: async (albumId) => {
        try {
            if (!albumId) {
                return {
                    success: false,
                    validationError: true,
                    message: "Album ID is required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/album/${albumId}`, {
                method: "GET",
            });
        } catch (error) {
            console.error("Get album by ID error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch album",
                status: error.status || 500,
            };
        }
    },

    // Remove security groups from content
    removeContentSecurityGroups: async (contentId, securityGroupIds) => {
        try {
            if (
                !contentId ||
                !Array.isArray(securityGroupIds) ||
                securityGroupIds.length === 0
            ) {
                return {
                    success: false,
                    validationError: true,
                    message:
                        "Content ID and non-empty securityGroupIds array are required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/content/${contentId}/security-groups`, {
                method: "DELETE",
                body: { securityGroupIds },
            });
        } catch (error) {
            console.error("Remove content security groups error:", error);
            return {
                success: false,
                message:
                    error.message || "Failed to remove content security groups",
                status: error.status || 500,
            };
        }
    },

    // Remove security groups from an album
    removeAlbumSecurityGroups: async (albumId, securityGroupIds) => {
        try {
            if (
                !albumId ||
                !Array.isArray(securityGroupIds) ||
                securityGroupIds.length === 0
            ) {
                return {
                    success: false,
                    validationError: true,
                    message:
                        "Album ID and non-empty securityGroupIds array are required",
                    status: 400,
                };
            }
            return await apiCall(`/pix/album/${albumId}/security-groups`, {
                method: "DELETE",
                body: { securityGroupIds },
            });
        } catch (error) {
            console.error("Remove album security groups error:", error);
            return {
                success: false,
                message:
                    error.message || "Failed to remove album security groups",
                status: error.status || 500,
            };
        }
    },

    // Reorder Pix content
    reorderPixContent: async (orderedItems, albumId = null) => {
        console.log("Invalid orderedItems format:", orderedItems);
        console.log("Invalid orderedItems format:", typeof orderedItems);
        try {
            if (!Array.isArray(orderedItems) || orderedItems.length === 0) {
                return {
                    success: false,
                    validationError: true,
                    message: "orderedItems must be a non-empty array",
                    status: 400,
                };
            }
            if (orderedItems.some((item) => typeof item.id !== "number")) {
                console.log("Invalid orderedItems format:", orderedItems);
                return {
                    success: false,
                    validationError: true,
                    message:
                        "orderedItems must contain valid id and type (content or album)",
                    status: 400,
                };
            }
            const endpoint = albumId
                ? `/pix/content/reorder?albumId=${albumId}`
                : "/pix/content/reorder";
            return await apiCall(endpoint, {
                method: "POST",
                body: { orderedItems },
            });
        } catch (error) {
            console.error("Reorder pix content error:", error);
            return {
                success: false,
                message: error.message || "Failed to reorder content",
                status: error.status || 500,
            };
        }
    },

    // Get media library
    getLibrary: async () => {
        try {
            return await apiCall("/pix/library", {
                method: "GET",
            });
        } catch (error) {
            console.error("Get library error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch media library",
                status: error.status || 500,
            };
        }
    },
    // Schedule album or content
    scheduleItem: async (type, id, scheduleStart, scheduleEnd) => {
        // console.log("Scheduling Pix item:", { type, id, scheduleStart, scheduleEnd });
        if (!type || !id || !scheduleStart || !scheduleEnd) {
            return {
                success: false,
                validationError: true,
                message:
                    "Type, ID, scheduleStart, and scheduleEnd are required",
                status: 400,
            };
        }

        return await apiCall(`/pix/${type}/${id}/schedule`, {
            method: "POST",
            body: { start: scheduleStart, end: scheduleEnd },
        });
    },

    // Unschedule album or content
    unscheduleItem: async (type, id) => {
        if (!type || !id) {
            return {
                success: false,
                validationError: true,
                message: "Type and ID are required to unschedule",
                status: 400,
            };
        }

        return await apiCall(`/pix/${type}/${id}/schedule`, {
            method: "DELETE",
        });
    },

    uploadFromLibrary: async (libraryId, albumId = null) => {
        console.log(
            "Uploading from library with ID:",
            libraryId,
            "to album ID:",
            albumId
        );
        try {
            if (!libraryId) {
                return {
                    success: false,
                    validationError: true,
                    message: "libraryId is required",
                    status: 400,
                };
            }

            let endpoint = `/pix/upload-from-library/${libraryId}`;
            if (albumId !== null) {
                endpoint += `?albumId=${encodeURIComponent(albumId)}`;
            }

            return await apiCall(endpoint, {
                method: "POST",
            });
        } catch (error) {
            console.error("Upload from library error:", error);
            return {
                success: false,
                message: error.message || "Failed to upload from library",
                status: error.status || 500,
            };
        }
    },

    uploadBannerImage: async (albumId, bannerImg) => {
        console.log("Uploading banner image for album ID:", albumId);
        try {
            if (!albumId || !bannerImg) {
                return {
                    success: false,
                    validationError: true,
                    message: "Album ID and banner image are required",
                    status: 400,
                };
            }

            // Use FormData for multipart upload
            const formData = new FormData();
            formData.append("file", bannerImg); // <-- field name must be 'file'

            return await apiCall(`/pix/banner/${albumId}/upload-image`, {
                method: "POST",
                isMultipart: true,
                body: formData,
            });
        } catch (error) {
            console.error("Upload banner image error:", error);
            return {
                success: false,
                message: error.message || "Failed to upload banner image",
                status: error.status || 500,
            };
        }
    },

    getSecurityOfItem: async (targetId, targetType) => {
        try {
            if (!targetId || !targetType) {
                return {
                    success: false,
                    validationError: true,
                    message: "targetId and targetType are required",
                    status: 400,
                };
            }

            return await apiCall(
                `/pix/${targetType}/${targetId}/security-groups`,
                {
                    method: "GET",
                }
            );
        } catch (error) {
            console.error("Get security of item error:", error);
            return {
                success: false,
                message: error.message || "Failed to get security of item",
                status: error.status || 500,
            };
        }
    },
};

export default pixAPI;
