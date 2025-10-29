import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { useDesign } from '../../../contexts/DesignContext';
import { useSelector, useDispatch } from "react-redux";

export default function TypefaceSelector({ designConfig, updateDesignConfig }) {
  const { designConfig: contextDesignConfig, updateDesignConfig: contextUpdateDesignConfig } = useDesign();
  const config = designConfig || contextDesignConfig;
  const updateConfig = updateDesignConfig || contextUpdateDesignConfig;


  const userSettings = useSelector((state) => state.auth.userSettings);

  const [fonts, setFonts] = useState([]);

  useEffect(() => {
    if (userSettings?.limits?.fonts) {
      setFonts(userSettings.limits.fonts);
    }
  }, [userSettings]);

  // const fonts = [
  //   'Montserrat', 'Poppins', 'Merriweather', 'Oswald', 'Raleway', 'Playfair Display', 'Quicksand', 'Fira Sans', 'Rubik', 'Nunito', 'Muli', 'DM Sans', 'Cabin', 'Josefin Sans', 'Helvetica', 'Roboto', 'Lato', 'Open Sans', 'Arial', 'Times New Roman'
  // ];
  const [showTitleDropdown, setShowTitleDropdown] = useState(false);
  const [showSubtitleDropdown, setShowSubtitleDropdown] = useState(false);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  

  useEffect(() => {
    function onDocClick(e) {
      if (titleRef.current && !titleRef.current.contains(e.target)) {
        setShowTitleDropdown(false);
      }
      if (subtitleRef.current && !subtitleRef.current.contains(e.target)) {
        setShowSubtitleDropdown(false);
      }
  // no global font dropdown to close
    }

    function onKey(e) {
      if (e.key === 'Escape') {
        setShowTitleDropdown(false);
        setShowSubtitleDropdown(false);
      }
    }

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleTitleFontChange = (e) => {
    const value = e?.target?.value ?? e;
    updateConfig({
      text_props: {
        ...config.text_props,
        titles: value,
      },
    });
    console.log('Title font changed to:', value);
  };

  const handleSubtitleFontChange = (e) => {
    const value = e?.target?.value ?? e;
    updateConfig({
      text_props: {
        ...config.text_props,
        subtitles: value,
      },
    });
  };

  // ...existing code...

  return (
    <div className='w-full'>
      <div className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">Typeface</div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 py-6 px-6 lg:p-8mb-11 w-full">
        <div>
          <div className="space-y-4 sm:space-y-6">
            {/* Titles and Subtitles dropdowns follow */}
            {/* Titles Section */}
            <div>
              <label className="block text-base sm:text-lg font-bold text-gray-700 mb-2 sm:mb-3">Titles</label>
              <div className="relative">
                <div
                  ref={titleRef}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-[#71717A] bg-[#F4F4F5] rounded-xl cursor-pointer flex items-center justify-between"
                  onClick={() => {
                    setShowTitleDropdown((s) => !s);
                    setShowSubtitleDropdown(false);
                  }}
                  role="button"
                  aria-haspopup="listbox"
                  aria-expanded={showTitleDropdown}
                  tabIndex={0}
                  onKeyDown={(e) => { 
                    if (e.key === 'Enter') {
                      setShowTitleDropdown((s) => !s);
                      setShowSubtitleDropdown(false);
                    }
                  }}
                  style={{ fontFamily: config.text_props?.titles || fonts[0]}}
                >
                  <span>{config.text_props?.titles || fonts[0]}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
                {showTitleDropdown && (
                  <div className="absolute bottom-full left-0 mt-1 w-full bg-white border-[#E4E4E7] rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                    {fonts.map((f) => (
                      <div
                        key={f}
                        onClick={() => { handleTitleFontChange(f); setShowTitleDropdown(false); }}
                        className="px-3 py-2 hover:bg-[#E4E4E7] text-sm bg-[#F4F4F5] cursor-pointer"
                        style={{ fontFamily: f }}
                        role="option"
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {/* Subtitles Section */}
            <div>
              <label className="block text-base sm:text-lg font-bold text-gray-700 mb-2 sm:mb-3">Subtitles</label>
              <div className="relative">
                <div
                  ref={subtitleRef}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-[#71717A] bg-[#F4F4F5] rounded-xl cursor-pointer flex items-center justify-between"
                  onClick={() => {
                    setShowSubtitleDropdown((s) => !s);
                    setShowTitleDropdown(false);
                  }}
                  role="button"
                  aria-haspopup="listbox"
                  aria-expanded={showSubtitleDropdown}
                  tabIndex={0}
                  onKeyDown={(e) => { 
                    if (e.key === 'Enter') {
                      setShowSubtitleDropdown((s) => !s);
                      setShowTitleDropdown(false);
                    }
                  }}
                  style={{ fontFamily: config.text_props?.subtitles || 'Montserrat' }}
                >
                  <span>{config.text_props?.subtitles || 'Montserrat'}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
                {showSubtitleDropdown && (
                  <div className="absolute bottom-full left-0 mb-1 w-full bg-white border-[#E4E4E7] rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                    {fonts.map((f) => (
                      <div
                        key={f}
                        onClick={() => { handleSubtitleFontChange({ target: { value: f } }); setShowSubtitleDropdown(false); }}
                        className="px-3 py-2 hover:bg-[#E4E4E7] text-sm bg-[#F4F4F5] cursor-pointer"
                        style={{ fontFamily: f }}
                        role="option"
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}