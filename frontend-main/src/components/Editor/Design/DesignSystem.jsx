import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDesign } from '../../../contexts/DesignContext';
import ProBadge from '../../common/ProBadge';
import UpgradeToPro from '../../common/UpgradeToPro';

export default function DesignSystem({ designConfig: propDesignConfig, updateDesignConfig: propUpdateDesignConfig }) {
  const { designConfig: contextDesignConfig, updateDesignConfig: contextUpdateDesignConfig } = useDesign();
  const config = propDesignConfig || contextDesignConfig || {};
  const updateConfig = propUpdateDesignConfig || contextUpdateDesignConfig;

  const defaultCardDesign = { style: 'stroked', radius: 'small' };
  const defaultButtonDesign = { style: 'soft-shadow', radius: 'no-radius' };

  const [cardStyle, setCardStyle] = useState(config.card_design?.style || defaultCardDesign.style);
  const [cardRadius, setCardRadius] = useState(config.card_design?.radius || defaultCardDesign.radius);
  const [buttonStyle, setButtonStyle] = useState(config.button_design?.style || defaultButtonDesign.style);
  const [buttonRadius, setButtonRadius] = useState(config.button_design?.radius || defaultButtonDesign.radius);
  const userSettings = useSelector((state) => state.auth.userSettings);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeDescription, setUpgradeDescription] = useState("");
  const canCustomizeCards = userSettings?.card_design || false;
  const canCustomizeButtons = userSettings?.button_design || false;
  useEffect(() => {
    setCardStyle(config.card_design?.style || defaultCardDesign.style);
    setCardRadius(config.card_design?.radius || defaultCardDesign.radius);
    setButtonStyle(config.button_design?.style || defaultButtonDesign.style);
    setButtonRadius(config.button_design?.radius || defaultButtonDesign.radius);
  }, [config.card_design, config.button_design]);

  const handleCardStyleChange = (style) => {
    // Allow selecting the default 'solid' style regardless of plan
    if (style !== 'solid' && !canCustomizeCards) {
      setUpgradeDescription("Custom card styles are a Pro feature. Upgrade to unlock more designs.");
      setShowUpgradeModal(true);
      return;
    }
    setCardStyle(style);
    updateConfig({ card_design: { ...config.card_design, style } });
  };

  const handleCardRadiusChange = (radius) => {
    if (radius !== 'no-radius' && !canCustomizeCards) {
      setUpgradeDescription("Custom card radius options are a Pro feature. Upgrade your plan to stand out.");
      setShowUpgradeModal(true);
      return;
    }
    setCardRadius(radius);
    updateConfig({ card_design: { ...config.card_design, radius } });
  };

  const handleButtonStyleChange = (style) => {
    if (style !== 'solid' && !canCustomizeButtons) {
      setUpgradeDescription("Custom button styles are a Pro feature. Please upgrade your plan.");
      setShowUpgradeModal(true);
      return;
    }
    setButtonStyle(style);
    updateConfig({ button_design: { ...config.button_design, style } });
  };

  const handleButtonRadiusChange = (radius) => {
    if (radius !== 'no-radius' && !canCustomizeButtons) {
      setUpgradeDescription("Custom button radius options are a Pro feature. Upgrade your plan.");
      setShowUpgradeModal(true);
      return;
    }
    setButtonRadius(radius);
    updateConfig({ button_design: { ...config.button_design, radius } });
  };

  const StyleOption = ({ type, style, currentStyle, onSelect, label, isLast = false }) => {
    const isSelected = currentStyle === style;
    let previewClasses = 'w-24 h-6 border-2 sm:w-32 sm:h-8 relative ';

    if (type === 'card') {
      switch (style) {
        case 'solid':
          previewClasses += 'bg-gray-900 border-gray-900';
          break;
        case 'stroked':
          previewClasses += 'bg-white border-black';
          break;
        case 'soft-shadow':
          previewClasses += 'bg-white border-gray-200 shadow-lg';
          break;
        case 'hard-shadow':
          previewClasses += 'bg-white border-black relative';
          break;
      }
    } else {
      switch (style) {
        case 'solid':
          previewClasses += 'bg-gray-900 border-gray-900';
          break;
        case 'stroked':
          previewClasses += 'bg-white border-black';
          break;
        case 'soft-shadow':
          previewClasses += 'bg-white border-gray-200 shadow-lg';
          break;
      }
    }

    return (
      <div className="flex flex-col items-center">
        <div
          className={`border-2 ${isSelected ? 'border-black' : 'border-gray-300'} p-2 cursor-pointer mb-2 relative rounded-xl`}
          onClick={() => onSelect(style)}
        >
          {style === 'hard-shadow' && type === 'card' ? (
            <div className="relative">
              <div className="absolute top-1 left-1 w-24 h-6 sm:w-32 sm:h-8 bg-black border-2 border-black"></div>
              <div className={previewClasses}></div>
            </div>
          ) : (
            <div className={previewClasses}></div>
          )}
          {/* {isSelected && (
            <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )} */}
        </div>
        <span className="text-xs sm:text-sm text-gray-700 font-medium">{label}</span>
      </div>
    );
  };

  const RadiusOption = ({ radius, currentRadius, onSelect, label }) => {
    const isSelected = currentRadius === radius;
    let previewClasses = `w-24 h-8  ${isSelected ? 'bg-black' : 'bg-gray-500'} border border-gray-400 sm:w-32 sm:h-10  `;

    switch (radius) {
      case 'no-radius':
        previewClasses += 'rounded-none';
        break;
      case 'small':
        previewClasses += 'rounded-md';
        break;
      case 'medium':
        previewClasses += 'rounded-xl';
        break;
      case 'full':
        previewClasses += 'rounded-full';
        break;
    }

    return (
      <div className="flex flex-col items-center">
        <div
          className={`border-2 ${isSelected ? 'border-black' : 'border-gray-300'} p-2 cursor-pointer mb-2 relative rounded-xl`}
          onClick={() => onSelect(radius)}
        >
          <div className={previewClasses}></div>
          {/* {isSelected && (
            <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )} */}
        </div>
        <span className="text-xs sm:text-sm text-gray-700 font-medium">{label}</span>
      </div>
    );
  };

  return (
    <>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 p-0 self-start">Card Design</h1>
      <div className="bg-white rounded-[20px] shadow-sm border border-gray-200 p-6 sm:p-8 mx-4 w-full">
        <div className="mb-8">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-6 text-center">Style</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Always enabled */}
            <StyleOption type="card" style="solid" currentStyle={cardStyle} onSelect={handleCardStyleChange} label="Solid" />

            {/* Gated Options */}
            <div className="relative"><div className={!canCustomizeCards ? 'opacity-50' : ''}><StyleOption type="card" style="stroked" currentStyle={cardStyle} onSelect={handleCardStyleChange} label="Stroked" /></div>{!canCustomizeCards && <div className="absolute top-0 right-0 z-10"><ProBadge /></div>}</div>
            <div className="relative"><div className={!canCustomizeCards ? 'opacity-50' : ''}><StyleOption type="card" style="soft-shadow" currentStyle={cardStyle} onSelect={handleCardStyleChange} label="Soft Shadow" /></div>{!canCustomizeCards && <div className="absolute top-0 right-0 z-10"><ProBadge /></div>}</div>
            <div className="relative"><div className={!canCustomizeCards ? 'opacity-50' : ''}><StyleOption type="card" style="hard-shadow" currentStyle={cardStyle} onSelect={handleCardStyleChange} label="Hard Shadow" isLast /></div>{!canCustomizeCards && <div className="absolute top-0 right-0 z-10"><ProBadge /></div>}</div>
          </div>
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-6 text-center">Radius</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Always enabled */}
            <RadiusOption radius="no-radius" currentRadius={cardRadius} onSelect={handleCardRadiusChange} label="No Radius" />

            {/* Gated Options */}
            <div className="relative"><div className={!canCustomizeCards ? 'opacity-50' : ''}><RadiusOption radius="small" currentRadius={cardRadius} onSelect={handleCardRadiusChange} label="Small" /></div>{!canCustomizeCards && <div className="absolute top-0 right-0 z-10"><ProBadge /></div>}</div>
            <div className="relative"><div className={!canCustomizeCards ? 'opacity-50' : ''}><RadiusOption radius="medium" currentRadius={cardRadius} onSelect={handleCardRadiusChange} label="Medium" /></div>{!canCustomizeCards && <div className="absolute top-0 right-0 z-10"><ProBadge /></div>}</div>
            <div className="relative"><div className={!canCustomizeCards ? 'opacity-50' : ''}><RadiusOption radius="full" currentRadius={cardRadius} onSelect={handleCardRadiusChange} label="Full" /></div>{!canCustomizeCards && <div className="absolute top-0 right-0 z-10"><ProBadge /></div>}</div>
          </div>
        </div>

        {/* <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8 mt-12">Button Design</h1>
            <div className="mb-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-6 text-center">Style</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 max-w-md mx-auto sm:max-w-none">
                    <StyleOption type="button" style="solid" currentStyle={buttonStyle} onSelect={handleButtonStyleChange} label="Solid" />
                    <div className="relative"><div className={!canCustomizeButtons ? 'opacity-50' : ''}><StyleOption type="button" style="stroked" currentStyle={buttonStyle} onSelect={handleButtonStyleChange} label="Stroked" /></div>{!canCustomizeButtons && <div className="absolute top-0 right-0 z-10"><ProBadge/></div>}</div>
                    <div className="relative"><div className={!canCustomizeButtons ? 'opacity-50' : ''}><StyleOption type="button" style="soft-shadow" currentStyle={buttonStyle} onSelect={handleButtonStyleChange} label="Soft Shadow" /></div>{!canCustomizeButtons && <div className="absolute top-0 right-0 z-10"><ProBadge/></div>}</div>
                </div>
            </div>
            <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-6 text-center">Radius</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    <RadiusOption radius="no-radius" currentRadius={buttonRadius} onSelect={handleButtonRadiusChange} label="No Radius" />
                    <div className="relative"><div className={!canCustomizeButtons ? 'opacity-50' : ''}><RadiusOption radius="small" currentRadius={buttonRadius} onSelect={handleButtonRadiusChange} label="Small" /></div>{!canCustomizeButtons && <div className="absolute top-0 right-0 z-10"><ProBadge/></div>}</div>
                    <div className="relative"><div className={!canCustomizeButtons ? 'opacity-50' : ''}><RadiusOption radius="medium" currentRadius={buttonRadius} onSelect={handleButtonRadiusChange} label="Medium" /></div>{!canCustomizeButtons && <div className="absolute top-0 right-0 z-10"><ProBadge/></div>}</div>
                    <div className="relative"><div className={!canCustomizeButtons ? 'opacity-50' : ''}><RadiusOption radius="full" currentRadius={buttonRadius} onSelect={handleButtonRadiusChange} label="Full" /></div>{!canCustomizeButtons && <div className="absolute top-0 right-0 z-10"><ProBadge/></div>}</div>
                </div>
            </div> */}

        <UpgradeToPro
          show={showUpgradeModal}
          onClose={() => setShowUpgradeModal(false)}
          description={upgradeDescription}
        />
      </div>
    </>
  );
}