import axios from "axios";
import { method } from "lodash";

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

    return `${import.meta.env.VITE_API_URL}/connect`;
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
            const contentType = response.headers["content-type"];
            
            if (contentType && contentType.includes("application/json")) {
                // Convert blob back to JSON
                const text = await response.data.text();
                const json = JSON.parse(text);
                return {
                    success: false,
                    data: json,
                    status: response.status,
                };
            }

            // Otherwise it really is an image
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

// 🌐 CONNECT API SERVICE
export const connectAPI = {
    getAllCards: async () => {
        return await apiCall("/cards", {
            method: "GET",
        });
    },

    addEmployee: async (employeeData) => {
        return await apiCall("/add-employee", {
            method: "POST",
            body: JSON.stringify(employeeData),
        });
    },

    getCardDesign: async (card_id) => {
        return await apiCall(`/get-card-page/${card_id}`, {
            method: "GET",
        });
    },

    updateEmployee: async (card_id, employeeData) => {
        return await apiCall(`/update-card/${card_id}`, {
            method: "PATCH",
            body: JSON.stringify(employeeData),
        });
    },

    deleteEmployee: async (card_id) => {
        return await apiCall(`/delete-card/${card_id}`, {
            method: "DELETE",
        });
    },

    getClientQRCode: async (userName) => {
        const response = await apiCall(`/get-qr/${userName}`, {
            method: "GET",
            responseType: "blob",
        });

        console.log("QR Code response:", response);
        return response;
    },

    getCardForUser: async (username, employeeUsername) => {
        const response = await apiCall(
            `/get-client-card/${username}/${employeeUsername}`,
            {
                method: "GET",
            }
        );
        // console.log("Card Response", response);
        return response;
    },

    checkUsername: async (username) => {
        const response = await apiCall(`/check-username/${username}`, {
            method: "GET",
        });
        return response;
    },
};
