import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    username: null,
    localUsername: "",
    fullName: "",
    email: "",
    user_id: null,
    client_id: null,
    webpage_id: null,
    role: "",
    profile_url: null,
    auth_provider: null,
    isAuthenticated: false,
    user: null,
    error: "",
    isLoading: false,
    clientType: "",
    isFromRoleForm: false,
    answers: [],
    social_icons: {
        instagram: "",
        youtube: "",
        facebook: "",
        twitter: "",
        linkedin: "",
        twitch: "",
    },
    customPlatforms: [],
    userSettings: null,
    pageSettings: {
        showSubscribe: true,
        showShareButton: true,
        showPWA: true,
    },
    socialIcons: [],
    webpageTitle: "",
    webpageDescription: "",
    cards: null,
    plan: "",
    plan_end_date: null,
    billing_address: null,
    totalStorage: 0,
    usedStorage: 0,
    imageGridCurrent: 0,
    imageGridLimit: 0,
    videoCurrent: 0,
    videoLimit: 0,
    samCreditUsage: null,
    created_at: null,
    subscription_status: null 
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUsername: (state, action) => {
            state.username = action.payload;
        },
        setLocalUsername: (state, action) => {
            state.localUsername = action.payload;
        },
        setUserDetails: (state, action) => {
            state.fullName = action.payload.fullName;
            state.email = action.payload.email;
        },
        setClientType: (state, action) => {
            state.clientType = action.payload;
        },
        setIsFromRoleForm: (state, action) => {
            state.isFromRoleForm = action.payload;
        },
        setUserData: (state, action) => {
            state.user_id = action.payload.user_id;
            state.username = action.payload.username || null;
            state.fullName = action.payload.full_name || state.fullName;
            state.profile_url = action.payload.profile_url || state.profile_url;
            state.client_id = action.payload.client_id || null;
            state.role = action.payload.role || state.role;
            state.email = action.payload.email || state.email;
            state.clientType = action.payload.client_type || state.clientType;
            state.auth_provider =
                action.payload.auth_provider || state.auth_provider || "Local"; // Added
            state.social_icons = action.payload.social_icons;
            state.cards = action.payload.cards || 0;
            state.plan = action.payload.plan || "";
            state.plan_end_date = action.payload.plan_end_date || null;
            state.billing_address = action.payload.billing_address || null;
            state.totalStorage = action.payload.totalStorage || 0;
            state.usedStorage = action.payload.usedStorage || 0;
            state.created_at = action.payload.created_at || null;
            state.subscription_status = action.payload.subscription_status || "expired";
        },
        setLoginSuccess: (state, action) => {
            state.isAuthenticated = true;
            state.user = action.payload.user;
            state.error = "";
        },
        setLoginFailure: (state, action) => {
            state.error = action.payload;
            state.isLoading = false;
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        clearAuth: () => initialState,
        addAnswer: (state, action) => {
            const { question_id, chosen_options } = action.payload;
            const existingAnswerIndex = state.answers.findIndex(
                (ans) => ans.question_id === question_id
            );
            if (existingAnswerIndex !== -1) {
                state.answers[existingAnswerIndex] = {
                    question_id,
                    chosen_options,
                };
            } else {
                state.answers.push({ question_id, chosen_options });
            }
        },
        clearAnswers: (state) => {
            state.answers = [];
        },
        setWebpageId: (state, action) => {
            state.webpage_id = action.payload;
        },
        setUserSettings: (state, action) => {
            state.userSettings = action.payload;
        },
        setPageSettings: (state, action) => {
            state.pageSettings = action.payload;
        },

        setSocialIcons: (state, action) => {
            state.socialIcons = action.payload;
        },
        setProfileImage: (state, action) => {
            state.profile_url = action.payload;
        },
        clearProfileImage: (state) => {
            state.profile_url = null;
        },
        setSocialLinks: (state, action) => {
            state.socialLinks = action.payload;
        },
        setCustomPlatforms: (state, action) => {
            state.customPlatforms = action.payload;
        },
        clearSocialData: (state) => {
            state.socialLinks = {
                instagram: "",
                youtube: "",
                facebook: "",
                twitter: "",
                linkedin: "",
                twitch: "",
            };
            state.customPlatforms = [];
        },
        setWebpageTitle: (state, action) => {
            state.webpageTitle = action.payload;
        },
        setWebpageDescription: (state, action) => {
            state.webpageDescription = action.payload;
        },
        setTotalStorage: (state, action) => {
            state.totalStorage = action.payload;
        },
        setUsedStorage: (state, action) => {
            state.usedStorage = action.payload;
        },
        setClientLimits: (state, action) => {
            const { image_grid, video } = action.payload;
            if (image_grid) {
                state.imageGridCurrent = image_grid.current_count;
                state.imageGridLimit = image_grid.max_count;
            }
            if (video) {
                state.videoCurrent = video.current_count;
                state.videoLimit = video.max_count;
            }
        },
        setSamCreditUsage: (state, action) => {
            state.samCreditUsage = action.payload;
        },
    },
});

export const {
    setUsername,
    setLocalUsername,
    setUserDetails,
    setClientType,
    setIsFromRoleForm,
    setUserData,
    setLoginSuccess,
    setLoginFailure,
    setLoading,
    clearAuth,
    addAnswer,
    clearAnswers,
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
} = authSlice.actions;

export default authSlice.reducer;
