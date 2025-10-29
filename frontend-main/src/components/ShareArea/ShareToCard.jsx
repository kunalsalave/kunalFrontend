
import { useState } from 'react';
import { ChevronRight, X, ArrowLeft, ChevronLeft } from 'lucide-react';
import ScreenshotPreview from './ScreenshotPreview';
import { useProfile } from '../../contexts/ProfileContext';
import showToast from '../../utils/toast.js'
import { useSelector } from "react-redux";

export default function SocialCard({ onClose }) {
  const [selectedSocial, setSelectedSocial] = useState(null);

  // const { profile } = useProfile(); 

  const { username, fullName, email, plan, cards } = useSelector(
    (state) => state.auth
  );

  // console.log("profile from hook:", profile);
  // if (!profile) {
    // return null; // Or a loading skeleton
  // }
  // const profileName = profile?.profileName || '';
  const LINK = `${window.location.origin}/${username}`;

  console.log("link in share", LINK)

  const socialIconTypes = [
    // { 
    //   value: 'instagram', 
    //   label: 'Share on Instagram', 
    //   logo: '/assets/AddSocialiconButton/Instagram.png',
    //   unsupported: true,
    // },
    // { value: 'snapchat',
    //   label: 'Share on Snapchat',
    //   logo: '/assets/AddSocialiconButton/Snapchat.svg',
    //   unsupported: true,
    // },
    { value: 'facebook-profile',
      label: 'Share on Facebook',
      logo: '/assets/AddSocialiconButton/Facebook.png',
      shareUrl: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(LINK)}`,
      unsupported: false,
    },
    { value: 'linkedin',
      label: 'Share on Linkedin',
      logo: '/assets/AddSocialiconButton/Linkedin.svg',
      shareUrl: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(LINK)}`,
      unsupported: false,
    },
    { value: 'x',
      label: 'Share on X',
      logo: '/assets/AddSocialiconButton/Twitter.png',
      shareUrl: `https://twitter.com/intent/tweet?url=${encodeURIComponent(LINK)}`,
      unsupported: false,
    },
    { value: 'whatsapp',
      label: 'Share on WhatsApp',
      logo: '/assets/AddSocialiconButton/Whatsapp.png',
      shareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(LINK)}`,
      unsupported: false,
    },
    { value: 'messenger',
      label: 'Share on Messenger',
      logo: '/assets/ColoredSocialIcons/Messenger.png',
      shareUrl: `https://www.facebook.com/dialog/send?link=${encodeURIComponent(LINK)}&app_id=YOUR_APP_ID&redirect_uri=${encodeURIComponent(LINK)}`,
      unsupported: false,
    },
    { value: 'pintrest',
      label: 'Share on Pintrest',
      logo: '/assets/AddSocialiconButton/Pinterest.svg',
      shareUrl: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(LINK)}`,
      unsupported: false,
    },
    { value: 'email',
      label: 'Share via Email',
      logo: '/assets/AddSocialiconButton/Mail.png',
      shareUrl: `mailto:?subject=${encodeURIComponent("Check this out")}&body=${encodeURIComponent(LINK)}`,
      unsupported: false,
    },
    // { value: 'youtube',
    //   label: 'Share on YouTube',
    //   logo: '/assets/AddSocialiconButton/Youtube.png',
    //   unsupported: true,
    // },
    // { value: 'twitch',
    //   label: 'Share on Twitch',
    //   logo: '/assets/AddSocialiconButton/Twitch.svg',
    //   unsupported: true,
    // },
    // { value: 'facebook-page',
    //   label: 'Share on Facebook Page',
    //   logo: '/assets/AddSocialiconButton/Facebook.png',
    //   shareUrl: `https://www.facebook.com/sharer/sharer.php?u=${LINK}`,
    //   unsupported: false,
    // },
  ];

  // Back button handler - closes the current modal
  const handleBack = () => {
    if (typeof onClose === 'function') {
      onClose(false); // false means don't close everything
    }
  };

  const handleSocialClick = (social) => {
  if (social.unsupported) {
    showToast({
      title: 'Sharing Unsupported',
      description: `Direct sharing not supported for ${social.value.charAt(0).toUpperCase() + social.value.slice(1)}. Please share manually.`,
      color: 'warning',
    })
    // alert(`Direct sharing not supported for ${social.label}. Please share manually.`);
    return;
  }

  if (social.shareUrl) {
    window.open(social.shareUrl, '_blank');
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
        onBack={() => setSelectedSocial(null)} // Go back to social list
        onClose={onClose} // Pass the close function
      />
    );
  }

  return (
    <div className="flex flex-col sm:w-[380px] max-w-[380px] bg-transparent z-50 items-center justify-center sm:items-center">
      <div className="w-full max-w-sm h-full sm:h-auto max-h-[628px] bg-white rounded-lg shadow-xl overflow-hidden flex flex-col relative">
        {/* Header */}
        <div className="px-6 py-2 flex items-center justify-between">
          <button className="p-1" onClick={handleBack} type="button">
            <ChevronLeft size={20} className='text-[#A1A1AA]'/>
          </button>
          <div className="text-lg font-medium text-center flex-1">Share to</div>
          <button className="p-1" onClick={handleClose} type="button">
            <X size={20} className='text-[#A1A1AA] '/>
          </button>
        </div>

        {/* Description */}
        <div className="px-6 py-1 text-gray-500 text-sm text-left">
          Share your SocialAddress  to all your Connections so everyone knows about it
        </div>

        {/* Social media list */}
        <div className="flex-1 overflow-y-auto pb-1">
          {socialIconTypes.map((social) => (
            <div
              key={social.value}
              onClick={() => handleSocialClick(social)}
              className="flex items-center px-6 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-b-0"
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