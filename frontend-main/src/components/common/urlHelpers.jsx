export const ensureHttpsUrl = (url) => {
  if (!url) return ""; 

  const cleanUrl = url.trim();

  if (/^https?:\/\//i.test(cleanUrl)) {
    return cleanUrl;
  }

  return `https://${cleanUrl}`;
};