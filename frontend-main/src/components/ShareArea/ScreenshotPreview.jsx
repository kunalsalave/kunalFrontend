
import React, { useState } from 'react';
import { Copy, X, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@heroui/react';

export default function ScreenshotPreview({ platform, profileUsername, onClose, onBack }) {
  const [showCopyTooltip, setShowCopyTooltip] = useState(false);

  const handleCopyUrl = () => {
    const url = `socialaddress.in/${profileUsername}`;
    navigator.clipboard.writeText(url);
    setShowCopyTooltip(true);
    setTimeout(() => setShowCopyTooltip(false), 2000);
  };

  const renderHeader = (title) => (
    <div className="w-full flex items-center justify-between mb-4 relative">
      <button onClick={onBack} className="p-1" aria-label="Go back">
        <ChevronLeft size={20} className='text-[#A1A1AA]' />
      </button>
      <div className="text-lg font-medium text-center flex-1">{title}</div>
      <button onClick={onClose} className="p-1" aria-label="Close">
        <X size={20} className='text-[#A1A1AA]' />
      </button>
    </div>
  );

 const renderUrlBox = () => (
  <div className="w-full max-w-xs mb-4 flex items-center gap-2 relative overflow-hidden  h-10">
    
    <div className="flex-grow bg-gray-100 rounded-[14px] px-3 text-sm text-gray-700 truncate flex items-center h-full">
      <span className="truncate">
        socialaddress.in/{profileUsername}
      </span>
    </div>

    <div className="relative h-full">
      {showCopyTooltip ? (
        <div className='flex justify-center items-center bg-gray-100 rounded-[14px] w-10 h-full '>
          <svg className="w-6 h-6 text-green-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 11.917 9.724 16.5 19 7.5" />
          </svg>
        </div>
      ) : (
        <Button
          onPress={handleCopyUrl}
          className="bg-gray-100 rounded-[14px] transition h-full w-10"
          isIconOnly
          size='sm'
        >
          <Copy size={16} />
        </Button>
      )}
    </div>
  </div>
);


  const platformImages = {
    Snapchat: {
      icon: '/assets/AddSocialiconButton/Snapchat.svg',
      preview: '/assets/previews/snapchat-preview.png',
    },
    Linkedin: {
      icon: '/assets/AddSocialiconButton/Linkedin.svg',
      preview: '/assets/ScreenshotpreviewImages/Linkedindemo.jpg',
    },
    Instagram: {
      icon: '/assets/AddSocialiconButton/Instagram.png',
      preview: '/assets/ScreenshotpreviewImages/instademo.jpg',
    },
    "Facebook Profile": {
      icon: '/assets/AddSocialiconButton/Facebook.png',
      preview: '/assets/previews/facebook-preview.png',
    },
    "Facebook Page": {
      icon: '/assets/AddSocialiconButton/Facebook.png',
      preview: '/assets/previews/facebook-preview.png',
    },
    "You Tube": {
      icon: '/assets/AddSocialiconButton/Youtube.png',
      preview: '/assets/previews/youtube-preview.png',
    },
    Twitch: {
      icon: '/assets/AddSocialiconButton/twitch.svg',
      preview: '/assets/previews/twitch-preview.png',
    },
    X: {
      icon: '/assets/AddSocialiconButton/Twitter.png',
      preview: '/assets/previews/x-preview.png',
    },
    Pintrest: {
      icon: '/assets/AddSocialiconButton/pinterest.svg',
      preview: '/assets/previews/pinterest-preview.png',
    },
  };

  const platformRedirectLinks = {
    Snapchat: "https://www.snapchat.com/add",
    Linkedin: "https://www.linkedin.com/in/me/edit/contact-info/",
    Instagram: "https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Faccounts%2Fedit%2F%3F__coig_login%3D1#",
    "Facebook Profile": "https://www.facebook.com/me/about_contact_and_basic_info",
    "Facebook Page": "https://www.facebook.com/pages/creation/",
    "You Tube": "https://studio.youtube.com/",
    Twitch: "https://www.twitch.tv/settings/profile",
    X: "https://twitter.com/settings/profile",
    Pintrest: "https://www.pinterest.com/settings/profile/",
  };

  const getPlatformButton = (platformName) => {
    const imgPath = platformImages[platformName]?.icon;
    const link = platformRedirectLinks[platformName];

    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full max-w-xs bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition no-underline"
      >
        <div className="flex items-center">
          {imgPath && (
            <img src={imgPath} alt={platformName} className="w-10 h-10 mr-3 object-contain" />
          )}
          <span className="font-medium text-gray-800">Go to my {platformName}</span>
        </div>
        <ChevronRight size={18} className='text-[#A1A1AA]'/>
      </a>
    );
  };

  const renderPlatformPreview = (platformName, instructions) => {
    const previewImg = platformImages[platformName]?.preview;

    return (
      <div className="w-[380px] px-6 py-4 flex flex-col items-center bg-white rounded-lg shadow-lg overflow-hidden relative">
        {renderHeader(platformName)}
        <p className="text-sm text-center text-gray-600 mb-4">
          {instructions}
        </p>

        {/* {previewImg && (
          <div className="w-full mb-6 flex justify-center">
            <img
              src={previewImg}
              alt={`${platformName} Preview`}
              className="w-full max-w-sm rounded-xl shadow"
            />
          </div>
        )} */}

        {renderUrlBox()}
        <div className="w-full max-w-xs">
          {getPlatformButton(platformName)}
        </div>
      </div>
    );
  };

  const platformInstructions = {
    Snapchat: (
      <>
        Add your SocialAddress to your Snapchat Public Profile. Simply copy your SocialAddress URL,
        open Snapchat, go to <strong>My Public Profile</strong>, tap <strong>Edit</strong>,
        then select <strong>Website</strong> and paste your SocialAddress URL.
      </>
    ),
    Linkedin: (
      <>
        Add your SocialAddress link to your LinkedIn profile. Go to your profile, click on <strong>Edit Contact Info</strong>, then paste your SocialAddress link under <strong>Website</strong>.
      </>
    ),
    Instagram: (
      <>
        Add your SocialAddress to your Instagram bio. Go to your profile, tap <strong>Edit Profile</strong>, then paste the link under <strong>Website</strong>.
      </>
    ),
    "Facebook Profile": "Add your SocialAddress to your Facebook profile. Go to your profile, click 'Edit Profile', then add your SocialAddress under 'Website'.",
    "Facebook Page": "Add your SocialAddress to your Facebook Page. Go to Page Settings, click 'Page Info', then add your SocialAddress under 'Website'.",
    "You Tube": "Add your SocialAddress to your YouTube channel. Go to your channel, click 'Customize Channel', then add your SocialAddress under 'Links'.",
    Twitch: "Add your SocialAddress to your Twitch profile. Go to Settings, click 'Channel and Videos', then add your SocialAddress under 'Social Links'.",
    X: "Add your SocialAddress to your X profile. Edit profile and add your SocialAddress under 'Website'.",
    Pintrest: "Add your SocialAddress to your Pinterest profile. Go to Settings, click 'Edit Profile', then add your SocialAddress under 'Website'."
  };

  if (platform && platformInstructions[platform]) {
    return renderPlatformPreview(platform, platformInstructions[platform]);
  }

  return null;
}
