import { useState } from 'react';
import { ChevronRight, X, ArrowLeft, ChevronLeft } from 'lucide-react';
import ScreenshotPreview from './ScreenshotPreview';

// Social media platform types with your original image paths
const socialIconTypes = [
  { value: 'instagram', label: 'Instagram', logo: '/assets/AddSocialiconButton/Instagram.png' },
  { value: 'snapchat', label: 'Snapchat', logo: '/assets/AddSocialiconButton/Snapchat.svg' },
  { value: 'facebook-profile', label: 'Facebook Profile', logo: '/assets/AddSocialiconButton/Facebook.png' },
  { value: 'linkedin', label: 'Linkedin', logo: '/assets/AddSocialiconButton/Linkedin.svg' },
  { value: 'pintrest', label: 'Pintrest', logo: '/assets/AddSocialiconButton/Pinterest.svg' },
  { value: 'youtube', label: 'You Tube', logo: '/assets/AddSocialiconButton/Youtube.png' },
  { value: 'twitch', label: 'Twitch', logo: '/assets/AddSocialiconButton/Twitch.svg' },
  { value: 'x', label: 'X', logo: '/assets/AddSocialiconButton/Twitter.png' },
  { value: 'facebook-page', label: 'Facebook Page', logo: '/assets/AddSocialiconButton/Facebook.png' },
];

export default function SocialCard({ onClose, username }) {
  const [selectedSocial, setSelectedSocial] = useState(null);

  // Back button handler - closes the current modal
  const handleBack = () => {
    if (typeof onClose === 'function') {
      onClose(false); // false means don't close everything
    }
  };

  // X button handler - closes everything
  const handleClose = () => {
    if (typeof onClose === 'function') {
      onClose(true); // true means close everything
    }
  };

  // If a social platform is selected, show ScreenshotPreview instead of SocialCard
  if (selectedSocial) {
    return (
      <ScreenshotPreview
        platform={selectedSocial}
        profileUsername={username}
        onClose={onClose} // Pass the close function
        onBack={() => setSelectedSocial(null)} // Go back to social list
      />
    );
  }

  return (
    <div className="flex flex-col h-[450px] sm:h-[580px] max-w-[380px] sm:w-[380px] bg-transparent z-50 items-center justify-center sm:items-center shadow-xl">
      <div className="w-full max-w-sm h-full sm:h-auto max-h-[628px] bg-white rounded-lg shadow-lg overflow-hidden flex flex-col relative">
        {/* Header */}
        <div className="px-6 py-2 flex items-center justify-between">
          <button className="p-1" onClick={handleBack} type="button">
            <ChevronLeft size={20} className='text-[#A1A1AA]' />
          </button>
          <div className="text-lg font-medium text-center flex-1">Add to socials</div>
          <button className="p-1" onClick={handleClose} type="button">
            <X size={20} className='text-[#A1A1AA]' />
          </button>
        </div>

        {/* Description */}
        <div className="px-6 py-1 text-gray-500 text-sm text-center">
          Add your SocialAddress link to your Socials profile
        </div>

        {/* Social media list - removed overflow-y-auto class */}
        <div className="flex-1 overflow-y-auto">
          {socialIconTypes.map((social) => (
            <div
              key={social.value}
              onClick={() => setSelectedSocial(social.label)}
              className="flex items-center px-6 py-2 bg-white hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-b-0"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
                <img
                  src={social.logo}
                  alt={social.label}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <span className="flex-1 ml-4 text-base font-normal">{social.label}</span>
              <ChevronRight className="w-5 h-5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}