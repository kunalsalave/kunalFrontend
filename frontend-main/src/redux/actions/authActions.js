import { authAPI } from "../../services/auth";
import { editorApi } from "../../services/editor";
import { storageApi } from "../../services/storage";
import { samCreditApi } from "../../services/samCreditApi";
import {
    setUsername,
    setLocalUsername,
    setUserDetails,
    setUserData,
    setLoginSuccess,
    setLoginFailure,
    setLoading,
    clearAuth,
    addAnswer,
    clearAnswers,
    setClientType,
    setIsFromRoleForm,
    setProfileImage,
    clearProfileImage,
    setSocialLinks,
    setCustomPlatforms,
    clearSocialData,
    setUserSettings,
    setPageSettings,
    setSocialIcons,
    setWebpageId,
    setWebpageTitle,
    setWebpageDescription,
    setTotalStorage,
    setUsedStorage,
    setClientLimits,
    setSamCreditUsage,
} from "../reducers/authReducer";

export {
    setUsername,
    setLocalUsername,
    setUserDetails,
    setUserData,
    setLoginSuccess,
    setLoginFailure,
    setLoading,
    clearAuth,
    addAnswer,
    clearAnswers,
    setClientType,
    setIsFromRoleForm,
    setProfileImage,
    clearProfileImage,
    setSocialLinks,
    setCustomPlatforms,
    clearSocialData,
    setUserSettings,
    setPageSettings,
    setSocialIcons,
    setWebpageId,
    setWebpageTitle,
    setWebpageDescription,
};
export const fetchWebpageData = (username) => async (dispatch) => {
    try {
        const response = await editorApi.getWebPage(username);
        console.log("Response of fetchWebpageData", response);
        if (response.success) {
            if (response.settings) {
                dispatch(setUserSettings(response.settings));
            }
            if (response.page_settings) {
                console.log(
                    "Dispatching page settings",
                    response.page_settings
                );
                dispatch(setPageSettings(response.page_settings));
            } else {
                // Set default page settings if none provided
                dispatch(
                    setPageSettings({
                        showSubscribe: true,
                        showShareButton: true,
                        showPWA: false,
                    })
                );
            }
            if (response.social_icons) {
                dispatch(setSocialIcons(response.social_icons));
            } else {
                dispatch(setSocialIcons([]));
            }
            if (response.webpage_id) {
                dispatch(setWebpageId(response.webpage_id));
            } else {
                dispatch(setWebpageId(null));
            }
            if (response.title) {
                dispatch(setWebpageTitle(response.title));
            } else {
                dispatch(setWebpageTitle(""));
            }
            if (response.description) {
                dispatch(setWebpageDescription(response.description));
            } else {
                dispatch(setWebpageDescription(""));
            }
            return { success: true };
        }
        return { success: false, message: "Failed to fetch user settings" };
    } catch (error) {
        console.error("Error fetching user settings:", error);
        return { success: false, message: error.message };
    }
};
export const checkUsernameAvailability = (username) => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await authAPI.checkUsername(username);
        if (response.success && response.available) {
            dispatch(setUsername(username));
            return { success: true };
        }
        return {
            success: false,
            message: response.message || "Username not available",
        };
    } catch (error) {
        return {
            success: false,
            message: error.message || "Error checking username",
        };
    } finally {
        dispatch(setLoading(false));
    }
};

