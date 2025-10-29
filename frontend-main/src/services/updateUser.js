import axios from "axios";

// updateUser.js - Frontend API service for user updates
const getApiBaseUrl = () => {
    // if (typeof window !== 'undefined' && window.CONFIG) {
    //   return window.CONFIG.API_BASE_URL || 'http://localhost:8000/api/update-user';
    // }
    // const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
    // if (hostname === 'localhost' || hostname === '127.0.0.1') {
    //   return 'http://localhost:8000/api/update-user';
    // } else if (hostname.includes('staging')) {
    //   return 'https://staging-api.yourapp.com/api/update-user';
    // } else {
    //   return 'http://stage.socialaddress.ai/api/update-user';
    // }

    return `${import.meta.env.VITE_API_URL}/update-user`;
};

const API_BASE_URL = getApiBaseUrl();

// Helper function to make API calls with proper headers
const apiCall = async (endpoint, options = {}) => {
    try {
        const config = {
            url: `${API_BASE_URL}${endpoint}`,
            method: options.method || "GET",
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
            data: options.body,
            withCredentials: true, // for session cookies
        };

        if (config.method.toUpperCase() === "GET") {
            delete config.data;
        }

        const response = await axios(config);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) {
            return error.response.data;
        }
        throw new Error(error.message || "API request failed");
    }
};

// Update User API Services
export const updateUserAPI = {
    addIcons: async (socialIcons) => {
        try {
            console.log("Adding social icons:", socialIcons);

            // Validate input
            if (!Array.isArray(socialIcons)) {
                return {
                    success: false,
                    validationError: true,
                    message: "Social icons must be an array",
                };
            }

            // Filter out invalid entries
            const validIcons = socialIcons.filter(
                (icon) =>
                    icon &&
                    typeof icon.platform === "string" &&
                    icon.platform.trim() !== "" &&
                    typeof icon.url === "string" &&
                    icon.url.trim() !== ""
            );

            if (validIcons.length === 0) {
                return {
                    success: false,
                    validationError: true,
                    message: "No valid social icons provided",
                };
            }

            const response = await apiCall("/add-icons", {
                method: "POST",
                body: JSON.stringify({ social_icons: validIcons }),
            });

            return response;
        } catch (error) {
            console.error("Add social icons error:", error);
            throw new Error(error.message || "Failed to add social icons");
        }
    },

    getPalette: async (flag) => {
        try {
            console.log("Fetching color palette");
            const response = await apiCall(`/get-palette?flag=${flag}`, {
                method: "GET",
            });
            return response;
        } catch (error) {
            console.error("Get palette error:", error);
            throw new Error(error.message || "Failed to fetch color palette");
        }
    },
};

export default updateUserAPI;
