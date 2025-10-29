import { useState } from 'react';
import SocialAddressCard from '../ShareArea/SocialAddressCard';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
export default function Header({ title, showMobilePreview, setShowMobilePreview, share=true }) {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  
  // Check if the title follows the Security Groups pattern
  const isSecurityGroupsDetail = title && title.startsWith('Security Groups - ');
  
  const handleBackNavigation = () => {
    navigate('/Security');
  };
  const { subscription_status } = useSelector((state) => state.auth);
  share = subscription_status !== 'expired' ? share : false;


  return (
    <div className="w-full bg-white">
      {/* Desktop view */}
      <div className="hidden xl:flex border-b border-gray-200 py-4 px-3 justify-between items-center">
        <div className="flex items-center space-x-4">
          {isSecurityGroupsDetail && (
            <button
              onClick={handleBackNavigation}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Go back to Security Groups"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          <h1 className="text-xl font-bold p-0 px-2">{title}</h1>
        </div>
        <div className="flex items-center space-x-2 min-h-[40px]">
          {share ? (
            <div className="relative">
              <button
                onClick={() => setShowModal(prev => !prev)}
                className="bg-[#F4F4F5] border border-[#D4D4D8] text-black px-4 py-2 rounded-2xl flex items-center justify-between shadow-sm"
              >
                <span className="mr-3 font-medium">Share</span>
                <img src="/assets/Share.svg" alt="Share" className="w-5 h-5" />
              </button>
              {showModal && (
                <div className="absolute left-[60%] -translate-x-full mt-2 z-50">
                  <SocialAddressCard />
                </div>
              )}
            </div>
          ) : (
            <div className="w-[40px] h-[40px]" />
          )}
        </div>
      </div>

      {/* Mobile view */}
      <div className="xl:hidden">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center space-x-3">
            {isSecurityGroupsDetail && (
              <button
                onClick={handleBackNavigation}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Go back to Security Groups"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 18L9 12L15 6" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
            <h1 className="text-2xl font-bold p-0 px-2">{title}</h1>
          </div>
          <div className="flex items-center space-x-2 min-h-[40px]">
            {share ? (
              <>
                <button
                  onClick={() => setShowModal(prev => !prev)}
                  className="bg-[#F4F4F5] border border-[#D4D4D8] w-11 h-11 rounded-xl justify-center flex items-center"
                >
                  <img src="/assets/Share.svg" alt="Share" className="w-5 h-5" />
                </button>
                {(showMobilePreview != null && setShowMobilePreview != null) && (
                  <button
                    onClick={() => {
                      setShowMobilePreview(true);
                    }}
                    className="bg-[#605BFF] p-0 rounded-xl xl:hidden w-10 h-10 flex items-center justify-center"
                  >
                    <svg width="24" height="18" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.72852 10.7466C2.02018 9.82658 1.66602 9.36575 1.66602 7.99992C1.66602 6.63325 2.02018 6.17409 2.72852 5.25325C4.14268 3.41659 6.51435 1.33325 9.99935 1.33325C13.4843 1.33325 15.856 3.41659 17.2702 5.25325C17.9785 6.17492 18.3327 6.63409 18.3327 7.99992C18.3327 9.36659 17.9785 9.82575 17.2702 10.7466C15.856 12.5833 13.4843 14.6666 9.99935 14.6666C6.51435 14.6666 4.14268 12.5833 2.72852 10.7466Z" stroke="white" stroke-width="1.5" />
                      <path d="M12.5 8C12.5 8.66304 12.2366 9.29893 11.7678 9.76777C11.2989 10.2366 10.663 10.5 10 10.5C9.33696 10.5 8.70107 10.2366 8.23223 9.76777C7.76339 9.29893 7.5 8.66304 7.5 8C7.5 7.33696 7.76339 6.70107 8.23223 6.23223C8.70107 5.76339 9.33696 5.5 10 5.5C10.663 5.5 11.2989 5.76339 11.7678 6.23223C12.2366 6.70107 12.5 7.33696 12.5 8Z" stroke="white" stroke-width="1.5" />
                    </svg>
                  </button>
                )}
                {showModal && (
                  <div className="absolute right-6 top-16 mt-2 z-50 w-auto">
                    <SocialAddressCard />
                  </div>
                )}
              </>
            ) : (
              <div className="w-[40px] h-[40px]" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}