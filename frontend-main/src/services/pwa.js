import axios from "axios";

const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //     console.log(
    //         "Using API base URL from window.CONFIG:",
    //         window.CONFIG.API_BASE_URL
    //     );
    //     return window.CONFIG.API_BASE_URL || "http://localhost:8000/api";
    // }
    // const hostname =
    //     typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //     return "http://localhost:8000";
    // } else if (hostname.includes("staging")) {
    //     return "https://staging-api.yourapp.com";
    // } else {
    //     return "http://stage.socialaddress.ai";
    // }

    return `${import.meta.env.VITE_API_URL}`;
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
            ...response.data,
            status: response.status,
        };
    } catch (error) {
        console.error(`API call to ${endpoint} failed:`, error);
        return {
            success: false,
            error: error.message || "API call failed",
            status: error.response?.status || 500,
        };
    }
};

// Direct manifest fetch (not through API)
const fetchManifestDirect = async (username) => {
    try {
        console.log(`Fetching PWA manifest directly for user: ${username}`);

        // Use the same parameter name as in App.jsx
        const manifestUrl = `/manifest.json?userName=${encodeURIComponent(username)}`;
        console.log(`Fetching manifest from: ${manifestUrl}`);

        const response = await fetch(manifestUrl, {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            credentials: "include", // Include cookies if needed
        });

        if (response.ok) {
            const manifest = await response.json();
            console.log("Manifest fetched successfully:", manifest);

            // Validate manifest has required PWA fields
            const requiredFields = [
                "name",
                "short_name",
                "start_url",
                "display",
                "icons",
            ];
            const missingFields = requiredFields.filter(
                (field) => !manifest[field]
            );

            if (missingFields.length > 0) {
                console.warn(
                    "Manifest missing required fields:",
                    missingFields
                );
                return {
                    success: false,
                    error: `Manifest missing required fields: ${missingFields.join(", ")}`,
                    data: manifest,
                };
            }

            return {
                success: true,
                data: manifest,
                status: response.status,
            };
        } else {
            console.error(
                "Failed to fetch manifest:",
                response.status,
                response.statusText
            );
            return {
                success: false,
                error: `Failed to fetch manifest: ${response.status} ${response.statusText}`,
                status: response.status,
            };
        }
    } catch (error) {
        console.error("Error fetching manifest:", error);
        return {
            success: false,
            error: error.message || "Failed to fetch manifest",
            status: 500,
        };
    }
};

// Check if PWA is installable
const checkPWAInstallable = async (username) => {
    try {
        const manifestResult = await fetchManifestDirect(username);

        if (!manifestResult.success) {
            return {
                success: false,
                installable: false,
                error: manifestResult.error,
            };
        }

        // Check if service worker is registered
        const swRegistration = await navigator.serviceWorker.getRegistration();
        const hasServiceWorker = !!swRegistration;

        // Check if app is already installed
        const isStandalone = window.matchMedia(
            "(display-mode: standalone)"
        ).matches;

        return {
            success: true,
            installable: hasServiceWorker && !isStandalone,
            manifest: manifestResult.data,
            hasServiceWorker,
            isStandalone,
            swRegistration: swRegistration?.scope || null,
        };
    } catch (error) {
        console.error("Error checking PWA installability:", error);
        return {
            success: false,
            installable: false,
            error: error.message,
        };
    }
};

// Update manifest dynamically
const updateManifest = (username) => {
    try {
        let manifestLink = document.querySelector('link[rel="manifest"]');
        if (!manifestLink) {
            manifestLink = document.createElement("link");
            manifestLink.rel = "manifest";
            document.head.appendChild(manifestLink);
        }

        const manifestUrl = `/manifest.json?userName=${encodeURIComponent(username)}`;
        manifestLink.href = manifestUrl;

        console.log("Updated manifest link:", manifestUrl);

        // Force refresh by removing and re-adding
        manifestLink.remove();
        document.head.appendChild(manifestLink);

        return {
            success: true,
            manifestUrl,
        };
    } catch (error) {
        console.error("Error updating manifest:", error);
        return {
            success: false,
            error: error.message,
        };
    }
};

export const pwaApi = {
    // Get manifest for user (direct fetch, not API call)
    getManifestForUser: fetchManifestDirect,

    // Check PWA installability
    checkInstallable: checkPWAInstallable,

    // Update manifest link
    updateManifest,

    // Legacy API call method (if still needed for other endpoints)
    getManifestViaAPI: async (username) => {
        console.log(`Fetching PWA manifest via API for user: ${username}`);
        const manifestUrl = `/manifest.json?userName=${username}`;
        console.log(
            `Fetching manifest for user: ${username} from ${manifestUrl}`
        );
        const response = await apiCall(manifestUrl, {
            method: "GET",
        });
        if (response.success) {
            console.log("Manifest fetched successfully:", response);
        } else {
            console.error("Failed to fetch manifest:", response);
        }
        return response;
    },
};
