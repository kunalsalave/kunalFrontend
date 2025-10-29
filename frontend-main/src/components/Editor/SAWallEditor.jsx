import { useState, useRef, useEffect } from 'react';
import { Edit3, Shield, Calendar, Layout } from 'lucide-react';

const colorPalette = [
  ['#000000', '#404040', '#606060', '#808080', '#A0A0A0', '#C0C0C0', '#E0E0E0', '#F0F0F0', '#F8F8F8', '#FFFFFF'],
  ['#FF0000', '#FF4444', '#FF8800', '#FFFF00', '#00FF00', '#00FFFF', '#4488FF', '#0000FF', '#8844FF', '#FF00FF'],
  ['#FFE0E0', '#FFE0C0', '#FFF0C0', '#FFFFF0', '#E0FFE0', '#E0F8FF', '#E0E8FF', '#E0E0FF', '#F0E0FF', '#FFE0F0'],
  ['#CC8888', '#CC9988', '#CCAA88', '#CCCC88', '#88CC88', '#88CCCC', '#8899CC', '#8888CC', '#9988CC', '#CC88CC'],
  ['#AA4444', '#AA6644', '#AA8844', '#AAAA44', '#44AA44', '#44AAAA', '#4466AA', '#4444AA', '#6644AA', '#AA44AA'],
  ['#884444', '#886644', '#888844', '#888844', '#448844', '#448888', '#444488', '#444488', '#664488', '#884488'],
  ['#442222', '#443322', '#444422', '#444422', '#224422', '#224444', '#222244', '#222244', '#332244', '#442244'],
];

const customColors = [
  '#808080', '#A0A0A0', '#00AA44', '#CC8866', '#88CCFF', '#002244', '#004488', '#0066AA', '#0088CC',
];