export const fetchUserInfo = () => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await authAPI.getUserInfo();
        console.log("Response from getUserInfo:", response);
        if (response && response.status === 401) {
            dispatch(
                setLoginFailure("Unauthorized access. Please log in again.")
            );
            dispatch(logoutUser());
            showToast({
                title: "Unauthorized",
                description:
                    "Session expired. Please log in again to continue.",
                color: "danger",
            });
            return {
                success: false,
                message: "Unauthorized access. Please log in.",
                isTokenExpired: true,
            };
        } else if (response.success && response.user) {
            dispatch(
                setUserData({
                    user_id: response.user.user_id,
                    email: response.user.email,
                    role: response.user.role,
                    full_name: response.user.full_name || "",
                    profile_url:
                        response.user.profile_url ||
                        "/assets/default-image.jpg",
                    libraryId: response.user.library_id || null,
                    client_id: response.user.client_id || null,
                    username: response.user.username || "",
                    client_type: response.user.client_type || "",
                    auth_provider: response.user.auth_provider || "Local",
                    social_icons: response.user?.social_icons,
                    cards: response.user.cards || null,
                    plan: response.user.plan || "",
                    plan_end_date: response.user.plan_end_date || null,
					billing_address: response.user.billing_address || null,
                    created_at: response.user.created_at || null,
                    subscription_status:response.user.subscription_status || null,
                })
            );
            dispatch(
                setUserDetails({
                    fullName: response.user.full_name || "",
                    email: response.user.email,
                })
            );
            if (response.user.client_id && response.user.username) {
                console.log(
                    "Client detected! Dispatching detailed plan permissions."
                );
                await dispatch(fetchWebpageData(response.user.username));
            }
            if(response.user.role){
                await dispatch(fetchClientStorage());
                await dispatch(fetchClientLimits());
                await dispatch(fetchSamCreditLimits());
            }
            dispatch(setLoginSuccess({ user: response.user }));
            return { success: true, user: response.user };
        }
        dispatch(
            setLoginFailure(response.message || "Failed to fetch user info")
        );
        return {
            success: false,
            message: response.message || "Failed to fetch user info",
        };
    } catch (error) {
        // Handle other errors as before
        dispatch(logoutUser());
        showToast({
            title: "Session Expired",
            description: "Please log in again to continue.",
            color: "danger",
        });
        return { success: false, message: error.message, isTokenExpired: true };
    } finally {
        dispatch(setLoading(false));
    }
};

export const registerUser = (userData) => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await authAPI.register(userData);
        if (response.success) {
            dispatch(
                setUserDetails({
                    fullName: userData.full_name,
                    email: userData.email,
                })
            );
            if (userData.username) {
                dispatch(setUsername(userData.username));
            }
            return { success: true, user: response.user };
        }
        return {
            success: false,
            message: response.message || "Registration failed",
        };
    } catch (error) {
        return {
            success: false,
            message: error.message || "Registration error",
        };
    } finally {
        dispatch(setLoading(false));
    }
};

export const loginUser = (credentials) => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const loginResponse = await authAPI.login(credentials);
        console.log("Login response from authAPI:", loginResponse);
        if (loginResponse.success) {
            console.log("Inside loginUser, loginResponse:", loginResponse.user);
            dispatch(setLoginSuccess({ user: loginResponse.user }));
            const userResponse = await authAPI.getUserInfo();
            if (userResponse.success && userResponse.user) {
                dispatch(
                    setUserData({
                        user_id: userResponse.user.user_id,
                        email: userResponse.user.email,
                        role: userResponse.user.role,
                        full_name: userResponse.user.full_name || "",
                        profile_url:
                            userResponse.user.profile_url ||
                            "/assets/default-image.jpg",
                        client_id: userResponse.user.client_id || null,
                        username: userResponse.user.username || "",
                        client_type: userResponse.user.client_type || "",
                        auth_provider:
                            userResponse.user.auth_provider || "Local",
                        social_icons: userResponse.user.social_icons || [],
                        cards: userResponse.user.cards || null,
                        plan: userResponse.user.plan || "",
                        billing_address:
                            userResponse.user.billing_address || null,
                        plan_end_date: userResponse.user.plan_end_date || null,
                        created_at: userResponse.user.created_at || null,
                        subscription_status:userResponse.user.subscription_status || null,
                    })
                );
                dispatch(
                    setUserDetails({
                        fullName: userResponse.user.full_name || "",
                        email: userResponse.user.email,
                    })
                );
            }
            return { success: true, user: userResponse.user };
        }
        dispatch(setLoginFailure(loginResponse.message || "Login failed"));
        return {
            success: false,
            message: loginResponse.message || "Login failed",
            status: loginResponse.status,
        };
    } catch (error) {
        dispatch(setLoginFailure(error.message || "Login error"));
        return { success: false, message: error.message || "Login error" };
    } finally {
        dispatch(setLoading(false));
    }
};

export const logoutUser = () => async (dispatch) => {
    try {
        await authAPI.logout();
        dispatch(clearAuth());
        // Clear browser storage
        localStorage.clear();
        sessionStorage.clear();
        document.cookie.split(";").forEach((cookie) => {
            const [name] = cookie.split("=");
            document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        });
    } catch (error) {
        console.error("Logout error:", error);
        // Still clear Redux state and browser storage on error
        dispatch(clearAuth());
        localStorage.clear();
        sessionStorage.clear();
        document.cookie.split(";").forEach((cookie) => {
            const [name] = cookie.split("=");
            document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        });
    }
};

