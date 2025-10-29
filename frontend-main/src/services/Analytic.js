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

  const url = import.meta.env.VITE_API_URL;

  return url;

};

const getPixApiBaseUrl = () => {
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

  const pix_url = import.meta.env.VITE_PIX_URL;

  return pix_url;

};

const API_BASE_URL = getApiBaseUrl();
console.log("api base", API_BASE_URL)
const PIX_API_BASE_URL = getPixApiBaseUrl();
console.log("PIX_API_BASE_URL:", PIX_API_BASE_URL);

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
        message: data.error || data.message || "Request failed",
        status,
        errorType: data.errorType || null,
        errors: data.errors || {},
        validationError: status === 422,
        clientError: status === 400,
        notFound: status === 404,
        unauthorized: status === 401,
        notVerified: status === 403 && data.errorType === "not_verified",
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

const apiPixCall = async (endpoint, options = {}) => {
  try {
    const isFormData = options.body instanceof FormData;
    const config = {
      url: `${PIX_API_BASE_URL}${endpoint}`,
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
        message: data.error || data.message || "Request failed",
        status,
        errorType: data.errorType || null,
        errors: data.errors || {},
        validationError: status === 422,
        clientError: status === 400,
        notFound: status === 404,
        unauthorized: status === 401,
        notVerified: status === 403 && data.errorType === "not_verified",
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


export const analyticsAPI = {
  // Get overall statistics for a specific file
  getOverall: async (username, range, customStartDate, customEndDate) => {
    console.log("Requesting overall statistics for:", { username, range });
    try {
      if (!username || !range) {
        return {
          success: false,
          validationError: true,
          message: "Username and range are required",
          status: 400,
        };
      }
      return await apiCall(`/analytics/${username}/overall?range=${encodeURIComponent(range)}&customStartDate=${customStartDate}&customEndDate=${customEndDate}`, {
        method: "GET",
      });
    } catch (error) {
      console.error("Get overall statistics error:", error);
      return {
        success: false,
        message: error.message || "Failed to get overall statistics",
        status: error.status || 500,
      };
    }
  },

getTopPix: async (
  username,
  dateRange = "7daysAgo",
  limit = 5,
  rankBy = "click",
  contentType = null,
  deviceType = null,
  location = null,
  customStartDate=null, 
  customEndDate=null
) => {
  if (!username) {
    return {
      success: false,
      validationError: true,
      message: "Username is required",
      status: 400,
    };
  }

  // ✅ Validate rankBy
  const validRankByOptions = ["click", "download", "share"];
  const validRankBy = validRankByOptions.includes(rankBy) ? rankBy : "click";

  // ✅ Build query params dynamically
  const queryParams = new URLSearchParams({
    range: dateRange,
    limit,
    rankBy: validRankBy,
  });

  if (contentType) queryParams.append("contentType", contentType);
  if (deviceType) queryParams.append("deviceType", deviceType);
  if (location) queryParams.append("location", location);
  if (customStartDate) queryParams.append("customStartDate", customStartDate);
  if (customEndDate) queryParams.append("customEndDate", customEndDate);

  const url = `/analytics/${username}/top-pix?${queryParams.toString()}`;
  console.log("Making API call to:", url);

  try {
    return await apiCall(url, { method: "GET" });
  } catch (error) {
    console.error("Get top pix error:", error);
    return {
      success: false,
      message: error.message || "Failed to get top pix",
      status: error.status || 500,
    };
  }
},

  getEngagementByMediaTypeV2: async (
    username,
    range = "7daysAgo",
    customStartDate = null,
    customEndDate = null
  ) => {
    try {
      if (!username) {
        return {
          success: false,
          message: "Username is required",
          status: 400,
        };
      }

      // Build query params
      const queryParams = new URLSearchParams({
        range,
      });

      if (customStartDate) queryParams.append("customStartDate", customStartDate);
      if (customEndDate) queryParams.append("customEndDate", customEndDate);

      const url = `/analytics/${username}/engagement?${queryParams.toString()}`;
      console.log("Final API Call URL:", url);

      const res = await apiCall(url, { method: "GET" });
      console.log("res in service", res);

      return res;
    } catch (error) {
      console.error("Get engagement by media type (v2) error:", error);
      return {
        success: false,
        message: error.message || "Failed to get engagement by media type",
        status: error.status || 500,
      };
    }
  },


  getPixLocations: async (
    username,
    dateRange = '7daysAgo',
    limit = 5,
    rankBy = 'views',
    deviceType = null,
    location = null,
    customStartDate,
    customEndDate
  ) => {
    try {
      if (!username) {
        return {
          success: false,
          message: "Username is required",
          status: 400,
        };
      }

      // ✅ Validate rankBy
      const validRankByOptions = ['views', 'click', 'download', 'share', 'link_click'];
      const validRankBy = validRankByOptions.includes(rankBy) ? rankBy : 'views';

      // ✅ Build query params dynamically
      const queryParams = new URLSearchParams({
        range: dateRange,
        rankBy: validRankBy,
        limit,
      });

      if (deviceType) queryParams.append("deviceType", deviceType);
      if (location) queryParams.append("location", location);
      
      if (customStartDate) queryParams.append("customStartDate", customStartDate);
      if (customEndDate) queryParams.append("customEndDate", customEndDate);

      const url = `/analytics/${username}/pix-locations?${queryParams.toString()}`;

      console.log("Final API Call URL:", url);

      const res = await apiCall(url, { method: "GET" });
      console.log("res in service", res);

      return res;
    } catch (error) {
      console.error("Get pix locations error:", error);
      return {
        success: false,
        message: error.message || "Failed to get pix locations",
        status: error.status || 500,
      };
    }
  },

  getDeviceBreakdown: async (
    username,
    range = "7daysAgo",
    event = "click",
    customStartDate = null,
    customEndDate = null
  ) => {
    try {
      if (!username) {
        return {
          success: false,
          message: "Username is required",
          status: 400,
        };
      }

      // Validate event (optional safeguard)
      const validEvents = ["click", "view", "share"];
      const validEvent = validEvents.includes(event) ? event : "click";

      // Build query params
      const queryParams = new URLSearchParams({
        range,
        event: validEvent,
      });

      if (customStartDate) queryParams.append("customStartDate", customStartDate);
      if (customEndDate) queryParams.append("customEndDate", customEndDate);

      const url = `/analytics/${username}/device-breakdown?${queryParams.toString()}`;
      console.log("Final API Call URL:", url);

      const res = await apiCall(url, { method: "GET" });
      console.log("res in service", res);

      return res;
    } catch (error) {
      console.error("Get device breakdown error:", error);
      return {
        success: false,
        message: error.message || "Failed to get device breakdown",
        status: error.status || 500,
      };
    }
  },


  getTrends: async (
    username,
    period = "daily",
    customStartDate = null,
    customEndDate = null,
    dateRange = null,
  ) => {
    try {
      if (!username) {
        return {
          success: false,
          message: "Username is required",
          status: 400,
        };
      }

      // Validate period parameter
      const validPeriods = ["daily", "weekly", "monthly"];
      const validPeriod = validPeriods.includes(period) ? period : "daily";

      // Build query params
      const queryParams = new URLSearchParams({
        period: validPeriod,
      });

      if (customStartDate) queryParams.append("customStartDate", customStartDate);
      if (customEndDate) queryParams.append("customEndDate", customEndDate);
      if (dateRange) queryParams.append("dateRange", dateRange);

      const url = `/analytics/${username}/trends?${queryParams.toString()}`;
      console.log("Final API Call URL:", url);

      const res = await apiCall(url, { method: "GET" });
      console.log("res in service", res);

      return res;
    } catch (error) {
      console.error("Get trends error:", error);
      return {
        success: false,
        message: error.message || "Failed to get trends",
        status: error.status || 500,
      };
    }
  },


  // Get daily page view counts by date
  getPageViews: async (username, dateRange = '7daysAgo') => {
    console.log('Requesting page views for:', { username, dateRange });
    if (!username) {
      return {
        success: false,
        validationError: true,
        message: 'Username is required',
        status: 400,
      };
    }
    
    console.log('Making API call to:', `/analytics/${username}/pagedetails?dateRange=${dateRange}`);
    try {
      return await apiCall(`/analytics/${username}/pagedetails?dateRange=${dateRange}`, {
        method: 'GET',
      });
    } catch (error) {
      console.error('Get page views error:', error);
      return {
        success: false,
        message: error.message || 'Failed to get page views',
        status: error.status || 500,
      };
    }
  },


  getDeviceStats: async (
    username,
    range = "7daysAgo",
    type = "view",
    customStartDate = null,
    customEndDate = null
  ) => {
    try {
      if (!username) {
        return {
          success: false,
          message: "Username is required",
          status: 400,
        };
      }

      // Validate type (optional)
      const validTypes = ["view", "click", "share"];
      const validType = validTypes.includes(type) ? type : "view";

      // Build query params
      const queryParams = new URLSearchParams({
        range,
        type: validType,
      });

      if (customStartDate) queryParams.append("customStartDate", customStartDate);
      if (customEndDate) queryParams.append("customEndDate", customEndDate);

      const url = `/analytics/${username}/devicestats?${queryParams.toString()}`;
      console.log("Final API Call URL:", url);

      const res = await apiCall(url, { method: "GET" });
      console.log("res in service", res);

      return res;
    } catch (error) {
      console.error("Get device stats error:", error);
      return {
        success: false,
        message: error.message || "Failed to get device stats",
        status: error.status || 500,
      };
    }
  },

  getSocialDetail: async (
    username,
    range = "7daysAgo",
    customStartDate = null,
    customEndDate = null
  ) => {
    try {
      if (!username) {
        return {
          success: false,
          message: "Username is required",
          status: 400,
        };
      }

      // Build query params
      const queryParams = new URLSearchParams({
        range,
      });

      if (customStartDate) queryParams.append("customStartDate", customStartDate);
      if (customEndDate) queryParams.append("customEndDate", customEndDate);

      const url = `/analytics/${username}/socialicon?${queryParams.toString()}`;
      console.log("Final API Call URL:", url);

      const res = await apiCall(url, { method: "GET" });
      console.log("res in service", res);

      return res;
    } catch (error) {
      console.error("Get social detail error:", error);
      return {
        success: false,
        message: error.message || "Failed to get social details",
        status: error.status || 500,
      };
    }
  },

  getOverviewStatsForEditor: async (username, range, customStartDate, customEndDate) => {
    try {
      if(username){
        const res = await apiCall(`/analytics/${username}/getOverviewForEditor?range=${range}&customStartDate=${customStartDate}&customEndDate=${customEndDate}`, {
          method: "GET",
        })
        return res;
      }
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to get general details',
        status: error.status || 500,
      };
    }
  },

  // getTopLocationsForEditor: async (
  //   username,
  //   dateRange = '7daysAgo',
  //   rankBy = 'views',
  //   limit = 10,
  //   device = null,
  //   componentType = 'link',
  //   location = null
  // ) => {
  //   try {
  //     if (!username) {
  //       return {
  //         success: false,
  //         message: "Username is required",
  //         status: 400,
  //       };
  //     }

  //     // Validate rankBy
  //     const validRankBy = ['views', 'clicks', 'shares', 'ctr'].includes(rankBy)
  //       ? rankBy
  //       : 'views';

  //     // Build query params dynamically
  //     const queryParams = new URLSearchParams({
  //       dateRange,
  //       rankBy: validRankBy,
  //       limit,
  //       componentType,
  //     });

  //     if (device) queryParams.append("device", device);
  //     if (location) queryParams.append("location", location);

  //     const url = `/analytics/${username}/getTopLocationsForEditor?${queryParams.toString()}`;

  //     console.log("Final API Call URL:", url);

  //     const res = await apiCall(url, { method: "GET" });

  //     console.log("res in service", res);
  //     return res;
  //   } catch (error) {
  //     return {
  //       success: false,
  //       message: error.message || "Failed to get location details",
  //       status: error.status || 500,
  //     };
  //   }
  // },
  getTopLocationsForEditor: async (
    username,
    dateRange = '7daysAgo',
    rankBy = 'views',
    limit = 10,
    device = null,
    componentType = 'link',
    location = null,
    customStartDate = null,
    customEndDate = null,
  ) => {
    try {
      if (!username) {
        return {
          success: false,
          message: "Username is required",
          status: 400,
        };
      }

      const validRankByOptions = ['views', 'clicks', 'shares', 'ctr'];
      const validRankBy = validRankByOptions.includes(rankBy) ? rankBy : 'views';

      const queryParams = new URLSearchParams({
        dateRange,
        rankBy: validRankBy,
        limit,
        componentType,
      });

      if (device) queryParams.append("device", device);
      if (location) queryParams.append("location", location);
      if (customStartDate) queryParams.append("customStartDate", customStartDate);
      if (customEndDate) queryParams.append("customEndDate", customEndDate);


      const url = `/analytics/${username}/getTopLocationsForEditor?${queryParams.toString()}`;

      console.log("Final API Call URL:", url);

      const res = await apiCall(url, { method: "GET" });
      console.log("res in service", res);

      return res;
    } catch (error) {
      console.error("Get top locations for editor error:", error);
      return {
        success: false,
        message: error.message || "Failed to get location details",
        status: error.status || 500,
      };
    }
  },


  getEditorTrends: async (
    username,
    period = "weekly",
    customStartDate = null,
    customEndDate = null,
    dateRange = null,
  ) => {
    try {
      if (!username) {
        return {
          success: false,
          message: "Username is required",
          status: 400,
        };
      }

      // Validate period parameter
      const validPeriods = ["daily", "weekly", "monthly"];
      const validPeriod = validPeriods.includes(period) ? period : "weekly";

      // Build query params
      const queryParams = new URLSearchParams({
        period: validPeriod,
      });

      if (customStartDate) queryParams.append("customStartDate", customStartDate);
      if (customEndDate) queryParams.append("customEndDate", customEndDate);
      if (dateRange) queryParams.append("dateRange", dateRange);

      const url = `/analytics/${username}/getEditorTrends?${queryParams.toString()}`;
      console.log("Final API Call URL:", url);

      const res = await apiCall(url, { method: "GET" });
      console.log("res in service", res);

      return res;
    } catch (error) {
      console.error("Get editor trends error:", error);
      return {
        success: false,
        message: error.message || "Failed to get trend details in main general metrics",
        status: error.status || 500,
      };
    }
  },



  getTopContent: async (username, range='7daysAgo', rankBy='click', limit=5) => {
    try {
      if(username){
        const res = await apiCall(`/analytics/${username}/topContent?range=${range}&rankBy=${rankBy}&limit=${limit}`, {
          method: "GET",
        })
        return res;
      }
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to get top performing content details in main general metrics',
        status: error.status || 500,
      };
    }
  },

  getPageViewSource: async (username) => {
    try {
      if(username){
        const res = await apiCall(`/analytics/${username}/getPageViewSource`, {
          method: "GET",
        })
        return res;
      }
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to get page view source details',
        status: error.status || 500,
      };
    }
  },

  increaseQrScanCount: async (username) => {
    try {
      if (!username) {
        return { success: false, message: "Username is required", status: 400 };
      }

      return await apiCall(`/analytics/${username}/increaseQrScanCount`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return {
        success: false,
        message: error.message || `Failed to increase qr count for ${username}`,
        status: error.status || 500,
      };
    }
  },  

  getPixById: async (pixId) => {
    console.log("pixidinservice", pixId, typeof(pixId))
    try {
      const res = await apiPixCall(`/pix/content/${pixId}`, {
        method: "GET",
      })
      console.log("pixid in router", pixId);
      return res;
    } catch (error) {
      return {
        success: false,
        message: error.message || `Failed to fetch content for pix id ${pixId}`,
        status: error.status || 500,
      };
    }
  },

  getQuickAnalytics: async (username, componentId, dateRange='7daysAgo') => {
    try {
      const res = await apiCall(`/analytics/${username}/getQuickAnalytics/${componentId}?dateRange=${dateRange}`, {
        method: "GET",
      })
      return res;
    } catch (error) {
      return {
        success: false,
        message: error.message || `Failed to fetch quick analytics for id ${componentId}`,
        status: error.status || 500,
      };
    }
  },

  getComponentinDetail: async (
  username,
  range = "7daysAgo",
  componentType = "link",
  device = null,
  rankBy = "clicks",
  customStartDate=null,
  customEndDate=null,
  location=null,
) => {
  try {
    // Validate required param
    if (!username) {
      return {
        success: false,
        message: "Username is required",
        status: 400,
      };
    }

    // Validate componentType
    const validComponentTypes = ["link", "audio", "all"];
    const finalComponentType = validComponentTypes.includes(componentType)
      ? componentType
      : "all";

    // Validate rankBy
    const validRankByOptions = ["clicks", "ctr"];
    const finalRankBy = validRankByOptions.includes(rankBy) ? rankBy : "clicks";

    // Validate device
    const validDevices = ["mobile", "desktop", "tablet"];
    const finalDevice =
      device && validDevices.includes(device) ? device : null;

    // Build query params
    const queryParams = new URLSearchParams({
      range,
      componentType: finalComponentType,
      rankBy: finalRankBy,
    });

    if (finalDevice) queryParams.append("device", finalDevice);
    if (customStartDate) queryParams.append("customStartDate", customStartDate);
    if (customEndDate) queryParams.append("customEndDate", customEndDate);
    if (location) queryParams.append("location", location);


    const url = `/analytics/${encodeURIComponent(
      username
    )}/componentDetail?${queryParams.toString()}`;

    console.log("Final to Call URL component in topperform:", url);

    const res = await apiCall(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`, // ensure token included
      },
    });

    console.log("Response in service:", res);

    return res;
  } catch (error) {
    console.error("Get component details error:", error);
    return {
      success: false,
      message: error.message || "Failed to fetch component details",
      status: error.status || 500,
    };
  }
},


  
}
export default analyticsAPI;