const SAWallEditor = ({
  collection,
  index,
  updateCollection,
  setEditingCollectionSubtitle,
  editingCollectionSubtitle,
  deleteCollection,
  setOpenSecurityGroupIndex,
  openSecurityGroupIndex,
  setOpenCalendarIndex,
  openCalendarIndex,
  setOpenLayoutIndex,
  openLayoutIndex,
}) => {
  const [content, setContent] = useState(collection?.props?.content || '<p>Content input</p>');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const editorRef = useRef(null);
  const colorPickerRef = useRef(null);

  // Sync content with editor on mount or collection change
  useEffect(() => {
    if (editorRef.current && content) {
      editorRef.current.innerHTML = content;
    }
  }, [content]);

  // Handle clicks outside color picker
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (colorPickerRef.current && !colorPickerRef.current.contains(event.target)) {
        setShowColorPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Format text using execCommand or custom logic
  const formatText = (command, value = null) => {
    document.execCommand(command, false, value);
    updateContent();
  };

  // Apply text color
  const applyColor = (color) => {
    formatText('foreColor', color);
    setShowColorPicker(false);
  };

  // Apply header level
  const applyHeader = (level) => {
    formatText('formatBlock', level === 'p' ? 'p' : `h${level}`);
  };

  // Apply list
  const applyList = (type) => {
    formatText(type === 'ordered' ? 'insertOrderedList' : 'insertUnorderedList');
  };

  // Update content state and collection
  const updateContent = () => {
    const newContent = editorRef.current.innerHTML || '<p></p>';
    setContent(newContent);
    updateCollection(index, 'content', newContent);
  };

  // Toolbar button component
  const ToolbarButton = ({ onClick, children, isActive = false, title }) => (
    <button
      onClick={onClick}
      className={`no-drag w-8 h-8 flex items-center justify-center rounded transition-all ${
        isActive ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-600'
      }`}
      title={title}
    >
      {children}
    </button>
  );

  const CollectionHeader = () => (
    <div className="flex flex-col px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={collection?.selectedContent?.imagePath || '/default-icon.png'}
            alt={collection?.selectedContent?.name || 'Collection'}
            className="w-8 h-8 rounded-lg"
          />
          <span className="text-lg font-semibold text-gray-800">{collection?.selectedContent?.name || 'SA Wall'}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
          <button
            onClick={() => deleteCollection(index)}
            className="no-drag w-10 h-10 rounded-lg bg-gray-50 hover:bg-red-50 hover:text-red-600 flex items-center justify-center transition-all"
            aria-label="Delete Collection"
          >
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9.66536 7.33333V13.1667M6.33203 7.33333V13.1667M2.9987 4V13.8333C2.9987 14.7668 2.9987 15.2331 3.18035 15.5897C3.34014 15.9033 3.59493 16.1587 3.90853 16.3185C4.2647 16.5 4.73119 16.5 5.66279 16.5H10.3346C11.2662 16.5 11.732 16.5 12.0882 16.3185C12.4018 16.1587 12.6574 15.9033 12.8172 15.5897C12.9987 15.2335 12.9987 14.7675 12.9987 13.8359V4M2.9987 4H4.66536M2.9987 4H1.33203M4.66536 4H11.332M4.66536 4C4.66536 3.22343 4.66536 2.83534 4.79223 2.52905C4.96139 2.12067 5.28563 1.79602 5.69401 1.62687C6.0003 1.5 6.3888 1.5 7.16536 1.5H8.83203C9.6086 1.5 9.99688 1.5 10.3032 1.62687C10.7115 1.79602 11.0359 2.12067 11.2051 2.52905C11.3319 2.83534 11.332 3.22343 11.332 4M11.332 4H12.9987M12.9987 4H14.6654"
                stroke="#71717A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="flex flex-col items-center">
            <div
              className={`no-drag relative w-12 h-7 rounded-full cursor-pointer transition-all ${
                collection?.enabled ? '' : 'bg-gray-300'
              }`}
              style={{
                background: collection?.enabled ? 'var(--colors-base-primary, #605BFF)' : 'var(--colors-base-primary, #E4E4E7)',
              }}
              onClick={() => {
                updateCollection(index, 'enabled', !collection.enabled);
              }}
            >
              <div
                className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-all ${
                  collection?.enabled ? 'right-0.5' : 'left-0.5'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const CollectionFooter = () => (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
      <div className="flex gap-3">
        <button
          onClick={() => {
            setOpenSecurityGroupIndex(openSecurityGroupIndex === index ? null : index);
          }}
          className="text-gray-500 hover:text-gray-700 transition-all duration-300 transform hover:scale-110"
        >
          <Shield size={16} />
        </button>
        <button
          onClick={() => {
            setOpenCalendarIndex(openCalendarIndex === index ? null : index);
          }}
          className="text-gray-500 hover:text-gray-700 transition-all duration-300 transform hover:scale-110"
        >
          <Calendar size={16} />
        </button>
        <button
          onClick={() => {
            setOpenLayoutIndex(openLayoutIndex === index ? null : index);
          }}
          className="text-gray-500 hover:text-gray-700 transition-all duration-300 transform hover:scale-110"
        >
          <Layout size={16} />
        </button>
      </div>
      <div className="flex items-center gap-3">
        <svg
          width="14"
          height="9"
          viewBox="0 0 14 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-all duration-300 transform hover:scale-110"
        >
          <path
            d="M12.8332 1.5L6.99984 7.33333L1.1665 1.5"
            stroke="#71717A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );

  if (!collection) {
    return <div className="p-4 bg-red-100 text-red-600 rounded-lg">Error: Collection data is missing.</div>;
  }

  return (
    <div className="flex flex-col w-full rounded-lg border border-gray-200 bg-gray-100">
      <CollectionHeader />
      <div className="px-4 sm:px-6 py-3">
        <div className="flex items-center gap-2 mb-3">
          <input
            type="text"
            value={collection.props.description || ''}
            readOnly={editingCollectionSubtitle !== index}
            onChange={(e) => updateCollection(index, 'description', e.target.value)}
            className="flex items-center gap-3 text-lg sm:text-base font-semibold text-gray-700 bg-transparent border-none rounded-lg truncate w-full p-sm transition-all duration-200 focus:ring-blue-500 focus:ring-2 focus:ring-offset-1 focus:bg-white focus:shadow-sm placeholder-gray-400"
            placeholder="Enter description"
          />
          <Edit3
            className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer no-drag transition-all duration-200 hover:scale-110"
            onClick={() => setEditingCollectionSubtitle(index)}
          />
        </div>
      </div>
      <div className="px-6 py-4">
        <div className="toolbar flex flex-wrap gap-2 p-2 bg-gray-50 rounded-t-lg border border-gray-200 shadow-sm">
          <ToolbarButton onClick={() => formatText('bold')} title="Bold">
            <b>B</b>
          </ToolbarButton>
          <ToolbarButton onClick={() => formatText('italic')} title="Italic">
            <i>I</i>
          </ToolbarButton>
          <ToolbarButton onClick={() => formatText('underline')} title="Underline">
            <u>U</u>
          </ToolbarButton>
          <ToolbarButton onClick={() => formatText('justifyLeft')} title="Align Left">
            ←
          </ToolbarButton>
          <ToolbarButton onClick={() => formatText('justifyCenter')} title="Align Center">
            ↔
          </ToolbarButton>
          <ToolbarButton onClick={() => formatText('justifyRight')} title="Align Right">
            →
          </ToolbarButton>
          <ToolbarButton onClick={() => applyList('ordered')} title="Ordered List">
            1.
          </ToolbarButton>
          <ToolbarButton onClick={() => applyList('unordered')} title="Unordered List">
            •
          </ToolbarButton>
          <div className="relative" ref={colorPickerRef}>
            <ToolbarButton onClick={() => setShowColorPicker(!showColorPicker)} title="Text Color">
              <span style={{ color: '#000' }}>A</span>
            </ToolbarButton>
            {showColorPicker && (
              <div className="absolute z-20 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2">
                {colorPalette.map((colorRow, rowIndex) => (
                  <div key={rowIndex} className="flex gap-1 mb-1">
                    {colorRow.map((color) => (
                      <div
                        key={color}
                        className="w-6 h-6 rounded cursor-pointer hover:ring-2 hover:ring-blue-500"
                        style={{ backgroundColor: color }}
                        onClick={() => applyColor(color)}
                        title={color}
                      />
                    ))}
                  </div>
                ))}
                <div className="flex gap-1">
                  {customColors.map((color) => (
                    <div
                      key={color}
                      className="w-6 h-6 rounded cursor-pointer hover:ring-2 hover:ring-blue-500"
                      style={{ backgroundColor: color }}
                      onClick={() => applyColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          <select
            onChange={(e) => applyHeader(e.target.value)}
            className="no-drag h-8 px-2 rounded bg-gray-50 text-gray-600 hover:bg-gray-100"
            title="Header Level"
          >
            <option value="p">Paragraph</option>
            <option value="1">Header 1</option>
            <option value="2">Header 2</option>
            <option value="3">Header 3</option>
          </select>
          <ToolbarButton onClick={() => formatText('removeFormat')} title="Clear Formatting">
            <span>✗</span>
          </ToolbarButton>
        </div>
        <div
          ref={editorRef}
          contentEditable
          className="no-drag w-full min-h-[200px] bg-white rounded-b-lg border border-gray-200 shadow-sm p-4 text-base text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onInput={updateContent}
          onBlur={updateContent}
          dangerouslySetInnerHTML={{ __html: content }}
          placeholder="Enter your content here..."
        />
      </div>
      <CollectionFooter />
    </div>
  );
};

export default SAWallEditor;