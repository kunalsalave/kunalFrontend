import React, { useState, useEffect } from 'react';

import { useDesign } from '../../../contexts/DesignContext';

import { CheckCircle } from 'lucide-react';

const ColorPaletteComponent = () => {
  const { designConfig, updateDesignConfig } = useDesign();
  const [selectedIndex, setSelectedIndex] = useState(designConfig.color_palate?.currentPaletteIndex || 0);

  const colorPalettes = designConfig.color_palate?.palettes || [];

  // Sync selectedIndex with designConfig
  useEffect(() => {
    setSelectedIndex(designConfig.color_palate?.currentPaletteIndex || 0);
  }, [designConfig.color_palate]);

  const handlePaletteSelect = (palette, index) => {
    setSelectedIndex(index);
    const updates = {
      color_palate: {
        appliedPalette: { ...palette },
        currentPaletteIndex: index
      },
      page_props: {
        ...designConfig.page_props,
        background: designConfig.appearance?.background === 'gradient' ? [palette.primary, designConfig.page_props.background?.[1] || '#000000'] : palette.primary,
        'header-text-icons': palette.tertiary
      },
      link_block: {
        ...designConfig.link_block,
        background: palette.secondary,
        text: palette.primary
      },
      card_block: {
        ...designConfig.card_block,
        background: palette.secondary,
        text: palette.primary,
        'button-background': palette.primary,
        'button-text': palette.tertiary
      },
      desktop_background: {
        ...designConfig.desktop_background,
        background: palette.secondary,
        type: designConfig.desktop_background?.type || 'solid'
      },
      appearance: {
        ...designConfig.appearance,
        background: designConfig.appearance?.background || 'solid'
      }
    };

    console.log('Applying palette:', palette.name, 'Updates:', updates);
    updateDesignConfig(updates);
  };

  // const handleShuffleColors = () => {
  //   const randomIndex = Math.floor(Math.random() * colorPalettes.length);
  //   const randomPalette = { ...colorPalettes[randomIndex] };

  //   randomPalette.name = 'Shuffled';

  //   handlePaletteSelect(randomPalette, randomIndex);
  // };

  const PaletteCard = ({ palette, index }) => {
    const isSelected = selectedIndex === index;
    const previewColors = [palette.primary, palette.secondary, palette.tertiary];
    const backgroundStyle = isSelected
      ? { background: '#000000', border: '5px solid #FFFFFF' }
      : { background: 'var(--colors-base-default-100, #F4F4F5)' };

    return (
      <div className="flex flex-col items-center" style={{ gap: '12px' }}>
        <div
          className={`relative cursor-pointer transition-all duration-200 ${isSelected ? 'ring-2 ring-white' : ''}`}
          style={{
            width: '240px',
            height: '250px',
            borderRadius: '12px',
            padding: '12px 17px',
            ...backgroundStyle
          }}
          onClick={() => handlePaletteSelect(palette, index)}
        >
          <div className="w-full h-full flex flex-col justify-center items-center">
            <div className="relative w-[179px] h-[132px]">
              {previewColors.map((color, idx) => (
                <div
                  key={idx}
                  className="absolute w-[179px] h-[64px] border-[5px] border-white rounded-[32px] shadow-md left-0"
                  style={{
                    top: `${idx * 34}px`,
                    backgroundColor: color,
                    zIndex: idx + 1
                  }}
                />
              ))}
            </div>
          </div>
          {isSelected && (
            <div className="absolute top-4 right-4">
              <CheckCircle size={24} color="#FFFFFF" />
            </div>
          )}
        </div>
        <div className="mt-2 text-center">
          <div className="text-sm font-medium text-gray-800 flex items-center justify-center gap-1">
            {palette.name}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col items-center mx-4">
      <h1 className="p-0 self-start text-center sm:text-start w-full text-lg sm:text-xl font-bold text-gray-800 mb-4">
        Color Palette
      </h1>
      <div
        className="bg-white border rounded-[20px] shadow-sm flex flex-col gap-4 sm:gap-6 p-6 sm:p-8"
        style={{
          width: '100%',
          height: 'auto',
          border: '0.9px solid var(--colors-base-default-200, #E4E4E7)'
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
          {colorPalettes.map((palette, index) => (
            <PaletteCard key={index} palette={palette} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ColorPaletteComponent;