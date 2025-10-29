import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Camera, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { editorApi } from '../../services/editor';
// import toast from 'react-hot-toast';
import authAPI from '../../services/auth';
import { debounce } from 'lodash';
import showToast from '../../utils/showToast';
import { connectAPI } from '../../services/connect';
import { Button, Select, SelectItem } from '@heroui/react';
import ConnectImageUpload from './ConnectImageUpload';
import { useDesign } from "../../contexts/DesignContext";
import { useSelector } from 'react-redux';
import pixAPI from '../../services/pix';
export default function EmployeeForm({ formData, setFormData, profileImage, setProfileImage, onSave, onEdit, formMode }){
  const [errors, setErrors] = useState({});
  const [showValidation, setShowValidation] = useState(false);
  const [isSaving, setIsSaving] = useState(false)
  const [showImageModal, setShowImageModal] = useState(false);
  const { designConfig } = useDesign();
  const [libraryImages, setLibraryImages] = useState([]);
  const { client_id, username } = useSelector((state) => state.auth);

  const debouncedCheckRef = useRef();
  const [usernameAvailability, setUsernameAvailability] = useState(null);

  const navigate = useNavigate();
  useEffect(() => {
  const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
  if (!siteKey) {
    console.error("reCAPTCHA site key is missing!");
    return;
  }
  const script = document.createElement("script");
  script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
  script.async = true;
  document.body.appendChild(script);

  return () => {
    document.body.removeChild(script);
  };
}, []);

  useEffect(() => {
    debouncedCheckRef.current = debounce(async (username) => {
      if (!username.trim()) {
        setUsernameAvailability(null);
        return;
      }

      try {
        const response = await connectAPI.checkUsername(username, formData.card_id); // should return axios/fetch response

        // If you're using axios:
        if (response.status === 200) {
          setUsernameAvailability('available');
        } else if (response.status === 409) {
          setUsernameAvailability('taken');
        } else {
          setUsernameAvailability(null);
        }

      } catch (error) {
        // If backend sends 409, it will be in error.response
        if (error.response?.status === 409) {
          setUsernameAvailability('taken');
        } else {
          setUsernameAvailability(null);
        }
      }
    }, 600);
  }, []);


  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }

    if (field === 'user_name') {
    // If empty after trimming, clear availability and cancel pending checks
    if (!value.trim()) {
      setUsernameAvailability(null);
      debouncedCheckRef.current?.cancel?.();
      return;
    }

    // Immediate local check for spaces (show error immediately)
    if (/\s/.test(value)) {
      setUsernameAvailability('spaces');
      // cancel any pending backend check so it doesn't overwrite
      debouncedCheckRef.current?.cancel?.();
      return;
    }

    // no spaces -> clear local 'spaces' state and trigger debounced backend check
    setUsernameAvailability(null);
    debouncedCheckRef.current?.(value);
  }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name?.trim()) newErrors.name = 'Name is required';
    if (!formData.designation?.trim()) newErrors.designation = 'Designation is required';
    if (!formData.user_name?.trim()) {
      newErrors.user_name = 'Username is required';
    } else if (/\s/.test(formData.user_name)) {
      newErrors.user_name = 'Username cannot contain spaces';
    }
    
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    // if (!formData.mobile_number?.trim()) {
    //   newErrors.mobile_number = 'Mobile number is required';
    // }
    // } else if (!/^\d{10}$/.test(formData.mobileNo1)) {
    //   newErrors.phone1 = 'Mobile number must be 10 digits';
    // }

    if (!formData.address1?.trim()) newErrors.address1 = 'Address is required';

    return newErrors;
  };

  const handleReset = () => {
    setFormData({
      name: '',
      user_name: '',
      designation: '',
      email: '',
      countryCode1: '+91',
      mobile_number: '',
      countryCode2: '+91',
      whatsapp_number: '',
      address1: '',
      address2: ''
    });
    setProfileImage(null);
    setErrors({});
    setShowValidation(false);
  };

  const handleSubmit = async () => {
    const errors = validateForm();
    setErrors(errors);

    if (/\s/.test(formData.user_name)) {
      showToast({
        title: "Invalid Username",
        description: "Spaces are not allowed in username",
        color: "danger",
      });
      return;
    }

    if (usernameAvailability === 'taken') {
      showToast({
        title: "Username is already taken",
        description: "Please enter a different username",
        color: "danger",
      });
      // Scroll to username field
      const usernameInput = document.querySelector('input[name="user_name"]');
      if (usernameInput) {
        usernameInput.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        setTimeout(() => {
          usernameInput.focus();
        }, 400);
      }
      return;
    }

    if (Object.keys(errors).length === 0) {
      setIsSaving(true);
      try {
        const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

        await new Promise((resolve) => {
          window.grecaptcha.ready(resolve);
        });

        const token = await window.grecaptcha.execute(siteKey, { action: "Employee_creation_in_connect" });

        const captchaResult = await authAPI.verifyCaptcha(token);

        if (!captchaResult.success) {
          showToast({
            title: "Captcha Failed",
            description: captchaResult.message || "Please try again.",
            color: "danger",
          });
          return;
        }

        if (formMode === 'edit') {
          await onEdit(formData); 
        } else {
          await onSave(formData);
        }

        handleReset();
        navigate('/Connect');
      } catch (error) {
        showToast({
          title: "Error",
          description: error.message || "Something went wrong. Please try again.",
          color: "danger",
        });
      } finally {
        setIsSaving(false);
      }
    }
  };

  useEffect(() => {
    const fetchLibraryImages = async () => {
      try {
        const response = await pixAPI.getLibrary(
          designConfig.client_id
        );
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

  return (
    <div className="rounded-lg">
      {/* Header */}
      <h1 className="text-xl font-bold text-black mb-6">{formMode === "edit" ? "Edit Profile" : "Add New Employee"}</h1>

      {/* Main Form Container */}
      <div className="mx-auto w-full  space-y-5 px-4 sm:px-6 lg:px-8">

        {/* Profile Image Upload */}
        <div className="flex justify-center mb-6 px-4">
          <div className="relative w-28 h-28 sm:w-36 sm:h-36">
            <div
              className="bg-[#CECECE] rounded-full flex items-center justify-center overflow-hidden w-28 h-28 sm:w-36 sm:h-36"
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-end h-full">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/80 rounded-full "></div>
                  <div className="w-20 h-8 sm:w-24 sm:h-12 bg-white/80 rounded-t-full"></div>
                </div>
              )}
            </div>
            <button
              htmlFor="imageUpload"
              className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 bg-[#605BFF] rounded-lg w-7 h-7 cursor-pointer hover:bg-blue-700 transition-colors flex items-center justify-center"
              onClick={() => setShowImageModal(true)}
            >
              <svg
                className="w-4 h-4"
                viewBox="0 -1 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.1663 14.1927C19.1663 14.6347 18.9907 15.0587 18.6782 15.3712C18.3656 15.6838 17.9417 15.8594 17.4997 15.8594H2.49967C2.05765 15.8594 1.63372 15.6838 1.32116 15.3712C1.0086 15.0587 0.833008 14.6347 0.833008 14.1927V5.02604C0.833008 4.58401 1.0086 4.16009 1.32116 3.84753C1.63372 3.53497 2.05765 3.35937 2.49967 3.35937H5.83301L7.49967 0.859375H12.4997L14.1663 3.35937H17.4997C17.9417 3.35937 18.3656 3.53497 18.6782 3.84753C18.9907 4.16009 19.1663 4.58401 19.1663 5.02604V14.1927Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.99967 12.526C11.8406 12.526 13.333 11.0337 13.333 9.19271C13.333 7.35176 11.8406 5.85937 9.99967 5.85937C8.15872 5.85937 6.66634 7.35176 6.66634 9.19271C6.66634 11.0337 8.15872 12.526 9.99967 12.526Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {showImageModal && (
              <ConnectImageUpload
                onClose={() => setShowImageModal(false)}
                onImageSelected={(imageSrc) => setProfileImage(imageSrc)}
                libraryImages={libraryImages}
                setLibraryImages={setLibraryImages}
              />
            )}
            {/* <input
              id="imageUpload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            /> */}
          </div>
        </div>

        {/* Input Fields */}
        {[
          { label: 'Username', name: 'user_name', type: 'text', required: true},
          { label: 'Name', name: 'name', type: 'text', required: true },
          { label: 'Designation', name: 'designation', type: 'text', required: true },
          { label: 'Email', name: 'email', type: 'email', required: true },
        ].map(({ label, name, type, required }) => (
          <div key={name}>
            <label className="block text-sm text-[#52525B] mb-1">
              {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
              type={type}
              name={name} 
              value={formData[name]}
              onChange={(e) => handleInputChange(name, e.target.value)}
              placeholder={label}
              className={`w-full px-3 py-2 rounded-md text-sm placeholder-[#71717A] bg-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                showValidation && errors[name] ? 'ring-2 ring-red-500 bg-red-50' : ''
              }`}
            />
            {showValidation && errors[name] && (
              <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
            )}

            {usernameAvailability === 'taken' && name==='user_name' && (
              <p className="text-red-500 text-xs mt-1">Username already taken</p>
            )}
            {usernameAvailability === 'available' && name==='user_name' && (
              <p className="text-green-600 text-xs mt-1">Username is available</p>
            )}
            {usernameAvailability === 'spaces' && name==='user_name' && (
              <p className="text-red-600 text-xs mt-1">Username can't contain spaces</p>
            )}
          </div>
        ))}

        {/* Mobile Number 1 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="sm:w-1/4 w-full relative">
            <label className="block text-sm text-[#52525B] mb-1">
              Country Code
            </label>

            <Select
              aria-label="Country Code"
              variant="flat"
              selectedKeys={[formData.countryCode1]}
              onChange={(e) => handleInputChange("countryCode1", e.target.value)}
              className="w-full text-sm bg-[#F4F4F5] rounded-md"
              classNames={{
                trigger:
                  "px-3 py-2 rounded-md text-sm bg-[#F4F4F5] placeholder-[#71717A] " +
                  "focus:outline-none focus:ring-2 focus:ring-blue-500",
              }}
            >
              <SelectItem key="+91">+91</SelectItem>
              <SelectItem key="+1">+1</SelectItem>
              <SelectItem key="+44">+44</SelectItem>
              <SelectItem key="+86">+86</SelectItem>
            </Select>
          </div>

          <div className="sm:w-3/4 w-full">
            <label className="block text-sm text-[#52525B] mb-1">
              Mobile 
              {/* <span className="text-red-500">*</span> */}
            </label>
            <input
              type="tel"
              value={formData.mobile_number}
              onChange={(e) => handleInputChange('mobile_number', e.target.value)}
              placeholder="Phone Number"
              className={`w-full px-3 py-2 rounded-md text-sm placeholder-[#71717A] bg-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                showValidation && errors.mobile_number ? 'ring-2 ring-red-500 bg-red-50' : ''
              }`}
            />
            {showValidation && errors.mobile_number && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile_number}</p>
            )}
          </div>
        </div>

        {/* Mobile Number 2 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="sm:w-1/4 w-full relative">
            <label className="block text-sm text-[#52525B] mb-1">
              Country Code
            </label>
            <Select
              aria-label="Country Code"
              variant="flat"
              selectedKeys={[formData.countryCode2]}
              onChange={(e) => handleInputChange("countryCode2", e.target.value)}
              className="w-full text-sm bg-[#F4F4F5] rounded-md"
              classNames={{
                trigger:
                  "px-3 py-2 rounded-md text-sm bg-[#F4F4F5] placeholder-[#71717A] " +
                  "focus:outline-none focus:ring-2 focus:ring-blue-500",
              }}
            >
              <SelectItem key="+91">+91</SelectItem>
              <SelectItem key="+1">+1</SelectItem>
              <SelectItem key="+44">+44</SelectItem>
              <SelectItem key="+86">+86</SelectItem>
            </Select>
          </div>

          <div className="sm:w-3/4 w-full">
            <label className="block text-sm text-[#52525B] mb-1">WhatsApp</label>
            <input
              type="tel"
              value={formData.whatsapp_number}
              onChange={(e) => handleInputChange('whatsapp_number', e.target.value)}
              placeholder="Phone Number"
              className="w-full px-3 py-2 rounded-md text-sm placeholder-[#71717A] bg-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Address 1 */}
        <div>
          <label className="block text-sm text-[#52525B] mb-1">
            Address 1 <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.address1}
            onChange={(e) => handleInputChange('address1', e.target.value)}
            placeholder="Enter Detailed Address"
            rows={3}
            className={`w-full px-3 py-2 rounded-md text-sm resize-none placeholder-[#71717A] bg-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              showValidation && errors.address1 ? 'ring-2 ring-red-500 bg-red-50' : ''
            }`}
          />
          {showValidation && errors.address1 && (
            <p className="text-red-500 text-xs mt-1">{errors.address1}</p>
          )}
        </div>

        {/* Address 2 */}
        <div>
          <label className="block text-sm text-[#52525B] mb-1">Address 2</label>
          <textarea
            value={formData.address2}
            onChange={(e) => handleInputChange('address2', e.target.value)}
            placeholder="Enter Detailed Address"
            rows={3}
            className="w-full px-3 py-2 rounded-md text-sm resize-none placeholder-[#71717A] bg-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:justify-end gap-4 pt-6">
          <Button
            onPress={handleReset}
            className="rounded-lg text-sm font-medium text-gray-700 bg-[#F4F4F5] hover:bg-gray-200 transition"
          >
            Reset
          </Button>
          <Button
            onPress={handleSubmit}
            className="flex items-center justify-center rounded-lg text-sm text-white bg-[#605BFF]"
            isLoading={isSaving}
          >
            {isSaving
              ? formMode === "edit"
                ? "Saving..."
                : "Creating..."
              : formMode === "edit"
                ? "Save Changes"
                : "Create New Card"}
          </Button>
        </div>
      </div>
    </div>
  );
}