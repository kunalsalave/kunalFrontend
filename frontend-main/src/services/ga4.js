import axios from "axios";

// Helper function to get the API base URL for Pix
const getApiBaseUrl = () => {

    return import.meta.env.VITE_API_URL;
};

const API_BASE_URL = getApiBaseUrl();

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
                message: data.error || data.message,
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

export const ga4Api = {
  executeGA4Queries: async (queries) => {
    try {
      const res = await apiCall(`/ga4/execute`, {
        method: "POST",
        body: queries, // Axios can handle object directly
        headers: { "Content-Type": "application/json" },
      });

      return res; // normalized with { success, data, status }
    } catch (error) {
      console.error("GA4 API service error:", error);
      return {
        success: false,
        message: error.message || "Failed to execute GA4 queries",
        status: 500,
      };
    }
  },
};