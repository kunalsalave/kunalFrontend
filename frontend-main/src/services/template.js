import axios from "axios";

const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //     console.log(
    //         "Using API base URL from window.CONFIG:",
    //         window.CONFIG.API_BASE_URL
    //     );
    //     return (
    //         window.CONFIG.API_BASE_URL || "http://localhost:8000/api/connect"
    //     );
    // }

    // const hostname =
    //     typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //     return "http://localhost:8000/api/connect";
    // } else {
    //     return "http://stage.socialaddress.ai/connect";
    // }

    return `${import.meta.env.VITE_API_URL}/template`;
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

        if (options.responseType) {
            config.responseType = options.responseType; // for file downloads
        }

        const response = await axios(config);

        if (options.responseType === "blob") {
            return {
                success: true,
                data: response.data,
                status: response.status,
            };
        }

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

export const templateAPI = {
  getSuggestions: async () => {
    try {
      const res = await apiCall(`/suggestions`, {
        method: "GET",
      })
      return res;
    } catch (error) {
        return {
          success: false,
          message: error.message || "error calling the getSuggestions route",
          status: 500,
        };
    }
  },

  applyTemplate: async (suggestedDesignId) => {
    try {
      const res = await apiCall(`/apply`, {
        method: "POST",
        body: {
          suggestedDesignId,
        }
      })
      return res;
    } catch (error) {
        return {
          success: false,
          message: error.message || "error selecting template",
          status: 500,
        };
    }
  }
}