// Custom ColorPickerButton component
import React, { useState, useEffect, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Color from '@tiptap/extension-color'
import TextStyle from '@tiptap/extension-text-style'
import FontFamily from '@tiptap/extension-font-family'
import Link from '@tiptap/extension-link'
import BulletList from '@tiptap/extension-bullet-list'
import OrderedList from '@tiptap/extension-ordered-list'
import ListItem from '@tiptap/extension-list-item'
import { useSelector, useDispatch } from "react-redux";


import Table from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'

// Custom FontSize extension for TipTap v2
import { mergeAttributes } from '@tiptap/core'


// Extend TextStyle to support fontSize as inline style
const FontSizeTextStyle = TextStyle.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      fontSize: {
        default: null,
        parseHTML: element => element.style.fontSize || null,
        renderHTML: attributes => {
          if (!attributes.fontSize) {
            return {}
          }
          return {
            style: `font-size: ${attributes.fontSize}`,
          }
        },
      },
    }
  },
});

// Google Fonts will be loaded in a useEffect hook

const ColorPickerButton = ({ color, onChange }) => {
  const inputRef = useRef(null);
  return (
    <>
      <button
        className='w-8 h-8 rounded border border-gray-300 hover:scale-110 transition-transform'
        onClick={() => inputRef.current.click()}
        title="Custom Color"
        style={{ backgroundColor: color }}
      />
      <input
        type="color"
        value={color}
        onChange={e => onChange(e.target.value)}
        className="sr-only absolute bottom-1/2 left-[230px]"
        title="Custom Color"
        ref={inputRef}
      />
      <span className='text-base text-gray-600'>{color}</span>
    </>
  );
};

