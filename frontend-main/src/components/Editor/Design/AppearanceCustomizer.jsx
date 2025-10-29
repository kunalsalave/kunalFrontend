import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDesign } from '../../../contexts/DesignContext';
import ImageUpload from '../../common/ImageUpload';
import showToast from '../../../utils/showToast';
import pixAPI from '../../../services/pix';
import ProBadge from '../../common/ProBadge';
import UpgradeToPro from '../../common/UpgradeToPro';

// Custom Hook for debouncing input (no changes needed)
const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
};

// Child components (no changes needed here)
const ColorPicker = ({ color, onChange, label }) => {
    return (
        <div className="flex items-center justify-between py-2">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            <div
                className="w-8 h-8 rounded-lg ring-2 ring-offset-1 ring-[#D4D4D5] border-2 border-gray-200 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                style={{ backgroundColor: color }}
                onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'color';
                    input.value = color;
                    input.onchange = (e) => onChange(e.target.value);
                    input.click();
                }}
            />
        </div>
    );
};

const InlineColorPickers = ({ colors, onChange, count, label }) => {
    return (
        <div className="flex items-center justify-between py-2">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            <div className="flex gap-2">
                {colors.slice(0, count).map((color, index) => (
                    <div
                        key={index}
                        className="w-8 h-8 rounded-lg ring-2 ring-offset-1 ring-[#D4D4D5] border-2 border-gray-200 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                        style={{ backgroundColor: color }}
                        onClick={() => {
                            const input = document.createElement('input');
                            input.type = 'color';
                            input.value = color;
                            input.onchange = (e) => {
                                const newColors = [...colors];
                                newColors[index] = e.target.value;
                                onChange(newColors);
                            };
                            input.click();
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

const GradientTypeSelector = ({ selected, onSelect }) => {
    const types = ['linear', 'radial', 'diagonal'];
    return (
        <div className="flex gap-2 mb-4">
            {types.map((type) => (
                <button
                    key={type}
                    className={`flex-1 py-2 px-4 rounded-lg border relative ${selected === type
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-300 bg-white hover:bg-gray-50'
                        } text-sm font-medium`}
                    onClick={() => onSelect(type)}
                >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                    {selected === type && (
                        <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1">
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                    )}
                </button>
            ))}
        </div>
    );
};

const ColorCountSelector = ({ selected, onSelect }) => {
    return (
        <div className="flex gap-4 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
                <input
                    type="radio"
                    name="colorCount"
                    checked={selected === 2}
                    onChange={() => onSelect(2)}
                    className="w-4 h-4 text-blue-500"
                />
                <span className="text-sm font-medium">2 Colors</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
                <input
                    type="radio"
                    name="colorCount"
                    checked={selected === 3}
                    onChange={() => onSelect(3)}
                    className="w-4 h-4 text-blue-500"
                />
                <span className="text-sm font-medium">3 Colors</span>
            </label>
        </div>
    );
};

const BackgroundTypeSelector = ({ selected, onSelect }) => {
    const userSettings = useSelector((state) => state.auth.userSettings);
    const types = [
        { id: 'solid', label: 'Solid', icon: (<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${selected === 'solid' ? 'bg-black' : 'bg-[#A1A1AA]'}`}> <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M2.58203 10.6822C2.58203 14.9708 5.80464 18.5046 9.95435 18.9824C10.5667 19.0529 11.1602 18.7918 11.596 18.3549C12.1406 17.8089 12.1406 16.9237 11.596 16.3778C11.1602 15.9408 10.8049 15.2889 11.1336 14.7662C12.4475 12.6765 19.2487 17.4755 19.2487 10.6822C19.2487 6.06785 15.5177 2.32715 10.9154 2.32715C6.31299 2.32715 2.58203 6.06785 2.58203 10.6822Z" stroke="white" strokeWidth="1.5" /> <circle cx="15.5" cy="10.2432" r="0.75" fill="white" stroke="white" /> <circle cx="6.33203" cy="10.2432" r="0.75" fill="white" stroke="white" /> <path d="M8.9043 5.74316C9.31851 5.74316 9.6543 6.07895 9.6543 6.49316C9.6543 6.90738 9.31851 7.24316 8.9043 7.24316C8.49008 7.24316 8.1543 6.90738 8.1543 6.49316C8.1543 6.07895 8.49008 5.74316 8.9043 5.74316Z" fill="white" stroke="white" /> <path d="M13 5.74316C13.4142 5.74316 13.75 6.07895 13.75 6.49316C13.75 6.90738 13.4142 7.24316 13 7.24316C12.5858 7.24316 12.25 6.90738 12.25 6.49316C12.25 6.07895 12.5858 5.74316 13 5.74316Z" fill="white" stroke="white" /> </svg> </div>) },
        { id: 'gradient', label: 'Gradient', icon: (<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${selected === 'gradient' ? 'bg-black' : 'bg-[#A1A1AA]'}`}> <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fillRule="evenodd" clipRule="evenodd" d="M11.8611 9.54905H14.0833V11.7713H11.8611V9.54905ZM18.5278 20.6602C19.75 20.6602 20.75 19.6602 20.75 18.4379V2.88238C20.75 1.66016 19.75 0.660156 18.5278 0.660156H2.97222C1.75 0.660156 0.75 1.66016 0.75 2.88238V18.4379C0.75 19.6602 1.75 20.6602 2.97222 20.6602H18.5278ZM7.41667 17.3268H5.19444V15.1046H7.41667V17.3268ZM11.8611 17.3268H9.63889V15.1046H11.8611V17.3268ZM16.3056 17.3268H14.0833V15.1046H16.3056V17.3268ZM2.97222 11.7713H5.19444V9.54905H2.97222V2.88238H18.5278V9.54905H16.3056V11.7713H18.5278V13.9935H16.3056V11.7713H14.0833V13.9935H11.8611V11.7713H9.63889V13.9935H7.41667V11.7713H5.19444V13.9935H2.97222V11.7713ZM5.19444 7.32682H7.41667V9.54905H5.19444V7.32682ZM14.0833 7.32682H16.3056V9.54905H14.0833V7.32682ZM9.63889 7.32682H11.8611V9.54905H9.63889V7.32682ZM7.41667 9.54905H9.63889V11.7713H7.41667V9.54905Z" fill="white" /> </svg> </div>) },
        { id: 'image', label: 'Image', icon: (<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${selected === 'image' ? 'bg-black' : 'bg-[#A1A1AA]'}`}> <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M3.08207 15.6602C3.08203 15.6064 3.08203 15.5509 3.08203 15.4937V5.82699C3.08203 4.89356 3.08203 4.42651 3.26369 4.06999C3.42348 3.75638 3.67826 3.5016 3.99186 3.34181C4.34838 3.16016 4.81544 3.16016 5.74886 3.16016H15.4155C16.3489 3.16016 16.8154 3.16016 17.1719 3.34181C17.4855 3.5016 17.7408 3.75638 17.9006 4.06999C18.082 4.42616 18.082 4.89265 18.082 5.82425V15.4961C18.082 15.9002 18.082 16.2167 18.0672 16.4747M3.08207 15.6602C3.08271 16.4838 3.09317 16.915 3.26369 17.2497C3.42348 17.5633 3.67826 17.8189 3.99186 17.9787C4.34803 18.1602 4.81453 18.1602 5.74612 18.1602H15.4183C16.3499 18.1602 16.8158 18.1602 17.1719 17.9787C17.4855 17.8189 17.7408 17.5633 17.9006 17.2497C18.0033 17.048 18.0479 16.8112 18.0672 16.4747M3.08207 15.6602L7.05535 11.0247L7.05652 11.0235C7.40892 10.6123 7.58542 10.4064 7.79476 10.3322C7.97865 10.267 8.17942 10.2685 8.36239 10.3363C8.57089 10.4135 8.74458 10.6217 9.09196 11.0386L11.3179 13.7097C11.6395 14.0956 11.8012 14.2897 11.9976 14.3676C12.1707 14.4363 12.3617 14.444 12.5404 14.3913C12.7439 14.3312 12.9229 14.1522 13.281 13.7941L13.6952 13.3799C14.0598 13.0153 14.2421 12.8331 14.4484 12.7736C14.6296 12.7213 14.8234 12.7325 14.9977 12.8045C15.1962 12.8865 15.3572 13.0871 15.6793 13.4897L18.0672 16.4747M18.0672 16.4747L18.082 16.4932M13.082 8.16016C12.6218 8.16016 12.2487 7.78706 12.2487 7.32682C12.2487 6.86659 12.6218 6.49349 13.082 6.49349C13.5423 6.49349 13.9154 6.86659 13.9154 7.32682C13.9154 7.78706 13.5423 8.16016 13.082 8.16016Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> </svg> </div>) },
        { id: 'video', label: 'Video', icon: (<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${selected === 'video' ? 'bg-black' : 'bg-[#A1A1AA]'}`}> <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M2.08203 10.6605C2.08203 6.73211 2.08203 4.76793 3.30242 3.54754C4.52281 2.32715 6.48699 2.32715 10.4154 2.32715C14.3437 2.32715 16.3079 2.32715 17.5283 3.54754C18.7487 4.76793 18.7487 6.73211 18.7487 10.6605C18.7487 14.5889 18.7487 16.553 17.5283 17.7734C16.3079 18.9938 14.3437 18.9938 10.4154 18.9938C6.48699 18.9938 4.52281 18.9938 3.30242 17.7734C2.08203 16.553 2.08203 14.5889 2.08203 10.6605Z" stroke="white" strokeWidth="1.5" /> <path d="M18.3333 7.32715H2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" /> <path d="M9.16667 2.74316L6.25 7.3265" stroke="white" strokeWidth="1.5" strokeLinecap="round" /> <path d="M14.5827 2.74316L11.666 7.3265" stroke="white" strokeWidth="1.5" strokeLinecap="round" /> <path d="M12.9167 12.7432C12.9167 12.2154 12.365 11.8594 11.2616 11.1475C10.1432 10.4259 9.584 10.0651 9.167 10.33C8.75 10.5949 8.75 11.311 8.75 12.7432C8.75 14.1753 8.75 14.8914 9.167 15.1563C9.584 15.4213 10.1432 15.0605 11.2616 14.3388C12.365 13.6269 12.9167 13.271 12.9167 12.7432Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" /> </svg> </div>) },
        { id: 'animations', label: 'Animations', icon: (<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${selected === 'animations' ? 'bg-black' : 'bg-[#A1A1AA]'}`}> <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M10.2493 18.9938C14.8517 18.9938 18.5827 15.2629 18.5827 10.6605C18.5827 6.05811 14.8517 2.32715 10.2493 2.32715C5.64698 2.32715 1.91602 6.05811 1.91602 10.6605C1.91602 15.2629 5.64698 18.9938 10.2493 18.9938Z" stroke="white" strokeWidth="1.5" /> <path d="M10.25 18.9941H18.5833H10.25Z" fill="white" /> <path d="M10.25 18.9941H18.5833" stroke="white" strokeWidth="1.5" strokeLinecap="round" /> <path d="M11.5 6.91016C11.5 7.24168 11.3683 7.55962 11.1339 7.79404C10.8995 8.02846 10.5815 8.16016 10.25 8.16016C9.91848 8.16016 9.60054 8.02846 9.36612 7.79404C9.1317 7.55962 9 7.24168 9 6.91016C9 6.57864 9.1317 6.26069 9.36612 6.02627C9.60054 5.79185 9.91848 5.66016 10.25 5.66016C10.5815 5.66016 10.8995 5.79185 11.1339 6.02627C11.3683 6.26069 11.5 6.57864 11.5 6.91016ZM11.5 14.4102C11.5 14.7417 11.3683 15.0596 11.1339 15.294C10.8995 15.5285 10.5815 15.6602 10.25 15.6602C9.91848 15.6602 9.60054 15.5285 9.36612 15.294C9.1317 15.0596 9 14.7417 9 14.4102C9 14.0786 9.1317 13.7607 9.36612 13.5263C9.60054 13.2919 9.91848 13.1602 10.25 13.1602C10.5815 13.1602 10.8995 13.2919 11.1339 13.5263C11.3683 13.7607 11.5 14.0786 11.5 14.4102ZM6.5 9.41016C6.83152 9.41016 7.14946 9.54185 7.38388 9.77627C7.6183 10.0107 7.75 10.3286 7.75 10.6602C7.75 10.9917 7.6183 11.3096 7.38388 11.544C7.14946 11.7785 6.83152 11.9102 6.5 11.9102C6.16848 11.9102 5.85054 11.7785 5.61612 11.544C5.3817 11.3096 5.25 10.9917 5.25 10.6602C5.25 10.3286 5.3817 10.0107 5.61612 9.77627C5.85054 9.54185 6.16848 9.41016 6.5 9.41016ZM14 9.41016C14.3315 9.41016 14.6495 9.54185 14.8839 9.77627C15.1183 10.0107 15.25 10.3286 15.25 10.6602C15.25 10.9917 15.1183 11.3096 14.8839 11.544C14.6495 11.7785 14.3315 11.9102 14 11.9102C13.6685 11.9102 13.3505 11.7785 13.1161 11.544C12.8817 11.3096 12.75 10.9917 12.75 10.6602C12.75 10.3286 12.8817 10.0107 13.1161 9.77627C13.3505 9.54185 13.6685 9.41016 14 9.41016Z" stroke="white" strokeWidth="1.5" /> </svg> </div>), disabled: true },
        { id: 'dual_color', label: 'Dual Color', icon: (<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${selected === 'dual_color' ? 'bg-black' : 'bg-[#A1A1AA]'}`}> <svg width="20" height="20" viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M6.52246 4.21875C7.70154 4.21875 8.80625 4.53667 9.75684 5.08984C9.44286 5.27257 9.14553 5.48052 8.86816 5.71191C8.15719 5.37427 7.36188 5.18457 6.52246 5.18457C3.49913 5.1847 1.04799 7.63585 1.04785 10.6592C1.04785 13.6826 3.49905 16.1337 6.52246 16.1338C7.36196 16.1338 8.15714 15.9441 8.86816 15.6064C9.14541 15.8378 9.44301 16.0449 9.75684 16.2275C8.8061 16.7809 7.70181 17.1006 6.52246 17.1006C2.96549 17.1005 0.0820312 14.2162 0.0820312 10.6592C0.0821655 7.10229 2.96557 4.21888 6.52246 4.21875ZM11.4004 6.45605C12.3735 7.58425 12.9638 9.0524 12.9639 10.6592C12.9639 12.2657 12.3731 13.7332 11.4004 14.8613C11.0856 14.7421 10.7881 14.5886 10.5117 14.4053C11.4318 13.4258 11.9971 12.1091 11.9971 10.6592C11.997 9.20901 11.4322 7.89158 10.5117 6.91211C10.7881 6.72889 11.0857 6.57521 11.4004 6.45605Z" fill="white" /> <path d="M20.0415 10.6594C20.0415 14.2165 17.1579 17.1001 13.6008 17.1001C10.0437 17.1001 7.16016 14.2165 7.16016 10.6594C7.16016 7.10234 10.0437 4.21875 13.6008 4.21875C17.1579 4.21875 20.0415 7.10234 20.0415 10.6594ZM8.12626 10.6594C8.12626 13.683 10.5773 16.134 13.6008 16.134C16.6244 16.134 19.0754 13.683 19.0754 10.6594C19.0754 7.6359 16.6244 5.18485 13.6008 5.18485C10.5773 5.18485 8.12626 7.6359 8.12626 10.6594Z" fill="white" /> </svg> </div>) }
    ];
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6 justify-center items-center">
            {types.map(type => {
                const isAllowed = userSettings?.appearance?.[type.id] || false;
                return (
                    <div key={type.id} className="flex justify-center flex-col items-center gap-3">
                        <div
                            className={`relative p-2 border-2 rounded-xl transition-all w-[101.8333px] h-[124.6px] ${!isAllowed || type.disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${selected === type.id && (isAllowed && !type.disabled) ? 'border-black' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                            onClick={() => !type.disabled && onSelect(type.id)}
                        >
                            {!isAllowed && (
                                <div className="absolute top-1 right-1 z-10"><ProBadge /></div>
                            )}
                            <div className={`flex flex-col items-center justify-center h-full ${!isAllowed || type.disabled ? 'opacity-50' : ''}`}>
                                <div className="mb-2">{type.icon}</div>
                            </div>
                        </div>
                        <span className="text-[14px] font-medium text-gray-700 text-center">{type.label}</span>
                    </div>
                );
            })}
        </div>
    );
};

const DualBackgroundTypeSelector = ({ selected, onSelect }) => {
    const types = [
        { id: 'solid', icon: (<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${selected === 'solid' ? 'bg-black' : 'bg-[#A1A1AA]'}`}> <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M2.58203 10.6822C2.58203 14.9708 5.80464 18.5046 9.95435 18.9824C10.5667 19.0529 11.1602 18.7918 11.596 18.3549C12.1406 17.8089 12.1406 16.9237 11.596 16.3778C11.1602 15.9408 10.8049 15.2889 11.1336 14.7662C12.4475 12.6765 19.2487 17.4755 19.2487 10.6822C19.2487 6.06785 15.5177 2.32715 10.9154 2.32715C6.31299 2.32715 2.58203 6.06785 2.58203 10.6822Z" stroke="white" strokeWidth="1.5" /> <circle cx="15.5" cy="10.2432" r="0.75" fill="white" stroke="white" /> <circle cx="6.33203" cy="10.2432" r="0.75" fill="white" stroke="white" /> <path d="M8.9043 5.74316C9.31851 5.74316 9.6543 6.07895 9.6543 6.49316C9.6543 6.90738 9.31851 7.24316 8.9043 7.24316C8.49008 7.24316 8.1543 6.90738 8.1543 6.49316C8.1543 6.07895 8.49008 5.74316 8.9043 5.74316Z" fill="white" stroke="white" /> <path d="M13 5.74316C13.4142 5.74316 13.75 6.07895 13.75 6.49316C13.75 6.90738 13.4142 7.24316 13 7.24316C12.5858 7.24316 12.25 6.90738 12.25 6.49316C12.25 6.07895 12.5858 5.74316 13 5.74316Z" fill="white" stroke="white" /> </svg> </div>), label: 'Solid' },
        { id: 'gradient', icon: (<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${selected === 'gradient' ? 'bg-black' : 'bg-[#A1A1AA]'}`}> <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fillRule="evenodd" clipRule="evenodd" d="M11.8611 9.54905H14.0833V11.7713H11.8611V9.54905ZM18.5278 20.6602C19.75 20.6602 20.75 19.6602 20.75 18.4379V2.88238C20.75 1.66016 19.75 0.660156 18.5278 0.660156H2.97222C1.75 0.660156 0.75 1.66016 0.75 2.88238V18.4379C0.75 19.6602 1.75 20.6602 2.97222 20.6602H18.5278ZM7.41667 17.3268H5.19444V15.1046H7.41667V17.3268ZM11.8611 17.3268H9.63889V15.1046H11.8611V17.3268ZM16.3056 17.3268H14.0833V15.1046H16.3056V17.3268ZM2.97222 11.7713H5.19444V9.54905H2.97222V2.88238H18.5278V9.54905H16.3056V11.7713H18.5278V13.9935H16.3056V11.7713H14.0833V13.9935H11.8611V11.7713H9.63889V13.9935H7.41667V11.7713H5.19444V13.9935H2.97222V11.7713ZM5.19444 7.32682H7.41667V9.54905H5.19444V7.32682ZM14.0833 7.32682H16.3056V9.54905H14.0833V7.32682ZM9.63889 7.32682H11.8611V9.54905H9.63889V7.32682ZM7.41667 9.54905H9.63889V11.7713H7.41667V9.54905Z" fill="white" /> </svg> </div>), label: 'Gradient' },
    ];
    return (
        <div className="grid grid-cols-2 gap-4 mb-4">
            {types.map(type => (
                <div key={type.id} className={`p-4 border-2 rounded-lg cursor-pointer transition-all relative flex flex-col items-center justify-center ${selected === type.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => onSelect(type.id)}>
                    <div className="mb-2">{type.icon}</div>
                    <span className="text-sm font-medium text-center">{type.label}</span>
                    {selected === type.id && (
                        <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1">
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

// MODIFICATION: Updated selected image preview to be responsive
const ImageSelector = ({ onSelect, selectedMedia }) => {
    const { designConfig } = useDesign();
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebounce(searchQuery, 500);
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [libraryImages, setLibraryImages] = useState([]);
    const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

    const fetchImages = async (query) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(
                query
                    ? `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=20`
                    : 'https://api.pexels.com/v1/curated?per_page=20',
                { headers: { Authorization: PEXELS_API_KEY  } }
            );
            if (!response.ok) throw new Error('Failed to fetch images from Pexels');
            const data = await response.json();
            setImages(data.photos.map((photo) => ({ id: photo.id.toString(), title: photo.alt || `Image ${photo.id}`, image: photo.src.medium, url: photo.src.original })));
        } catch (err) {
            setError(err.message);
            showToast({ title: 'Error', description: 'Failed to load images', color: 'danger', shouldShowTimeoutProgress: true, timeout: 3000 });
        } finally {
            setLoading(false);
        }
    };

    const fetchLibraryImages = async () => {
        try {
            const response = await pixAPI.getLibrary(designConfig.client_id);
            if (response.success && response.data) {
                setLibraryImages(response.data.filter(item => item.type === "image").map((item) => ({ id: item.libraryId, src: item.url })));
            } else {
                showToast({ title: 'Error', description: 'Failed to fetch library images', color: 'danger', shouldShowTimeoutProgress: true, timeout: 3000 });
            }
        } catch (err) {
            showToast({ title: 'Error', description: 'Network error fetching library images', color: 'danger', shouldShowTimeoutProgress: true, timeout: 3000 });
        }
    };

    useEffect(() => {
        fetchImages(debouncedSearchQuery);
        fetchLibraryImages();
    }, [debouncedSearchQuery, designConfig.client_id]);

    const handleImagesUploaded = (uploadedImage) => {
        const media = {
            type: uploadedImage.type || 'url',
            url: uploadedImage.mediaUrl || uploadedImage.url || uploadedImage.imageUrl,
            id: uploadedImage.libraryId || `uploaded_${Date.now()}`,
            title: uploadedImage.name || 'Uploaded Image',
            thumbnail: uploadedImage.mediaUrl || uploadedImage.url || uploadedImage.imageUrl,
        };
        onSelect(media);
        setShowUploadModal(false);
    };

    return (
        <div className="mb-6">
            {selectedMedia?.url && (
                <div className="p-3 bg-gray-50 rounded-lg mb-4">
                    <p className="text-sm text-gray-600 mb-2">Selected Image:</p>
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                        <img
                            src={selectedMedia.url}
                            alt={selectedMedia.title || 'Selected Image'}
                            className="w-full md:w-60 h-80 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                            <p className="text-sm font-medium break-words">{selectedMedia.title || selectedMedia.url}</p>
                            <button
                                onClick={() => setShowUploadModal(true)}
                                className="text-xs text-blue-500 hover:text-blue-600 mt-1"
                            >
                                Replace
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex gap-2 mb-4">
                <button
                    onClick={() => setShowUploadModal(true)}
                    className="flex-1 py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                    Upload or Select Image
                </button>
            </div>

            <input
                type="text"
                placeholder="Search images on Pexels"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2 mb-4 border border-gray-300 rounded-lg"
            />

            {loading && <p className="text-sm text-gray-600 text-center">Loading images...</p>}
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-96 overflow-y-auto">
                {images.map((item) => (
                    <div
                        key={item.id}
                        className={`cursor-pointer rounded-lg overflow-hidden border-2 relative ${selectedMedia?.id === item.id ? 'border-blue-500' : 'border-transparent'}`}
                        onClick={() => {
                            const media = { type: 'pexels', url: item.url, id: item.id, title: item.title };
                            onSelect(media);
                            showToast({ title: 'Success', description: `Selected ${item.title}`, color: 'success', shouldShowTimeoutProgress: true, timeout: 3000 });
                        }}
                    >
                        <img src={item.image} alt={item.title} className="w-full h-80 object-cover" />
                        <p className="text-center text-xs p-1 bg-gray-50 truncate">{item.title}</p>
                        {selectedMedia?.id === item.id && (
                            <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1">
                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {showUploadModal && (
                <ImageUpload
                    onClose={() => setShowUploadModal(false)}
                    onImagesUploaded={handleImagesUploaded}
                    libraryImages={libraryImages}
                    setLibraryImages={setLibraryImages}
                    targetType="background"
                    targetId={designConfig.client_id}
                    allowMultiple={false}
                />
            )}
        </div>
    );
};

// MODIFICATION: Updated to hide thumbnail for custom URLs
const VideoSelector = ({ onSelect, selectedMedia }) => {
    const [videoUrl, setVideoUrl] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebounce(searchQuery, 500);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

    const fetchVideos = async (query) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(
                query
                    ? `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=20`
                    : 'https://api.pexels.com/videos/popular?per_page=20',
                { headers: { Authorization: PEXELS_API_KEY  } }
            );
            if (!response.ok) throw new Error('Failed to fetch videos from Pexels');
            const data = await response.json();
            setVideos(data.videos.map(video => ({ id: video.id.toString(), title: video.user.name || `Video ${video.id}`, url: video.video_files[0].link, thumbnail: video.image })));
        } catch (err) {
            setError(err.message);
            showToast({ title: 'Failed to load videos', color: 'danger' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVideos(debouncedSearchQuery);
    }, [debouncedSearchQuery]);

    const handleVideoUrlSubmit = () => {
        if (videoUrl.trim()) {
            const media = { type: 'url', url: videoUrl.trim(), id: `video_${Date.now()}`, title: 'Custom Video URL', thumbnail: null };
            onSelect(media);
            setVideoUrl('');
            showToast({ title: 'Video URL added successfully', color: 'success' });
        } else {
            showToast({ title: 'Please enter a valid video URL', color: 'danger' });
        }
    };

    return (
        <div className="mb-6">
            {selectedMedia?.url && (
                <div className="p-3 bg-gray-50 rounded-lg mb-4">
                    <p className="text-sm text-gray-600 mb-2">Selected Video:</p>
                    {selectedMedia.type !== 'url' ? (
                        <div className="flex flex-col items-start">
                            <img
                                src={selectedMedia.thumbnail || 'https://via.placeholder.com/240x320?text=Video'}
                                alt={selectedMedia.title || 'Selected Video'}
                                className="w-full max-w-[240px] h-80 rounded-lg object-cover"
                            />
                            <div className="w-full max-w-[240px] mt-2">
                                <p className="text-sm font-medium truncate">{selectedMedia.title || selectedMedia.url}</p>
                            </div>
                        </div>
                    ) : (
                         <div className="mt-1">
                            <p className="text-sm font-medium break-words">{selectedMedia.title || selectedMedia.url}</p>
                        </div>
                    )}
                </div>
            )}

          <div className="flex w-full items-center gap-2 md:gap-4 mb-4">
    <input
        type="url"
        placeholder="Enter video URL (YouTube, Vimeo, etc.)"
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
        className="flex-1 p-2 border border-gray-300 rounded-lg w-3/4"
    />
    <button
        onClick={handleVideoUrlSubmit}
        className="px-3 md:px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors w-1/4"
    >
        Add
    </button>
</div>

            <input
                type="text"
                placeholder="Search videos on Pexels"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2 mb-4 border border-gray-300 rounded-lg"
            />

            {loading && <p className="text-sm text-gray-600">Loading videos...</p>}
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-96 overflow-y-auto">
                {videos.map((item) => (
                    <div
                        key={item.id}
                        className={`cursor-pointer rounded-lg overflow-hidden border-2 relative ${selectedMedia?.id === item.id ? 'border-blue-500' : 'border-transparent'}`}
                        onClick={() => {
                            const media = { type: 'pexels', url: item.url, id: item.id, title: item.title, thumbnail: item.thumbnail };
                            onSelect(media);
                            showToast({ title: `Selected ${item.title}`, color: 'success' });
                        }}
                    >
                        <img src={item.thumbnail} alt={item.title} className="w-full h-80 object-cover" />
                        <p className="text-center text-xs p-1 bg-gray-50 truncate">{item.title}</p>
                        {selectedMedia?.id === item.id && (
                            <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1">
                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

// MODIFICATION: Responsive layout (vertical on mobile, horizontal on larger screens)
const FilterSelector = ({ filter, onChange }) => {
    const filters = [
        { value: 'none', label: 'None', preview: 'brightness-100' },
        { value: 'dark', label: 'Dark', preview: 'brightness-75' },
        { value: 'light', label: 'Light', preview: 'brightness-125' },
    ];
    const previewImage = 'url(https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)';

    return (
        <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Image/Video Filter</h3>
            <div className="flex flex-col sm:flex-row gap-2">
                {filters.map((f) => (
                    <div key={f.value} className={`sm:flex-1 p-2 border-2 rounded-lg cursor-pointer relative ${filter === f.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => onChange(f.value)}>
                        <div className={`w-full h-12 bg-cover bg-center rounded mb-1 ${f.preview}`} style={{ backgroundImage: previewImage }}></div>
                        <p className="text-xs text-center font-medium">{f.label}</p>
                        {filter === f.value && (
                            <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1"><svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const DualColorSelector = ({ type, onSelect, gradientType, onGradientTypeChange, colorCount, onColorCountChange, secondaryBackground, onSecondaryBackgroundChange }) => {
    return (
        <div className="mb-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-blue-800">
                    <strong>Desktop version only</strong><br />
                    Dual color layout will only be visible for Desktop Preview.
                </p>
            </div>
            <DualBackgroundTypeSelector selected={type} onSelect={onSelect} />
            {type === 'gradient' && (
                <>
                    <GradientTypeSelector selected={gradientType} onSelect={onGradientTypeChange} />
                    <ColorCountSelector selected={colorCount} onSelect={onColorCountChange} />
                </>
            )}
            {type === 'solid' ? (
                <ColorPicker color={secondaryBackground[0] || '#000000'} onChange={(color) => onSecondaryBackgroundChange([color])} label="Secondary Background Color" />
            ) : (
                <InlineColorPickers colors={secondaryBackground} onChange={onSecondaryBackgroundChange} count={colorCount} label="Secondary Background Color" />
            )}
        </div>
    );
};

const AppearanceCustomizer = () => {
    const { designConfig, updateDesignConfig } = useDesign();
    const userSettings = useSelector((state) => state.auth.userSettings);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);

    const handleUpdate = (updates) => {
        updateDesignConfig(updates);
    };

    const handleBackgroundTypeChange = (type) => {
        const isAllowed = userSettings?.appearance?.[type] || false;
        if (isAllowed) {
            const updates = {
                appearance: { ...designConfig.appearance, background: type },
                page_props: { ...designConfig.page_props }
            };
            if (type === 'gradient') {
                const currentBG = updates.page_props.background;
                const count = updates.page_props.color_count || 2;
                if (!Array.isArray(currentBG)) {
                    updates.page_props.background = Array(count).fill(currentBG || '#ffffff');
                }
            }
            handleUpdate(updates);
        } else {
            setShowUpgradeModal(true);
        }
    };
    
    // MODIFICATION: Fixed logic to handle custom video URLs
    const handleMediaChange = (media) => {
        const isVideo = media.url.includes('videos.pexels.com') ||
            media.url.includes('youtube.com') ||
            media.url.includes('vimeo.com') ||
            designConfig.appearance?.background === 'video';

        handleUpdate({
            appearance: {
                ...designConfig.appearance,
                background: isVideo ? 'video' : 'image',
                media_source: media.type,
                background_library_id: media.id,
                background_image_url: !isVideo ? media.url : designConfig.appearance.background_image_url,
                background_video_url: isVideo ? media.url : designConfig.appearance.background_video_url,
                background_thumbnail: media.thumbnail || null,
                image_title: !isVideo ? media.title : designConfig.appearance.image_title,
                video_title: isVideo ? media.title : designConfig.appearance.video_title,
            }
        });
    };

    const handleColorChange = (key, value) => {
        const keyMap = {
            pageBackground: { page_props: { ...designConfig.page_props, background: value } },
            headerTextAndIcons: { page_props: { ...designConfig.page_props, 'header-text-icons': value } },
            linkBlockBackground: { link_block: { ...designConfig.link_block, background: value } },
            linkBlockText: { link_block: { ...designConfig.link_block, text: value } },
            secondaryBackground: { desktop_background: { ...designConfig.desktop_background, background: value } }
        };
        if (keyMap[key]) handleUpdate(keyMap[key]);
    };

    const handleGradientPropChange = (prop, value) => {
        handleUpdate({ page_props: { ...designConfig.page_props, [prop]: value } });
    };

    const handleColorCountChange = (count) => {
        const currentColors = Array.isArray(designConfig.page_props?.background) ? designConfig.page_props.background : [designConfig.page_props?.background || '#ffffff'];
        const newColors = count > currentColors.length ? [...currentColors, ...Array(count - currentColors.length).fill(currentColors[currentColors.length - 1] || '#ffffff')] : currentColors.slice(0, count);
        handleUpdate({ page_props: { ...designConfig.page_props, color_count: count, background: newColors } });
    };

    const handleDualColorPropChange = (prop, value) => {
        handleUpdate({ desktop_background: { ...designConfig.desktop_background, [prop]: value } });
    };

    const handleDualColorCountChange = (count) => {
        const currentColors = Array.isArray(designConfig.desktop_background?.background) ? designConfig.desktop_background.background : [designConfig.desktop_background?.background || '#000000'];
        const newColors = count > currentColors.length ? [...currentColors, ...Array(count - currentColors.length).fill(currentColors[currentColors.length - 1] || '#000000')] : currentColors.slice(0, count);
        handleUpdate({ desktop_background: { ...designConfig.desktop_background, color_count: count, background: newColors } });
    };

    const handleDualColorTypeChange = (type) => {
        const updates = { desktop_background: { ...designConfig.desktop_background, type } };
        const currentBG = Array.isArray(designConfig.desktop_background?.background) ? designConfig.desktop_background.background : [designConfig.desktop_background?.background || '#000000'];
        if (type === 'solid') {
            updates.desktop_background.background = [currentBG[0]];
        } else {
            const count = updates.desktop_background.color_count || 2;
            const newColors = [...currentBG];
            while (newColors.length < count) {
                newColors.push(newColors[newColors.length - 1] || '#000000');
            }
            updates.desktop_background.background = newColors.slice(0, count);
        }
        if (designConfig.page_props?.background) {
            updates.page_props = {
                ...designConfig.page_props,
                background: Array.isArray(designConfig.page_props.background) ? [...designConfig.page_props.background] : [designConfig.page_props.background || '#000000'],
            };
        }
        handleUpdate(updates);
    };

    const renderBackgroundContent = () => {
        switch (designConfig.appearance?.background) {
            case 'gradient':
                return (
                    <>
                        <GradientTypeSelector selected={designConfig.page_props?.gradient_type || 'linear'} onSelect={(val) => handleGradientPropChange('gradient_type', val)} />
                        <ColorCountSelector selected={designConfig.page_props?.color_count || 2} onSelect={handleColorCountChange} />
                    </>
                );
            case 'image':
                return (
                    <>
                        <ImageSelector onSelect={handleMediaChange} selectedMedia={{ id: designConfig.appearance?.background_library_id, url: designConfig.appearance.background_image_url, title: designConfig.appearance.image_title, type: designConfig.appearance.media_source }} />
                        <FilterSelector filter={designConfig.page_props?.filter || 'none'} onChange={(val) => handleGradientPropChange('filter', val)} />
                    </>
                );
            case 'video':
                return (
                    <>
                        <VideoSelector onSelect={handleMediaChange} selectedMedia={{ id: designConfig.appearance?.background_library_id, url: designConfig.appearance.background_video_url, title: designConfig.appearance.video_title, thumbnail: designConfig.appearance.background_thumbnail, type: designConfig.appearance.media_source }} />
                        <FilterSelector filter={designConfig.page_props?.filter || 'none'} onChange={(val) => handleGradientPropChange('filter', val)} />
                    </>
                );
            case 'dual_color':
                return (
                    <DualColorSelector
                        type={designConfig.desktop_background?.type || 'solid'}
                        onSelect={handleDualColorTypeChange}
                        gradientType={designConfig.desktop_background?.gradient_type || 'linear'}
                        onGradientTypeChange={(val) => handleDualColorPropChange('gradient_type', val)}
                        colorCount={designConfig.desktop_background?.color_count || 2}
                        onColorCountChange={handleDualColorCountChange}
                        secondaryBackground={Array.isArray(designConfig.desktop_background?.background) ? designConfig.desktop_background.background : [designConfig.desktop_background?.background || '#000000']}
                        onSecondaryBackgroundChange={(colors) => handleColorChange('secondaryBackground', colors)}
                    />
                );
            default:
                return null;
        }
    };

    const renderBackgroundSection = () => {
        const backgroundType = designConfig.appearance?.background;
        const pageBackground = designConfig.page_props?.background || '#ffffff';
        const colorCount = designConfig.page_props?.color_count || 2;

        if (backgroundType === 'solid' || backgroundType === 'dual_color') {
            return <ColorPicker color={Array.isArray(pageBackground) ? pageBackground[0] : pageBackground} onChange={(color) => handleColorChange('pageBackground', color)} label="Background Color" />;
        }
        if (backgroundType === 'gradient') {
            return <InlineColorPickers colors={Array.isArray(pageBackground) ? pageBackground : Array(colorCount).fill(pageBackground)} onChange={(colors) => handleColorChange('pageBackground', colors)} count={colorCount} label="Background Colors" />;
        }
        return null;
    };

    if (!designConfig) return <div className="flex items-center justify-center h-screen">Loading...</div>;

    return (
        <div className="bg-gray-50 flex-col flex items-center justify-center w-full min-h-screen mx-4">
            <h1 className="p-0 text-2xl w-full font-bold text-gray-900 mb-6">Appearance Customizer</h1>
            <div className="w-full bg-white rounded-[20px] border border-gray-200 p-6">
                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Background</h2>
                    <BackgroundTypeSelector selected={designConfig.appearance?.background || 'solid'} onSelect={handleBackgroundTypeChange} />
                    {renderBackgroundContent()}
                </div>
                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Page</h2>
                    <div className="space-y-2">
                        {renderBackgroundSection()}
                        <ColorPicker color={designConfig.page_props?.['header-text-icons'] || '#080808'} onChange={(color) => handleColorChange('headerTextAndIcons', color)} label="Header Text & Icons Color" />
                    </div>
                </div>
                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Link Block</h2>
                    <div className="space-y-2">
                        <ColorPicker color={designConfig.link_block?.background || '#FF6B6B'} onChange={(color) => handleColorChange('linkBlockBackground', color)} label="Background Color" />
                        <ColorPicker color={designConfig.link_block?.text || '#FFFFFF'} onChange={(color) => handleColorChange('linkBlockText', color)} label="Text Color" />
                    </div>
                </div>
            </div>
            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description="This background type is a Pro feature. Upgrade your plan to unlock more stunning designs."
            />
        </div>
    );
};

export default AppearanceCustomizer;