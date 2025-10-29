import React from 'react';
import './accordion-overrides.css';
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Card, CardHeader, CardBody, Checkbox, Progress, Button,
    Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,
} from '@heroui/react';
import { ChevronLeft, ChevronDown, Upload, Trash2, X } from 'lucide-react';
import pixAPI from '../../services/pix';
import showToast from '../../utils/toast';
import UpgradeToPro from '../common/UpgradeToPro';
import { paymentApi } from '../../services/payment';
import { fetchClientStorage } from '../../redux/actions/authActions';
import { round } from 'lodash';

const DeleteProgressIndicator = ({ isVisible, totalCount, processedCount, onClose }) => {
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        if (processedCount > 0 && processedCount === totalCount) {
            setIsComplete(true);
            const timer = setTimeout(() => {
                onClose(); 
            }, 2000); 

            return () => clearTimeout(timer);
        }
    }, [processedCount, totalCount, onClose]);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 w-80 z-[100]">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-900">
                    {isComplete ? 'Deletion Complete' : 'Deleting Items'}
                </h3>
                <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
                    <X className="w-4 h-4 text-gray-500" />
                </button>
            </div>
            <div>
                <p className="text-xs text-gray-600 text-left mb-2">
                    {`Processed ${processedCount} of ${totalCount}...`}
                </p>
                <Progress aria-label="Deleting..." value={totalCount > 0 ? (processedCount / totalCount) * 100 : 0} />
            </div>
        </div>
    );
};


