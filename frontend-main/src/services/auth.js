import axios from "axios";

// authService.js - Frontend API service for authentication
const getApiBaseUrl = () => {
    // Get the API base URL from environment variables
    return `${import.meta.env.VITE_API_URL}/auth`;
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

// Authentication API Services
export const authAPI = {
    checkUsername: async (username) => {
        try {
            if (!username || !username.trim()) {
                return {
                    success: false,
                    validationError: true,
                    message: "Username is required",
                    status: 422,
                };
            }

            return await apiCall("/check-username", {
                method: "POST",
                body: JSON.stringify({ user_name: username.trim() }),
            });
        } catch (error) {
            console.error("Username check error:", error);
            return {
                success: false,
                message:
                    error.message || "Failed to check username availability",
                status: error.status || 500,
            };
        }
    },

    register: async (userData) => {
        try {
            return await apiCall("/register", {
                method: "POST",
                body: JSON.stringify(userData),
            });
        } catch (error) {
            console.error("Registration error:", error);
            return {
                success: false,
                message: error.message || "Registration failed",
                status: error.status || 500,
            };
        }
    },

    resendOtp: async (email) => {
        let emailStr = email;
        if (typeof email === "object" && email !== null && "email" in email) {
            emailStr = email.email;
        }
        if (typeof emailStr !== "string") {
            return {
                success: false,
                validationError: true,
                message: "Email must be a string",
                status: 422,
            };
        }
        try {
            return await apiCall("/resend-otp", {
                method: "POST",
                body: JSON.stringify({
                    email: emailStr.trim(),
                }),
            });
        } catch (error) {
            console.error("Resend OTP error:", error);
            return {
                success: false,
                message: error.message || "Failed to resend OTP",
                status: error.status || 500,
            };
        }
    },

    forgotPassword: async (email) => {
        try {
            return await apiCall("/forgot-password", {
                method: "POST",
                body: JSON.stringify({ email }),
            });
        } catch (error) {
            console.error("Forgot password error:", error);
            return {
                success: false,
                message: error.message || "Failed to send reset password email",
                status: error.status || 500,
            };
        }
    },

    resetPassword: async (resetData) => {
        try {
            const { token, new_password, confirm_password } = resetData;
            return await apiCall(`/reset-password?token=${token}`, {
                method: "POST",
                body: JSON.stringify({
                    new_password,
                    confirm_password,
                }),
            });
        } catch (error) {
            console.error("Reset password error:", error);
            return {
                success: false,
                message: error.message || "Failed to reset password",
                status: error.status || 500,
            };
        }
    },

    verifyEmail: async (verificationData) => {
        try {
            console.log("Verifying email with data:", {
                email: verificationData.email,
                otpLength: verificationData.otp?.length,
            });
            return await apiCall("/verify-email", {
                method: "POST",
                body: JSON.stringify({
                    email: verificationData.email?.trim(),
                    otp: verificationData.otp?.trim(),
                }),
            });
        } catch (error) {
            console.error("Email verification error:", error);
            return {
                success: false,
                message: error.message || "Email verification failed",
                status: error.status || 500,
            };
        }
    },

    login: async (credentials) => {
        try {
            return await apiCall("/login", {
                method: "POST",
                body: JSON.stringify(credentials),
            });
        } catch (error) {
            console.error("Login error:", error);
            return {
                success: false,
                message: error.message || "Login failed",
                status: error.status || 500,
            };
        }
    },

    logout: async () => {
        try {
            return await apiCall("/logout", { method: "POST" });
        } catch (error) {
            console.error("Logout error:", error);
            return {
                success: false,
                message: error.message || "Logout failed",
                status: error.status || 500,
            };
        }
    },

    getMe: async () => {
        try {
            return await apiCall("/me", {
                method: "GET",
            });
        } catch (error) {
            console.error("Get user profile error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch user profile",
                status: error.status || 500,
            };
        }
    },

    getUserInfo: async () => {
        try {
            return await apiCall("/get_user_info", {
                method: "GET",
            });
        } catch (error) {
            console.error("Get user info error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch user info",
                status: error.status || 500,
            };
        }
    },

    verifyMail: async (verificationData) => {
        return authAPI.verifyEmail(verificationData);
    },

    initiateGoogleAuth: () => {
        console.log(
            "Redirecting to Google authentication...",
            `${API_BASE_URL}/google`
        );
        window.location.href = `${API_BASE_URL}/google`;
    },

    initiateGoogleSignUpAuth: () => {
        console.log(
            "Redirecting to Google authentication...",
            `${API_BASE_URL}/signup-google`
        );
        window.location.href = `${API_BASE_URL}/signup-google`;
    },

    initiateSubsAuth: (username) => {
        try {
            console.log(
                "Initiating subscription authentication for username:",
                username
            );
            window.location.href = `${API_BASE_URL}/google?username=${encodeURIComponent(
                username
            )}`;
        } catch (err) {
            console.error("Error initiating subscription authentication:", err);
        }
    },

    handleGoogleCallback: async () => {
        try {
            return await apiCall("/me", { method: "GET" });
        } catch (error) {
            console.error("Google callback error:", error);
            return {
                success: false,
                message: error.message || "Google authentication failed",
                status: error.status || 500,
            };
        }
    },

    verifyCaptcha: async (token) => {
        try {
            return await apiCall("/verify-captcha", {
                method: "POST",
                body: JSON.stringify({ captcha: token }),
            });
        } catch (error) {
            console.error("reCAPTCHA verification error:", error);
            return {
                success: false,
                message: error.message || "Failed to verify reCAPTCHA",
                status: error.status || 500,
            };
        }
    },
     googleOneTapSignin: async (credential) => {
        try {
            return await apiCall("/google-onetap-signin", {
                method: "POST",
                body: JSON.stringify({ credential,flowType: 'signin'}),
            });
        } catch (error) {
            console.error("Google One Tap Sign-In API call error:", error);
            return {
                success: false,
                message: error.message || "Failed to sign in with Google One Tap",
                status: error.status || 500,
            };
        }
    },

    updateUserRole: async (roleData) => {
        try {
            console.log("Calling updateUserRole with data:", roleData);
            return await apiCall("/update-role", {
                method: "POST",
                body: JSON.stringify(roleData),
            });
        } catch (error) {
            console.error("UpdateUserRole error:", error);
            return {
                success: false,
                message: error.message || "Failed to update user role",
                status: error.status || 500,
            };
        }
    },
    updateUserName: async (usernameData) => {
        try {
            console.log("Calling updateUserRole with data:", usernameData);
            return await apiCall("/update-username", {
                method: "POST",
                body: JSON.stringify(usernameData),
            });
        } catch (error) {
            console.error("UpdateUserName error:", error);
            return {
                success: false,
                message: error.message || "Failed to update user role",
                status: error.status || 500,
            };
        }
    },

    getQuestions: async (clientType) => {
        try {
            console.log("Fetching questions for clientType:", clientType);
            return await apiCall(`/get-questions?client_type=${clientType}`, {
                method: "GET",
            });
        } catch (error) {
            console.error("GetQuestions error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch questions",
                status: error.status || 500,
            };
        }
    },

    submitAnswers: async (submissionData) => {
        try {
            const { answers, client_type } = submissionData;

            if (!Array.isArray(answers)) {
                return {
                    success: false,
                    clientError: true,
                    message: "Answers must be an array",
                    status: 400,
                };
            }
            if (!client_type) {
                return {
                    success: false,
                    clientError: true,
                    message: "Client type is required",
                    status: 400,
                };
            }

            const validAnswers = answers
                .filter(
                    (answer) =>
                        answer.question_id &&
                        answer.chosen_options &&
                        Array.isArray(answer.chosen_options) &&
                        answer.chosen_options.length > 0 &&
                        answer.chosen_options.every(
                            (opt) =>
                                typeof opt === "string" && opt.trim() !== ""
                        )
                )
                .map((answer) => ({
                    question_id: answer.question_id,
                    chosen_options: answer.chosen_options.map((opt) =>
                        opt.trim()
                    ),
                }));

            console.log("Submitting answers to backend:", {
                client_type,
                totalAnswers: answers.length,
                validAnswers: validAnswers.length,
                answers: validAnswers,
            });

            return await apiCall("/submit-answers", {
                method: "POST",
                body: JSON.stringify({ client_type, answers: validAnswers }),
            });
        } catch (error) {
            console.error("Submit answers error:", error);
            return {
                success: false,
                message: error.message || "Failed to submit answers",
                status: error.status || 500,
            };
        }
    },

    addIcons: async (socialIcons) => {
        try {
            console.log("Adding social icons:", socialIcons);
            return await apiCall("/add-icons", {
                method: "POST",
                body: JSON.stringify({ social_icons: socialIcons }),
            });
        } catch (error) {
            console.error("AddIcons error:", error);
            return {
                success: false,
                message: error.message || "Failed to add social icons",
                status: error.status || 500,
            };
        }
    },
};

// Utility functions for common operations
export const authUtils = {
    isLoggedIn: async () => {
        try {
            const response = await authAPI.getMe();
            return response.success && response.user;
        } catch {
            return false;
        }
    },

    getUserInfo: async () => {
        try {
            const response = await authAPI.getMe();
            if (response.success && response.user) {
                return {
                    user_id: response.user.user_id,
                    client_id: response.user.client_id,
                    role: response.user.role,
                    is_verified: response.user.is_verified,
                };
            }
            return null;
        } catch (error) {
            console.error("Error getting user info:", error);
            return null;
        }
    },
};

export default authAPI;
