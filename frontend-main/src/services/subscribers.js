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
    // 	return "http://localhost:8000/api/subscribers";
    // } else if (hostname.includes("staging")) {
    // 	return "https://staging-api.yourapp.com/api/subscribers";
    // } else {
    // 	return "http://stage.socialaddress.ai/api/subscribers";
    // }

    return `${import.meta.env.VITE_API_URL}/subscribers`;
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

export const subscribersApi = {
    getSubscriptionInfo: async (last, all, custom) => {
        try {
            const response = await apiCall("/subscriber-info", {
                method: "POST",
                body: { last: last, all: all, custom: custom },
                // isMultipart: true,
            });
            return response;
        } catch (error) {
            console.error("Error fetching subscription info:", error);
            return {
                success: false,
                message: "Failed to fetch subscription info",
                error: error.message,
            };
        }
    },
    exportSubscribers: async (params) => {
        try {
            console.log("Exporting subscribers with params:", params);
            console.log(
                "Types",
                typeof params.start_date,
                typeof params.end_date
            );
            const response = await apiCall(
                `/export-subscribers?start_date=${params.start_date}&end_date=${params.end_date}`,
                {
                    method: "GET",
                    responseType: "blob", // for file download
                    headers: {
                        Accept: "text/csv",
                    },
                }
            );

            return response;
        } catch (error) {
            console.error("Error exporting subscribers:", error);
            return {
                success: false,
                message: "Failed to export subscribers",
                error: error.message,
            };
        }
    },
    getClientFormQuestions: async (username) => {
        try {
            const response = await apiCall(
                `/${username}/getClientFormQuestions`,
                {
                    method: "GET",
                }
            );
            return response;
        } catch (error) {
            console.error("Error fetching client form questions:", error);
            return {
                success: false,
                message: "Failed to fetch client form questions",
                error: error.message,
            };
        }
    },
    subscribeWithForm: async (username, answers) => {
        console.log("answers sending in subscribe.js", username, answers);
        try {
            const response = await apiCall(`/${username}/subscribeWithForm`, {
                method: "POST",
                body: { answers },
            });
            return response;
        } catch (error) {
            console.error("Error subscribing with form:", error);
            return {
                success: false,
                message: "Failed to subscribe with form",
                error: error.message,
            };
        }
    },
    subscribeWithEasy: async (username) => {
        try {
            const response = await apiCall(`/${username}/subscribeWithEasy`, {
                method: "POST",
            });
            return response;
        } catch (error) {
            console.error("Error subscribing with easy method:", error);
            return {
                success: false,
                message: "Failed to subscribe.",
                error: error.message,
            };
        }
    },
    getAllQuestions: async () => {
        try {
            const response = await apiCall("/getAllQuestions", {
                method: "GET",
            });
            return response;
        } catch (error) {
            console.error("Error fetching all questions:", error);
            return {
                success: false,
                message: "Failed to fetch all questions",
                error: error.message,
            };
        }
    },
    setClientFormQuestions: async (questions) => {
        // console.log("Setting client form questions:", questions);
        try {
            const response = await apiCall(`/setClientFormQuestions`, {
                method: "POST",
                body: { questions: questions },
                // isMultipart: true,
            });
            return response;
        } catch (error) {
            console.error("Error setting client form questions:", error);
            return {
                success: false,
                message: "Failed to set client form questions",
                error: error.message,
            };
        }
    },
    updateClientFormQuestion: async (
        questionId,
        is_required,
        display_order
    ) => {
        try {
            const response = await apiCall(
                `/${questionId}/updateClientFormQuestion`,
                {
                    method: "PUT",
                    body: { is_required, display_order },
                    isMultipart: true,
                }
            );
            return response;
        } catch (error) {
            console.error("Error updating client form question:", error);
            return {
                success: false,
                message: "Failed to update client form question",
                error: error.message,
            };
        }
    },
    deleteClientFormQuestion: async (questionId) => {
        try {
            const response = await apiCall(
                `/${questionId}/deleteClientFormQuestion`,
                {
                    method: "DELETE",
                }
            );
            return response;
        } catch (error) {
            console.error("Error deleting client form question:", error);
            return {
                success: false,
                message: "Failed to delete client form question",
                error: error.message,
            };
        }
    },
    checkSubscriptionMethod: async (username) => {
        try {
            const response = await apiCall(`/${username}/getMethod`, {
                method: "GET",
            });
            return response;
        } catch (error) {
            console.error("Error checking subscription method:", error);
            return {
                success: false,
                message: "Failed to check subscription method",
                error: error.message,
            };
        }
    },

    setSubscriptionMethod: async (username, method) => {
        try {
            const response = await apiCall(`/${username}/setMethod`, {
                method: "POST",
                body: { method: method },
            });
            return response;
        } catch (error) {
            console.error("Error setting subscription method:", error);
            return {
                success: false,
                message: "Failed to set subscription method",
                error: error.message,
            };
        }
    },

    getSubscriptionAnalytics: async (username, params = {}) => {
        const {
            date_filter = '7',
            custom_start_date,
            custom_end_date,
        } = params;

        console.log("Fetching analytics with params:", params);

        try {
            const qs = new URLSearchParams();
            if (date_filter != null) qs.set("date_filter", date_filter.toString());
            if (custom_start_date)
                qs.set("custom_start_date", custom_start_date);
            if (custom_end_date) qs.set("custom_end_date", custom_end_date);

            const query = qs.toString() ? `?${qs.toString()}` : "";

            const response = await apiCall(
                `/${username}/getSubscribersAnalytics${query}`,
                {
                    method: "GET",
                }
            );
            return response;
        } catch (error) {
            console.error("Error getting subscription analytics:", error);
            return {
                success: false,
                message: "Failed to get subscription analytics",
                error: error.message,
            };
        }
    },

    getSubscriptionBasicStats: async (username, params = {}) => {
        const { date_filter = '7', custom_start_date, custom_end_date } = params;

        console.log("Fetching basic stats with params:", params);

        try {
            const qs = new URLSearchParams();
            if (date_filter != null) qs.set("date_filter", date_filter.toString());
            if (custom_start_date) qs.set("custom_start_date", custom_start_date);
            if (custom_end_date) qs.set("custom_end_date", custom_end_date);

            const query = qs.toString() ? `?${qs.toString()}` : "";

            const response = await apiCall(
                `/${username}/getSubscriptionBasicStats${query}`,
                {
                    method: "GET",
                }
            );
            return response;
        } catch (error) {
            console.error("Error getting subscription basic stats:", error);
            return {
                success: false,
                message: "Failed to get subscription basic stats",
                error: error.message,
            };
        }
    },

    getSubscriberList: async (username, params = {}) => {
        const { date_filter = '7', custom_start_date, custom_end_date, page = 1, limit = 10 } = params;
        try {
            const qs = new URLSearchParams();
            if (date_filter != null) qs.set("date_filter", date_filter.toString());
            if (custom_start_date) qs.set("custom_start_date", custom_start_date);
            if (custom_end_date) qs.set("custom_end_date", custom_end_date);
            if (page != null) qs.set("page", page.toString());
            if (limit != null) qs.set("limit", limit.toString());
            const query = qs.toString() ? `?${qs.toString()}` : "";
            const response = await apiCall(`/${username}/getSubscribersList${query}`, {
                method: "GET",
            });
            return response;
        } catch (error) {
            console.error("Error getting subscriber list:", error);
            return {
                success: false,
                message: "Failed to get subscriber list",
                error: error.message,
            };
        }
    }
};
