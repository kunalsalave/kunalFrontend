import axios from "axios";

const getApiBaseUrl = () => {
    // This will resolve to your VITE_API_URL/api/sam-credit
    return `${import.meta.env.VITE_API_URL}/sam-credit`;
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

        const response = await axios(config);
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

export const samCreditApi = {
    getCreditInfo: async () => {
        try {
            const response = await apiCall("/getCreditinfo");
            return response;
        } catch (error) {
            console.error("Error fetching SAM credit info:", error);
            return {
                success: false,
                message: "Failed to fetch SAM credit info",
            };
        }
    },
};

export default samCreditApi;