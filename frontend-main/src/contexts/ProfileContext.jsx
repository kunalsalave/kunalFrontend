

import React, { createContext, useContext, useState } from 'react';

const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState({
    // User's actual profile data
    profileName: '',
    profileImage: null, // User's actual profile image
    avatar: null, // Alternative key for profile image
    socialIcons: [],
    // Add other profile fields as needed
  });

  const updateProfile = (updates) => {
    setProfile(prevProfile => ({
      ...prevProfile,
      ...updates
    }));
  };

  const clearProfile = () => {
    setProfile({
      profileName: '',
      profileImage: null,
      avatar: null,
      socialIcons: [],
    });
  };

  const value = {
    profile,
    updateProfile,
    clearProfile,
    // Keep backward compatibility
    profileData: profile, // Alias for backward compatibility if needed
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};

export default ProfileContext;