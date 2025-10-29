import React from 'react';

const SEOMetadata = ({ title, description, imageUrl, url }) => {
  const defaultImageUrl = `${window.location.origin}/assets/Sidebar_icons/symbol.png`;
  
  const finalImageUrl = imageUrl || defaultImageUrl;
  const finalDescription = description || 'A Social Address page.';

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={finalDescription} />
      
      {/* Add your favicon link here as well */}
      <link rel="icon" type="image/png" sizes="48x48" href="/assets/Sidebar_icons/symbol.png" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalImageUrl} />
      <meta property="og:url" content={url} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImageUrl} />
    </>
  );
};

export default SEOMetadata;