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

  return `${import.meta.env.VITE_API_URL}/qr`;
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

export const qrApi = {
  createQRCode: async (data) => {
    try {
      const response = await apiCall("/create", {
        method: "POST",
      });
      return response;
    } catch (error) {
      console.error("Error creating QR code:", error);
      return {
        success: false,
        message: error.message || "Failed to create QR code",
        status: 500,
      };
    }
  },

  updateQRCode: async (
    clientId,
    target_url,
    is_scheduled,
    schedule_start,
    schedule_end
  ) => {
    console.log("Updating QR code with data:", {
      clientId,
      target_url,
      is_scheduled,
      schedule_start,
      schedule_end,
    });
    try {
      const response = await apiCall(`/${clientId}`, {
        method: "PUT",
        body: { target_url, is_scheduled, schedule_start, schedule_end },
      });
      console.log("Updated QR code response:", response);
      return response;
    } catch (error) {
      console.error("Error updating QR code:", error);
      return {
        success: false,
        message: error.message || "Failed to update QR code",
        status: 500,
      };
    }
  },

  redirectQRCode: async (id) => {
    console.log("Redirecting QR code with ID:", id);
    try {
      const response = await apiCall(`/${id}`, {
        method: "GET",
      });
      return response;
    } catch (error) {
      console.error("Error redirecting QR code:", error);
      return {
        success: false,
        message: error.message || "Failed to redirect QR code",
        status: 500,
      };
    }
  },

  getQRCode: async (userName) => {
    try {
      const response = await apiCall(`/image/${userName}`, {
        method: "GET",
        responseType: "blob",
      });

      console.log("Fetched QR code image blob:", response);
      return response;
    } catch (error) {
      console.error("Error fetching QR code:", error);
      return {
        success: false,
        message: error.message || "Failed to fetch QR code",
        status: 500,
      };
    }
  },

  // Fetch QR code details for a client (calls backend: GET /:client_id/getDetails)
  getQrDetails: async (clientId) => {
    console.log("Fetching QR details for clientId:", clientId);
    try {
      const response = await apiCall(`/${clientId}/getDetails`, {
        method: "GET",
      });
      console.log("Fetched QR details:", response);
      return response;
    } catch (error) {
      console.error("Error fetching QR details:", error);
      return {
        success: false,
        message: error.message || "Failed to fetch QR details",
        status: 500,
      };
    }
  },

  clearQRSchedule: async (clientId) => {
    try{
      const response = await apiCall(`/qr/schedule/${clientId}/`, {
        method: "DELETE",
      });
      console.log("Cleared QR details:", response);
      return response;
    }
    catch (error) {
      console.error("Error clearing QR details:", error);
      return {
        success: false,
        message: error.message || "Failed to clear QR details",
        status: 500,
      };
    }
  }
};
