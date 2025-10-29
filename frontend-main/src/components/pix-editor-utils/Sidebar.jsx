import { useState, useEffect, useRef } from 'react';
import {
  Menu, X, Settings, LogOut, MoreHorizontal
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate as useNavigateRouter } from 'react-router-dom';
import { logoutUser, fetchUserInfo } from '../../redux/actions/authActions';

export default function Sidebar({ currentTab, setCurrentTab, navigate }) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isMoreModalOpen, setIsMoreModalOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const expandTimeout = useRef(null);
  const userMenuRef = useRef(null);
  const sidebarRef = useRef(null);

  const dispatch = useDispatch();
  const navigateRouter = useNavigateRouter();

  useEffect(() => {
    dispatch(fetchUserInfo());
  }, [dispatch]);

  const { username, profile_url, auth_provider, isAuthenticated, social_icons,userSettings,webpageTitle, webpageDescription } = useSelector((state) => state.auth);
  console.log("userSettings in Sidebar:", userSettings?.navbar?.ask_sam);
  useEffect(() => {
    if (!isAuthenticated && username === '') {
      navigateRouter('/signin');
    }
  }, [isAuthenticated, username, navigateRouter]);

  const profileImage = auth_provider === 'Google' && profile_url
    ? profile_url
    : profile_url || '/assets/Sidebar_icons/Profile.svg';

  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        !event.target.closest('[data-menu-toggle]') &&
        window.innerWidth < 768) {
        setIsExpanded(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsExpanded(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser());
      navigateRouter('/signin');
    } catch (error) {
      console.error('Logout failed:', error);
      navigateRouter('/signin');
    }
  };
  const handleSettings = () => {
    navigate('/Settings');
  };
  const handlePixNavigation = () => {
    setCurrentTab('PIX');
    navigate('/Pix');
  };

  const handleSANavigation = () => {
    setCurrentTab('SA');
    navigate('/Home');
  };

  const handleAskSamNavigation = () => {
    setCurrentTab('AskSam');
    navigate('/AskSam');
  };

  const handleConnectNavigation = () => {
    setCurrentTab('Connect');
    navigate('/Connect');
  };

  const handleAnalyticsNavigation = () => {
    setCurrentTab('Analytics');
    navigate('/Analytics');
  };

  const handleSubscribersNavigation = () => {
    setCurrentTab('Subscribers');
    navigate('/Subscribers');
  };

  const handleSecurityNavigation = () => {
    setCurrentTab('Security');
    navigate('/Security');
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  const activeStroke = "#605BFF";
  const normalStroke = "#71717A";

  const navItemStyle = (tabName) => ({
    background: currentTab === tabName ? '#DEDFFF' : 'transparent',
    borderRadius: '12px',
    width: isExpanded ? 208 : 40,
    height: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    transition: 'width 0.35s cubic-bezier(0.4,0,0.2,1), background 0.25s cubic-bezier(0.4,0,0.2,1)',
    margin: 0,
    color: currentTab === tabName ? '#605BFF' : '#71717A',
  });

  const mobileNavItemStyle = (tabName) => ({
    backgroundColor: currentTab === tabName ? 'rgba(222, 223, 255, 1)' : 'transparent',
    borderRadius: '8px',
    padding: '8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    transition: 'background 0.25s cubic-bezier(0.4,0,0.2,1)',
  });

  const iconContainerStyle = {
    minWidth: 40,
    height: 40,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 0,
    marginRight: 0,
    transition: 'margin 0.35s cubic-bezier(0.4,0,0.2,1)'
  };

  const textStyle = {
    maxWidth: isExpanded ? 140 : 0,
    opacity: isExpanded ? 1 : 0,
    transition: 'max-width 0.35s cubic-bezier(0.4,0,0.2,1) 0.1s, opacity 0.25s cubic-bezier(0.4,0,0.2,1) 0.1s',
    display: 'inline-block',
    fontWeight: 500,
    overflow: 'hidden',
    whiteSpace: 'nowrap',
  };

  return (
    <div className="relative">
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20 h-[72.5px]">
        <div className="flex justify-around items-center py-2 h-full">
          {/* <div
            className="flex flex-col items-center space-y-1 cursor-pointer"
            onClick={handleAskSamNavigation}
          >
            <div
              className={`transition-colors w-10 h-10 ${currentTab === 'AskSam' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
              style={{
                ...mobileNavItemStyle('AskSam'),
                backgroundImage: 'url(/assets/Sidebar_icons/sam_ai.svg)',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'contain'
              }}
            >
              {/* <img src="/assets/Sidebar_icons/sam_ai.svg" alt="Ask Sam" className="w-10 h-10" /> */}
            {/* </div> */}
            {/* <span className={`text-xs transition-colors ${currentTab === 'AskSam' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>Ask Sam</span> */}
          {/* </div> */} 
          {userSettings?.navbar?.ask_sam && (
                        <div
                            className="flex flex-col items-center space-y-1 cursor-pointer"
                            onClick={handleAskSamNavigation}
                        >
                            <div
                                className={`transition-colors w-10 h-10 ${currentTab === 'AskSam' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
                                style={{
                                    ...mobileNavItemStyle('AskSam'),
                                    backgroundImage: 'url(/assets/Sidebar_icons/sam_ai.svg)',
                                    backgroundRepeat: 'no-repeat',
                                    backgroundSize: 'contain'
                                }}
                            >
                            </div>
                            <span className={`text-xs transition-colors ${currentTab === 'AskSam' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>Ask Sam</span>
                        </div>
                    )}
          <div
            className="flex flex-col items-center space-y-1 cursor-pointer"
            onClick={handleSANavigation}
          >
            <div
              className={`transition-colors ${currentTab === 'SA' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
              style={mobileNavItemStyle('SA')}
            >
              <svg width="24" height="25" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.0002 3.625H4.2002C3.08009 3.625 2.51962 3.625 2.0918 3.84299C1.71547 4.03473 1.40973 4.34047 1.21799 4.7168C1 5.14462 1 5.70509 1 6.8252V16.4252C1 17.5453 1 18.1051 1.21799 18.5329C1.40973 18.9092 1.71547 19.2155 2.0918 19.4072C2.5192 19.625 3.07899 19.625 4.19691 19.625H13.8031C14.921 19.625 15.48 19.625 15.9074 19.4072C16.2837 19.2155 16.5905 18.9089 16.7822 18.5326C17 18.1052 17 17.546 17 16.4281V13.625M13 4.625L7 10.625V13.625H10L16 7.625M13 4.625L16 1.625L19 4.625L16 7.625M13 4.625L16 7.625"
                  stroke={currentTab === 'SA' ? activeStroke : normalStroke}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round" />
              </svg>
            </div>
            <span className={`text-xs transition-colors ${currentTab === 'SA' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>SA</span>
          </div>
          <div
            className="flex flex-col items-center space-y-1 cursor-pointer"
            onClick={handlePixNavigation}
          >
            <div
              className={`transition-colors ${currentTab === 'PIX' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
              style={mobileNavItemStyle('PIX')}
            >
              <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 17.6251C3 17.5605 3 17.4939 3 17.4252V7.8252C3 6.70509 3 6.14462 3.21799 5.7168C3.40973 5.34047 3.71547 5.03473 4.0918 4.84299C4.51962 4.625 5.08009 4.625 6.2002 4.625H17.8002C18.9203 4.625 19.4801 4.625 19.9079 4.84299C20.2842 5.03473 20.5905 5.34047 20.7822 5.7168C21 6.1442 21 6.70399 21 7.82191V17.4281C21 17.9131 21 18.2929 20.9822 18.6024M3 17.6251C3.00082 18.6134 3.01337 19.1308 3.21799 19.5324C3.40973 19.9087 3.71547 20.2155 4.0918 20.4072C4.5192 20.625 5.07899 20.625 6.19691 20.625H17.8036C18.9215 20.625 19.4805 20.625 19.9079 20.4072C20.2842 20.2155 20.5905 19.9087 20.7822 19.5324C20.9055 19.2904 20.959 19.0063 20.9822 18.6024M3 17.6251L7.76798 12.0625L7.76939 12.061C8.19227 11.5676 8.40406 11.3205 8.65527 11.2314C8.87594 11.1532 9.11686 11.155 9.33643 11.2363C9.58664 11.329 9.79506 11.5789 10.2119 12.0791L12.8831 15.2845C13.269 15.7476 13.463 15.9804 13.6986 16.0739C13.9065 16.1563 14.1357 16.1656 14.3501 16.1023C14.5942 16.0303 14.8091 15.8154 15.2388 15.3857L15.7358 14.8887C16.1733 14.4512 16.3921 14.2326 16.6397 14.1611C16.8571 14.0984 17.0896 14.1119 17.2988 14.1982C17.537 14.2966 17.7302 14.5374 18.1167 15.0205L20.9822 18.6024M20.9822 18.6024L21 18.6246M15 10.625C14.4477 10.625 14 10.1773 14 9.625C14 9.07272 14.4477 8.625 15 8.625C15.5523 8.625 16 9.07272 16 9.625C16 10.1773 15.5523 10.625 15 10.625Z"
                  stroke={currentTab === 'PIX' ? activeStroke : normalStroke}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round" />
              </svg>
            </div>
            <span className={`text-xs transition-colors ${currentTab === 'PIX' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>
              PIX
            </span>
          </div>
          <div
            className="flex flex-col items-center space-y-1 cursor-pointer"
            onClick={handleConnectNavigation}
          >
            <div
              className={`transition-colors ${currentTab === 'Connect' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
              style={mobileNavItemStyle('Connect')}
            >
              <svg width="24" height="25" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 12.125L13 15.125M13 6.125L7 9.125M16 19.625C14.3431 19.625 13 18.2819 13 16.625C13 14.9681 14.3431 13.625 16 13.625C17.6569 13.625 19 14.9681 19 16.625C19 18.2819 17.6569 19.625 16 19.625ZM4 13.625C2.34315 13.625 1 12.2819 1 10.625C1 8.96815 2.34315 7.625 4 7.625C5.65685 7.625 7 8.96815 7 10.625C7 12.2819 5.65685 13.625 4 13.625ZM16 7.625C14.3431 7.625 13 6.28185 13 4.625C13 2.96815 14.3431 1.625 16 1.625C17.6569 1.625 19 2.96815 19 4.625C19 6.28185 17.6569 7.625 16 7.625Z"
                  stroke={currentTab === 'Connect' ? activeStroke : normalStroke}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round" />
              </svg>
            </div>
            <span className={`text-xs transition-colors ${currentTab === 'Connect' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>Connect</span>
          </div>
          <div
            className="flex flex-col items-center space-y-1 cursor-pointer"
            onClick={() => setIsMoreModalOpen(true)}
          >
            <div className="p-2 rounded-lg text-gray-500">
              <Menu size={20} className="text-gray-500" />
            </div>
            <span className="text-xs text-gray-500">More</span>
          </div>
        </div>
      </div>

      {isMoreModalOpen && (
    <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30 flex items-end">
        <div className="bg-white w-full rounded-t-xl shadow-lg p-4 space-y-2">
            <div className="flex justify-end mb-4">
                <button
                    onClick={() => setIsMoreModalOpen(false)}
                    className="text-gray-600 hover:bg-gray-100 p-2 rounded-full"
                >
                    <X size={24} />
                </button>
            </div>
            <div
                className={`flex items-center space-x-2 p-2 rounded-lg transition-colors cursor-pointer ${currentTab === 'Analytics' ? 'text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                style={currentTab === 'Analytics' ? { backgroundColor: 'rgba(222, 223, 255, 1)' } : {}}
                onClick={handleAnalyticsNavigation}
            >
                <svg width="22" height="22" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 11.6252V13.425C1 14.5451 1 15.1048 1.21799 15.5326C1.40973 15.9089 1.71547 16.2155 2.0918 16.4072C2.5192 16.625 3.07899 16.625 4.19691 16.625H19.0002M1 11.6252V1.625M1 11.6252L4.8534 8.41406L4.85658 8.41151C5.55366 7.83061 5.90288 7.53959 6.28154 7.42139C6.72887 7.28175 7.21071 7.30384 7.64355 7.4834C8.0105 7.63562 8.33225 7.95738 8.97576 8.60089L8.98222 8.60734C9.63571 9.26084 9.96333 9.58846 10.3362 9.74035C10.7774 9.92008 11.2685 9.93556 11.7207 9.78557C12.1041 9.6584 12.4542 9.35255 13.1543 8.73996L19 3.625"
                        stroke={currentTab === 'Analytics' ? activeStroke : normalStroke}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round" />
                </svg>
                <span className="text-sm">Analytics</span>
            </div>
            <div
                className={`flex items-center space-x-2 p-2 rounded-lg transition-colors cursor-pointer ${currentTab === 'Security' ? 'text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                style={currentTab === 'Security' ? { backgroundColor: 'rgba(222, 223, 255, 1)' } : {}}
                onClick={handleSecurityNavigation}
            >
                <svg width="22" height="22" viewBox="0 0 18 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.92578 19.2564C12.0319 18.3031 17 15.3583 17 8.79005V4.82191C17 3.70399 17 3.1442 16.7822 2.7168C16.5905 2.34047 16.2837 2.03473 15.9074 1.84299C15.4796 1.625 14.9203 1.625 13.8002 1.625H4.2002C3.08009 1.625 2.51962 1.625 2.0918 1.84299C1.71547 2.03473 1.40973 2.34047 1.21799 2.7168C1 3.14462 1 3.70509 1 4.8252V8.79004C1 15.3583 5.9678 18.3031 8.07395 19.2564C8.29723 19.3575 8.40942 19.4079 8.66214 19.4513C8.82154 19.4787 9.17946 19.4787 9.33887 19.4513C9.59071 19.4081 9.70173 19.3578 9.92348 19.2574L9.92578 19.2564Z"
                        stroke={currentTab === 'Security' ? activeStroke : normalStroke}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round" />
                </svg>
                <span className="text-sm">Security Groups</span>
            </div>
            <div
                className={`flex items-center space-x-2 p-2 rounded-lg transition-colors cursor-pointer ${currentTab === 'Subscribers' ? 'text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                style={currentTab === 'Subscribers' ? { backgroundColor: 'rgba(222, 223, 255, 1)' } : {}}
                onClick={handleSubscribersNavigation}
            >
                <svg width="22" height="22" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 16.6802C15 15.0233 12.7614 13.6802 10 13.6802C7.23858 13.6802 5 15.0233 5 16.6802M19 13.6805C19 12.4504 17.7659 11.3931 16 10.9302M1 13.6805C1 12.4504 2.2341 11.3931 4 10.9302M16 6.91628C16.6137 6.36696 17 5.56868 17 4.68018C17 3.02332 15.6569 1.68018 14 1.68018C13.2316 1.68018 12.5308 1.96903 12 2.44407M4 6.91628C3.38625 6.36696 3 5.56868 3 4.68018C3 3.02332 4.34315 1.68018 6 1.68018C6.76835 1.68018 7.46924 1.96903 8 2.44407M10 10.6802C8.34315 10.6802 7 9.33703 7 7.68018C7 6.02332 8.34315 4.68018 10 4.68018C11.6569 4.68018 13 6.02332 13 7.68018C13 9.33703 11.6569 10.6802 10 10.6802Z" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span className="text-sm">Subscribers</span>
            </div>
            <div className="flex items-center space-x-2 p-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 cursor-pointer" onClick={handleSettings}>
                <Settings size={22}  color="#71717A" />
                <span className="text-sm">Settings</span>
            </div>
            <div
                className="flex items-center space-x-2 p-2 rounded-lg text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                onClick={handleLogout}
            >
                <LogOut size={22} />
                <span className="text-sm">Logout</span>
            </div>
        </div>
    </div>
)}

      <div
        className="hidden md:flex bg-white border-r border-gray-200 h-screen flex-col transition-all duration-300"
        style={{ width: isExpanded ? '260px' : '80px' }}
        onMouseEnter={() => {
          if (expandTimeout.current) clearTimeout(expandTimeout.current);
          expandTimeout.current = setTimeout(() => {
            setIsExpanded(true);
            expandTimeout.current = null;
          }, 350);
        }}
        onMouseLeave={() => {
          if (expandTimeout.current) {
            clearTimeout(expandTimeout.current);
            expandTimeout.current = null;
          }
          setIsExpanded(false);
        }}
        ref={sidebarRef}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-center h-16 w-full mt-1">
            <div className="relative flex items-center justify-center w-full">
              {/* Collapsed Logo */}
             <div className={`transition-all duration-300 ease-in-out flex justify-center w-full ${isExpanded ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}>
              <img
                src="/assets/Logos/symbol.svg"
                alt="SocialAddress Icon"
                width="34"
                height="30"
              />
            </div>

              {/* Expanded Logo */}
              <img
                className={`absolute transition-all duration-300 ease-in-out ${isExpanded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                src="/assets/Logos/logo.svg"
                alt="Company Logo"
                width="203"
                height="30"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1 flex-grow">
            {/* Ask Sam */}
            {/* <div
              className="flex items-center cursor-pointer justify-center"
              onClick={handleAskSamNavigation}
            >
              <div style={navItemStyle('AskSam')}>
                <div style={iconContainerStyle} className={""}>
                  <img src="/assets/Sidebar_icons/sam_ai.svg" alt="Ask Sam" className="w-10 h-10" />
                </div>
                <span style={textStyle}>Ask Sam</span>
              </div>
            </div> */}
             {userSettings?.navbar?.ask_sam && (
                            <div
                                className="flex items-center cursor-pointer justify-center"
                                onClick={handleAskSamNavigation}
                            >
                                <div style={navItemStyle('AskSam')}>
                                    <div style={iconContainerStyle} className={""}>
                                        <img src="/assets/Sidebar_icons/sam_ai.svg" alt="Ask Sam" className="w-10 h-10" />
                                    </div>
                                    <span style={textStyle}>Ask Sam</span>
                                </div>
                            </div>
                        )}
            {/* SA Page Editor */}
            <div
              className="flex items-center cursor-pointer justify-center"
              onClick={handleSANavigation}
            >
              <div style={navItemStyle('SA')}>
                <div style={iconContainerStyle}>
                  {/* <svg width="24" height="24" viewBox="0 0 20 21" fill="none">
                    <path d="M7.0002 3.625H4.2002C3.08009 3.625 2.51962 3.625 2.0918 3.84299C1.71547 4.03473 1.40973 4.34047 1.21799 4.7168C1 5.14462 1 5.70509 1 6.8252V16.4252C1 17.5453 1 18.1051 1.21799 18.5329C1.40973 18.9092 1.71547 19.2155 2.0918 19.4072C2.5192 19.625 3.07899 19.625 4.19691 19.625H13.8031C14.921 19.625 15.48 19.625 15.9074 19.4072C16.2837 19.2155 16.5905 18.9089 16.7822 18.5326C17 18.1052 17 17.546 17 16.4281V13.625M13 4.625L7 10.625V13.625H10L16 7.625M13 4.625L16 1.625L19 4.625L16 7.625M13 4.625L16 7.625" 
                          stroke={currentTab === 'SA' ? activeStroke : normalStroke} 
                          strokeWidth="1.5" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"/>
                  </svg> */}
                  <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 14.6803V9.1324C17 8.59806 16.9995 8.33075 16.9346 8.08211C16.877 7.86176 16.7825 7.65324 16.6546 7.46482C16.5102 7.25219 16.3096 7.07587 15.9074 6.724L11.1074 2.524C10.3608 1.87072 9.98751 1.54424 9.56738 1.42C9.19719 1.31052 8.80261 1.31052 8.43242 1.42C8.01261 1.54415 7.63985 1.87031 6.89436 2.52261L2.09277 6.724C1.69064 7.07587 1.49004 7.25219 1.3457 7.46482C1.21779 7.65325 1.12255 7.86176 1.06497 8.08211C1 8.33075 1 8.59806 1 9.1324V14.6803C1 15.6122 1 16.078 1.15224 16.4455C1.35523 16.9356 1.74432 17.3254 2.23438 17.5284C2.60192 17.6806 3.06786 17.6806 3.99974 17.6806C4.93163 17.6806 5.39808 17.6806 5.76562 17.5284C6.25568 17.3254 6.64467 16.9357 6.84766 16.4456C6.9999 16.0781 7 15.6121 7 14.6803V13.6803C7 12.5757 7.89543 11.6803 9 11.6803C10.1046 11.6803 11 12.5757 11 13.6803V14.6803C11 15.6121 11 16.0781 11.1522 16.4456C11.3552 16.9357 11.7443 17.3254 12.2344 17.5284C12.6019 17.6806 13.0679 17.6806 13.9997 17.6806C14.9316 17.6806 15.3981 17.6806 15.7656 17.5284C16.2557 17.3254 16.6447 16.9356 16.8477 16.4455C16.9999 16.078 17 15.6122 17 14.6803Z"
                      stroke={currentTab === 'SA' ? activeStroke : normalStroke}
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round" />
                  </svg>


                </div>
                <span style={textStyle}>Home</span>
              </div>
            </div>
            {/* PIX */}
            <div
              className="flex items-center cursor-pointer justify-center"
              onClick={handlePixNavigation}
            >
              <div style={navItemStyle('PIX')}>
                <div style={iconContainerStyle}>
                  <svg width="24" height="24" viewBox="0 0 24 25" fill="none">
                    <path d="M3 17.6251C3 17.5605 3 17.4939 3 17.4252V7.8252C3 6.70509 3 6.14462 3.21799 5.7168C3.40973 5.34047 3.71547 5.03473 4.0918 4.84299C4.51962 4.625 5.08009 4.625 6.2002 4.625H17.8002C18.9203 4.625 19.4801 4.625 19.9079 4.84299C20.2842 5.03473 20.5905 5.34047 20.7822 5.7168C21 6.1442 21 6.70399 21 7.82191V17.4281C21 17.9131 21 18.2929 20.9822 18.6024M3 17.6251C3.00082 18.6134 3.01337 19.1308 3.21799 19.5324C3.40973 19.9087 3.71547 20.2155 4.0918 20.4072C4.5192 20.625 5.07899 20.625 6.19691 20.625H17.8036C18.9215 20.625 19.4805 20.625 19.9079 20.4072C20.2842 20.2155 20.5905 19.9087 20.7822 19.5324C20.9055 19.2904 20.959 19.0063 20.9822 18.6024M3 17.6251L7.76798 12.0625L7.76939 12.061C8.19227 11.5676 8.40406 11.3205 8.65527 11.2314C8.87594 11.1532 9.11686 11.155 9.33643 11.2363C9.58664 11.329 9.79506 11.5789 10.2119 12.0791L12.8831 15.2845C13.269 15.7476 13.463 15.9804 13.6986 16.0739C13.9065 16.1563 14.1357 16.1656 14.3501 16.1023C14.5942 16.0303 14.8091 15.8154 15.2388 15.3857L15.7358 14.8887C16.1733 14.4512 16.3921 14.2326 16.6397 14.1611C16.8571 14.0984 17.0896 14.1119 17.2988 14.1982C17.537 14.2966 17.7302 14.5374 18.1167 15.0205L20.9822 18.6024M20.9822 18.6024L21 18.6246M15 10.625C14.4477 10.625 14 10.1773 14 9.625C14 9.07272 14.4477 8.625 15 8.625C15.5523 8.625 16 9.07272 16 9.625C16 10.1773 15.5523 10.625 15 10.625Z"
                      stroke={currentTab === 'PIX' ? activeStroke : normalStroke}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round" />
                  </svg>
                </div>
                <span style={textStyle}>PIX</span>
              </div>
            </div>
            {/* Connect */}
            <div
              className="flex items-center cursor-pointer justify-center"
              onClick={handleConnectNavigation}
            >
              <div style={navItemStyle('Connect')}>
                <div style={iconContainerStyle}>
                  <svg width="24" height="24" viewBox="0 0 20 21" fill="none">
                    <path d="M7 12.125L13 15.125M13 6.125L7 9.125M16 19.625C14.3431 19.625 13 18.2819 13 16.625C13 14.9681 14.3431 13.625 16 13.625C17.6569 13.625 19 14.9681 19 16.625C19 18.2819 17.6569 19.625 16 19.625ZM4 13.625C2.34315 13.625 1 12.2819 1 10.625C1 8.96815 2.34315 7.625 4 7.625C5.65685 7.625 7 8.96815 7 10.625C7 12.2819 5.65685 13.625 4 13.625ZM16 7.625C14.3431 7.625 13 6.28185 13 4.625C13 2.96815 14.3431 1.625 16 1.625C17.6569 1.625 19 2.96815 19 4.625C19 6.28185 17.6569 7.625 16 7.625Z"
                      stroke={currentTab === 'Connect' ? activeStroke : normalStroke}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round" />
                  </svg>
                </div>
                <span style={textStyle}>Connect</span>
              </div>
            </div>
            {/* Analytics */}
            <div
              className="flex items-center cursor-pointer justify-center"
              onClick={handleAnalyticsNavigation}
            >
              <div style={navItemStyle('Analytics')}>
                <div style={iconContainerStyle}>
                  <svg width="24" height="24" viewBox="0 0 20 18" fill="none">
                    <path d="M1 11.6252V13.425C1 14.5451 1 15.1048 1.21799 15.5326C1.40973 15.9089 1.71547 16.2155 2.0918 16.4072C2.5192 16.625 3.07899 16.625 4.19691 16.625H19.0002M1 11.6252V1.625M1 11.6252L4.8534 8.41406L4.85658 8.41151C5.55366 7.83061 5.90288 7.53959 6.28154 7.42139C6.72887 7.28175 7.21071 7.30384 7.64355 7.4834C8.0105 7.63562 8.33225 7.95738 8.97576 8.60089L8.98222 8.60734C9.63571 9.26084 9.96333 9.58846 10.3362 9.74035C10.7774 9.92008 11.2685 9.93556 11.7207 9.78557C12.1041 9.6584 12.4542 9.35255 13.1543 8.73996L19 3.625"
                      stroke={currentTab === 'Analytics' ? activeStroke : normalStroke}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round" />
                  </svg>
                </div>
                <span style={textStyle}>Analytics</span>
              </div>
            </div>
            {/* Subscribers */}
            <div
              className="flex items-center cursor-pointer justify-center"
              onClick={handleSubscribersNavigation}
            >
              <div style={navItemStyle('Subscribers')}>
                <div style={iconContainerStyle}>
                  <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 16.6802C15 15.0233 12.7614 13.6802 10 13.6802C7.23858 13.6802 5 15.0233 5 16.6802M19 13.6805C19 12.4504 17.7659 11.3931 16 10.9302M1 13.6805C1 12.4504 2.2341 11.3931 4 10.9302M16 6.91628C16.6137 6.36696 17 5.56868 17 4.68018C17 3.02332 15.6569 1.68018 14 1.68018C13.2316 1.68018 12.5308 1.96903 12 2.44407M4 6.91628C3.38625 6.36696 3 5.56868 3 4.68018C3 3.02332 4.34315 1.68018 6 1.68018C6.76835 1.68018 7.46924 1.96903 8 2.44407M10 10.6802C8.34315 10.6802 7 9.33703 7 7.68018C7 6.02332 8.34315 4.68018 10 4.68018C11.6569 4.68018 13 6.02332 13 7.68018C13 9.33703 11.6569 10.6802 10 10.6802Z" 
                    stroke={currentTab === 'Subscribers' ? activeStroke : normalStroke} 
                    stroke-width="1.5" 
                    stroke-linecap="round" 
                    stroke-linejoin="round" />
                  </svg>

                </div>
                <span style={textStyle}>Subscribers</span>
              </div>
            </div>
            {/* Security Groups */}
            <div
              className="flex items-center cursor-pointer justify-center"
              onClick={handleSecurityNavigation}
            >
              <div style={navItemStyle('Security')}>
                <div style={iconContainerStyle}>
                  <svg width="24" height="24" viewBox="0 0 18 21" fill="none">
                    <path d="M9.92578 19.2564C12.0319 18.3031 17 15.3583 17 8.79005V4.82191C17 3.70399 17 3.1442 16.7822 2.7168C16.5905 2.34047 16.2837 2.03473 15.9074 1.84299C15.4796 1.625 14.9203 1.625 13.8002 1.625H4.2002C3.08009 1.625 2.51962 1.625 2.0918 1.84299C1.71547 2.03473 1.40973 2.34047 1.21799 2.7168C1 3.14462 1 3.70509 1 4.8252V8.79004C1 15.3583 5.9678 18.3031 8.07395 19.2564C8.29723 19.3575 8.40942 19.4079 8.66214 19.4513C8.82154 19.4787 9.17946 19.4787 9.33887 19.4513C9.59071 19.4081 9.70173 19.3578 9.92348 19.2574L9.92578 19.2564Z"
                      stroke={currentTab === 'Security' ? activeStroke : normalStroke}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round" />
                  </svg>
                </div>
                <span style={textStyle}>Security Groups</span>
              </div>
            </div>
          </div>
          <div className="mt-auto p-3 relative">
            <div className="flex items-center relative">
              {/* Avatar - stays fixed in position */}
              <div className="shrink-0 flex justify-center items-center w-12 h-12">
                <img
                  src={profileImage}
                  alt="User Profile"
                  className="w-10 h-10 rounded-full object-cover"
                />
              </div>

              {/* Sliding content beside avatar */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out origin-left ${isExpanded
                  ? 'opacity-100 ml-2 min-w-[170px] translate-x-0'
                  : 'opacity-0 ml-0 min-w-0 -translate-x-3 pointer-events-none'
                  }`}
              >
                <div className="flex items-center gap-2 w-full justify-between">
                  <div className="flex flex-col leading-tight flex-1 min-w-0">
                    <span className="text-sm font-medium text-gray-900 truncate">
                      {webpageTitle || username}
                    </span>
                    <span className="text-xs text-gray-500 truncate">
                      {webpageDescription || username}
                    </span>
                  </div>
                  <MoreHorizontal
                    size={16}
                    className="text-gray-500 cursor-pointer shrink-0"
                    onClick={toggleUserMenu}
                  />
                </div>
              </div>
            </div>

            {/* Dropdown menu */}
            {showUserMenu && isExpanded && (
              <div
                className="absolute bottom-14 right-3 bg-white shadow-md rounded-[14px] border border-gray-200 w-[169px] h-auto z-50 transition-all duration-200"
              >
                <div
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer w-full rounded-t-[14px]"
                  onClick={handleSettings}
                >
                  <Settings size={14} className="mr-2" />
                  Settings
                </div>
                <div
                  className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer w-full rounded-b-[14px]"
                  onClick={handleLogout}
                >
                  <LogOut size={14} className="mr-2" />
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}