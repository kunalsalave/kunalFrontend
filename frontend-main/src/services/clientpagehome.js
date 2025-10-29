import axios from "axios";

// Dynamically determine API base URL
const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //   return window.CONFIG.API_BASE_URL || "http://localhost:8000/api";
    // }

    // const hostname = typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //   return "http://localhost:8000/api/view";
    // } else {
    //   return "http://stage.socialaddress.ai/api/view";
    // }

    return `${import.meta.env.VITE_API_URL}/view`;
};

const API_BASE_URL = getApiBaseUrl();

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
            withCredentials: true,
        };

        if (config.method.toUpperCase() === "GET") {
            delete config.data;
        }

        const response = await axios(config);
        return { success: true, data: response.data, status: response.status };
    } catch (error) {
        if (error.response) {
            const { status, data } = error.response;
            return {
                success: false,
                message: data?.error || data?.message || "Request failed",
                status,
                notFound: status === 404,
                unauthorized: status === 401,
                errors: data?.errors || {},
            };
        }

        return {
            success: false,
            message: error.message || "Network error",
            status: 500,
        };
    }
};

export const clientpageHomeAPI = {
    getComponents: async (userName, page = 1, limit = 10) => {
    console.log("components fetch for ", userName, page, limit);
    if (!userName)
        return {
            success: false,
            message: "No username provided",
            status: 400,
        };

    // Construct the URL to be called
    const url = `/${userName}/component?page=${page}&limit=${limit}`;

    // Log the full URL before the API call is made
    console.log("Making API call to:", url);

    // Perform the API call and wait for the response
    const response = await apiCall(url);

    // Log the entire response object
    console.log("API response received:", response);

    return response;
},

    getClientDesign: async (userName) => {
        if (!userName)
            return {
                success: false,
                message: "No username provided",
                status: 400,
            };

        return await apiCall(`/${userName}/design`);
    },

    getClientWebPage: async (userName) => {
        if (!userName)
            return {
                success: false,
                message: "No username provided",
                status: 400,
            };

        return await apiCall(`/${userName}/page`);
    },

    getManualEdit: async (userName, componentId) => {
        if (!userName || !componentId) {
            return {
                success: false,
                message: "Missing username or component ID",
                status: 400,
            };
        }

        return await apiCall(
            `/${userName}/components/${componentId}/manual-edit`
        );
    },

    getPopupInfo: async (userName) => {
        if (!userName)
            return {
                success: false,
                message: "No username provided",
                status: 400,
            };

        return await apiCall(`/webpages/${userName}/popup`);
    },

    getSaIconStatus: async (userName) => {
        if(userName){
            return apiCall(`/${userName}/SaIcon`, {
                method: "GET",
            })
        } else {
            return {
                success: false,
                message: "No username provided",
                status: 400,
            };
        }
    },
};
