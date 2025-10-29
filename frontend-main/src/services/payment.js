import axios from "axios";

// authService.js - Frontend API service for authentication
const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //     console.log(
    //         "Using API base URL from window.CONFIG:",
    //         window.CONFIG.API_BASE_URL
    //     );
    //     return (
    //         window.CONFIG.API_BASE_URL || "http://localhost:8000/api/payment"
    //     );
    // }
    // const hostname =
    //     typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //     return "http://localhost:8000/api/payment";
    // } else if (hostname.includes("staging")) {
    //     return "https://staging-api.yourapp.com/api/payment";
    // } else {
    //     return "http://stage.socialaddress.ai/api/payment";
    // }

    return `${import.meta.env.VITE_API_URL}/payment`;
};

const API_BASE_URL = getApiBaseUrl();

// Helper function to make API calls with proper headers (using axios)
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

        const response = await axios(config);
        console.log(`API call to ${endpoint} succeeded:`, response.data);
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

export const paymentApi = {
    // Create order for any payment type
    createOrder: async (amount, payment_type, value, username, card_id, storage_json) => {
        console.log("Creating order:", { amount, payment_type, value, username, card_id });
        try {
            const response = await apiCall("/create-order", {
                method: "POST",
                body: {
                    amount,
                    payment_type,
                    value,
                    username,
                    card_id,
                    storage_json,
                },
            });

            return response;
        } catch (err) {
            console.error("Error creating order:", err);
            return {
                success: false,
                message: "Error creating order",
            };
        }
    },

    verifyPayment: async (
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        user_name
    ) => {
        try {
            const response = await apiCall("/verify-payment", {
                method: "POST",
                body: {
                    razorpay_order_id,
                    razorpay_payment_id,
                    razorpay_signature,
                    user_name,
                },
            });

            return response;
        } catch (err) {
            console.error("Error verifying payment:", err);
            return {
                success: false,
                message: "Error verifying payment",
            };
        }
    },

    getDetails: async () => {
        try {
            const response = await apiCall("/get-details", {
                method: "GET",
            });

            return response;
        } catch (err) {
            console.error("Error fetching payment details:", err);
            return {
                success: false,
                message: "Error fetching payment details",
            };
        }
    },

    saveBillingDetails: async (name, address, state, city, zip_code) => {
        try {
            const res = await apiCall("/save-billing-details", {
                method: "PATCH",
                body: {
                    name, address, state, city, zip_code
                },
            })

            return res;
        } catch (error) {
            return {
                success: false,
                message: "Error saving billing details",
            };
        }
    }
    
};
