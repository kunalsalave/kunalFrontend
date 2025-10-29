import React from 'react';
import { getContrastingColor } from '../../utils/colorUtils'; 

const TabsSection = ({ activeTab, setActiveTab, design, disabledTabs = [] }) => {
  // --- Color Logic ---
  // 1. For the ACTIVE tab
  const activeBgColor = design?.page_props?.["header-text-icons"] || "#333333";
  const activeTextColor = getContrastingColor(activeBgColor);

  // 2. For the INACTIVE tab
  const pageBgColor = design?.page_props?.background?.[0] || "#FFFFFF";
  // ✅ Calculate the inactive text color to contrast with the PAGE BACKGROUND
  const inactiveTextColor = getContrastingColor(pageBgColor);

  return (
    <div className="mb-4 z-10 flex justify-center gap-2">
      {["Home", "Pix"].map((tab) => {
        const isActive = activeTab === tab;
        const isDisabled = disabledTabs.includes(tab);

        return (
          <button
            key={tab}
            disabled={isDisabled}
            onClick={() => !isDisabled && setActiveTab(tab)}
            // The classes for sizing, font, etc., are correct and remain the same.
            className={`
              flex items-center justify-center
              w-[69px] h-[32px] 
              px-3 py-1 
              rounded-full 
              font-normal text-base leading-6 
              transition-all duration-300
              focus:outline-none
              ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
              ${isActive ? 'shadow-md' : ''}
            `}
            style={{
              padding: "4px 12px",
              fontSize: "16px",
              fontWeight: "bold",
              ...(isActive && { backgroundColor: activeBgColor }),
              color: isActive ? activeTextColor : inactiveTextColor,
            }}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
};

export default TabsSection;