const DeleteButton = ({ onClick }) => {
    return (
        <button onClick={onClick}>
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.66732 7.33333V13.1667M6.33398 7.33333V13.1667M3.00065 4V13.8333C3.00065 14.7668 3.00065 15.2331 3.18231 15.5897C3.3421 15.9033 3.59688 16.1587 3.91048 16.3185C4.26665 16.5 4.73315 16.5 5.66474 16.5H10.3366C11.2682 16.5 11.734 16.5 12.0901 16.3185C12.4037 16.1587 12.6594 15.9033 12.8192 15.5897C13.0007 15.2335 13.0007 14.7675 13.0007 13.8359V4M3.00065 4H4.66732M3.00065 4H1.33398M4.66732 4H11.334M4.66732 4C4.66732 3.22343 4.66732 2.83534 4.79418 2.52905C4.96334 2.12067 5.28758 1.79602 5.69596 1.62687C6.00225 1.5 6.39075 1.5 7.16732 1.5H8.83398C9.61055 1.5 9.99884 1.5 10.3051 1.62687C10.7135 1.79602 11.0379 2.12067 11.207 2.52905C11.3339 2.83534 11.334 3.22343 11.334 4M11.334 4H13.0007M13.0007 4H14.6673" stroke="#F31260" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    )
}

const SoundCard = ({ sound, onDelete }) => {
    const uploadedAt = sound?.uploadedAt || sound?.uploaded_at || sound?.createdAt || sound?.uploadedAt;
    let dateStr = 'unknown';
    try {
        const d = new Date(uploadedAt);
        if (!isNaN(d)) {
            dateStr = d.toISOString().slice(0, 10);
        }
    } catch (e) {
        // keep unknown
    }
    const filename = `audio_${dateStr}.mp3`;

    return (
        <div className='flex flex-row justify-between items-center p-3 sm:p-4 border border-[#E4E4E7] rounded-lg bg-white'>
            <div className='flex flex-col gap-2'>
                <div className='flex flex-row gap-2 items-center'>
                    <div className='w-8 h-8 bg-[#F15A47] rounded-lg flex justify-center items-center'>
                        <svg width="12" height="16" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.99935 9.00065C4.99935 9.44268 4.82375 9.8666 4.51119 10.1792C4.19863 10.4917 3.77471 10.6673 3.33268 10.6673C2.89065 10.6673 2.46673 10.4917 2.15417 10.1792C1.84161 9.8666 1.66602 9.44268 1.66602 9.00065C1.66602 8.55862 1.84161 8.1347 2.15417 7.82214C2.46673 7.50958 2.89065 7.33398 3.33268 7.33398C3.77471 7.33398 4.19863 7.50958 4.51119 7.82214C4.82375 8.1347 4.99935 8.55862 4.99935 9.00065ZM4.99935 9.00065V1.33398C6.66602 1.33398 8.99935 3.00065 7.99935 6.00065" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <h4 className='p-0 text-sm sm:text-base'>{filename}</h4>
                </div>
                <p className='text-[#71717A] text-xs sm:text-sm'>Size : 1MB</p>
            </div>
            <DeleteButton onClick={() => onDelete && onDelete(sound.libraryId)} />
        </div>
    )
}

const StoredSounds = ({ librarySounds, setLibrarySounds }) => {
    const dispatch = useDispatch();

    const handleDeleteSound = async (libraryId) => {
        try {
            const response = await pixAPI.deleteMedia(libraryId);
            const success = response?.success ?? response?.data?.success ?? false;
            if (success) {
                if (typeof setLibrarySounds === 'function') {
                    setLibrarySounds(prev => prev.filter(s => s.libraryId !== libraryId));
                }
                showToast({ title: 'Success', description: 'Sound deleted successfully', color: 'success' });
                dispatch(fetchClientStorage());
            } else {
                showToast({ title: 'Error', description: 'Failed to delete sound', color: 'danger' });
            }
        } catch (err) {
            console.error('Error deleting sound', err);
            showToast({ title: 'Error', description: 'Failed to delete sound', color: 'danger' });
        }
    };

    return (
        <div className='flex flex-col gap-4 ml-2'>
            <h3>Sounds</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {librarySounds.map(sound => (
                    <SoundCard key={sound.libraryId} sound={sound} onDelete={handleDeleteSound} />
                ))}
            </div>
        </div>
    )
}

const StoredImages = ({ libraryImages, setLibraryImages }) => {
    const dispatch = useDispatch();
    const [selectedImages, setSelectedImages] = useState([]);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteProgress, setDeleteProgress] = useState({ processed: 0, total: 0 });

    const toggleSelectAll = () => {
        if (!libraryImages || libraryImages.length === 0) return;
        if (selectedImages.length === libraryImages.length) {
            setSelectedImages([]);
        } else {
            const all = libraryImages.map(img => ({ id: img.libraryId, url: img.url }));
            setSelectedImages(all);
        }
    }

    const toggleSelect = (image) => {
        setSelectedImages(prev =>
            prev.some(item => item.id === image.libraryId)
                ? prev.filter(item => item.id !== image.libraryId)
                : [...prev, { id: image.libraryId, url: image.url }]
        );
    }

    const handleDeleteImages = async () => {
        if (selectedImages.length === 0) return;
    
        setDeleteProgress({ processed: 0, total: selectedImages.length });
        setIsDeleting(true);
    
        let successCount = 0;
        const totalToDelete = selectedImages.length;
        
        for (const imageItem of selectedImages) {
            try {
                const response = await pixAPI.deleteMedia(imageItem.id);
                if (response?.success) {
                    successCount++;
                } else {
                    console.error('Failed to delete an image:', response);
                }
            } catch (err) {
                console.error('Error deleting image', err);
            }
            // Update progress after each attempt
            setDeleteProgress(prev => ({ ...prev, processed: prev.processed + 1 }));
        }
    
        // The progress indicator will close itself.
        // Once all API calls are done, we can show the toasts and update the data.
        setSelectedImages([]);
        
        // Fetch the latest data after all deletions are done
        if (successCount > 0) {
            dispatch(fetchClientStorage());
        }

        // Show summary toasts
        if (successCount > 0) {
            showToast({ title: 'Success', description: `${successCount} of ${totalToDelete} image(s) deleted.`, color: 'success' });
        }
        if (successCount < totalToDelete) {
            showToast({ title: 'Error', description: `${totalToDelete - successCount} image(s) could not be deleted.`, color: 'danger' });
        }
    };

    const handleCancelSelection = () => {
        setSelectedImages([]);
    }

    return (
        <>
            <DeleteProgressIndicator
                isVisible={isDeleting}
                processedCount={deleteProgress.processed}
                totalCount={deleteProgress.total}
                onClose={() => {
                    setIsDeleting(false);
                    // Refresh images after the modal closes
                    dispatch(fetchClientStorage()).then(() => {
                        pixAPI.getLibrary().then(response => {
                            if (response.success) {
                                setLibraryImages(response.data.filter(item => item.type === "image"));
                            }
                        });
                    });
                }}
            />
            <div className='flex flex-col gap-4 ml-2 border border-[#E4E4E7] rounded-lg p-4'>
                <div className='flex flex-row justify-between items-center'>
                    <h3 className='p-0 text-base font-semibold'>
                        {selectedImages.length > 0 ? `${selectedImages.length} image(s) selected` : 'Images'}
                    </h3>
                    <div>
                        <div className='flex flex-row items-center gap-4 justify-center'>
                            <button
                                className='bg-transparent hover:bg-gray-100 flex justify-center items-center gap-2 px-2 py-1 rounded'
                                onClick={toggleSelectAll}
                                aria-pressed={libraryImages && libraryImages.length > 0 && selectedImages.length === libraryImages.length}
                            >
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.5 6.5V15.1667C1.5 15.6334 1.5 15.8666 1.59083 16.0448C1.67072 16.2016 1.79811 16.3294 1.95492 16.4093C2.133 16.5 2.36625 16.5 2.83205 16.5H11.5001M13.1667 5.66667L9.83333 9L8.16667 7.33333M4.83333 10.5002V4.16683C4.83333 3.23341 4.83333 2.76635 5.01499 2.40983C5.17478 2.09623 5.42956 1.84144 5.74316 1.68166C6.09968 1.5 6.56674 1.5 7.50016 1.5H13.8335C14.7669 1.5 15.2334 1.5 15.5899 1.68166C15.9035 1.84144 16.1587 2.09623 16.3185 2.40983C16.5002 2.76635 16.5002 3.23308 16.5002 4.16648L16.5002 10.4998C16.5002 11.4333 16.5002 11.9 16.3185 12.2565C16.1587 12.5701 15.9035 12.8254 15.5899 12.9852C15.2337 13.1667 14.7679 13.1667 13.8363 13.1667H7.49742C6.56583 13.1667 6.09933 13.1667 5.74316 12.9852C5.42956 12.8254 5.17478 12.5702 5.01499 12.2566C4.83333 11.9001 4.83333 11.4336 4.83333 10.5002Z" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <p className='hidden sm:block text-sm'>
                                    {libraryImages && libraryImages.length > 0 && selectedImages.length === libraryImages.length
                                        ? 'Deselect All'
                                        : 'Select All'}
                                </p>
                            </button>
                            {selectedImages.length > 0 && (
                                <>
                                    <DeleteButton onClick={handleDeleteImages} />
                                    <button
                                        className='py-2 px-4 bg-[#F4F4F5] text-black text-sm rounded-lg border border-[#D4D4D8]'
                                        onClick={handleCancelSelection}>
                                        Cancel
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 scrollbar-default scrollbar-thumb-rounded scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                    {libraryImages.length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                            <Upload className="mx-auto text-gray-400 mb-4 h-10 w-10" />
                            <p className="text-gray-600 font-medium mb-2">No images in your library</p>
                            <p className="text-sm text-gray-500">Upload images to start building your collection</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4 max-h-[60vh]">
                            {libraryImages.map(image => (
                                <div
                                    key={image.libraryId}
                                    className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-[#605BFF] cursor-pointer transition-all"
                                    onClick={() => toggleSelect(image)}
                                >
                                    <img src={image.url} alt={image.alt || image.filename || 'Library image'} className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform" />
                                    <div className="absolute top-2 right-2">
                                        <Checkbox
                                            isSelected={selectedImages.some(item => item.id === image.libraryId)}
                                            onValueChange={() => toggleSelect(image)}
                                            onClick={e => e.stopPropagation()}
                                            classNames={{ base: "p-1" }}
                                            aria-label={`select-image-${image.libraryId}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

const storagePlans = [
    { id: 1, label: "1 GB", price: 300, value: 1 },
    { id: 2, label: "5 GB", price: 1080, value: 5 },
    { id: 3, label: "10 GB", price: 1944, value: 10 },
    { id: 4, label: "25 GB", price: 4320, value: 25 },
    { id: 5, label: "50 GB", price: 7560, value: 50 },
    { id: 6, label: "100 GB", price: 12960, value: 100 },
    { id: 7, label: "200 GB", price: 21600, value: 200 },
];

const UpgradeStorageModal = ({ isOpen, onClose }) => {
    const { username, fullName, email } = useSelector((state) => state.auth);
    const [selectedPlan, setSelectedPlan] = useState(storagePlans[0]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [quantityDropdownOpen, setQuantityDropdownOpen] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const planRef = useRef(null);
    const quantityRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                planRef.current && !planRef.current.contains(event.target) &&
                quantityRef.current && !quantityRef.current.contains(event.target)
            ) {
                setDropdownOpen(false);
                setQuantityDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelectPlan = (plan) => {
        setSelectedPlan(plan);
        setDropdownOpen(false);
    };

    const handleSelectQuantity = (q) => {
        setQuantity(q);
        setQuantityDropdownOpen(false);
    };

    const totalPrice = selectedPlan.price * quantity;

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const [isProcessingPayment, setIsProcessingPayment] = useState(false);

    const handleProceedToPay = async (amount) => {
        try {
            setIsProcessingPayment(true);
            const isScriptLoaded = await loadRazorpayScript();
            if (!isScriptLoaded) {
                alert("Failed to load payment gateway. Please try again.");
                return;
            }

            const orderResponse = await paymentApi.createOrder(
                amount * 100, "Upgrade Storage", null, null, null,
                { plan: selectedPlan.value, quantity: quantity }
            );

            if (!orderResponse.success) {
                throw new Error(orderResponse.message || "Failed to create order");
            }

            const { order } = orderResponse;
            onClose();

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "SocialAddress",
                description: `Upgrade Storage`,
                order_id: order.id,
                prefill: { name: fullName, email: email || "", contact: "" },
                theme: { color: "#605BFF" },
                handler: async function (response) {
                    try {
                        setIsProcessingPayment(true);
                        const verifyResponse = await paymentApi.verifyPayment(
                            response.razorpay_order_id,
                            response.razorpay_payment_id,
                            response.razorpay_signature,
                            null
                        );

                        if (verifyResponse.success) {
                            showToast({ title: "🎉 Payment Successful", description: `Upgrade Storage is successful!`, color: "success" });
                            setTimeout(() => window.location.reload(), 1500);
                        } else {
                            throw new Error(verifyResponse.message || "Payment verification failed");
                        }
                    } catch (error) {
                        console.error("Payment verification error:", error);
                        alert("❌ Payment completed but verification failed. Please contact support.");
                    } finally {
                        setIsProcessingPayment(false);
                    }
                },
                modal: {
                    ondismiss: function () {
                        console.log("Payment modal dismissed");
                        setIsProcessingPayment(false);
                    },
                },
            };
            
            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (error) {
            console.error("Payment error:", error);
            alert(`❌ ${error.message || "Failed to initiate payment. Please try again."}`);
            setIsProcessingPayment(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} backdrop="blur" className="flex flex-col gap-4 mt-2 overflow-visible">
            <ModalContent className="rounded-xl bg-white w-96 p-1">
                <ModalHeader className="flex flex-col justify-center items-start gap-1 pt-2 pb-2">
                    <div className="flex items-center gap-2"><h2 className="text-xl font-bold">Upgrade Storage</h2></div>
                    <p className="text-sm font-medium mt-1">Upgrade your storage plan to get more space for your files, images, and audio</p>
                </ModalHeader>
                <ModalBody className="flex flex-col gap-4">
                    <div className="flex gap-3 w-full">
                        <div className="flex flex-col gap-1 relative flex-1" ref={planRef}>
                            <label className="text-sm font-semibold mb-1">Plans</label>
                            <div className="border border-gray-300 rounded-md px-3 py-2 flex justify-between items-center cursor-pointer hover:border-[#605BFF]" onClick={() => setDropdownOpen(!dropdownOpen)}>
                                <span>{selectedPlan.label}</span>
                                <ChevronDown className="w-4 h-4 text-gray-500" />
                            </div>
                            {dropdownOpen && (
                                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg z-10 max-h-52 overflow-y-auto">
                                    {storagePlans.map((plan) => (
                                        <div key={plan.id} className="px-3 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectPlan(plan)}>{plan.label}</div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col gap-1 relative w-24" ref={quantityRef}>
                            <label className="text-sm font-semibold mb-1">Quantity</label>
                            <div className="border border-gray-300 rounded-md px-3 py-2 flex justify-between items-center cursor-pointer hover:border-[#605BFF]" onClick={() => setQuantityDropdownOpen(!quantityDropdownOpen)}>
                                <span>{quantity}</span>
                                <ChevronDown className="w-4 h-4 text-gray-500" />
                            </div>
                            {quantityDropdownOpen && (
                                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg z-50">
                                    {[1, 2, 3, 4, 5].map((q) => (
                                        <div key={q} className="px-3 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectQuantity(q)}>{q}</div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="text-sm text-gray-700">
                        <div className="flex justify-between font-semibold text-black text-base">
                            <span>Total Price:</span>
                            <span>₹{totalPrice}</span>
                        </div>
                    </div>
                </ModalBody>
                <ModalFooter className="w-full flex justify-between items-center gap-3 pb-4">
                    <Button variant="ghost" className="text-[#605BFF] font-medium rounded-lg border-1 flex-1" onPress={onClose}>Cancel</Button>
                    <Button className="bg-[#605BFF] hover:bg-[#4f49c6] text-white px-4 py-2 rounded-lg font-medium flex-1" onPress={() => handleProceedToPay(totalPrice)} isLoading={isProcessingPayment} disabled={isProcessingPayment}>Upgrade</Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}

const StorageTab = () => {
    const dispatch = useDispatch();
    const { client_id, userSettings, usedStorage, totalStorage } = useSelector((state) => state.auth);
    
    const [libraryImages, setLibraryImages] = useState([]);
    const [librarySounds, setLibrarySounds] = useState([]);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [showUpgradeStorageModal, setShowUpgradeStorageModal] = useState(false);
    
    const handleUpgradeClick = () => {
        if (userSettings?.upgrade_storage) {
            setShowUpgradeStorageModal(true)
        } else {
            setShowUpgradeModal(true);
        }
    };

    useEffect(() => {
        dispatch(fetchClientStorage());

        const fetchLibraryContent = async () => {
            if (!client_id) return;
            try {
                const response = await pixAPI.getLibrary(client_id);
                if (response.success && Array.isArray(response.data)) {
                    setLibraryImages(response.data.filter(item => item.type === "image"));
                    setLibrarySounds(response.data.filter(item => item.type === "audio"));
                }
            } catch {
                console.error("Error fetching library content");
            }
        }

        fetchLibraryContent();
    }, [client_id, dispatch]);
    // utils/formatStorage.js
    function formatStorage(sizeInMB) {
        if (sizeInMB >= 1024) {
            return `${round(sizeInMB / 1024)}GB ${round(sizeInMB % 1024)}MB`;
        } else {
            return `${round(sizeInMB)}MB`;
        }
    }


    return (
        <div className='w-full flex flex-col justify-center gap-6 mb-28 sm:mb-10'>
            <Card key={"storage-progress"} className='w-full p-3 sm:p-4 md:p-6 border border-[#D4D4D8]' shadow='none'>
                <CardHeader className='flex justify-between items-center'>
                    <h3 className='p-0 text-base sm:text-lg md:text-xl'>Storage</h3>
                    <Button
                        className='px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm bg-[#F4F4F5] text-black rounded-[14px] border border-[#D4D4D8]'
                        onPress={handleUpgradeClick}
                        data-focus="border border-[#D4D4D8] bg-[#F4F4F5]"
                    >
                        Upgrade Storage
                    </Button>
                </CardHeader>
                <CardBody className='flex flex-col'>
                    <div className='flex flex-col'>
                        <Progress
                            className=''
                            value={totalStorage > 0 ? usedStorage : 0}
                            label="Usage"
                            showValueLabel={true}
                            maxValue={totalStorage > 0 ? totalStorage : 1}
                            valueLabel={<span className='text-xs sm:text-sm'>{formatStorage(usedStorage)} used out of {formatStorage(totalStorage)}</span>}
                        />
                    </div>
                </CardBody>
            </Card>

            {librarySounds.length > 0 && (
                <StoredSounds librarySounds={librarySounds} setLibrarySounds={setLibrarySounds} />
            )}
            
            <StoredImages libraryImages={libraryImages} setLibraryImages={setLibraryImages} />

            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description="You've reached your storage limit. Upgrade your plan to get more space for your images, audio, and other assets."
            />
            <UpgradeStorageModal
                isOpen={showUpgradeStorageModal}
                onClose={() => setShowUpgradeStorageModal(false)}
            />
        </div>
    )
}

export default StorageTab;