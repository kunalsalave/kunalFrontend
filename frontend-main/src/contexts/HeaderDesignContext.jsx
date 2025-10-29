import React, { createContext, useContext, useState } from 'react';

const HeaderDesignContext = createContext();

export const HeaderDesignProvider = ({ children }) => {
  const [headerDesign, setHeaderDesign] = useState({
    layout: 'classic',
    iconStyle: 'solid',
    bannerImage: null,
    colorPalette: 'Warm',
    colors: {
      primary: '#000000',
      secondary: '#FF6B6B',
      accent: '#FFFFFF',
      background: '#F8F8F8',
    },
    // New states for card and button design
    cardStyle: 'solid', // solid, stroked, soft-shadow, hard-shadow
    cardRadius: 'no-radius', // no-radius, small, medium, full
    buttonStyle: 'solid', // solid, stroked, soft-shadow
    buttonRadius: 'no-radius', // no-radius, small, medium, full
    font: {
      titles: 'Montserrat',
      subtitles: 'Montserrat',
    },
  });

  const [selectedTemplateDesign, setSelectedTemplateDesign] = useState(null);

  const updateHeaderDesign = (updates) => {
    setHeaderDesign((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const updateTemplateDesign = (templateData) => {
    if (templateData) {
      setSelectedTemplateDesign({
        id: templateData.id,
        category: templateData.category,
        backgroundImage: templateData.backgroundImage,
        backgroundColor: templateData.backgroundColor,
        profileTitle: templateData.profileTitle,
        sections: templateData.sections,
        colors: extractColorsFromTemplate(templateData),
      });
    } else {
      setSelectedTemplateDesign(null);
    }
  };

  const extractColorsFromTemplate = (template) => {
    const categoryColors = {
      'Sports': {
        primary: '#667eea',
        secondary: '#764ba2',
        accent: '#FFFFFF',
        background: '#F0F4FF',
      },
      'Fashion': {
        primary: '#ffecd2',
        secondary: '#fcb69f',
        accent: '#8B4513',
        background: '#FFF8F0',
      },
      'Music': {
        primary: '#ffeaa7',
        secondary: '#fab1a0',
        accent: '#2d3436',
        background: '#FFFBF0',
      },
      'Small Business': {
        primary: '#2c3e50',
        secondary: '#34495e',
        accent: '#FFFFFF',
        background: '#F8F9FA',
      },
      'Health and wellness': {
        primary: '#74b9ff',
        secondary: '#0984e3',
        accent: '#FFFFFF',
        background: '#F0F8FF',
      },
      'Influencer & Creators': {
        primary: '#fd79a8',
        secondary: '#fdcb6e',
        accent: '#2d3436',
        background: '#FFF0F8',
      },
      'Education': {
        primary: '#6c5ce7',
        secondary: '#a29bfe',
        accent: '#FFFFFF',
        background: '#F8F0FF',
      },
    };

    return categoryColors[template.category] || {
      primary: '#000000',
      secondary: '#FF6B6B',
      accent: '#FFFFFF',
      background: '#F8F8F8',
    };
  };

  const getCurrentColors = () => {
    return selectedTemplateDesign ? selectedTemplateDesign.colors : headerDesign.colors;
  };

  const getCurrentDesign = () => {
    if (selectedTemplateDesign) {
      return {
        ...headerDesign,
        backgroundColor: selectedTemplateDesign.backgroundColor,
        backgroundImage: selectedTemplateDesign.backgroundImage,
        category: selectedTemplateDesign.category,
        profileTitle: selectedTemplateDesign.profileTitle,
        sections: selectedTemplateDesign.sections,
      };
    }
    return headerDesign;
  };

  const getColorStyle = (element) => {
    const colors = getCurrentColors();
    switch (element) {
      case 'background':
        return { backgroundColor: colors.background };
      case 'primary':
        return { backgroundColor: colors.primary, color: colors.accent };
      case 'secondary':
        return { backgroundColor: colors.secondary, color: colors.accent };
      case 'accent':
        return { backgroundColor: colors.accent, color: colors.primary };
      case 'primaryText':
        return { color: colors.primary };
      case 'secondaryText':
        return { color: colors.secondary };
      case 'accentText':
        return { color: colors.accent };
      default:
        return {};
    }
  };

  const getCardStyle = () => {
    const colors = getCurrentColors();
    let style = {};
    switch (headerDesign.cardStyle) {
      case 'solid':
        style = { backgroundColor: colors.secondary, borderColor: colors.secondary };
        break;
      case 'stroked':
        style = { backgroundColor: 'transparent', borderColor: colors.primary, borderWidth: '2px' };
        break;
      case 'soft-shadow':
        style = { backgroundColor: colors.accent, borderColor: colors.primary + '20', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
        break;
      case 'hard-shadow':
        style = { backgroundColor: colors.accent, borderColor: colors.primary, position: 'relative', boxShadow: `4px 4px 0 ${colors.primary}` };
        break;
    }
    switch (headerDesign.cardRadius) {
      case 'no-radius':
        style.borderRadius = '0';
        break;
      case 'small':
        style.borderRadius = '4px';
        break;
      case 'medium':
        style.borderRadius = '8px';
        break;
      case 'full':
        style.borderRadius = '9999px';
        break;
    }
    return style;
  };

  const getButtonStyle = () => {
    const colors = getCurrentColors();
    let style = {};
    switch (headerDesign.buttonStyle) {
      case 'solid':
        style = { backgroundColor: colors.secondary, color: colors.accent, borderColor: colors.secondary };
        break;
      case 'stroked':
        style = { backgroundColor: 'transparent', color: colors.primary, borderColor: colors.primary, borderWidth: '2px' };
        break;
      case 'soft-shadow':
        style = { backgroundColor: colors.accent, color: colors.primary, borderColor: colors.primary + '20', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
        break;
    }
    switch (headerDesign.buttonRadius) {
      case 'no-radius':
        style.borderRadius = '0';
        break;
      case 'small':
        style.borderRadius = '4px';
        break;
      case 'medium':
        style.borderRadius = '8px';
        break;
      case 'full':
        style.borderRadius = '9999px';
        break;
    }
    return style;
  };

  const value = {
    headerDesign,
    selectedTemplateDesign,
    updateHeaderDesign,
    updateTemplateDesign,
    getCurrentColors,
    getCurrentDesign,
    getColorStyle,
    getCardStyle,
    getButtonStyle,
    setSelectedTemplateDesign,
  };

  return (
    <HeaderDesignContext.Provider value={value}>
      {children}
    </HeaderDesignContext.Provider>
  );
};

export const useHeaderDesign = () => {
  const context = useContext(HeaderDesignContext);
  if (!context) {
    throw new Error('useHeaderDesign must be used within a HeaderDesignProvider');
  }
  return context;
};