const TiptapEditor = ({ content, onChange, font = 'Montserrat', textColor = '#000000', updateCollection, component_id }) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showFontSelector, setShowFontSelector] = useState(false)
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkText, setLinkText] = useState('');
  const [linkHref, setLinkHref] = useState('');
  const [currentTextColor, setCurrentTextColor] = useState(textColor)
  const [currentFontFamily, setCurrentFontFamily] = useState(font)
  const inputRef = useRef(null);
  const [showTableMenu, setShowTableMenu] = useState(false);
  const [showFontSizeSelector, setShowFontSizeSelector] = useState(false);
  const [currentFontSize, setCurrentFontSize] = useState('16px');
  const [emojiPickerPosition, setEmojiPickerPosition] = useState({ top: 0, left: 0 });
  const emojiButtonRef = useRef(null);
  const [colorPickerPosition, setColorPickerPosition] = useState({ top: 0, left: 0 });
  const colorButtonRef = useRef(null);

  const userSettings = useSelector((state) => state.auth.userSettings);

  const [fontFamilies, setFontFamilies] = useState([]);

  useEffect(() => {
    if (userSettings?.limits?.fonts) {
      const mappedFonts = userSettings.limits.fonts.map((font) => ({
        name: font,
        value: `'${font}', ${getFontFallback(font)}`
      }));
      setFontFamilies(mappedFonts);
    }
  }, [userSettings]);

  // Helper to assign fallback type
  const getFontFallback = (font) => {
    const serifFonts = ["Merriweather", "Playfair Display", "Times New Roman"];
    return serifFonts.includes(font) ? "serif" : "sans-serif";
  };

  // Font families
  // const fontFamilies = [
  // { name: 'Montserrat', value: "'Montserrat', sans-serif" },
  // { name: 'Poppins', value: "'Poppins', sans-serif" },
  // { name: 'Merriweather', value: "'Merriweather', serif" },
  // { name: 'Oswald', value: "'Oswald', sans-serif" },
  // { name: 'Raleway', value: "'Raleway', sans-serif" },
  // { name: 'Playfair Display', value: "'Playfair Display', serif" },
  // { name: 'Quicksand', value: "'Quicksand', sans-serif" },
  // { name: 'Fira Sans', value: "'Fira Sans', sans-serif" },
  // { name: 'Rubik', value: "'Rubik', sans-serif" },
  // { name: 'Nunito', value: "'Nunito', sans-serif" },
  // { name: 'Muli', value: "'Muli', sans-serif" },
  // { name: 'DM Sans', value: "'DM Sans', sans-serif" },
  // { name: 'Cabin', value: "'Cabin', sans-serif" },
  // { name: 'Josefin Sans', value: "'Josefin Sans', sans-serif" },
  // { name: 'Helvetica', value: "'Helvetica', sans-serif" },
  // { name: 'Roboto', value: "'Roboto', sans-serif" },
  // { name: 'Lato', value: "'Lato', sans-serif" },
  // { name: 'Open Sans', value: "'Open Sans', sans-serif" },
  // { name: 'Arial', value: "'Arial', sans-serif" },
  // { name: 'Times New Roman', value: "'Times New Roman', serif" },
  // ];

  // Font sizes
  const fontSizes = [
    { label: 'Small', value: '12px' },
    { label: 'Normal', value: '16px' },
    { label: 'Large', value: '20px' },
    { label: 'X-Large', value: '24px' },
    { label: 'Huge', value: '32px' },
  ];

  // Text colors
  const textColors = [
    '#000000', '#404040', '#808080', '#C0C0C0', '#FFFFFF',
    '#FF0000', '#FF8800', '#FFFF00', '#00FF00', '#00FFFF',
  ];


  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Color.configure({ types: [TextStyle.name] }),
      FontSizeTextStyle,
      FontFamily,
      Link.configure({
        openOnClick: false,
      }),
      BulletList.configure({
        HTMLAttributes: {
          class: 'my-bullet-list',
        },
      }),
      OrderedList.configure({
        HTMLAttributes: {
          class: 'my-ordered-list',
        },
      }),
      ListItem,
      // removed CustomFontSize, now handled by FontSizeTextStyle
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: 'tiptap-table',
        },
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: content || `<p style="font-family: '${font}', sans-serif; color: ${textColor};">Start typing your content here...</p>`,
    editorProps: {
      attributes: {
        class: 'tiptap-editor focus:outline-none min-h-[130px] p-4',
        style: `font-family: '${font}', sans-serif; color: #000000 !important; word-wrap: break-word !important; overflow-wrap: break-word !important; word-break: break-word !important; white-space: normal !important; max-width: 100% !important; hyphens: auto !important;`,
      },
    },
    onUpdate: ({ editor }) => {
      if (onChange) {
        onChange(editor.getHTML());
        console.log('Editor content updated:', editor.getHTML());
      }
      // Update the current font family if it changes
      const currentFont = editor.getAttributes('textStyle').fontFamily;
      if (currentFont) {
        const font = fontFamilies.find(f => f.value === currentFont);
        if (font) {
          setCurrentFontFamily(font.name);
        }
      }
      // Update the current text color if it changes
      const color = editor.getAttributes('textStyle').color;
      if (color) {
        setCurrentTextColor(color);
      }
    }
  });




  // Update font, color, and font size if props change
  React.useEffect(() => {
    if (editor) {
      if (font) {
        editor.chain().setFontFamily(fontFamilies.find(f => f.name === font)?.value || font).run();
        setCurrentFontFamily(font);
      }
      if (textColor) {
        editor.chain().setColor(textColor).run();
        setCurrentTextColor(textColor);
      }
      if (currentFontSize) {
        editor.chain().setMark('textStyle', { fontSize: currentFontSize }).run();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [font, textColor, editor, currentFontSize]);

  // Load Google Fonts
  React.useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Roboto:wght@400;500;700&family=Open+Sans:wght@400;500;600;700&family=Lato:wght@400;700&family=Poppins:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Handle window resize and recalculate emoji picker position
  React.useEffect(() => {
    const handleResize = () => {
      if (showEmojiPicker) {
        calculateEmojiPickerPosition();
      }
      if (showColorPicker) {
        calculateColorPickerPosition();
      }
    };

    const handleScroll = () => {
      if (showEmojiPicker) {
        calculateEmojiPickerPosition();
      }
      if (showColorPicker) {
        calculateColorPickerPosition();
      }
    };

    if (showEmojiPicker || showColorPicker) {
      window.addEventListener('resize', handleResize);
      window.addEventListener('scroll', handleScroll, true);
      
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', handleScroll, true);
      };
    }
  }, [showEmojiPicker, showColorPicker]);


  // Common emoji categories
  const emojiCategories = {
    smileys: ['😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳'],
    nature: ['🌸', '🌺', '🌻', '🌷', '🌹', '🌼', '🌵', '🌲', '🌳', '🌴', '🌿', '🍀', '🍃', '🌱', '🌊', '⭐', '🌟', '✨', '🌙', '☀️', '🌈', '☁️', '⛅', '🌤️', '🌦️', '🌧️', '⛈️', '🌩️', '❄️', '☃️'],
    food: ['🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶️', '🌽', '🥕', '🧄', '🧅', '🥔', '🍠', '🥐', '🍞', '🥖'],
    objects: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🪀', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🪃', '🥅', '⛳', '🪁', '🏹', '🎣', '🤿', '🥊', '🥋', '🎽', '🛹', '🛷', '⛸️']
  }

  const calculateEmojiPickerPosition = () => {
    if (emojiButtonRef.current) {
      const buttonRect = emojiButtonRef.current.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const dropdownWidth = 320; // w-80 class width
      const dropdownHeight = 256; // max-h-64 class height
      const margin = 16; // Safe margin from screen edges
      
      // Default position: below the button, aligned to the left edge of button
      let left = buttonRect.left;
      let top = buttonRect.bottom + 12; // 8px gap below button
      
      // Check if dropdown goes off the right edge of screen
      if (left + dropdownWidth > windowWidth - margin) {
        // Align dropdown to the right edge of the button instead
        left = buttonRect.right - dropdownWidth;
      }
      
      // If it still goes off the left edge, clamp to margin
      if (left < margin) {
        left = margin;
      }
      
      // Check if dropdown goes off the bottom of screen
      if (top + dropdownHeight > windowHeight - margin) {
        // Position above the button instead
        top = buttonRect.top - dropdownHeight - 8;
      }
      
      // If it goes off the top, clamp to margin
      if (top < margin) {
        top = margin;
      }
      
      setEmojiPickerPosition({ top, left });
    }
  };

  const calculateColorPickerPosition = () => {
    if (colorButtonRef.current) {
      const buttonRect = colorButtonRef.current.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const dropdownWidth = 224; // w-48 + padding (192px + 32px)
      const dropdownHeight = 200; // Approximate height based on content
      const margin = 16; // Safe margin from screen edges
      
      // Default position: below the button, centered
      let left = buttonRect.left + (buttonRect.width / 2) - (dropdownWidth / 2);
      let top = buttonRect.bottom + 8; // 8px gap below button
      
      // Check if dropdown goes off the right edge of screen
      if (left + dropdownWidth > windowWidth - margin) {
        // Align dropdown to the right edge of the button instead
        left = buttonRect.right - dropdownWidth;
      }
      
      // If it still goes off the left edge, clamp to margin
      if (left < margin) {
        left = margin;
      }
      
      // Check if dropdown goes off the bottom of screen
      if (top + dropdownHeight > windowHeight - margin) {
        // Position above the button instead
        top = buttonRect.top - dropdownHeight - 8;
      }
      
      // If it goes off the top, clamp to margin
      if (top < margin) {
        top = margin;
      }
      
      setColorPickerPosition({ top, left });
    }
  };

  const insertEmoji = (emoji) => {
    if (editor) {
      editor.chain().focus().insertContent(emoji).run()
      setShowEmojiPicker(false)
    }
  }

  const changeFont = (fontFamily, fontName) => {
    if (editor) {
      editor.chain().focus().setFontFamily(fontFamily).run()
      setCurrentFontFamily(fontName)
      setShowFontSelector(false)
      setFont(fontName); // Notify parent of font change
      updateCollection()
    }
  }

  const changeFontSize = (size) => {
    if (editor) {
      editor.chain().focus().setMark('textStyle', { fontSize: size }).run();
      setCurrentFontSize(size);
      setShowFontSizeSelector(false);
    }
  }

  const changeTextColor = (color) => {
    if (editor) {
      editor.chain().focus().setColor(color).run();
      setCurrentTextColor(color);
    }
  }

  const insertLink = () => {
    // Open modal for link input
    setLinkText(editor.state.selection.empty ? '' : editor.state.doc.textBetween(editor.state.selection.from, editor.state.selection.to, ' '));
    setLinkHref('');
    setShowLinkModal(true);
  };

  const handleLinkInsert = (e) => {
    e.preventDefault();
    if (linkHref && editor) {
      // If no text selected, insert linkText as new text, else wrap selection
      if (editor.state.selection.empty && linkText) {
        editor.chain().focus().insertContent(`<a href=\"${linkHref}\" target=\"_blank\">${linkText}</a> `).run();
      } else {
        editor.chain().focus().extendMarkRange('link').setLink({ href: linkHref, target: '_blank' }).run();
      }
    }
    setShowLinkModal(false);
    setLinkText('');
    setLinkHref('');
  };

  if (!editor) {
    return null;
  }

  return (
    <div className="w-full border border-gray-300 rounded-lg shadow-sm relative">
      <style jsx global>{`
        a {
          color: #2563eb !important;
          text-decoration: underline !important;
        }
        .ProseMirror {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          word-break: break-word !important;
          white-space: normal !important;
          max-width: 100% !important;
          hyphens: auto !important;
          color: #000000 !important;
        }
        .ProseMirror * {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          word-break: break-word !important;
          color: #000000 !important;
        }
        .ProseMirror ul {
          list-style-type: disc;
          margin-left: 1rem;
          padding-left: 1rem;
        }
        .ProseMirror ol {
          list-style-type: decimal;
          margin-left: 1rem;
          padding-left: 1rem;
        }
        .ProseMirror li {
          margin: 0.25rem 0;
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
        }
        .ProseMirror p {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          word-break: break-word !important;
          white-space: normal !important;
        }
        .my-bullet-list {
          list-style-type: disc !important;
          margin-left: 1rem !important;
          padding-left: 1rem !important;
        }
        .my-ordered-list {
          list-style-type: decimal !important;
          margin-left: 1rem !important;
          padding-left: 1rem !important;
        }
        
        /* Font family styles */
        .font-montserrat {
          font-family: 'Montserrat', sans-serif !important;
        }
        .font-roboto {
          font-family: 'Roboto', sans-serif !important;
        }
        .font-opensans {
          font-family: 'Open Sans', sans-serif !important;
        }
        .font-lato {
          font-family: 'Lato', sans-serif !important;
        }
        .font-poppins {
          font-family: 'Poppins', sans-serif !important;
        }

        /* TipTap Editor Custom Styles */
        .tiptap-editor {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          word-break: break-word !important;
          white-space: normal !important;
          max-width: 100% !important;
          hyphens: auto !important;
          color: #000000 !important;
        }
        .tiptap-editor * {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          word-break: break-word !important;
          color: #000000 !important;
        }
        .tiptap-editor ul {
          list-style-type: disc;
          margin-left: 1rem;
          padding-left: 1rem;
        }
        .tiptap-editor ol {
          list-style-type: decimal;
          margin-left: 1rem;
          padding-left: 1rem;
        }
        .tiptap-editor li {
          margin: 0.25rem 0;
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
        }
        .tiptap-editor p {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          word-break: break-word !important;
          white-space: normal !important;
        }
      `}</style>
      {/* Toolbar */}
      <div className="border-b border-gray-300 p-2 bg-gray-50 rounded-t-lg relative">
        <div className="flex flex-wrap gap-1 items-center">
          {/* [Bold, Italic, Underline] */}
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('bold') ? 'bg-gray-300' : ''}`}
            title="Bold"
          >
            <svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.66667 7.00014H5.41667M1.66667 7.00014V1.16681H5.41667C7.0275 1.16681 8.33334 2.47265 8.33334 4.08348C8.33334 5.69431 7.0275 7.00014 5.41667 7.00014M1.66667 7.00014V12.8335H6.25001C7.86084 12.8335 9.16667 11.5276 9.16667 9.91681C9.16667 8.30598 7.86084 7.00014 6.25001 7.00014H5.41667" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

          </button>

          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('italic') ? 'bg-gray-300' : ''}`}
            title="Italic"
          >
            <svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.66667 12.8335H3.33334M3.33334 12.8335H5.00001M3.33334 12.8335L6.66667 1.16681M5.00001 1.16681H6.66667M6.66667 1.16681H8.33334" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('underline') ? 'bg-gray-300' : ''}`}
            title="Underline"
          >
            <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 12.8335H11M2.66667 1.16681V6.16681C2.66667 8.00776 4.15905 9.50014 6 9.50014C7.84095 9.50014 9.33333 8.00776 9.33333 6.16681V1.16681" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <div className="w-px h-6 bg-gray-200 mx-2"></div>


          {/* Font Family Selector */}
          <div className="relative">
            <button
              onClick={() => setShowFontSelector(!showFontSelector)}
              className="py-2 px-3 rounded-lg bg-gray-200 hover:bg-gray-400 flex items-center gap-1 justify-between w-auto"
              title="Font Family"
            >
              <span
                className="text-sm"
                style={{
                  fontFamily: fontFamilies.find(f => f.name === currentFontFamily)?.value,
                  fontWeight: "500"
                }}
              >
                {currentFontFamily}
              </span>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {showFontSelector && (
              <div className="absolute top-10 left-0 z-50 bg-white border border-gray-300 rounded-lg shadow-lg p-2 min-w-[160px] max-h-[300px] overflow-y-auto">
                {fontFamilies.map((font) => (
                  <button
                    key={font.value}
                    onClick={() => changeFont(font.value, font.name)}
                    className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                    style={{
                      fontFamily: font.value,
                      fontWeight: "500"
                    }}
                  >
                    {font.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Font Size Selector */}
          <div className="relative">
            <button
              onClick={() => setShowFontSizeSelector(!showFontSizeSelector)}
              className="py-2 px-4 rounded-lg bg-gray-200 hover:bg-gray-400 flex items-center gap-1"
              title="Font Size"
            >
              <span className="text-sm" style={{ color: '#71717A' }}>{fontSizes.find(f => f.value === currentFontSize)?.label || 'Size'}</span>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {showFontSizeSelector && (
              <div className="absolute top-10 left-0 z-50 bg-white border border-gray-300 rounded-lg shadow-lg p-2 min-w-[120px]">
                {fontSizes.map((size) => (
                  <button
                    key={size.value}
                    onClick={() => changeFontSize(size.value)}
                    className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                    style={{color: '#71717A' }}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="w-px h-6 bg-gray-200 mx-2"></div>

          {/* Text Color Selection */}
          <div className="relative">
            <button
              ref={colorButtonRef}
              onClick={() => {
                if (!showColorPicker) {
                  // Small delay to ensure DOM is updated
                  setTimeout(() => {
                    calculateColorPickerPosition();
                    setShowColorPicker(true);
                  }, 10);
                } else {
                  setShowColorPicker(false);
                }
              }}
              className="p-2 rounded hover:bg-gray-400 bg-gray-200 flex items-center gap-1"
              title="Text Color"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.49984 9.50008V3.66675C4.49984 3.00371 4.76323 2.36782 5.23207 1.89898C5.70091 1.43014 6.3368 1.16675 6.99984 1.16675C7.66288 1.16675 8.29876 1.43014 8.7676 1.89898C9.23645 2.36782 9.49984 3.00371 9.49984 3.66675V9.50008M4.49984 6.16675H9.49984M1.1665 12.8334H12.8332" stroke={currentTextColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {showColorPicker && (
              <div 
                className="fixed z-50 w-fit bg-white border border-gray-300 rounded-lg shadow-lg p-3"
                style={{
                  top: `${colorPickerPosition.top}px`,
                  left: `${colorPickerPosition.left}px`
                }}
              >
                <div className="grid grid-cols-5 gap-2 w-48">
                  {textColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => changeTextColor(color)}
                      className="w-8 h-8 rounded border border-gray-300 hover:scale-110 transition-transform"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-start gap-4" onClick={e => e.stopPropagation()}>
                  <span className="text-xs text-gray-600">Custom</span>
                  <ColorPickerButton
                    color={currentTextColor}
                    onChange={changeTextColor}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="w-px h-6 bg-gray-200 mx-2"></div>

          {/* Text Alignments */}
          <button
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive({ textAlign: 'left' }) ? 'bg-gray-300' : ''}`}
            title="Align Left"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.33331 11.0001H9.66665M1.33331 7.66679H14.6666M1.33331 4.33346H9.66665M1.33331 1.00012H14.6666" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <button
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive({ textAlign: 'center' }) ? 'bg-gray-300' : ''}`}
            title="Align Center"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.1666 11.0001H3.83331M14.6666 7.66679H1.33331M12.1666 4.33346H3.83331M14.6666 1.00012H1.33331" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <button
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive({ textAlign: 'right' }) ? 'bg-gray-300' : ''}`}
            title="Align Right"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.6666 11.0001H6.33331M14.6666 7.66679H1.33331M14.6666 4.33346H6.33331M14.6666 1.00012H1.33331" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <button
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive({ textAlign: 'justify' }) ? 'bg-gray-300' : ''}`}
            title="Justify"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.6666 11.0001H1.33331M14.6666 7.66679H1.33331M14.6666 4.33346H1.33331M14.6666 1.00012H1.33331" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

          </button>

          <div className="w-px h-6 bg-gray-200 mx-2"></div>

          {/* Hyperlink */}
          <button
            onClick={insertLink}
            className="p-2 rounded hover:bg-gray-200"
            title="Insert Link"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.64317 10.3574L10.3572 5.64337M3.87571 7.41095L2.6972 8.58946C1.39546 9.89121 1.39508 12.0019 2.69682 13.3037C3.99857 14.6054 6.10975 14.605 7.4115 13.3033L8.58875 12.1249M7.41074 3.8751L8.58926 2.69659C9.891 1.39484 12.0013 1.39508 13.303 2.69682C14.6048 3.99857 14.6047 6.10914 13.303 7.41089L12.1251 8.58936" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          {/* Table Controls */}
          <div className="relative">
            <button
              onClick={() => setShowTableMenu(prev => !prev)}
              className="p-2 rounded hover:bg-gray-200 flex items-center gap-1"
              title="Table"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className='text'>
                <path d="M1.33331 10.5001V12.0003C1.33331 12.9337 1.33331 13.4002 1.51497 13.7567C1.67476 14.0703 1.92954 14.3255 2.24314 14.4853C2.59931 14.6668 3.06581 14.6668 3.9974 14.6668H7.99998M1.33331 10.5001V5.5001M1.33331 10.5001H7.99998M1.33331 5.5001V4.00026C1.33331 3.06684 1.33331 2.59979 1.51497 2.24327C1.67476 1.92966 1.92954 1.67488 2.24314 1.51509C2.59966 1.33344 3.06672 1.33344 4.00014 1.33344H7.99998M1.33331 5.5001H7.99998M7.99998 1.33344H12.0001C12.9336 1.33344 13.4 1.33344 13.7565 1.51509C14.0702 1.67488 14.3254 1.92966 14.4852 2.24327C14.6666 2.59944 14.6666 3.06593 14.6666 3.99753V5.5001M7.99998 1.33344V5.5001M7.99998 5.5001V10.5001M7.99998 5.5001H14.6666M7.99998 10.5001V14.6668M7.99998 10.5001H14.6666M7.99998 14.6668H12.003C12.9346 14.6668 13.4004 14.6668 13.7565 14.4853C14.0702 14.3255 14.3254 14.0703 14.4852 13.7567C14.6666 13.4005 14.6666 12.9347 14.6666 12.0031V10.5001M14.6666 10.5001V5.5001" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

            </button>
            {showTableMenu && (
              <div className="absolute top-10 left-0 z-50 bg-white border border-gray-300 rounded-lg shadow-lg p-2 min-w-[160px] flex flex-col gap-1">
                <button
                  className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                  onClick={() => {
                    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
                    setShowTableMenu(false);
                  }}
                >
                  Insert Table (3x3)
                </button>
                <button
                  className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                  onClick={() => {
                    editor.chain().focus().addColumnBefore().run();
                    setShowTableMenu(false);
                  }}
                >
                  Add Column Before
                </button>
                <button
                  className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                  onClick={() => {
                    editor.chain().focus().addColumnAfter().run();
                    setShowTableMenu(false);
                  }}
                >
                  Add Column After
                </button>
                <button
                  className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                  onClick={() => {
                    editor.chain().focus().addRowBefore().run();
                    setShowTableMenu(false);
                  }}
                >
                  Add Row Before
                </button>
                <button
                  className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                  onClick={() => {
                    editor.chain().focus().addRowAfter().run();
                    setShowTableMenu(false);
                  }}
                >
                  Add Row After
                </button>
                <button
                  className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                  onClick={() => {
                    editor.chain().focus().deleteColumn().run();
                    setShowTableMenu(false);
                  }}
                >
                  Delete Column
                </button>
                <button
                  className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                  onClick={() => {
                    editor.chain().focus().deleteRow().run();
                    setShowTableMenu(false);
                  }}
                >
                  Delete Row
                </button>
                <button
                  className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm"
                  onClick={() => {
                    editor.chain().focus().deleteTable().run();
                    setShowTableMenu(false);
                  }}
                >
                  Delete Table
                </button>
              </div>
            )}
          </div>
          {/* Link Insert Modal */}
          {showLinkModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <form onSubmit={handleLinkInsert} className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs flex flex-col gap-3 border border-gray-200">
                <h3 className="text-lg font-semibold mb-2 p-0">Insert Link</h3>
                <label className="text-sm font-medium">Link Text</label>
                <input
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  type="text"
                  value={linkText}
                  onChange={e => setLinkText(e.target.value)}
                  placeholder="Text to display"
                  required
                />
                <label className="text-sm font-medium">URL</label>
                <input
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  type="url"
                  value={linkHref}
                  onChange={e => setLinkHref(e.target.value)}
                  placeholder="https://example.com"
                  required
                />
                <div className="flex gap-2 mt-4">
                  <button type="submit" className="flex-1 bg-blue-600 text-white rounded px-4 py-2 font-semibold hover:bg-blue-700 transition">Insert</button>
                  <button type="button" className="flex-1 bg-gray-200 text-gray-700 rounded px-4 py-2 font-semibold hover:bg-gray-300 transition" onClick={() => setShowLinkModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="w-px h-6 bg-gray-200 mx-2"></div>

          {/* Two Bullet Styles */}
          <button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('bulletList') ? 'bg-gray-300' : ''}`}
            title="Bullet List"
          >
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.50002 9.16677H12.8334M4.50002 5.0001H12.8334M4.50002 0.833435H12.8334M1.16831 9.16677V9.16843L1.16669 9.1684V9.16677H1.16831ZM1.16831 5.0001V5.00177L1.16669 5.00173V5.0001H1.16831ZM1.16831 0.833435V0.835102L1.16669 0.835063V0.833435H1.16831Z" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <button
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('orderedList') ? 'bg-gray-300' : ''}`}
            title="Numbered List"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.33331 12.1668H14.6666M1.33331 11.0712V10.9168C1.33331 10.2264 1.89296 9.66677 2.58331 9.66677H2.6171C3.28879 9.66677 3.83349 10.2113 3.83349 10.883C3.83349 11.1754 3.73848 11.46 3.56304 11.6939L1.33331 14.6669L3.83331 14.6668M6.33331 8.0001H14.6666M6.33331 3.83343H14.6666M1.33331 2.16677L2.99998 1.33344V6.33343" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

          </button>

          <div className="w-px h-6 bg-gray-200 mx-2"></div>

          {/* Emoji Picker */}
          <div className="">
            <button
              ref={emojiButtonRef}
              onClick={() => {
                if (!showEmojiPicker) {
                  // Small delay to ensure DOM is updated
                  setTimeout(() => {
                    calculateEmojiPickerPosition();
                    setShowEmojiPicker(true);
                  }, 10);
                } else {
                  setShowEmojiPicker(false);
                }
              }}
              className="p-2 rounded hover:bg-gray-200"
              title="Emoji"
            >
              😀
            </button>

            {showEmojiPicker && (
              <div 
                className="fixed z-50 bg-white border border-gray-300 rounded-lg shadow-lg p-3 w-80 max-h-64 overflow-y-auto"
                style={{
                  top: `${emojiPickerPosition.top}px`,
                  left: `${emojiPickerPosition.left}px`
                }}
              >
                <div className="space-y-3">
                  {Object.entries(emojiCategories).map(([category, emojis]) => (
                    <div key={category}>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 capitalize p-0">{category}</h4>
                      <div className="grid grid-cols-8 gap-1">
                        {emojis.map((emoji, index) => (
                          <button
                            key={index}
                            onClick={() => insertEmoji(emoji)}
                            className="p-1 rounded hover:bg-gray-100 text-lg"
                            title={emoji}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="w-px h-6 bg-gray-200 mx-2"></div>

          {/* Undo/Redo */}
          <button
            onClick={() => editor.chain().focus().undo().run()}
            className="p-2 rounded hover:bg-gray-200"
            title="Undo"
            disabled={!editor.can().undo()}
          >
            ↶
          </button>

          <button
            onClick={() => editor.chain().focus().redo().run()}
            className="p-2 rounded hover:bg-gray-200"
            title="Redo"
            disabled={!editor.can().redo()}
          >
            ↷
          </button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="relative">
        <EditorContent
          editor={editor}
          className="tiptap-editor w-full max-w-none min-h-[120px]"
          style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}
        />
        {(showEmojiPicker || showColorPicker || showFontSelector || showFontSizeSelector) && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setShowEmojiPicker(false)
              setShowColorPicker(false)
              setShowFontSelector(false)
              setShowFontSizeSelector(false)
            }}
          />
        )}
        {showTableMenu && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowTableMenu(false)}
          />
        )}
      </div>
    </div>
  )
}

export default TiptapEditor