export const updateUserRole = (data) => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await authAPI.updateUserRole(data);
        if (response.success) {
            const userResponse = await authAPI.getUserInfo();
            if (userResponse.success && userResponse.user) {
                dispatch(
                    setUserData({
                        user_id: userResponse.user.user_id,
                        email: userResponse.user.email,
                        role: userResponse.user.role,
                        full_name: userResponse.user.full_name || "",
                        profile_url:
                            userResponse.user.profile_url ||
                            "/assets/default-image.jpg",
                        client_id: userResponse.user.client_id || null,
                        username: userResponse.user.username || "",
                        client_type: userResponse.user.client_type || "",
                        auth_provider:
                            userResponse.user.auth_provider || "Local",
                        created_at: userResponse.user.created_at || null,
                    })
                );
                dispatch(
                    setUserDetails({
                        fullName: userResponse.user.full_name || "",
                        email: userResponse.user.email,
                    })
                );
                return { success: true, client_id: response.client_id };
            }
            dispatch(setLoginFailure("Failed to fetch updated user data"));
            return {
                success: false,
                message: "Failed to fetch updated user data",
            };
        }
        dispatch(
            setLoginFailure(response.message || "Failed to update user role")
        );
        return {
            success: false,
            message: response.message || "Failed to update user role",
        };
    } catch (error) {
        dispatch(setLoginFailure(error.message || "Error updating user role"));
        return {
            success: false,
            message: error.message || "Error updating user role",
        };
    } finally {
        dispatch(setLoading(false));
    }
};

export const submitAnswers = (data) => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await authAPI.submitAnswers(data);
        if (response.success) {
            dispatch(clearAnswers());
            return { success: true };
        }
        dispatch(
            setLoginFailure(response.message || "Failed to submit answers")
        );
        return {
            success: false,
            message: response.message || "Failed to submit answers",
        };
    } catch (error) {
        dispatch(setLoginFailure(error.message || "Error submitting answers"));
        return {
            success: false,
            message: error.message || "Error submitting answers",
        };
    } finally {
        dispatch(setLoading(false));
    }
};

export const fetchClientStorage = () => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await storageApi.getClientStorage();
        // LOG 1: See the raw response from your API
        console.log("RAW RESPONSE FROM getClientStorage:", response);

        if (response && response.data) {
            const { used_bytes, limit_bytes } = response.data;
            const usedMB = Number((used_bytes / (1024 ** 2)).toFixed(2));
            const totalMB = Number((limit_bytes / (1024 ** 2)).toFixed(2));
            
            // LOG 2: See what values you are about to dispatch
            console.log(`Dispatching Storage: Used=${usedMB}MB, Total=${totalMB}MB`);

            dispatch(setUsedStorage(usedMB));
            dispatch(setTotalStorage(totalMB));
            return { success: true };
        }
        return { success: false, message: "Failed to fetch storage info" };
    } catch (error) {
        return { success: false, message: error.message || "Error fetching storage info" };
    } finally {
        dispatch(setLoading(false));
    }
};

export const fetchClientLimits = () => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await storageApi.getClientLimits();
        console.log("RAW RESPONSE FROM getClientLimits:", response);

        if (response && response.data) {
            console.log("Dispatching client limits:", response.data);
            dispatch(setClientLimits(response.data));
            return { success: true };
        }
        return { success: false, message: "Failed to fetch client limits" };
    } catch (error) {
        return { success: false, message: error.message || "Error fetching client limits" };
    } finally {
        dispatch(setLoading(false));
    }
};
export const fetchSamCreditLimits = () => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await samCreditApi.getCreditInfo();
        console.log("RAW RESPONSE FROM getCreditInfo:", response);

        if (response && response.data) {
            console.log("Dispatching SAM credit limits:", response.data);
            dispatch(setSamCreditUsage(response.data));
            return { success: true, data: response.data };
        }
        return { success: false, message: "Failed to fetch SAM credit info" };
    } catch (error) {
        console.error("Error fetching SAM credit info:", error);
        return { success: false, message: error.message || "Error fetching SAM credit info" };
    } finally {
        dispatch(setLoading(false));
    }
};