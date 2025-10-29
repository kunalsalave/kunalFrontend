import ReactGA from "react-ga4";

// Fetch user location (city/country) via IP
const gaMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

if (gaMeasurementId) {
  ReactGA.initialize(gaMeasurementId);
}
export const getUserLocation = async () => {
  try {
    const res = await fetch("https://ipapi.co/json/");
    if (!res.ok) return {};
    const data = await res.json();
    return {
      city: data.city,
      country: data.country_name,
      country_code: data.country_code,
      latitude: data.latitude,
      longitude: data.longitude,
      postal: data.postal,
      ip: data.ip,
      state:data.region,
    };
  } catch {
    return {};
  }
};

export const initGA = (measurementId) => {
  ReactGA.initialize(measurementId);
};

export const trackPageView = (path) => {
  ReactGA.send({ hitType: "pageview", page: path });
};

export const trackGAEvent = ({ event, params }) => {
    console.log("GA Event Sent:", event, params);
  ReactGA.event(event, params);
};

// Async version to send event with location
export const trackEventWithLocation = async ({ category, action, label, value, ...rest }) => {
  const location = await getUserLocation();
  ReactGA.event({
    category,
    action,
    label,
    value,
    ...rest,
    ...location, // city, country, etc. will be sent as custom params
  });
};

// For backward compatibility
export const trackEvent = ({ category, action, label, value }) => {
  ReactGA.event({
    category,
    action,
    label,
    value,
  });
};
export const getDeviceType = () => {
  const ua = navigator.userAgent;
  if (/mobile/i.test(ua)) return "mobile";
  if (/tablet/i.test(ua)) return "tablet";
  return "desktop";
};