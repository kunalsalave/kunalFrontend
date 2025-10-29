import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Copy } from "lucide-react";
import { Modal, ModalContent } from "@heroui/modal";

const ProfileModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [showCopyTooltip, setShowCopyTooltip] = useState(false);
  const { fullName, username, profile_url } = useSelector((state) => state.auth);

  const userData = {
    name: fullName || "User Name",
    title: "UX Designer",
    link: `${window.location.origin}/${username || ""}`,
  };
 const profileImage=profile_url||'assets/default-profile.jpg';
  const copyLink = () => {
    navigator.clipboard
      .writeText(userData.link)
      .then(() => {
        setCopied(true);
        setShowCopyTooltip(true);
        setTimeout(() => {
          setCopied(false);
          setShowCopyTooltip(false);
        }, 2000);
      })
      .catch((err) => console.error("Failed to copy: ", err));
  };

  const handleContinue = () => {
    onClose();
    navigate("/Home");
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onClose}
      backdrop="blur"
      placement="center"
      classNames={{
        wrapper: "flex items-start justify-center",
        base: "relative w-full max-w-[594px] ",
        backdrop: "bg-black/40 backdrop-blur-sm",
        close: "hidden"  
      }}
      className=""
    >
      <ModalContent className="bg-transparent shadow-2xl border-0 ">
        {(onModalClose) => (
          <div className="flex flex-col items-center rounded-[20px] bg-white">
            <div className="text-base sm:text-lg font-bold text-black text-center pt-2 pb-1">
              Welcome to
            </div>
            <img
              src="/assets/Logos/logo.svg"
              alt="Logo"
              className="w-48 h-auto px-2 mb-3"
            />
           
            <div
              className="w-[90%] flex flex-col items-center rounded-2xl py-[24px]"
              style={{
                background:
                  "linear-gradient(135deg, #7280FF 0%, #C381F2 49.9%, #F95B5F 100%)",
              }}
            >
              {/* Profile Image */}
              <div
                className="rounded-full overflow-hidden"
                style={{ width: "120px", height: "120px" }}
              >
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold">
                    {userData.name.charAt(0)}
                  </div>
                )}
              </div>

              {/* Gradient Name + Title */}
              <div className=" text-center">
                <h2 className="text-xl font-semibold bg-clip-text text-white">
                  {userData.name}
                </h2>
              </div>

              {/* Gradient Copy Link Line */}
              <div className="mt-4 flex items-center gap-2 text-sm">
                <span className="bg-clip-text text-white">
                  Share your SocialAddress link
                </span>
                <div className="relative">
                  <button
                    onClick={copyLink}
                    className="flex items-center gap-1 px-2 py-0.5 bg-white rounded-xl text-black"
                  >
                    <Copy size={10} />
                    <span className="text-sm">Copy link</span>
                  </button>
                  {showCopyTooltip && (
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md">
                      Copied!
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* White Section Below */}
            <div className="mt-4 text-center max-w-sm pb-5 flex flex-col items-center justify-center">
              <div className="text-sm font-bold text-black">
                All you setup with the SocialAddress
              </div>
              <div className="text-gray-600 text-xs mt-1">
                Let's get started exploring SocialAddress where you can manage
                your SocialAddress
              </div>
            </div>

            {/* Continue Button */}
            <button
  onClick={handleContinue}
  className="
    w-[90%]
    px-[20px]      /* 20px left/right padding */
    py-2           /* your existing vertical padding */
    bg-blue-500 hover:bg-blue-600
    text-white
    rounded-xl
    font-medium
    transition
    mb-5 sm:mb-8
  "
>
  Continue
            </button>
          </div>
        )}
      </ModalContent>
    </Modal>
  );
};

export default ProfileModal;