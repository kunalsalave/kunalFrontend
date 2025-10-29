import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDesign } from '../../../contexts/DesignContext';
import ProBadge from '../../common/ProBadge';
import UpgradeToPro from '../../common/UpgradeToPro';
import ImageUpload from '../../common/ImageUpload';
import { pixAPI } from "../../../services/pix";
import showToast from "../../../utils/toast.js";
import { SocialIcons } from '../../common/SocialIcons.jsx';
import { editorApi } from '../../../services/editor';

const templateSocialIcons = ['linkedin', 'instagram', 'pinterest', 'dribble', 'youtube']

// ✅ Reverted to the original, static LayoutPreview component
const LayoutPreview = ({ type, isSelected, webpageTitle, webpageDescription, profile_url, designConfig }) => {

    const baseClasses = `
    relative min-w-[140px] max-w-[240px] h-[303px] xl:h-[353px] p-2 rounded-[20px] overflow-hidden
    ${isSelected ? 'border border-black' : 'border-transparent opacity-80'}
  `;

    const renderPreview = () => {
        switch (type) {
            case 'classic':
                return (
                    <div className="w-full h-full bg-black text-white relative overflow-hidden rounded-[20px]">
                        <div className="p-3 mt-1 flex flex-col items-center justify-center gap-3">
                            <div className=' w-full flex flex-col justify-center items-center gap-2'>
                                <div className='flex w-full flex-col items-center justify-center gap-1'>
                                    <div className='h-[40px] w-[40px] flex justify-center items-center'>
                                        <img
                                            src={profile_url}
                                            alt="classic header template design"
                                            className='w-full h-full rounded-full object-cover'
                                        />
                                    </div>
                                    <div className='w-full flex flex-col justify-center items-center gap-1'>
                                    <div className='w-full text-[9px]' style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', wordBreak: 'break-word' }}>
                                            {webpageTitle}
                                        </div>
                                        <div className='w-full text-[9px]' style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', wordBreak: 'break-word' }}>
                                            {webpageDescription}
                                        </div>
                                    </div>
                                </div>
                                <div className='flex flex-col items-center gap-3'>
                                    <div className='flex items-center justify-center gap-2'>
                                        {/* social icons */}
                                        {templateSocialIcons.map((icon) => (
                                            <SocialIcons type={icon} size={9} color={'white'} />
                                        ))}
                                    </div>
                                    <div className='flex items-center justify-center text-black text-[10px] gap-2'>
                                        <div className='bg-[#FFBB39] rounded-full p-1'>
                                            Home
                                        </div>
                                        <div className='text-white'>
                                            Pix
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col w-full gap-2'>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                            </div>
                        </div>
                    </div>
                );
            case 'compact':
                return (
                    <div className="w-full h-full bg-black text-white relative overflow-hidden rounded-[20px]">
                        <div className="p-3 mt-3 flex flex-col items-center justify-center gap-4">
                            <div className='flex flex-col justify-center items-center gap-4 w-full'>
                                <div className='flex items-center w-full gap-3'>
                                    <div className='h-[40px] w-[40px] flex justify-center items-center shrink-0'>
                                        <img
                                            src={profile_url}
                                            alt="compact header template design"
                                            className='w-full h-full rounded-full object-cover'
                                        />
                                    </div>
                                    <div className='flex flex-col justify-center items-start gap-2 flex-1 w-full'>
                                        <div className='w-full text-[9px]' style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', wordBreak: 'break-word' }}>
                                            {webpageTitle}
                                        </div>
                                        <div className='w-full text-[9px]' style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', wordBreak: 'break-word' }}>
                                            {webpageDescription}
                                        </div>
                                    </div>
                                </div>
                                <div className='flex items-center justify-start gap-2'>
                                    {/* social icons */}
                                    {templateSocialIcons.map((icon) => (
                                        <SocialIcons type={icon} size={9} color={'white'} />
                                    ))}
                                </div>
                                <div className='flex flex-col items-center gap-3'>
                                    <div className='flex items-center justify-center text-black text-[10px] gap-2'>
                                        <div className='bg-[#FFBB39] rounded-full p-1'>
                                            Home
                                        </div>
                                        <div className='text-white'>
                                            Pix
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col w-full gap-3'>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                            </div>
                        </div>
                    </div>
                );
            case 'banner':
                return (
                    <div className="w-full h-full bg-black text-white relative overflow-hidden rounded-[20px]">
                        <div className="w-full z-0 h-[71px] relative bg-cover bg-center" style={{ backgroundImage: `url(${designConfig.banner_mediaUrl})` }} />
                        <div className="relative p-3 z-10 -mt-8 flex flex-col items-center justify-center gap-3">
                                    <div className='flex flex-col justify-center items-center gap-1'>
                                        <div className='flex flex-col items-center justify-center gap-1'>
                                    <div className='h-[40px] w-[40px] flex justify-center items-center'>
                                        <img
                                            src={profile_url}
                                            alt="classic header template design"
                                            className='w-full h-full rounded-full object-cover'
                                        />
                                    </div>
                                    <div className='flex flex-col justify-center items-center gap-1'>
                                        <div className='text-[9px]' style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', wordBreak: 'break-word' }}>
                                            {webpageTitle}
                                        </div>
                                        <div className='text-[9px]' style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', wordBreak: 'break-word' }}>
                                            {webpageDescription}
                                        </div>
                                    </div>
                                </div>
                                <div className='flex flex-col items-center gap-2'>
                                    <div className='flex items-center justify-center gap-2'>
                                        {/* social icons */}
                                        {templateSocialIcons.map((icon) => (
                                            <SocialIcons type={icon} size={9} color={'white'} />
                                        ))}
                                    </div>
                                    <div className='flex items-center justify-center text-black text-[10px] gap-2'>
                                        <div className='bg-[#FFBB39] rounded-full p-1'>
                                            Home
                                        </div>
                                        <div className='text-white'>
                                            Pix
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col w-full gap-2'>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                                <div className='border border-white w-full h-[19px] rounded-md'></div>
                            </div>
                        </div>
                    </div>
                );
            case 'imaged':
                return (
                    <div className="w-full h-full bg-black text-white relative overflow-hidden rounded-[20px]">
                        {/* Profile background covering 80% */}
                        <div
                            className="absolute top-0 left-0 w-full h-[80%] bg-cover bg-center"
                            style={{ backgroundImage: `url(${profile_url})` }}
                        >
                            {/* Gradient overlay */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background: `linear-gradient(to top, black 10%, rgba(0,0,0,0.6) 40%, transparent 80%)`,
                                }}
                            />
                        </div>

                        {/* Foreground content */}
                        <div className="relative z-10 flex flex-col items-center justify-end h-full gap-3 p-3 mt-10">

                            {/* Title & Description */}
                            <div className="w-full flex flex-col justify-center items-center gap-1">
                                <div className="w-full text-[9px]">{webpageTitle}</div>
                                <div className="w-full text-[9px] text-gray-300">{webpageDescription}</div>
                            </div>

                            {/* Social Icons */}
                            <div className="flex items-center justify-center gap-2">
                                {templateSocialIcons.map((icon, idx) => (
                                    <SocialIcons key={idx} type={icon} size={9} color={'white'} />
                                ))}
                            </div>

                            {/* Buttons */}
                            <div className='flex items-center justify-center text-black text-[10px] gap-2'>
                                <div className='bg-[#FFBB39] rounded-full p-1'>
                                    Home
                                </div>
                                <div className='text-white'>
                                    Pix
                                </div>
                            </div>

                            {/* Bottom placeholders */}
                            <div className="flex flex-col w-full gap-2">
                                <div className="border border-white w-full h-[19px] rounded-md"></div>
                                <div className="border border-white w-full h-[19px] rounded-md"></div>
                                <div className="border border-white w-full h-[19px] rounded-md"></div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className={baseClasses}>
            {renderPreview()}
            {/* {isSelected && (
                <div className="absolute bottom-1 right-1">
                    <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                </div>
            )} */}
        </div>
    );
};

export default function HeaderTemplateSelector({ onLayoutChange, onIconStyleChange, webpageTitle, webpageDescription, profile_url }) {
    const userSettings = useSelector((state) => state.auth.userSettings);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [upgradeDescription, setUpgradeDescription] = useState("");
    const { designConfig, updateDesignConfig } = useDesign();
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [libraryImages, setLibraryImages] = useState([]);

    useEffect(() => {
        const fetchLibraryImages = async () => {
            try {
                const response = await pixAPI.getLibrary(designConfig.client_id);
                if (response.success && response.data) {
                    setLibraryImages(
                        response.data
                            .filter((item) => item.type === "image")
                            .map((item) => ({
                                id: item.libraryId,
                                src: item.url,
                            }))
                    );
                } else {
                    showToast({
                        title: "Error",
                        description: "Failed to fetch library images",
                        color: "danger",
                        shouldShowTimeoutProgress: true,
                        timeout: 3000,
                    });
                }
            } catch (err) {
                showToast({
                    title: "Error",
                    description: "Network error fetching library images",
                    color: "danger",
                    shouldShowTimeoutProgress: true,
                    timeout: 3000,
                });
            }
        };
        fetchLibraryImages();
    }, [designConfig?.client_id]);

    const handleBannerUploadClick = () => {
        setShowUploadModal(true);
    };

    const handleBannerImageUpdate = async (uploadedImage) => {
        if (uploadedImage && (uploadedImage.mediaUrl || uploadedImage.url || uploadedImage.imageUrl)) {
            const newImageUrl = uploadedImage.mediaUrl || uploadedImage.url || uploadedImage.imageUrl; // Fallback to imageUrl for URL uploads
            updateDesignConfig({
                header_design: {
                    ...designConfig.header_design,
                    banner_source_url: newImageUrl,
                },
                banner_library_id: uploadedImage.libraryId || null, // Updated to use libraryId from standardized response
                banner_mediaUrl: newImageUrl,
            });
            showToast({
                title: "Success",
                description: "Banner image updated!",
                color: "success",
                shouldShowTimeoutProgress: true,
                timeout: 3000,
            });
            setShowUploadModal(false);
        }
    };

    const handleLayoutChange = (newLayout) => {
        const isAllowed = userSettings?.header_layout?.[newLayout] || false;
        if (isAllowed) {
            const updates = { header_design: { ...designConfig.header_design, Layout: newLayout } };
            updateDesignConfig(updates);
            onLayoutChange?.(newLayout);
        } else {
            setUpgradeDescription("This header layout is a Pro feature. Please upgrade to unlock more styles.");
            setShowUpgradeModal(true);
        }
    };

    const handleIconStyleChange = (newIconStyle) => {
        const updates = { header_design: { ...designConfig.header_design, 'social-icon-style': newIconStyle } };
        updateDesignConfig(updates);
        onIconStyleChange?.(newIconStyle);
    };

    return (
        <div className="mx-4 mb-8 w-full">
            <div className="w-full text-2xl font-bold text-gray-900 mb-4 p-0">Header Design</div>
            <div className="px-6 bg-white rounded-[20px] shadow-sm border border-gray-200 text-center md:text-start">
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 p-0">Layout</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { key: 'classic', label: 'Classic' },
                            { key: 'compact', label: 'Compact' },
                            { key: 'banner', label: 'Banner' },
                            { key: 'imaged', label: 'Imaged' },
                        ].map(({ key, label }) => {
                            const isAllowed = userSettings?.header_layout?.[key] || false;
                            return (
                                <div key={key} className="text-center">
                                    {/* The main clickable container no longer has opacity */}
                                    <div
                                        className={`relative ${!isAllowed ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                                        onClick={() => handleLayoutChange(key)}
                                    >
                                        {/* ProBadge is a direct child and will NOT fade */}
                                        {!isAllowed && <div className="absolute top-2 right-2 z-10"><ProBadge /></div>}

                                        {/* ✅ This new inner div wraps the preview and gets the opacity class */}
                                        <div className={`flex justify-center items-center ${isAllowed ? '' : 'opacity-50'}`}>
                                            <LayoutPreview
                                                type={key}
                                                isSelected={designConfig.header_design?.Layout === key}
                                                designConfig={designConfig}
                                                webpageTitle={webpageTitle}
                                                webpageDescription={webpageDescription}
                                                profile_url={profile_url}
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-2">
                                        <span className={`text-sm font-medium ${designConfig.header_design?.Layout === key ? 'text-blue-600' : 'text-gray-900'}`}>
                                            {label}
                                        </span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {(designConfig.header_design?.Layout === 'banner') && (
                    <div className="mb-8">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Profile Banner</h2>
                        <div className="mb-3">
                            <p className="text-sm text-gray-600">
                                Upload a banner image that will appear at the top of your profile header
                            </p>
                        </div>
                        {(designConfig.banner_library_id !== null && designConfig.banner_mediaUrl) || designConfig.header_design?.banner_source_url ? (
                            <div className="w-full px-6 pb-5 flex justify-center items-center">
                                <div className={`w-full aspect-[3/1] flex flex-col items-center justify-center relative`}>
                                    <img
                                        src={(designConfig.banner_library_id !== null && designConfig.banner_mediaUrl) || designConfig.header_design?.banner_source_url}
                                        alt="Banner Preview"
                                        className="absolute inset-0 w-full h-full object-cover rounded-lg"
                                        onError={() => console.error('Failed to load image:', (designConfig.banner_library_id !== null && designConfig.banner_mediaUrl) || designConfig.header_design?.banner_source_url)}
                                    />
                                    <div className="absolute bottom-3 right-3 flex gap-2 md:gap-2">
                                        <button onClick={async () => {
                                            const response = await editorApi.removeImgformTarget("banner", designConfig.client_id);
                                            if (response.success) {
                                                updateDesignConfig({
                                                    header_design: { ...designConfig.header_design, banner_source_url: null },
                                                    banner_library_id: null,
                                                    banner_mediaUrl: null,
                                                });
                                                showToast({ title: 'Success', description: 'Banner image removed.', color: 'success' });
                                            } else {
                                                showToast({ title: 'Error', description: response.message || 'Failed to remove banner image.', color: 'danger' });
                                            }
                                        }} className="bg-red-500 hover:bg-red-600 text-white p-1.5 md:p-2 rounded-md md:rounded-lg" title="Remove image">
                                            <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                        </button>
                                        <button onClick={handleBannerUploadClick} className="bg-[#605BFF] text-white p-1.5 md:p-2 rounded-md md:rounded-lg flex items-center" title="Select new image">
                                            <svg className="w-4 h-4 md:w-5 md:h-4" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6.90748 3.8335H4.16683C3.23341 3.8335 2.76635 3.8335 2.40983 4.01515C2.09623 4.17494 1.84144 4.42972 1.68166 4.74333C1.5 5.09985 1.5 5.5669 1.5 6.50033V11.167C1.5 12.1004 1.5 12.5665 1.68166 12.923C1.84144 13.2366 2.09623 13.4922 2.40983 13.652C2.766 13.8335 3.23249 13.8335 4.16409 13.8335H13.8359C14.7675 13.8335 15.2333 13.8335 15.5895 13.652C15.9031 13.4922 16.1587 13.2366 16.3185 12.923C16.5 12.5668 16.5 12.101 16.5 11.1694V6.49759C16.5 5.56599 16.5 5.0995 16.3185 4.74333C16.1587 4.42972 15.9031 4.17494 15.5895 4.01515C15.233 3.8335 14.7669 3.8335 13.8335 3.8335H11.0924M6.90748 3.8335H6.95898M6.90748 3.8335C6.91792 3.8335 6.9289 3.8335 6.94047 3.8335L6.95898 3.8335M6.90748 3.8335C6.81905 3.83346 6.76949 3.833 6.73031 3.82861C6.24065 3.77379 5.90482 3.30773 6.00765 2.82586C6.01722 2.78102 6.03613 2.72428 6.07359 2.61193L6.0752 2.60717C6.11797 2.47885 6.13936 2.41469 6.16298 2.35807C6.40489 1.7784 6.95268 1.38419 7.5791 1.33801C7.64029 1.3335 7.70751 1.3335 7.84277 1.3335H10.1572C10.2924 1.3335 10.3602 1.3335 10.4214 1.33801C11.0478 1.38419 11.595 1.7784 11.8369 2.35807C11.8605 2.41469 11.882 2.47878 11.9248 2.6071C11.9633 2.72265 11.9826 2.78046 11.9923 2.82594C12.0951 3.3078 11.7598 3.77379 11.2702 3.82861C11.231 3.833 11.1809 3.83346 11.0924 3.8335M6.95898 3.8335H11.0408M11.0408 3.8335H11.0924M11.0408 3.8335L11.0593 3.8335C11.0709 3.8335 11.0819 3.8335 11.0924 3.8335M9 11.3335C7.61929 11.3335 6.5 10.2142 6.5 8.8335C6.5 7.45278 7.61929 6.3335 9 6.3335C10.3807 6.3335 11.5 7.45278 11.5 8.8335C11.5 10.2142 10.3807 11.3335 9 11.3335Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={handleBannerUploadClick}
                                className="w-full bg-[#605BFF] text-white text-medium py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                            >
                                Upload Banner Image
                                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 10.8604V14.1937C16 14.6357 15.8244 15.0596 15.5118 15.3722C15.1993 15.6848 14.7754 15.8604 14.3333 15.8604H2.66667C2.22464 15.8604 1.80072 15.6848 1.48816 15.3722C1.17559 15.0596 1 14.6357 1 14.1937V10.8604M12.6667 5.02702L8.5 0.860352M8.5 0.860352L4.33333 5.02702M8.5 0.860352V10.8604" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </button>
                        )}
                    </div>
                )}
                {/* {(designConfig.header_design?.Layout === 'imaged') && (
                    <div className="mb-8">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Imaged will use the logo you have uploaded</h2>
                    </div>
                )} */}

                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-6">Social Icon Style</h2>
                    <div className="flex gap-8 items-start">
                        {[
                            { key: 'stroked', label: 'Stroked' },
                            { key: 'softShadow', label: 'Soft Shadow' },
                        ].map(({ key, label }) => (
                            <div key={key} className="flex flex-col items-center">
                                <div className="mb-3">
                                    {key === 'stroked' && (
                                        <div className={`w-24 h-16 sm:w-28 sm:h-18 md:w-32 md:h-20 flex flex-col items-center justify-around cursor-pointer ${designConfig.header_design?.['social-icon-style'] === key ? 'ring-1 ring-black ring-offset-2 rounded-lg' : ''}`}
                                            onClick={() => handleIconStyleChange(key)}
                                        >
                                            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border-2 border-black rounded-full flex items-center justify-center">
                                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                                            </div>
                                            <span className="text-sm text-gray-900 font-medium">
                                                {label}
                                            </span>
                                        </div>
                                    )}
                                    {key === 'softShadow' && (
                                        <div className={`w-24 h-16 sm:w-28 sm:h-18 md:w-32 md:h-20 flex flex-col items-center justify-around cursor-pointer ${designConfig.header_design?.['social-icon-style'] === key ? 'ring-1 ring-black ring-offset-2 rounded-lg' : ''}`}
                                            onClick={() => handleIconStyleChange(key)}
                                        >
                                            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-white rounded-lg shadow-lg border flex items-center justify-center">
                                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                                            </div>
                                            <span className="text-sm text-gray-900 font-medium">
                                                {label}
                                            </span>
                                        </div>

                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showUploadModal && (
                <ImageUpload
                    onClose={() => setShowUploadModal(false)}
                    onImagesUploaded={handleBannerImageUpdate}
                    libraryImages={libraryImages}
                    setLibraryImages={setLibraryImages}
                    targetType="banner"
                    targetId={designConfig.client_id}
                    allowMultiple={false}
                />
            )}

            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description={upgradeDescription}
            />
        </div>
    );
}