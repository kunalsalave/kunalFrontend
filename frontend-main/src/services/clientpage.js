import axios from "axios";
import {
    Check,
    Pencil,
    Settings,
    User,
    ChevronDown,
    ChevronUp,
} from "lucide-react";
import { useState, useEffect } from "react";
import PropTypes from "prop-types";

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
    console.log(
        "Using API base URL from import.meta.env:",
        import.meta.env.VITE_PIX_URL
    );
    return import.meta.env.VITE_PIX_URL;
};

const API_BASE_URL = getApiBaseUrl();

// Helper function to make API calls with proper headers
const apiCall = async (endpoint, options = {}) => {
    try {
        const config = {
            url: `${API_BASE_URL}/${endpoint}`,
            method: options.method || "GET",
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
            data: options.body,
            withCredentials: true,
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
                message: data.error || "Request failed",
                status,
                errorType: data.errorType || null,
                errors: data.errors || {},
                notFound: status === 404,
                unauthorized: status === 401,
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

// Main API service
export const clientpageAPI = {
    getMainPixContent: async (userName, page = 1, limit = 10) => {
        try {
            if (!userName) {
                return {
                    success: false,
                    validationError: true,
                    message: `User not found: ${userName}`,
                    status: 404,
                };
            }

            const response = await apiCall(
                `${userName}/pix/content?page=${page}&limit=${limit}`,
                {
                    method: "GET",
                }
            );
            console.log("from pix api bro", response);

            return response;
        } catch (error) {
            console.error("Get main pix content error:", error);
            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    `User not found: ${userName}`,
                status: error.response?.status || 500,
            };
        }
    },

    getDownloadUrl: async (contentId) => {
        try {
            const res = await apiCall(`pix/${contentId}/download-url`, {
                method: "GET",
            });
            console.log("Download URL response by raviiii:", res);

            if (res?.data.url) {
                return {
                    url: res.data.url,
                    error: null,
                };
            }

            return {
                url: null,
                error: res?.error || "Invalid response from download API",
            };
        } catch (err) {
            return {
                url: null,
                error: err.message || "Network error fetching download URL",
            };
        }
    },
    generateShareLink: async (contentId, username) => {
        try {
            if (!contentId || isNaN(contentId)) {
                console.error("Invalid content ID:", contentId);
                return {
                    success: false,
                    message: "Invalid content ID",
                    status: 400,
                };
            }
            if (!username) {
                console.error("Username is required for share link");
                return {
                    success: false,
                    message: "Username is required",
                    status: 400,
                };
            }

            const response = await apiCall(`pix/share/${contentId}`, {
                method: "POST",
            });

            if (response.success) {
                return {
                    success: true,
                    shareUrl: response.data.shareUrl,
                    shareId: response.data.shareId,
                    message: response.data.message,
                };
            }

            return {
                success: false,
                message: response.message || "Failed to generate share link",
                status: response.status,
                unauthorized: response.unauthorized,
            };
        } catch (error) {
            console.error("Error generating share link:", error);
            return {
                success: false,
                message: error.message || "Network error generating share link",
                status: error.response?.status || 500,
                unauthorized: error.response?.status === 401,
            };
        }
    },
    getSharedContent: async (shareId) => {
        try {
            if (!shareId) {
                console.error("Invalid share ID:", shareId);
                return {
                    success: false,
                    message: "Invalid share ID",
                    status: 400,
                };
            }

            const response = await apiCall(`pix/share/${shareId}`, {
                method: "GET",
            });

            if (response.success) {
                return {
                    success: true,
                    data: response.data, // Expected: { contentId, type, url, title, description, username, ... }
                };
            }

            return {
                success: false,
                message: response.message || "Failed to fetch shared content",
                status: response.status,
                unauthorized: response.unauthorized,
                notFound: response.notFound,
            };
        } catch (error) {
            console.error("Error fetching shared content:", error);
            return {
                success: false,
                message:
                    error.message || "Network error fetching shared content",
                status: error.response?.status || 500,
                unauthorized: error.response?.status === 401,
                notFound: error.response?.status === 404,
            };
        }
    },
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
            return await apiCall(`user/${userName}/album/${albumId}/content`, {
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
    
    
};
