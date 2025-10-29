import axios from "axios";
import { method, remove } from "lodash";

const getApiBaseUrl = () => {
    // if (typeof window !== "undefined" && window.CONFIG) {
    //   console.log("Using API base URL from window.CONFIG:", window.CONFIG.API_BASE_URL);
    //   return window.CONFIG.API_BASE_URL || "http://localhost:8000/api/main";
    // }

    // const hostname = typeof window !== "undefined" ? window.location.hostname : "localhost";
    // if (hostname === "localhost" || hostname === "127.0.0.1") {
    //   return "http://localhost:8000/api/main";
    // } else if (hostname.includes("staging")) {
    //   return "https://staging-api.yourapp.com/api/main";
    // } else {
    //   return "http://stage.socialaddress.ai/api/main";
    // }

    return `${import.meta.env.VITE_API_URL}/main`;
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

        const response = await axios(config);
        console.log(`API call to ${endpoint} succeeded:`, response.data);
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

// Main API service
export const mainAPI = {
    getSecurityGroups: async () => {
        try {
            const response = await apiCall("/security-groups", {
                method: "GET",
            });
            return response;
        } catch (error) {
            console.error("Get security groups error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch security groups",
                status: error.status || 500,
            };
        }
    },
    updateSecurityGroupMetadata: async (groupId, name, description) => {
        try {
            console.log("Updating security group metadata:", {
                groupId,
                name,
                description,
            });
            if (!groupId || !name || !description) {
                return {
                    success: false,
                    validationError: true,
                    message: "groupId, name, and description are required",
                    status: 400,
                };
            }

            const response = await apiCall(`/security-groups/${groupId}`, {
                method: "PUT",
                body: { name, description },
            });

            return response;
        } catch (error) {
            console.error("Update security group metadata error:", error);
            return {
                success: false,
                message: error.message || "Failed to update security group",
                status: error.status || 500,
            };
        }
    },

    createSecurityGroup: async (name, description) => {
        try {
            console.log("Creating security group:", { name, description });
            if (!name || !description) {
                return {
                    success: false,
                    validationError: true,
                    message: "name and description are required",
                    status: 400,
                };
            }

            const response = await apiCall("/security-group", {
                method: "POST",
                body: { name, description },
            });

            return response;
        } catch (error) {
            console.error("Create security group error:", error);
            return {
                success: false,
                message: error.message || "Failed to create security group",
                status: error.status || 500,
            };
        }
    },

    deleteSecurityGroup: async (groupId) => {
        try {
            console.log("Deleting security group:", { groupId });
            if (!groupId) {
                return {
                    success: false,
                    validationError: true,
                    message: "groupId is required",
                    status: 400,
                };
            }

            const response = await apiCall(`/security-groups/${groupId}`, {
                method: "DELETE",
            });

            return response;
        } catch (error) {
            console.error("Delete security group error:", error);
            return {
                success: false,
                message: error.message || "Failed to delete security group",
                status: error.status || 500,
            };
        }
    },

    getSecurityGroupMembers: async (groupId) => {
        try {
            console.log("Getting security group members:", { groupId });
            if (!groupId) {
                return {
                    success: false,
                    validationError: true,
                    message: "groupId is required",
                    status: 400,
                };
            }

            const response = await apiCall(
                `/security-groups/${groupId}/members`,
                {
                    method: "GET",
                }
            );
            console.log(
                "Security group members response in mainpage.js:",
                response
            );
            return response;
        } catch (error) {
            console.error("Get security group members error:", error);
            return {
                success: false,
                message:
                    error.message || "Failed to fetch security group members",
                status: error.status || 500,
            };
        }
    },

    addSecurityGroupMember: async (groupId, name, email, phone, source) => {
        try {
            console.log("Adding security group member:", {
                groupId,
                name,
                email,
                phone,
                source,
            });
            if (!groupId || !email) {
                return {
                    success: false,
                    validationError: true,
                    message: "groupId and email are required",
                    status: 400,
                };
            }

            const response = await apiCall(
                `/security-groups/member/${groupId}`,
                {
                    method: "POST",
                    body: { name, email, phone, source },
                }
            );

            return response;
        } catch (error) {
            console.error("Add security group member error:", error);
            return {
                success: false,
                message: error.message || "Failed to add security group member",
                status: error.status || 500,
            };
        }
    },

    removeSecurityGroupMember: async (groupId, email) => {
        try {
            console.log("Removing security group member:", { groupId, email });
            if (!groupId || !email) {
                return {
                    success: false,
                    validationError: true,
                    message: "groupId and email are required",
                    status: 400,
                };
            }

            const response = await apiCall(
                `/security-groups/member/${groupId}`,
                {
                    method: "DELETE",
                    body: { email },
                }
            );

            return response;
        } catch (error) {
            console.error("Remove security group member error:", error);
            return {
                success: false,
                message:
                    error.message || "Failed to remove security group member",
                status: error.status || 500,
            };
        }
    },

    getSecuredItemsByGroup: async (groupId) => {
        try {
            console.log("Getting secured items by group:", { groupId });
            if (!groupId) {
                return {
                    success: false,
                    validationError: true,
                    message: "groupId is required",
                    status: 400,
                };
            }

            const response = await apiCall(
                `/security-groups/${groupId}/items`,
                {
                    method: "GET",
                }
            );

            return response;
        } catch (error) {
            console.error("Get secured items by group error:", error);
            return {
                success: false,
                message: error.message || "Failed to fetch secured items",
                status: error.status || 500,
            };
        }
    },

    importSubscribersCsv: async (groupId, fields, file) => {
        try {
            console.log("Importing subscribers CSV:", { groupId, fields });
            if (!groupId || !file) {
                return {
                    success: false,
                    validationError: true,
                    message: "groupId and file are required",
                    status: 400,
                };
            }
            const response = await apiCall(
                `/security-groups/${groupId}/import-subscribers`,
                {
                    method: "POST",
                    body: {
                        fields,
                        file,
                    },
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
            return response;
        } catch (error) {
            console.error("Import subscribers CSV error:", error);
            return {
                success: false,
                message: error.message || "Failed to import subscribers CSV",
                status: error.status || 500,
            };
        }
    },

    updateShareText: async (share_text) => {
        try {
            const res = await apiCall('/share-text', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ share_text })
            })
            return res;
        } catch (error) {
            console.error("save share text error:", error);
            return {
                success: false,
                message: error.message || "Failed to save share text",
                status: error.status || 500,
            };
        }
    },

    getShareText: async (userName) => {
        try {
            const res = await apiCall(`/${userName}/share-text`, {
                method: "GET",
            })
            return res;
        } catch (error) {
            console.error("get share text error:", error);
            return {
                success: false,
                message: error.message || "Failed to get share text",
                status: error.status || 500,
            };
        }
    },

    updateConnectShareText: async (connect_share_text) => {
        try {
            const res = await apiCall('/connect-share-text', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ connect_share_text })
            })
            return res;
        } catch (error) {
            console.error("save share text error:", error);
            return {
                success: false,
                message: error.message || "Failed to save connect share text",
                status: error.status || 500,
            };
        }
    },

    getConnectShareText: async (userName) => {
        try {
            const res = await apiCall(`/${userName}/connect-share-text`, {
                method: "GET",
            })
            return res;
        } catch (error) {
            console.error("get share text error:", error);
            return {
                success: false,
                message: error.message || "Failed to get connect share text",
                status: error.status || 500,
            };
        }
    },
};
