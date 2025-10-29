import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../../contexts/ProfileContext'; // Adjust path as needed

const Profile = () => {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { profile, loading } = useProfile(); // Get profile and loading state from context

  const handleClick = () => {
    navigate('/signup/templateselection', { state: { fromProfile: true, timestamp: Date.now() } });
  };

  const copyLink = () => {
    const link = window.location.origin + "/profile/" + profile.username;
    navigator.clipboard.writeText(link)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(err => console.error('Failed to copy: ', err));
  };

  if (loading) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="h-screen bg-white flex flex-col items-center justify-center px-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold mb-1">Welcome to</h1>
        <h1 className="text-2xl font-bold mb-4">SocialAddress</h1>
      </div>

      {/* Profile Card - Much smaller */}
      <div
        className="relative rounded-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 shadow-xl mb-6"
        style={{
          width: '200px',
          height: '180px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div className="flex flex-col items-center">
          {/* Profile Image - Smaller size */}
          <div className="w-24 h-24 rounded-full bg-orange-400 overflow-hidden mb-3 border-2 border-orange-400">
            {profile?.profileImage ? (
              <img
                src={profile.profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold">
                {profile.fullName?.charAt(0) || 'U'}
              </div>
            )}
          </div>

          {/* User Info */}
          <h2 className="text-white text-lg font-semibold mb-1">{profile.fullName}</h2>
          <p className="text-white text-xs mb-3">{profile.title || 'No Title'}</p>

          {/* Share Link */}
          <div className="flex items-center text-white text-xs">
            <span className="mr-2">Share your SocialAddress link</span>
            <button
              onClick={copyLink}
              className="bg-white text-gray-800 text-xs py-1 px-2 rounded-md hover:bg-gray-100 transition flex items-center"
            >
              {copied ? "Copied!" : "Copy link"}
              <span className="ml-1">{copied ? "✓" : "📋"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold mb-1">All you setup with the SocialAddress</h3>
        <p className="text-gray-600 text-sm">Let's get started exploring SocialAddress where you can manage your SocialAddress</p>
      </div>

      <button
        onClick={handleClick}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Continue
      </button>
    </div>
  );
};

export default Profile;