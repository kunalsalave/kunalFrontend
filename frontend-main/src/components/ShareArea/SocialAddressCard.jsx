
import { useState } from 'react';
import { ChevronRight, X, Copy } from 'lucide-react';
import SocialCard from './SocialCard';
import ShareToCard from './ShareToCard';
import QRCodeComp from './QRCodeComp';
import { useSelector } from 'react-redux';
import { Button } from "@heroui/react"

export default function SocialAddressCard() {
  const [showCard, setShowCard] = useState(true);
  const [showSocialCardModal, setShowSocialCardModal] = useState(false);
  const [showShareToCardModal, setShowShareToCardModal] = useState(false);
  const [showQRCodeModal, setShowQRCodeModal] = useState(false);
  const [showCopyTooltip, setShowCopyTooltip] = useState(false);

  const {username} = useSelector((state) => state.auth);

  const profileUsername = username;

  const SOCIALADDRESS_LINK = `https://socialaddress.ai/${username}`

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(`socialaddress.ai/${profileUsername}`);
    setShowCopyTooltip(true);
    setTimeout(() => setShowCopyTooltip(false), 2000);
  };

  // Handler for QR Code modal
  const handleQRCodeClose = (closeEverything = false) => {
    if (closeEverything) {
      setShowCard(false);
    } else {
      setShowQRCodeModal(false);
    }
  };

  // Handler for Social Card modal
  const handleSocialCardClose = (closeEverything = false) => {
    if (closeEverything) {
      setShowCard(false);
    } else {
      setShowSocialCardModal(false);
    }
  };

  // Handler for Share To Card modal
  const handleShareToCardClose = (closeEverything = false) => {
    if (closeEverything) {
      setShowCard(false);
    } else {
      setShowShareToCardModal(false);
    }
  };

  // Hide card if manually closed
  if (!showCard) return null;

  // Render QR Code modal
  if (showQRCodeModal) {
    return (
      <QRCodeComp
        username={profileUsername}
        onClose={handleQRCodeClose}
      />
    );
  }

  if (showSocialCardModal) {
    return (
      <SocialCard
        onClose={handleSocialCardClose}
        username={profileUsername}
      />
    );
  }

  if (showShareToCardModal) {
    return (
      <ShareToCard
        onClose={handleShareToCardClose}
      />
    );
  }

  return (
    <div className="max-w-[380px] sm:w-[380px] h-full flex items-center justify-center bg-white relative p-6 shadow-xl rounded-lg">
      <div className="w-full overflow-hidden flex flex-col relative z-10 gap-4">

        {/* Overlays */}
        {/* {showSocialCardModal && (
          <div className="absolute inset-0 bg-white z-50 top-[20px] ">
            <SocialCard onClose={handleSocialCardClose} />
          </div>
        )}
        {showShareToCardModal && (
          <div className="absolute inset-0 bg-white z-50 top-[20px]">
            <ShareToCard onClose={handleShareToCardClose} />
          </div>
        )} */}

        {/* Header */}
        <div className="flex items-center justify-between py-2">
          {/* Title */}
          <div className="flex-1 text-xl font-bold text-center">
            Share SocialAddress
          </div>

          {/* Close button */}
          <Button
            onPress={() => setShowCard(false)}
            className="flex items-center justify-center w-5 h-5 rounded-full  bg-inherit"
            size='sm'
            isIconOnly
          >
            <X className="w-5 h-5 text-[#A1A1AA]" />
          </Button>
        </div>


        {/* Description */}
        <div className="text-[#71717A] text-sm">
          Get more audience by sharing the SocialAddress.
        </div>

        {/* Options List */}
        <div className="flex flex-col flex-1 overflow-y-auto gap-4">

          {/* Add to Socials */}
          <div className="flex items-center cursor-pointer"
            onClick={() => setShowSocialCardModal(true)}
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <img src="/assets/ShareSocialAddress/@symbol.svg" alt="At Sign" className="w-10 h-10" />
            </div>
            <span
              className="flex-1 ml-4 text-base font-semibold"
            >
              Add to Socials
            </span>
            <ChevronRight className="w-5 h-5" />
          </div>

          {/* Share SocialAddress */}
          <div className="flex items-center cursor-pointer"
            onClick={() => setShowShareToCardModal(true)}
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <img src="/assets/ShareSocialAddress/greenShare.svg" alt="Share" className="w-10 h-10" />
            </div>
            <span
              className="flex-1 ml-4 text-base font-semibold"
            >
              Share SocialAddress
            </span>
            <ChevronRight className="w-5 h-5" />
          </div>

          {/* My QR Code */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => setShowQRCodeModal(true)}>
            <div className="w-12 h-12 flex items-center justify-center">
              <img src="/assets/ShareSocialAddress/QRcode.svg" alt="QR Code" className="w-10 h-10" />
            </div>
            <span
              className="flex-1 ml-4 text-base font-semibold"
              
            >
              My QR Code
            </span>
            <ChevronRight className="w-5 h-5" />
          </div>

          {/* Open My socialAddress */}
          {/* <div className="flex items-center px-6 py-4 hover:bg-gray-50 cursor-pointer"
          onClick={() => window.open(SOCIALADDRESS_LINK, '_blank')}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center">
              <img src="/assets/ShareSocialAddress/Globe.svg" alt="Globe" className="w-24 h-24" />
            </div>
            <span className="flex-1 ml-4 text-lg font-medium">Open My socialAddress</span>
            <img
              src="/assets/Share.svg"
              alt="External Link Icon"
              className="w-12.5 h-12.5"
            />
          </div> */}

          {/* URL Display */}
          <div className="w-full flex items-center gap-2 relative h-10">
            <div className="flex-grow min-w-0 bg-gray-100 rounded-[14px] px-3 text-base text-gray-700 flex items-center h-full">
              <span className="truncate">
                socialaddress.ai/{username}
              </span>
            </div>
            <div className="relative h-full">
              
              {showCopyTooltip ? 
                (
                        // Success/Checkmark icon after copying
                        <div className='flex justify-center items-center bg-gray-100 rounded-[14px] w-10 h-full '>
                          <svg className="w-6 h-6 text-green-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 11.917 9.724 16.5 19 7.5" />
                          </svg>
                        </div>

                    ) :
              (
                <Button
                onPress={handleCopyUrl}
                className="flex justify-center items-center bg-gray-100 rounded-[14px] w-10 h-full hover:bg-gray-200 transition"
                isIconOnly
                size='sm'
              >
                <Copy size={18} />
              </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}