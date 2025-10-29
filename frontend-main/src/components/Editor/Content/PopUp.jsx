import React from 'react';
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect, useRef } from 'react';
import { Switch } from '@heroui/react';
import { Upload, ChevronDown, ChevronUp } from 'lucide-react';
import { useDesign } from '../../../contexts/DesignContext';
import ImageUpload from "../../common/ImageUpload";
import { editorApi } from "../../../services/editor";
import pixAPI from '../../../services/pix';
import showToast from '../../../utils/toast';
import ScheduleComponent from '../../CollectionsArea/ScheduleComponent';
import SecurityGroupsComp from '../../CollectionsArea/SecurityGroupsComp';
import UpgradeToPro from '../../common/UpgradeToPro';
import ProBadge from '../../common/ProBadge';
import { setPageSettings } from '../../../redux/actions/authActions';

const CameraIcon = () => (
    <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.90748 3.8335H4.16683C3.23341 3.8335 2.76635 3.8335 2.40983 4.01515C2.09623 4.17494 1.84144 4.42972 1.68166 4.74333C1.5 5.09985 1.5 5.5669 1.5 6.50033V11.167C1.5 12.1004 1.5 12.5665 1.68166 12.923C1.84144 13.2366 2.09623 13.4922 2.40983 13.652C2.766 13.8335 3.23249 13.8335 4.16409 13.8335H13.8359C14.7675 13.8335 15.2333 13.8335 15.5895 13.652C15.9031 13.4922 16.1587 13.2366 16.3185 12.923C16.5 12.5668 16.5 12.101 16.5 11.1694V6.49759C16.5 5.56599 16.5 5.0995 16.3185 4.74333C16.1587 4.42972 15.9031 4.17494 15.5895 4.01515C15.233 3.8335 14.7669 3.8335 13.8335 3.8335H11.0924M6.90748 3.8335H6.95898M6.90748 3.8335C6.91792 3.8335 6.9289 3.8335 6.94047 3.8335L6.95898 3.8335M6.90748 3.8335C6.81905 3.83346 6.76949 3.833 6.73031 3.82861C6.24065 3.77379 5.90482 3.30773 6.00765 2.82586C6.01722 2.78102 6.03613 2.72428 6.07359 2.61193L6.0752 2.60717C6.11797 2.47885 6.13936 2.41469 6.16298 2.35807C6.40489 1.7784 6.95268 1.38419 7.5791 1.33801C7.64029 1.3335 7.70751 1.3335 7.84277 1.3335H10.1572C10.2924 1.3335 10.3602 1.3335 10.4214 1.33801C11.0478 1.38419 11.595 1.7784 11.8369 2.35807C11.8605 2.41469 11.882 2.47878 11.9248 2.6071C11.9633 2.72265 11.9826 2.78046 11.9923 2.82594C12.0951 3.3078 11.7598 3.77379 11.2702 3.82861C11.231 3.833 11.1809 3.83346 11.0924 3.8335M6.95898 3.8335H11.0408M11.0408 3.8335H11.0924M11.0408 3.8335L11.0593 3.8335C11.0709 3.8335 11.0819 3.8335 11.0924 3.8335M9 11.3335C7.61929 11.3335 6.5 10.2142 6.5 8.8335C6.5 7.45278 7.61929 6.3335 9 6.3335C10.3807 6.3335 11.5 7.45278 11.5 8.8335C11.5 10.2142 10.3807 11.3335 9 11.3335Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function PopUp({ onUpdate }) {
    const { designConfig } = useDesign();
    const { username, webpage_id, userSettings } = useSelector((state) => state.auth);
    const webpageId = webpage_id;
    const dispatch = useDispatch();

    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const upgradeDescription = "Pop-ups are a Pro feature. Upgrade your plan to capture leads and display important messages to your visitors.";
    const [popupStatus, setPopupStatus] = useState(false);
    const [popupProps, setPopupProps] = useState({});
    const [isScheduled, setIsScheduled] = useState(false); 
    const [schedule, setSchedule] = useState({ start: null, end: null });
    const [securityGroups, setSecurityGroups] = useState([]);
    const [allowAllSubscribers, setAllowAllSubscribers] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isImageUploadOpen, setIsImageUploadOpen] = useState(false);
    const [libraryImages, setLibraryImages] = useState([]);
    const [openSection, setOpenSection] = useState(null);
    const [imageLink, setImageLink] = useState('');

    useEffect(() => {
        const fetchPopupData = async () => {
            if (!username) return;
            setIsLoading(true);
            try {
                const response = await editorApi.getPopUpForOwner(username);
                if (response.success) {
                    setPopupStatus(response.popup_status || false);
                    setPopupProps(response.popup_props || {});
                    setImageLink(response.imageUrl);
                    setIsScheduled(response.schedule_enabled || false);
                    setSchedule({ start: response.schedule_start, end: response.schedule_end });
                    setSecurityGroups(response.securityGroups || []);
                    setAllowAllSubscribers(response.popup_props?.allowAllSubscribers || false);
                } else {
                    showToast({ title: 'Error', description: 'Could not load popup data.', color: 'danger' });
                }
            } catch (err) {
                showToast({ title: 'Error', description: 'Failed to fetch popup settings.', color: 'danger' });
            } finally {
                setIsLoading(false);
            }
        };

        const fetchLibraryImages = async () => {
            if (!designConfig?.client_id) return;
            try {
                const response = await pixAPI.getLibrary(designConfig.client_id);
                if (response.success && response.data) {
                    setLibraryImages(
                        response.data
                            .filter(item => item.type === "image")
                            .map((item) => ({ id: item.libraryId, src: item.url, title: item.filename }))
                    );
                }
            } catch (err) {
                console.error("Failed to fetch library images:", err);
            }
        };

        fetchPopupData();
        fetchLibraryImages();
    }, [username, designConfig?.client_id]);

    const refetchPopupData = async () => {
        try {
            const response = await editorApi.getPopUpForOwner(username);
            if (response.success) {
                setImageLink(response.imageUrl || '');
                setPopupProps(response.popup_props || {});
                setSchedule({ start: response.schedule_start, end: response.schedule_end });
                console.log("refetch popup data:", response);
                setSecurityGroups(response.securityGroups || []);
                setAllowAllSubscribers(response.popup_props?.allowAllSubscribers || false);
            } else {
                showToast({ title: 'Error', description: 'Could not refresh popup data.', color: 'danger' });
            }
        } catch (error) {
            showToast({ title: 'Error', description: 'Failed to refresh popup settings.', color: 'danger' });
        }
    };

    const handleImagesUploaded = (media) => {
    if (!media || !(media.mediaUrl || media.url || media.imageUrl)) return;
    const newImageUrl = media.mediaUrl || media.url || media.imageUrl;
    setImageLink(newImageUrl);
    setIsImageUploadOpen(false);
    showToast({ title: 'Success', description: 'Popup image updated!', color: 'success' });
};

    const handleTogglePopup = async () => {
    const newStatus = !popupStatus;

    if (newStatus && !userSettings?.popup) {
        setShowUpgradeModal(true);
        return;
    }

    if (newStatus && !imageLink) {
        showToast({
            title: "Missing Information",
            description: "Please upload an image before enabling the pop-up.",
            color: "warning",
        });
        return; 
    }

    setPopupStatus(newStatus);
    onUpdate({ popup_status: newStatus });
    try {
        await editorApi.updateWebPage({ popup_status: newStatus });
    } catch (err) {
        setPopupStatus(!newStatus);
        showToast({ title: 'Error', description: 'Failed to update status.', color: 'danger' });
        onUpdate({ popup_status: !newStatus });
    }
};

    const handleRemoveImage = async () => {
        try {
            console.log("remove popup called")
            const removeResponse = await editorApi.deletepopupImage(webpageId);
            if (removeResponse.success) {
                setPopupStatus(false);
                await refetchPopupData();
                showToast({ title: 'Success', description: 'Image removed.', color: 'success' });
            } else {
                throw new Error(removeResponse.message || 'Could not remove image.');
            }
        } catch (err) {
            showToast({ title: 'Error', description: err.message, color: 'danger' });
        }
    };

    const handleScheduleSave = async (scheduleData) => {
        // Dumb validation: if any field is missing, clear schedule
        if (!scheduleData.schedule_start || !scheduleData.schedule_end) {
            setIsScheduled(false);
            setSchedule({ start: null, end: null });
            // Optionally update backend with cleared schedule
            try {
                const payload = { popupProps: { schedulestart: null, scheduleend: null } };
                const response = await editorApi.updatePopupInfo(payload);
                if (response.success) {
                    await refetchPopupData();
                    showToast({ title: 'Success', description: 'Schedule cleared!', color: 'success' });
                } else {
                    throw new Error(response.message || 'Failed to clear schedule.');
                }
            } catch (error) {
                showToast({ title: 'Error', description: error.message || 'Failed to clear schedule.', color: 'danger' });
            }
            return;
        }
        // Otherwise, set schedule
        setIsScheduled(true);
        setSchedule({ start: scheduleData.schedule_start, end: scheduleData.schedule_end });
        try {
           const payload = {
            popupProps: {
                schedulestart: scheduleData.schedule_start, 
                scheduleend: scheduleData.schedule_end,     
            }
        };

        const response = await editorApi.updatePopupInfo(payload);

            if (response.success) {
                await refetchPopupData();
                showToast({ title: 'Success', description: 'Schedule updated!', color: 'success' });
            } else {
                throw new Error(response.message || 'Failed to save schedule.');
            }
        } catch (error) {
            showToast({ title: 'Error', description: error.message || 'Failed to save schedule.', color: 'danger' });
        }
    };

    const handleBrowseClick = () => setIsImageUploadOpen(true);

    const handleSectionToggle = (section) => {
        if (!userSettings?.popup) {
            setShowUpgradeModal(true);
            return;
        }
        setOpenSection(currentSection => (currentSection === section ? null : section));
    };

    const handleSecurityUpdate = async (id, securityData) => {
        try {
            const groupIds = Array.isArray(securityData.security_group_ids)
  ? securityData.security_group_ids.filter(id => id != null)
  : [];
            const allowAll = typeof securityData.allowAllSubscribers === 'boolean'
              ? securityData.allowAllSubscribers
              : false;

            const response = await editorApi.addPopupSecurityGroups(id, groupIds, allowAll);
            if (!response.success) {
              throw new Error(response.message || 'Failed to update popup security groups');
            }
            await refetchPopupData();
            showToast({ title: 'Success', description: 'Security settings updated!', color: 'success' });
          } catch (error) {
            showToast({ title: 'Error', description: error.message || 'Failed to save security settings.', color: 'danger' });
          }
    };

    return (
        <main 
        className='bg-white w-full border border-[#E4E4E7] rounded-[20px] mb-6 hover:shadow-md transition-shadow duration-300 h-auto min-h-[112px]'>
            <div className='flex items-center justify-between px-5 pt-5'>
                <div className="flex items-center gap-2">
                    <div className="text-black text-base font-semibold">Pop up</div>
                    {!userSettings?.popup && <ProBadge />}
                </div>
                <Switch
                    isSelected={popupStatus}
                    onChange={handleTogglePopup}
                />
            </div>

            <div className="w-full border-t border-[#E4E4E7] mt-3"></div>

            <div className='flex items-center justify-between px-6 pb-5 pt-2'>
                <div className='flex items-center justify-center gap-1'>
                    <button onClick={() => handleSectionToggle('upload')} className={`p-2 rounded-xl transition-colors ${openSection === 'upload' ? 'bg-[#605BFF]' : 'hover:bg-gray-100'} ${!userSettings?.popup ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.3335 14.6666H14.6668M1.3335 14.6666V11.3333L8.00016 4.6666M1.3335 14.6666L4.66683 14.6666L11.3335 7.99992M8.00016 4.6666L10.3907 2.27606L10.3921 2.27464C10.7212 1.94557 10.886 1.78074 11.076 1.71901C11.2434 1.66463 11.4237 1.66463 11.5911 1.71901C11.7809 1.7807 11.9456 1.94534 12.2742 2.27394L13.724 3.72377C14.054 4.05378 14.2191 4.21887 14.2809 4.40914C14.3353 4.57651 14.3353 4.7568 14.2809 4.92417C14.2191 5.11431 14.0543 5.27914 13.7247 5.60868L13.724 5.60939L11.3335 7.99992M8.00016 4.6666L11.3335 7.99992" stroke={openSection === 'upload' && userSettings?.popup ? 'white' : '#605BFF'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button onClick={() => handleSectionToggle('schedule')} className={`p-2 rounded-xl transition-colors ${openSection === 'schedule' ? 'bg-[#605BFF]' : 'hover:bg-gray-100'} ${!userSettings?.popup ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.3335 6.6665H14.6668M1.3335 6.6665V14C1.3335 14.9334 1.3335 15.3999 1.51515 15.7564C1.67494 16.07 1.92972 16.3252 2.24333 16.485C2.5995 16.6665 3.06599 16.6665 3.99759 16.6665H12.0031C12.9347 16.6665 13.4006 16.6665 13.7567 16.485C14.0703 16.3252 14.3256 16.07 14.4854 15.7564C14.6668 15.4002 14.6668 14.9344 14.6668 14.0028V6.6665M1.3335 6.6665V6C1.3335 5.06658 1.3335 4.59952 1.51515 4.243C1.67494 3.9294 1.92972 3.67462 2.24333 3.51483C2.59985 3.33317 3.0669 3.33317 4.00033 3.33317H4.66683M14.6668 6.6665V5.99726C14.6668 5.06567 14.6668 4.59917 14.4854 4.243C14.3256 3.9294 14.0703 3.67462 13.7567 3.51483C13.4002 3.33317 12.9337 3.33317 12.0003 3.33317H11.3335M4.66683 3.33317H11.3335M4.66683 3.33317V1.6665M11.3335 3.33317V1.6665M10.0835 11.6665H8.00016M8.00016 11.6665H5.91683M8.00016 11.6665V9.58317M8.00016 11.6665V13.7498" stroke={openSection === 'schedule' && userSettings?.popup ? 'white' : '#71717A'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button onClick={() => handleSectionToggle('security')} className={`p-2 rounded-xl transition-colors ${openSection === 'security' ? 'bg-[#605BFF]' : 'hover:bg-gray-100'} ${!userSettings?.popup ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.69222 6.5H4.00033C3.0669 6.5 2.59985 6.5 2.24333 6.68166C1.92972 6.84144 1.67494 7.09623 1.51515 7.40983C1.3335 7.76635 1.3335 8.23341 1.3335 9.16683V13.8335C1.3335 14.7669 1.3335 15.2334 1.51515 15.5899C1.67494 15.9035 1.92972 16.1587 2.24333 16.3185C2.5995 16.5 3.06601 16.5 3.99761 16.5H12.0027C12.9343 16.5 13.4002 16.5 13.7563 16.3185C14.0699 16.1587 14.3256 15.9035 14.4854 15.5899C14.6668 15.2337 14.6668 14.7679 14.6668 13.8363V9.16409C14.6668 8.23249 14.6668 7.766 14.4854 7.40983C14.3256 7.09623 14.0699 6.84144 13.7563 6.68166C13.3998 6.5 12.9337 6.5 12.0003 6.5H10.3076M5.69222 6.5H10.3076M5.69222 6.5C5.58601 6.5 5.50016 6.4139 5.50016 6.30769V4C5.50016 2.61929 6.61945 1.5 8.00016 1.5C9.38087 1.5 10.5002 2.61929 10.5002 4V6.30769C10.5002 6.4139 10.4138 6.5 10.3076 6.5" stroke={openSection === 'security' && userSettings?.popup ? 'white' : '#71717A'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
                <button className='justify-center items-center flex' onClick={() => handleSectionToggle(openSection)}>
                    {openSection ? <ChevronUp size={22} className="text-[#71717A]" /> : <ChevronDown size={22} className="text-[#71717A]" />}
                </button>
            </div>

            {openSection === 'upload' && (
                <div className="w-full px-6 pb-5 border-t border-gray-200 pt-5 flex justify-center items-center">
                    <div className={`w-full aspect-[3/1] flex flex-col items-center justify-center relative`}>
                        {imageLink ? (
                            <>
                                <img
                                    src={imageLink}
                                    alt="Popup Preview"
                                    className="absolute inset-0 w-full h-full object-cover rounded-lg"
                                    onError={() => console.error('Failed to load image:', imageLink)}
                                />
                                <div className="absolute bottom-3 right-3 flex gap-2 md:gap-2">
                                    <button onClick={handleRemoveImage} className="bg-red-500 hover:bg-red-600 text-white p-1.5 md:p-2 rounded-md md:rounded-lg" title="Remove image">
                                        <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                    </button>
                                    <button onClick={handleBrowseClick} className="bg-[#605BFF] text-white p-1.5 md:p-2 rounded-md md:rounded-lg flex items-center" title="Select new image">
                                        <svg className="w-4 h-4 md:w-5 md:h-4" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.90748 3.8335H4.16683C3.23341 3.8335 2.76635 3.8335 2.40983 4.01515C2.09623 4.17494 1.84144 4.42972 1.68166 4.74333C1.5 5.09985 1.5 5.5669 1.5 6.50033V11.167C1.5 12.1004 1.5 12.5665 1.68166 12.923C1.84144 13.2366 2.09623 13.4922 2.40983 13.652C2.766 13.8335 3.23249 13.8335 4.16409 13.8335H13.8359C14.7675 13.8335 15.2333 13.8335 15.5895 13.652C15.9031 13.4922 16.1587 13.2366 16.3185 12.923C16.5 12.5668 16.5 12.101 16.5 11.1694V6.49759C16.5 5.56599 16.5 5.0995 16.3185 4.74333C16.1587 4.42972 15.9031 4.17494 15.5895 4.01515C15.233 3.8335 14.7669 3.8335 13.8335 3.8335H11.0924M6.90748 3.8335H6.95898M6.90748 3.8335C6.91792 3.8335 6.9289 3.8335 6.94047 3.8335L6.95898 3.8335M6.90748 3.8335C6.81905 3.83346 6.76949 3.833 6.73031 3.82861C6.24065 3.77379 5.90482 3.30773 6.00765 2.82586C6.01722 2.78102 6.03613 2.72428 6.07359 2.61193L6.0752 2.60717C6.11797 2.47885 6.13936 2.41469 6.16298 2.35807C6.40489 1.7784 6.95268 1.38419 7.5791 1.33801C7.64029 1.3335 7.70751 1.3335 7.84277 1.3335H10.1572C10.2924 1.3335 10.3602 1.3335 10.4214 1.33801C11.0478 1.38419 11.595 1.7784 11.8369 2.35807C11.8605 2.41469 11.882 2.47878 11.9248 2.6071C11.9633 2.72265 11.9826 2.78046 11.9923 2.82594C12.0951 3.3078 11.7598 3.77379 11.2702 3.82861C11.231 3.833 11.1809 3.83346 11.0924 3.8335M6.95898 3.8335H11.0408M11.0408 3.8335H11.0924M11.0408 3.8335L11.0593 3.8335C11.0709 3.8335 11.0819 3.8335 11.0924 3.8335M9 11.3335C7.61929 11.3335 6.5 10.2142 6.5 8.8335C6.5 7.45278 7.61929 6.3335 9 6.3335C10.3807 6.3335 11.5 7.45278 11.5 8.8335C11.5 10.2142 10.3807 11.3335 9 11.3335Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>

                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className='w-full flex h-full flex-col items-center justify-center gap-2 md:gap-[14px] border-1 border-[#605BFF] border-dashed rounded-lg text-center'>
                                <svg className="w-8 h-5 hidden md:block md:w-10 md:h-6" viewBox="0 0 40 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M19.9993 19.6663V9.66634M19.9993 9.66634L14.9993 12.9997M19.9993 9.66634L24.9993 12.9997M38.3327 17.9997C38.3327 14.3178 35.3479 11.333 31.666 11.333C31.6266 11.333 31.5881 11.3334 31.5488 11.334C30.7406 5.67971 25.8772 1.33301 19.9993 1.33301C15.3383 1.33301 11.3163 4.06641 9.44759 8.0177C5.10279 8.30208 1.66602 11.916 1.66602 16.3328C1.66602 20.9351 5.39698 24.6665 9.99935 24.6665L31.666 24.6663C35.3479 24.6663 38.3327 21.6816 38.3327 17.9997Z" stroke="#A1A1AA" strokeWidth="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <div className='flex flex-col justify-center items-center gap-1 md:gap-2'>
                                    <p className="font-semibold text-[10px] md:text-[14px]">Choose an Image or Drag and drop here</p>
                                    <p className="text-[8px] md:text-[12px] font-normal text-[#A1A1AA]">Up to 5MB</p>
                                </div>
                                <button onClick={handleBrowseClick} className="bg-[#F4F4F5] border border-[#D4D4D8] text-gray-700 px-3 md:px-4 py-1.5 md:py-2 rounded-md md:rounded-lg text-[10px] md:text-[14px] font-normal">
                                    Browse File
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
            {openSection === 'schedule' && (
                <div className="border-t border-gray-200">
                    <ScheduleComponent
                        component_id={webpageId}
                        type="popup"
                        onScheduleSave={handleScheduleSave}
                        initialStartDate={schedule.start ? new Date(schedule.start) : null}
                        initialEndDate={schedule.end ? new Date(schedule.end) : null}
                        initialStartTime={schedule.start ? { hour: new Date(schedule.start).getHours(), minute: new Date(schedule.start).getMinutes() } : null}
                        initialEndTime={schedule.end ? { hour: new Date(schedule.end).getHours(), minute: new Date(schedule.end).getMinutes() } : null}
                        scheduleEnabled={isScheduled}
                        setScheduleEnabled={setIsScheduled}
                    />
                </div>
            )}
            {openSection === 'security' && (
                <div className="border-t border-gray-200">
                    <SecurityGroupsComp
                        onUpdateSecurity={handleSecurityUpdate}
                        collectionId={webpageId}
                        type="popup"
                        securityGroupIds={Array.isArray(securityGroups) ? securityGroups.filter(id => id != null) : []}
                        allowAllSubscribers={allowAllSubscribers}
                        hideVisibilityOptions={true}
                    />
                </div>
            )}

            {isImageUploadOpen && (
                <ImageUpload
                    onClose={() => setIsImageUploadOpen(false)}
                    onImagesUploaded={handleImagesUploaded}
                    libraryImages={libraryImages}
                    setLibraryImages={setLibraryImages}
                    targetType="webpage"
                    targetId={webpageId}
                />
            )}

            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description={upgradeDescription}
            />
        </main>
    );
}