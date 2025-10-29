import axios from "axios";
import { remove } from "lodash";
import { redirect } from "react-router-dom";

const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //   console.log("Using API base URL from window.CONFIG:", window.CONFIG.API_BASE_URL);
    //   return window.CONFIG.API_BASE_URL || "http://localhost:8000/api/main";
    // }
    // const hostname = typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //   return "http://localhost:8000/api/qr";
    // } else if (hostname.includes("staging")) {
    //   return "https://staging-api.yourapp.com/api/qr";
    // } else {
    //   return "http://stage.socialaddress.ai/api/qr";
    // }

    return `${import.meta.env.VITE_API_URL}/storage`;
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
            withCredentials: true,
        };

        if (config.method.toUpperCase() === "GET") {
            delete config.data;
        }

        if (options.responseType) {
            config.responseType = options.responseType; // for file downloads
        }

        const response = await axios(config);
        console.log(`API call to ${endpoint} succeeded:`, response.data);
        if (options.responseType === "blob") {
            return {
                success: true,
                data: response.data,
                status: response.status,
            };
        }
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

export const storageApi = {
  getClientStorage: async () => {
   try {
     const response = await apiCall("/client");
     return response;
   } catch (error) {
     console.error("Error fetching client storage:", error);
     return {
       success: false,
       message: "Failed to fetch client storage",
     };
   }
  },
  getClientLimits: async () => {
   try {
     const response = await apiCall("/limits");
     return response;
   } catch (error) {
     console.error("Error fetching client limits:", error);
     return {
       success: false,
       message: "Failed to fetch client limits",
     };
   }
  },
};

export default storageApi;