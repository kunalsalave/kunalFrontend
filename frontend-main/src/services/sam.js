import axios from "axios";

// Helper function to get the API base URL for Pix
const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //   console.log("Using API base URL from window.CONFIG:", window.CONFIG.API_BASE_URL);
    //   return window.CONFIG.API_BASE_URL || "http://localhost:8000/api";
    // }
    // const hostname = typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //   return "http://localhost:8000/api";
    // } else {
    //   return "http://stage.socialaddress.ai/api";
    // }

    return import.meta.env.VITE_API_URL;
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

export const samApi = {
    agentChat: async (
        message,
        sessionId,
        image = null,
        libraryId = null,
        pendingOperation = null
    ) => {
        console.log(
            "Sending message to SAM agent:",
            message,
            sessionId,
            image,
            libraryId
        );
        // If there's an image, build FormData
        if (image) {
            const fd = new FormData();
            fd.append("image", image); // field name must be 'image'
            fd.append("message", message || "");
            if (sessionId) fd.append("sessionId", sessionId);
            if (libraryId) fd.append("libraryId", libraryId);
            if (pendingOperation)
                fd.append("pendingOperation", JSON.stringify(pendingOperation));
            return apiCall("/chat/agent-chat", {
                method: "POST",
                body: fd,
                // Let axios set headers for FormData
            });
        }
        // No image -> send JSON
        return apiCall("/chat/agent-chat", {
            method: "POST",
            body: { message, sessionId, pendingOperation, libraryId },
            headers: { "Content-Type": "application/json" },
        });
    },

    getChatHistory: async (sessionId, clientId) => {
        console.log("Fetching chat history for session:", sessionId);
        return apiCall(`/chat/chat-history/${sessionId}/${clientId}`, {
            method: "GET",
        });
    },

    getAllChats: async (clientId) => {
        console.log("Fetching all chats for client:", clientId);
        return apiCall(`/chat/chats`, {
            method: "GET",
        });
    },

    publishDraft: async (sessionId) => {
        console.log("API call to publish changes for session:", sessionId);
        return apiCall(`/publish`, {
            method: "POST",
            body: {
                sessionId,
            },
        });
    },

    deleteChat: async (sessionId) => {
        console.log("API call to delete chat for session:", sessionId);
        return apiCall(`/chat/${sessionId}`, {
            method: "DELETE",
        });
    },

    getPreview: async (sessionId) => {
        console.log("Fetching preview for session:", sessionId);
        return apiCall(`/preview/${sessionId}`, {
            method: "GET",
        });
    },
    revertSession: async (sessionId) => {
        try {
            const response = await apiCall("/revert", {
                method: "POST",
                body: { sessionId },
            });
            return response;
        } catch (err) {
            console.error("Error in revertSession:", err);
            throw err;
        }
    },
};
