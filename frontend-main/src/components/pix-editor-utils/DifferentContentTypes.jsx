import { useState } from 'react';
import { X, Image, Edit3 } from 'lucide-react';

const DifferentContentTypes = ({ collection, index, onUpdate, fileInputRefs }) => {
  const [editingCollectionTitle, setEditingCollectionTitle] = useState(null);
  const [editingCollectionSubtitle, setEditingCollectionSubtitle] = useState(null);
  const [editingCollectionLink, setEditingCollectionLink] = useState(null);

  const handleImageUpload = (index, event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      onUpdate(index, 'image', imageUrl);
    }
  };

  const handleAudioUpload = (index, event) => {
    const file = event.target.files[0];
    if (file) {
      const audioUrl = URL.createObjectURL(file);
      onUpdate(index, 'audioFile', audioUrl);
    }
  };

  const handleAlbumImagesUpload = (index, event) => {
    const files = Array.from(event.target.files);
    if (files.length) {
      const imageUrls = files.map(file => URL.createObjectURL(file));
      const currentImages = collection.props.images || [];
      onUpdate(index, 'images', [...currentImages, ...imageUrls]);
    }
  };

  switch (collection.type) {
    case 'link':
      return (
        <div className="px-4 pb-3">
          <div className="flex-1">
            <div className="flex items-center w-full">
              <input
                type="text"
                value={collection.props.title}
                readOnly={editingCollectionTitle !== index}
                onChange={(e) => onUpdate(index, 'title', e.target.value)}
                className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionTitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionTitle(index)}
              />
            </div>
            <div className="flex items-center w-full text-sm text-gray-500">
              <input
                type="text"
                value={collection.props.caption}
                readOnly={editingCollectionSubtitle !== index}
                onChange={(e) => onUpdate(index, 'caption', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionSubtitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionSubtitle(index)}
              />
            </div>
            <div className="flex items-center text-sm text-gray-500 w-full">
              <input
                type="text"
                value={collection.props.link}
                readOnly={editingCollectionLink !== index}
                onChange={(e) => onUpdate(index, 'link', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionLink === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionLink(index)}
              />
            </div>
            {collection.props.image ? (
              <div className="relative w-24 h-24 mt-3">
                <img src={collection.props.image} alt="Thumbnail" className="w-full h-full object-cover rounded-lg" />
                <button
                  onClick={() => onUpdate(index, 'image', null)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mt-3">
                <label htmlFor={`image-upload-${index}`} className="cursor-pointer">
                  <Image size={24} className="text-gray-400" />
                  <input
                    id={`image-upload-${index}`}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(index, e)}
                    ref={(el) => (fileInputRefs.current[index] = el)}
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      );
    case 'video':
      return (
        <div className="px-4 pb-3">
          <div className="flex-1">
            <div className="flex items-center w-full">
              <input
                type="text"
                value={collection.props.videoTitle}
                readOnly={editingCollectionTitle !== index}
                onChange={(e) => onUpdate(index, 'videoTitle', e.target.value)}
                className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionTitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionTitle(index)}
              />
            </div>
            <div className="flex items-center w-full text-sm text-gray-500">
              <input
                type="text"
                value={collection.props.caption}
                readOnly={editingCollectionSubtitle !== index}
                onChange={(e) => onUpdate(index, 'caption', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionSubtitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionSubtitle(index)}
              />
            </div>
            <div className="flex items-center text-sm text-gray-500 w-full">
              <input
                type="text"
                value={collection.props.videoLink}
                readOnly={editingCollectionLink !== index}
                onChange={(e) => onUpdate(index, 'videoLink', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionLink === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionLink(index)}
              />
            </div>
          </div>
        </div>
      );
    case 'image':
      return (
        <div className="px-4 pb-3">
          <div className="flex-1">
            <div className="flex items-center w-full">
              <input
                type="text"
                value={collection.props.imageTitle}
                readOnly={editingCollectionTitle !== index}
                onChange={(e) => onUpdate(index, 'imageTitle', e.target.value)}
                className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionTitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionTitle(index)}
              />
            </div>
            <div className="flex items-center w-full text-sm text-gray-500">
              <input
                type="text"
                value={collection.props.caption}
                readOnly={editingCollectionSubtitle !== index}
                onChange={(e) => onUpdate(index, 'caption', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionSubtitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionSubtitle(index)}
              />
            </div>
            {collection.props.image ? (
              <div className="relative w-24 h-24 mt-3">
                <img src={collection.props.image} alt="Thumbnail" className="w-full h-full object-cover rounded-lg" />
                <button
                  onClick={() => onUpdate(index, 'image', null)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mt-3">
                <label htmlFor={`image-upload-${index}`} className="cursor-pointer">
                  <Image size={24} className="text-gray-400" />
                  <input
                    id={`image-upload-${index}`}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(index, e)}
                    ref={(el) => (fileInputRefs.current[index] = el)}
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      );
    case 'music':
      return (
        <div className="px-4 pb-3">
          <div className="flex-1">
            <div className="flex items-center w-full">
              <input
                type="text"
                value={collection.props.audioTitle}
                readOnly={editingCollectionTitle !== index}
                onChange={(e) => onUpdate(index, 'audioTitle', e.target.value)}
                className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionTitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionTitle(index)}
              />
            </div>
            <div className="mt-3">
              {collection.props.audioFile ? (
                <div className="flex items-center gap-2">
                  <audio controls className="w-full">
                    <source src={collection.props.audioFile} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                  <button
                    onClick={() => onUpdate(index, 'audioFile', null)}
                    className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="w-full bg-gray-100 rounded-lg p-3 flex items-center justify-center">
                  <label htmlFor={`audio-upload-${index}`} className="cursor-pointer text-gray-400">
                    Upload MP3
                    <input
                      id={`audio-upload-${index}`}
                      type="file"
                      accept="audio/mpeg,audio/mp3"
                      className="hidden"
                      onChange={(e) => handleAudioUpload(index, e)}
                      ref={(el) => (fileInputRefs.current[`audio-${index}`] = el)}
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    case 'space':
      return (
        <div className="px-4 pb-3">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {['thin', 'thick', 'dash', 'none'].map(lineType => (
                <button
                  key={lineType}
                  onClick={() => onUpdate(index, 'lineType', lineType)}
                  className={`px-3 py-1 rounded-full text-sm ${
                    collection.props.lineType === lineType ? 'bg-blue-500 text-white' : 'bg-gray-200'
                  }`}
                >
                  {lineType.charAt(0).toUpperCase() + lineType.slice(1)} Line
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span>Thickness:</span>
              <select
                value={collection.props.lineThickness}
                onChange={(e) => onUpdate(index, 'lineThickness', parseInt(e.target.value))}
                className="px-3 py-1.5 border border-gray-300 rounded text-sm bg-white cursor-pointer w-24 h-8 text-gray-700"
              >
                {[8, 16, 32, 64].map(value => (
                  <option key={value} value={value}>{value}px</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      );
    case 'feed':
      return (
        <div className="px-4 pb-3">
          <div className="flex-1">
            <div className="flex items-center text-sm text-gray-500 w-full">
              <input
                type="text"
                value={collection.props.feedLink}
                readOnly={editingCollectionLink !== index}
                onChange={(e) => onUpdate(index, 'feedLink', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionLink === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
                placeholder="Enter audio URL"
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionLink(index)}
              />
            </div>
          </div>
        </div>
      );
    case 'sawall':
      return (
        <div className="px-2 sm:px-4 pb-3">
          <div className="flex flex-col gap-2 mb-1">
            <div className="flex items-center">
              <input
                type="text"
                value={collection.props.description}
                readOnly={editingCollectionSubtitle !== index}
                onChange={(e) => onUpdate(index, 'description', e.target.value)}
                className={`text-base sm:text-xl font-semibold text-gray-800 bg-transparent border-none focus:outline-none truncate w-full min-w-[60px] max-w-full ${
                  editingCollectionSubtitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer no-drag"
                onClick={() => setEditingCollectionSubtitle(index)}
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center px-2 sm:px-4 py-2 border-t border-b border-gray-100 bg-gray-50 gap-2 sm:gap-3">
            <div className="flex items-center gap-1 mr-2 sm:mr-3">
              <button className="no-drag w-8 h-8 rounded flex items-center justify-center transition-all hover:bg-gray-100 text-gray-600">
                <svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.66699 6.99935H5.41699M1.66699 6.99935V1.16602H5.41699C7.02782 1.16602 8.33366 2.47185 8.33366 4.08268C8.33366 5.69351 7.02782 6.99935 5.41699 6.99935M1.66699 6.99935V12.8327H6.25033C7.86116 12.8327 9.16699 11.5268 9.16699 9.91602C9.16699 8.30518 7.86116 6.99935 6.25033 6.99935H5.41699" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="no-drag w-8 h-8 rounded flex items-center justify-center transition-all hover:bg-gray-100 text-gray-600">
                <svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.66699 12.8327H3.33366M3.33366 12.8327H5.00033M3.33366 12.8327L6.66699 1.16602M5.00033 1.16602H6.66699M6.66699 1.16602H8.33366" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="no-drag w-8 h-8 rounded flex items-center justify-center transition-all hover:bg-gray-100 text-gray-600">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 12.8327H11M2.66667 1.16602V6.16602C2.66667 8.00696 4.15905 9.49935 6 9.49935C7.84095 9.49935 9.33333 6.16602V1.16602" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div className="relative mr-2 sm:mr-3">
              <select
                value={collection.props.font}
                onChange={(e) => onUpdate(index, 'font', e.target.value)}
                className="no-drag px-2 sm:px-3 py-1.5 border border-gray-300 rounded text-sm bg-white cursor-pointer min-w-24 sm:min-w-32 h-8 text-gray-700"
              >
                <option value="Montserrat">Montserrat</option>
                <option value="Arial">Arial</option>
                <option value="Helvetica">Helvetica</option>
                <option value="Georgia">Georgia</option>
              </select>
            </div>
          </div>
          <div className="px-2 sm:px-4 py-3">
            <textarea
              placeholder="Content inpute"
              className="no-drag w-full border border-gray-200 rounded-xl p-3 text-base resize-none outline-none focus:border-gray-300 focus:ring-0 placeholder-gray-500"
              value={collection.props.content || ''}
              onChange={(e) => onUpdate(index, 'content', e.target.value)}
              style={{
                fontFamily: collection.props.font,
                lineHeight: '1.5',
                minHeight: '32px',
                borderRadius: '12px',
                border: '1px solid #E4E4E7',
                color: collection.props.selectedColor,
              }}
            />
          </div>
        </div>
      );
    case 'pix-video':
      return (
        <div className="px-4 pb-3">
          <div className="flex-1">
            <div className="flex items-center w-full">
              <input
                type="text"
                value={collection.props.videoTitle}
                readOnly={editingCollectionTitle !== index}
                onChange={(e) => onUpdate(index, 'videoTitle', e.target.value)}
                className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionTitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionTitle(index)}
              />
            </div>
            <div className="flex items-center w-full text-sm text-gray-500">
              <input
                type="text"
                value={collection.props.caption}
                readOnly={editingCollectionSubtitle !== index}
                onChange={(e) => onUpdate(index, 'caption', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionSubtitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionSubtitle(index)}
              />
            </div>
            <div className="flex items-center text-sm text-gray-500 w-full">
              <input
                type="text"
                value={collection.props.videoLink}
                readOnly={editingCollectionLink !== index}
                onChange={(e) => onUpdate(index, 'videoLink', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionLink === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionLink(index)}
              />
            </div>
          </div>
        </div>
      );
    case 'pix-image':
      return (
        <div className="px-4 pb-3">
          <div className="flex-1">
            <div className="flex items-center w-full">
              <input
                type="text"
                value={collection.props.imageTitle}
                readOnly={editingCollectionTitle !== index}
                onChange={(e) => onUpdate(index, 'imageTitle', e.target.value)}
                className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionTitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionTitle(index)}
              />
            </div>
            <div className="flex items-center w-full text-sm text-gray-500">
              <input
                type="text"
                value={collection.props.caption}
                readOnly={editingCollectionSubtitle !== index}
                onChange={(e) => onUpdate(index, 'caption', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionSubtitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionSubtitle(index)}
              />
            </div>
            {collection.props.image ? (
              <div className="relative w-24 h-24 mt-3">
                <img src={collection.props.image} alt="Thumbnail" className="w-full h-full object-cover rounded-lg" />
                <button
                  onClick={() => onUpdate(index, 'image', null)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mt-3">
                <label htmlFor={`image-upload-${index}`} className="cursor-pointer">
                  <Image size={24} className="text-gray-400" />
                  <input
                    id={`image-upload-${index}`}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(index, e)}
                    ref={(el) => (fileInputRefs.current[index] = el)}
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      );
    case 'pix-album':
      return (
        <div className="px-4 pb-3">
          <div className="flex-1">
            <div className="flex items-center w-full">
              <input
                type="text"
                value={collection.props.albumTitle}
                readOnly={editingCollectionTitle !== index}
                onChange={(e) => onUpdate(index, 'albumTitle', e.target.value)}
                className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionTitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionTitle(index)}
              />
            </div>
            <div className="flex items-center w-full text-sm text-gray-500">
              <input
                type="text"
                value={collection.props.caption}
                readOnly={editingCollectionSubtitle !== index}
                onChange={(e) => onUpdate(index, 'caption', e.target.value)}
                className={`bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                  editingCollectionSubtitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
                }`}
              />
              <Edit3
                size={16}
                className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
                onClick={() => setEditingCollectionSubtitle(index)}
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {collection.props.images?.map((img, imgIdx) => (
                <div key={imgIdx} className="relative w-24 h-24">
                  <img src={img} alt={`Album image ${imgIdx}`} className="w-full h-full object-cover rounded-lg" />
                  <button
                    onClick={() => {
                      const newImages = collection.props.images.filter((_, i) => i !== imgIdx);
                      onUpdate(index, 'images', newImages);
                    }}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                <label htmlFor={`album-upload-${index}`} className="cursor-pointer">
                  <Image size={24} className="text-gray-400" />
                  <input
                    id={`album-upload-${index}`}
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleAlbumImagesUpload(index, e)}
                    ref={(el) => (fileInputRefs.current[`album-${index}`] = el)}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="px-4 pb-3">
          <div className="flex items-center w-full">
            <input
              type="text"
              value={collection.props.title}
              readOnly={editingCollectionTitle !== index}
              onChange={(e) => onUpdate(index, 'title', e.target.value)}
              className={`text-base font-semibold bg-transparent border-none focus:outline-none truncate w-auto min-w-[100px] max-w-[300px] ${
                editingCollectionTitle === index ? 'focus:ring-1 focus:ring-blue-500' : ''
              }`}
            />
            <Edit3
              size={16}
              className="ml-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-opacity"
              onClick={() => setEditingCollectionTitle(index)}
            />
          </div>
        </div>
      );
  }
};

export default DifferentContentTypes;