import axios from "axios";
import { method } from "lodash";

const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    // 	console.log(
    // 		"Using API base URL from window.CONFIG:",
    // 		window.CONFIG.API_BASE_URL
    // 	);
    // 	return window.CONFIG.API_BASE_URL || "http://localhost:8000/api";
    // }

    // const hostname =
    // 	typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    // 	return "http://localhost:8000/api";
    // } else if (hostname.includes("staging")) {
    // 	return "https://staging-api.yourapp.com/api";
    // } else {
    // 	return "http://stage.socialaddress.ai/api";
    // }

    return import.meta.env.VITE_API_URL;
};

const API_BASE_URL = getApiBaseUrl();

const apiCall = async (endpoint, options = {}) => {
    try {
        const config = {
            url: `${API_BASE_URL}${endpoint}`,
            method: options.method || "GET",
            headers: {
                "Content-Type": options.isMultipart
                    ? "multipart/form-data"
                    : "application/json",
                ...options.headers,
            },
            data: options.body,
            withCredentials: true, // for session cookies
        };

        if (config.method.toUpperCase() === "GET") {
            delete config.data;
        }

        if (config.responseType) {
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
            ...response.data,
            status: response.status,
        };
    } catch (error) {
        if (error.response) {
            const { status, data } = error.response;
            console.error(`API call to ${endpoint} failed:`, { status, data });
            return {
                success: false,
                message: data.message || "Request failed",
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
        throw new Error(error.message || "Network error");
    }
};

export const settingsApi = {
    getProfileDetails: async () => {
        try {
            const response = await apiCall("/profile/profile-info", {
                method: "GET",
            });
            return response;
        } catch (error) {
            console.error("Error fetching profile details:", error);
            throw error;
        }
    },

    updateClientType: async (client_type) => {
        try {
            const response = await apiCall("/profile/update-type", {
                method: "PATCH",
                body: { client_type },
            });

            return response;
        } catch (err) {
            console.error("Error updating client type:", err);
            throw err;
        }
    },

    updateProfileDetails: async (answers, client_type) => {
        try {
            console.log("Answers being sent to updateProfileDetails:", answers);
            const response = await apiCall("/profile/update-profile", {
                method: "POST",
                body: { answers, client_type },
            });
            return response;
        } catch (error) {
            console.error("Error updating profile details:", error);
            throw error;
        }
    },

    getQuestions: async (client_type) => {
        console.log(
            "Getting questions for client type in services:",
            client_type
        );
        const response = await apiCall(
            `/profile/get-questions/${client_type}`,
            {
                method: "GET",
            }
        );
        return response;
    },

    changePassword: async (oldPassword, newPassword) => {
        try {
            const response = await apiCall("/profile/change-password", {
                method: "POST",
                body: { oldPassword, newPassword },
            });

            return response;
        } catch (err) {
            console.error("Error changing password:", err);
            throw err;
        }
    },

    updateDetails: async (newFullName, newMail) => {
        try {
            const response = await apiCall("/profile/update-details", {
                method: "PATCH",
                body: { newFullName, newMail },
            });
            return response;
        } catch (error) {
            console.error("Error updating details:", error);
            throw error;
        }
    },

    verifyMail: async (email, otp) => {
        try {
            const response = await apiCall("/profile/verify-mail", {
                method: "PATCH",
                body: { email, otp },
            });
            return response;
        } catch (err) {
            console.error("Error verifying mail:", err);
            throw err;
        }
    },
    resendOtp: async () => {
        try {
            const response = await apiCall("/profile/resend-otp", {
                method: "POST",
            });
            return response;
        } catch (err) {
            console.error("Error resending otp:", err);

            throw err;
        }
    },
};
