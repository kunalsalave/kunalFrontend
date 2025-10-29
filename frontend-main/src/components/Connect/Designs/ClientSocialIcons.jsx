import { useState, useEffect } from 'react';
import { SocialIcons } from '../../common/SocialIcons';

const socialIconsList = ['phone', 'whatsapp', 'mail', 'saicon']

const CopyIconWithTooltip = ({ valueToCopy, icon, onClick, isCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleAction = () => {
    if (isCopy) {
      navigator.clipboard.writeText(valueToCopy || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1100);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      <div onClick={handleAction} className="cursor-pointer">
        {icon}
      </div>
      {isCopy && copied && (
        <div className="absolute top-full mt-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md">
          Copied!
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-800" />
        </div>
      )}
    </div>
  );
};

export const ClientSocialIcons = ({ social_icons, designProps, username }) => {
  
  const [clientURL, setClientURL] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined' && username) {
      setClientURL(`${window.origin}/${username}`);
    }
  }, [username]);

  return (
    <div className="flex gap-3 items-center justify-center">
    {/* <div className="grid grid-cols-8 gap-3 items-center justify-items-center"> */}
      {social_icons?.slice(0, 21)
        .filter(social_icon => socialIconsList.includes(social_icon.platform?.toLowerCase()))
        .map((social_icon, index) => {
          const platform = social_icon.platform;
          const isCopy = ["phone"].includes(platform.toLowerCase());

          return (
            <CopyIconWithTooltip
              key={index}
              isCopy={isCopy}
              valueToCopy={isCopy ? social_icon?.url || "" : ""}
              onClick={
                !isCopy && social_icon?.url
                  ? () => window.open(social_icon.url, "_blank")
                  : undefined
              }
              icon={
                platform
                  ? <SocialIcons 
                      type={platform.toLowerCase() === 'phone' ? 'mobile' : platform} 
                      size={16} 
                      color={designProps.headerTextIcons} 
                    />
                  : <span className="text-sm text-gray-500">?</span>
              }
            />
          );
      })}
      <CopyIconWithTooltip 
        isCopy={false}
        valueToCopy={""}
        onClick={() => window.open(clientURL, "_blank", 'noopener,noreferrer')}
        icon={
          <svg width="17" height="17" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.85547 17H7.64515" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10.5664 5.73438V9.32543" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M11.5655 1H3.63281" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M16.4965 5.14069V3.67373C16.4965 2.19733 15.3509 1 13.9382 1H11.7598" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4.63086 9.26426C4.68408 7.55122 6.05521 6.20776 7.69424 6.26339C9.25841 6.31618 10.515 7.62948 10.5655 9.26426" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M16.5 4.45312V9.46966" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10.5661 9.10156C10.5128 10.8146 11.7956 12.4729 13.4346 12.5286C15.0736 12.5842 16.4447 11.2407 16.498 9.5277C16.4998 9.46076 16.4998 9.39382 16.498 9.32689" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M11.3368 9.2149H11.3558C11.3765 8.04868 10.7902 6.91075 9.77719 6.16406L9.77539 9.21302L11.3368 9.2149Z" fill={designProps.headerTextIcons}/>
            <path d="M10.5637 9.21484L10.5655 9.32609C10.5123 11.0391 9.14114 12.3826 7.5021 12.327C5.93794 12.2742 4.68137 10.9609 4.63086 9.32609V9.26387" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6.75977 6.2654C6.75977 5.81003 7.10435 5.44141 7.52922 5.44141C7.95408 5.44141 8.29867 5.81003 8.29867 6.2654H6.75977Z" fill={designProps.headerTextIcons}/>
            <path d="M3.84375 9.21484C3.84375 9.67021 4.19736 10.0398 4.63305 10.0398C5.06874 10.0398 5.42235 9.67021 5.42235 9.21484H3.84375Z" fill={designProps.headerTextIcons}/>
            <path d="M3.84375 9.21556C3.84375 8.7602 4.19736 8.39062 4.63305 8.39062C5.06874 8.39062 5.42235 8.7602 5.42235 9.21556H3.84375Z" fill={designProps.headerTextIcons}/>
            <path d="M1.28906 15.0347V3.84766" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M5.25284 1H3.84924C2.43662 1 1.29102 2.19733 1.29102 3.67373V4.34027" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M1.28906 15.0352C1.59215 16.1995 2.58802 16.9999 3.79768 16.9999H6.02756" stroke={designProps.headerTextIcons} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M0.5 15.0352C0.5 15.4952 0.853606 15.8686 1.2893 15.8686C1.72499 15.8686 2.0786 15.4952 2.0786 15.0352H0.5Z" fill={designProps.headerTextIcons}/>
            <path d="M0.5 15.0326C0.5 14.5726 0.853606 14.1992 1.2893 14.1992C1.72499 14.1992 2.0786 14.5726 2.0786 15.0326H0.5Z" fill={designProps.headerTextIcons}/>
          </svg>
        }
      />
    </div>
  );
};