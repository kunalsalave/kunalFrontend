import React from "react";
import { Tabs, Tab } from "@heroui/react";
import Sidebar from "../pix-editor-utils/Sidebar";
import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../pix-editor-utils/Header";
import GeneralMetrics from "./GeneralMetrics";
import PixMetrics from "./PixMetrics";
import { useSelector } from "react-redux";
import { Lock } from "lucide-react";
import UpgradeToPro from "../common/UpgradeToPro";
import { DatePicker, Popover, PopoverTrigger, PopoverContent, } from "@heroui/react";
import { today, parseDate, getLocalTimeZone } from "@internationalized/date";



const Analytics = () => {
  const [currentTab, setCurrentTab] = useState("Analytics");
  const location = useLocation();
  
  // Determine initial tab: location.state.tab > sessionStorage > default
  const getInitialTab = () => {
    if (location.state?.tab) return location.state.tab;
    const savedTab = sessionStorage.getItem('analyticsActiveTab');
    return savedTab || "general";
  };
  
  const [activeTab, setActiveTab] = useState(getInitialTab());
  const [isAnimating, setIsAnimating] = useState(false);

  const { userSettings, created_at } = useSelector((state) => state.auth);
  const canAccessAnalytics =  userSettings?.navbar?.analytics || false;

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const upgradeDescription = "Upgrade to Pro to view Analytics and Detailed insights.";

  const navigate = useNavigate();
  const generalRef = useRef();
  const pixRef = useRef();
  const scrollContainerRef = useRef();
  const scrollPositions = useRef({ general: 0, pix: 0 });

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    if (endDate) {   // ensures it runs only when endDate is set/changed
      setSelected('customRange')
    }
  }, [endDate]);  // only depend on endDate



  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selected, setSelected] = useState('7daysAgo');

  const dropdownOptions = [
    { label: 'Last 7 days', value: '7daysAgo' },
    { label: 'Last 30 days', value: '30daysAgo' },
    { label: 'Last 90 days', value: '90daysAgo' },
    { label: 'All Time', value: '900daysAgo' },
    { label: 'Custom Range', value: 'customRange' },
  ];

  // Save scroll position before tab change
  const saveScrollPosition = () => {
    if (scrollContainerRef.current) {
      scrollPositions.current[activeTab] = scrollContainerRef.current.scrollTop;
    }
  };

  // Restore scroll position after tab change
  const restoreScrollPosition = (tab) => {
    setTimeout(() => {
      if (scrollContainerRef.current && scrollPositions.current[tab] !== undefined) {
        scrollContainerRef.current.scrollTop = scrollPositions.current[tab];
      }
    }, 0);
  };

  // Save tab to sessionStorage on change
  useEffect(() => {
    sessionStorage.setItem('analyticsActiveTab', activeTab);
    restoreScrollPosition(activeTab);
  }, [activeTab]);

  // If location.state?.tab changes, update activeTab
  useEffect(() => {
    if (location.state?.tab && location.state.tab !== activeTab) {
      saveScrollPosition();
      setActiveTab(location.state.tab);
    }
  }, [location.state?.tab]);

  // Preserve scroll position on window blur/focus
  useEffect(() => {
    let savedScrollTop = 0;
    
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Page is hidden (user switched away)
        if (scrollContainerRef.current) {
          savedScrollTop = scrollContainerRef.current.scrollTop;
        }
      } else {
        // Page is visible again (user came back)
        if (scrollContainerRef.current && savedScrollTop > 0) {
          // Use requestAnimationFrame to ensure DOM is ready
          requestAnimationFrame(() => {
            if (scrollContainerRef.current) {
              scrollContainerRef.current.scrollTop = savedScrollTop;
            }
          });
        }
      }
    };

    const handleBeforeUnload = () => {
      if (scrollContainerRef.current) {
        savedScrollTop = scrollContainerRef.current.scrollTop;
      }
    };

    // Also handle window focus/blur for additional coverage
    const handleBlur = () => {
      if (scrollContainerRef.current) {
        savedScrollTop = scrollContainerRef.current.scrollTop;
      }
    };

    const handleFocus = () => {
      if (scrollContainerRef.current && savedScrollTop > 0) {
        setTimeout(() => {
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = savedScrollTop;
          }
        }, 10);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, [activeTab]); // Re-run when activeTab changes

  const handleSelect = (value) => {
    setSelected(value);
    setStartDate(null);
    setEndDate(null);
    setDropdownOpen(false);
  };

  const handleTabChange = (key) => {
    saveScrollPosition();
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
    setActiveTab(key);
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col bg-[rgb(250,250,250)]">
        <Header title={currentTab} share={false} /> 
        <div className="flex sm:w-full w-screen overflow-hidden flex-col md:flex-row bg-[rgb(250,250,250)]">
          {canAccessAnalytics ? (
            <div 
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto bg-[rgb(250,250,250)]"
              style={{ 
                scrollBehavior: 'auto',
                WebkitOverflowScrolling: 'touch',
                position: 'relative'
              }}
            >
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex w-full flex-col">
                    <div className="flex items-center justify-between w-full mb-4 flex-col sm:flex-row gap-2">
                      <Tabs
                        aria-label="Analytics Options"
                        selectedKey={activeTab}
                        onSelectionChange={handleTabChange}
                        radius="full"
                        variant="light"
                      >
                        <Tab key="general" title="General Metrics" />
                        <Tab key="pix" title="Pix Metrics" />
                      </Tabs>
                      <div className="flex gap-2 items-center justify-center">
                        <div className="relative">
                          <button
                            className="px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2"
                            style={{ cursor: "pointer" }}
                            onClick={() => setDropdownOpen((v) => !v)}
                          >
                            {dropdownOptions.find((o) => o.value === selected)?.label}
                            <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                              <path d="M4 6l4 4 4-4" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                          {dropdownOpen && (
                            <div className="absolute right-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                              {dropdownOptions.map((option) =>
                                option.value !== "customRange" ? (
                                  <button
                                    key={option.value}
                                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                                      selected === option.value ? "bg-gray-100 font-semibold" : ""
                                    }`}
                                    onClick={() => handleSelect(option.value)}
                                  >
                                    {option.label}
                                  </button>
                                ) : (
                                <Popover 
                                  placement={!isMobile ? "left-end" : "bottom"} 
                                  classNames={{
                                    content: [
                                      "bg-white",
                                      "",
                                      "dark:from-default-100 dark:to-default-50",
                                    ],
                                  }}  
                                >
                                  <PopoverTrigger>
                                    <button
                                      key={option.value}
                                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                                        selected === option.value ? "bg-gray-100 font-semibold" : ""
                                      }`}
                                    >
                                      {option.label}
                                    </button>
                                  </PopoverTrigger>
                                  <PopoverContent close>
                                    <div className="p-4 space-y-4">
                                      <DatePicker 
                                        label="From" 
                                        value={startDate} 
                                        onChange={setStartDate} 
                                        minValue={created_at ? parseDate(created_at.split('T')[0]) : parseDate("2025-09-05")}  
                                        maxValue={today(getLocalTimeZone())}
                                        selectionMode="single"
                                      />
                                      <DatePicker 
                                        label="To" 
                                        value={endDate} 
                                        onChange={setEndDate}
                                        minValue={created_at ? parseDate(created_at.split('T')[0]) : parseDate("2025-09-05")}  
                                        maxValue={today(getLocalTimeZone())}
                                        selectionMode="single"
                                      />
                                    </div>
                                  </PopoverContent>
                                </Popover>
                                )
                              )}
                            </div>
                          )}

                        </div>
                        {activeTab === "pix" && (
                          <>
                            <button
                              className="ml-2 hidden sm:flex items-center justify-center px-3 py-2 rounded-xl bg-[#605BFF] text-sm text-white"
                              onClick={() => pixRef.current?.exportCSV?.()}
                            >
                              Export as CSV
                            </button>
                            <button
                              className="ml-2 p-2 rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex sm:hidden items-center justify-center"
                              onClick={() => pixRef.current?.exportCSV?.()}
                              title="Export as CSV"
                              style={{ width: 36, height: 36 }}
                            >
                              <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5.50065 4L8.00065 1.5M8.00065 1.5L10.5007 4M8.00065 1.5V9.83333M3.83418 7.33333C3.05761 7.33333 2.66932 7.33333 2.36304 7.4602C1.95466 7.62936 1.63001 7.95401 1.46085 8.36239C1.33398 8.66867 1.33398 9.05676 1.33398 9.83333V13.8333C1.33398 14.7668 1.33398 15.2331 1.51564 15.5897C1.67543 15.9033 1.93021 16.1587 2.24382 16.3185C2.59999 16.5 3.06648 16.5 3.99808 16.5H12.0036C12.9352 16.5 13.401 16.5 13.7572 16.3185C14.0708 16.1587 14.3261 15.9033 14.4858 15.5897C14.6673 15.2335 14.6673 14.7675 14.6673 13.8359V9.83333C14.6673 9.05677 14.6672 8.66867 14.5404 8.36239C14.3712 7.95401 14.0468 7.62936 13.6385 7.4602C13.3322 7.33333 12.9439 7.33333 12.1673 7.33333" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                      <div className="relative">
                        <div style={{ display: activeTab === "general" ? "block" : "none" }}>
                          <GeneralMetrics ref={generalRef} selectedRange={selected} customStartDate={startDate} customEndDate={endDate} />
                        </div>
                        <div style={{ display: activeTab === "pix" ? "block" : "none" }}>
                          <PixMetrics ref={pixRef} selectedRange={selected} customStartDate={startDate} customEndDate={endDate} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // 🔒 Show only lock screen if no access
            <div className="flex pb-10 flex-col items-center justify-center h-screen w-full bg-gray-100 cursor-pointer"
                  onClick={() => setShowUpgradeModal(true)}>
              <Lock className="w-12 h-12 text-gray-400 mb-4" />
              <p className="text-gray-600 font-semibold">Analytics data is a Pro feature</p>
              <p className="text-sm text-gray-500">
                Upgrade your plan to view Analytics.
              </p>
            </div>
          )}  
        </div>
      </div>
      <UpgradeToPro
        show={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        description={upgradeDescription}
      />
    </div>
  );
};

export default Analytics;