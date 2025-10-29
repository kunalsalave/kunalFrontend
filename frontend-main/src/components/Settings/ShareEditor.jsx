// Custom ColorPickerButton component
import React, { useState, useEffect, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Color from '@tiptap/extension-color'
import TextStyle from '@tiptap/extension-text-style'
import Link from '@tiptap/extension-link'
import BulletList from '@tiptap/extension-bullet-list'
import OrderedList from '@tiptap/extension-ordered-list'
import ListItem from '@tiptap/extension-list-item'
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button } from "@heroui/react";
import { ChevronDown } from 'lucide-react'

const ShareEditor = ({ content, onChange, font = 'Montserrat', textColor = '#000000', inConnect = false }) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showFontSelector, setShowFontSelector] = useState(false)
  const [showLinkModal, setShowLinkModal] = useState(false);
  // const [linkText, setLinkText] = useState('');
  const [linkHref, setLinkHref] = useState('');
  const [variableType, setVariableType] = useState('link');
  const [showTableMenu, setShowTableMenu] = useState(false);
  const [showFontSizeSelector, setShowFontSizeSelector] = useState(false);
  const [emojiPickerPosition, setEmojiPickerPosition] = useState({ top: 0, left: 0 });
  const emojiButtonRef = useRef(null);

  // Mock variable types (these will come from backend later)
  const variableTypes = [
    { id: 'link', label: 'Regular Link', placeholder: 'https://example.com' },
    { id: 'mobile', label: 'Mobile Number', placeholder: 'Enter mobile number' },
    { id: 'email', label: 'Email Address', placeholder: 'Enter email address' },
    { id: 'sa_link', label: 'SA Link', placeholder: 'Enter SA link' },
  ];

  const editor = useEditor({
    extensions: [
      StarterKit,
      Color.configure({ types: [TextStyle.name] }),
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
    ],
    content: content || '',
    editorProps: {
      attributes: {
        class: 'tiptap-editor focus:outline-none min-h-[200px] p-4',
        style: `font-family: '${font}', sans-serif; color: ${textColor}; word-wrap: break-word !important; overflow-wrap: break-word !important; word-break: break-word !important; white-space: normal !important; max-width: 100% !important; hyphens: auto !important;`,
      },
    },
    onUpdate: ({ editor }) => {
      if (onChange) {
        onChange(editor.getHTML());
      }
    }
  });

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

  useEffect(() => {
    const handleResize = () => {
      if (showEmojiPicker) {
        calculateEmojiPickerPosition();
      }
    };

    const handleScroll = () => {
      if (showEmojiPicker) {
        calculateEmojiPickerPosition();
      }
    };

    if (showEmojiPicker) {
      window.addEventListener('resize', handleResize);
      window.addEventListener('scroll', handleScroll, true);
      
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', handleScroll, true);
      };
    }
  }, [showEmojiPicker]);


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

  const insertEmoji = (emoji) => {
    if (editor) {
      editor.chain().focus().insertContent(emoji).run()
      setShowEmojiPicker(false)
    }
  }

  // const insertLink = () => {
  //   // Open modal for link input
  //   setLinkText(editor.state.selection.empty ? '' : editor.state.doc.textBetween(editor.state.selection.from, editor.state.selection.to, ' '));
  //   setLinkHref('');
  //   setShowLinkModal(true);
  // };

  const handleLinkInsert = (e) => {
    e.preventDefault();
    if (linkHref && editor) {
      // If no text selected, insert linkText as new text, else wrap selection
      if (editor.state.selection.empty) {
        editor.chain().focus().insertContent(`<a href="${linkHref}" target="_blank">${linkHref}</a>`).run();
      } else {
        editor.chain().focus().extendMarkRange('link').setLink({ href: linkHref, target: '_blank' }).run();
      }
    }
    setShowLinkModal(false);
    // setLinkText('');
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
        }
        .ProseMirror * {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          word-break: break-word !important;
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
        }
        .tiptap-editor * {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          word-break: break-word !important;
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
      <div className="border-b border-gray-300 p-2 bg-gray-50 rounded-t-lg">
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

          <div className="w-px h-6 bg-gray-200 mx-2"></div>

          {/* Link Button */}
          <div className="relative mr-1">
            <button
              onClick={() => setShowLinkModal(true)}
              className="p-2 rounded hover:bg-gray-200 flex items-center gap-2"
              title="Insert Link"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.64317 10.3574L10.3572 5.64337M3.87571 7.41095L2.6972 8.58946C1.39546 9.89121 1.39508 12.0019 2.69682 13.3037C3.99857 14.6054 6.10975 14.605 7.4115 13.3033L8.58875 12.1249M7.41074 3.8751L8.58926 2.69659C9.891 1.39484 12.0013 1.39508 13.303 2.69682C14.6048 3.99857 14.6047 6.10914 13.303 7.41089L12.1251 8.58936" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>

          {/* Link Insert Modal */}
          <Modal
            isOpen={showLinkModal}
            onClose={() => {
              setShowLinkModal(false);
              setLinkHref("");
            }}
            placement="center"
            backdrop="opaque"
          >
            <ModalContent>
              {(onClose) => (
                <form
                  onSubmit={(e) => {
                    handleLinkInsert(e);
                    onClose();
                  }}
                  className="flex flex-col gap-3"
                >
                  <ModalHeader className="text-lg font-semibold">Insert Link</ModalHeader>
                  <ModalBody>
                    <input
                      className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      type="url"
                      value={linkHref}
                      onChange={(e) => setLinkHref(e.target.value)}
                      placeholder="https://example.com"
                      required
                    />
                  </ModalBody>
                  <ModalFooter className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 bg-[#605BFF] text-white rounded px-4 py-2 font-semibold"
                    >
                      Insert
                    </button>
                    <button
                      type="button"
                      className="flex-1 bg-gray-200 text-gray-700 rounded px-4 py-2 font-semibold hover:bg-gray-300 transition"
                      onClick={() => {
                        setShowLinkModal(false);
                        setLinkHref("");
                        onClose();
                      }}
                    >
                      Cancel
                    </button>
                  </ModalFooter>
                </form>
              )}
            </ModalContent>
          </Modal>

          {/* Variables Dropdown */}
          <div className="relative">
            <Dropdown>
              <DropdownTrigger>
                <Button
                  disableRipple
                  variant="light"
                  className="p-2 border border-gray-300 rounded text-sm font-medium flex items-center gap-1 hover:bg-gray-200"
                >
                  Add Variable
                  <ChevronDown size={16} />
                </Button>
              </DropdownTrigger>
                <DropdownMenu
                  aria-label="Insert variable"
                  onAction={(key) => {
                    editor.chain().focus().insertContent(`{{${key}}}`).run();
                  }}
                >
                  {inConnect ? (
                    <>
                      <DropdownItem key="name">Name</DropdownItem>
                      <DropdownItem key="mobile">Mobile</DropdownItem>
                      <DropdownItem key="email">Email</DropdownItem>
                      <DropdownItem key="whatsapp_number">WhatsApp Number</DropdownItem>
                      <DropdownItem key="connect_link">Connect Link</DropdownItem>
                    </>
                  ) : (
                    <>
                      {/* <DropdownItem key="mobile">Mobile</DropdownItem> */}
                      <DropdownItem key="email">Email</DropdownItem>
                      <DropdownItem key="title">Title</DropdownItem>
                      <DropdownItem key="tagline">Tagline</DropdownItem>
                      <DropdownItem key="sa_link">SA Link</DropdownItem>
                    </>
                  )}
                </DropdownMenu>
            </Dropdown>
          </div>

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
          <div className="relative">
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
              <div className="fixed z-50 bg-white border border-gray-300 rounded-lg shadow-lg p-3 w-80 max-h-64 overflow-y-auto"
                style={{
                  top: `${emojiPickerPosition.top}px`,
                  left: `${emojiPickerPosition.left}px`
                }}
              >
                <div className="space-y-3">
                  {Object.entries(emojiCategories).map(([category, emojis]) => (
                    <div key={category}>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 capitalize">{category}</h4>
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
          className="tiptap-editor w-full max-w-none"
          style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}
        />
        {(showEmojiPicker) && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setShowEmojiPicker(false)
            }}
          />
        )}
      </div>
    </div>
  )
}

export default ShareEditor
