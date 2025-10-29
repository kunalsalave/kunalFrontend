import "./accordion-overrides.css";
import { useState, useEffect, useRef } from "react";
import {
    Card,
    CardHeader,
    CardBody,
    CardFooter,
    Divider,
    Accordion,
    AccordionItem,
    Input,
    Button,
    Radio,
    RadioGroup,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    useDisclosure,
    Checkbox,
    CheckboxGroup
} from "@heroui/react";
import { ChevronDown } from "lucide-react";
import { settingsApi } from "../../services/settings";
import showToast from "../../utils/showToast";
import { useSelector } from "react-redux";

const UpdateProfileModal = ({
    name,
    email,
    openUpdateProfileModal,
    handleProfileUpdateModalClose,
    setName,
    setEmail,
    onUpdateProfileClose,
    setIsEmailChange,
}) => {
    const [newName, setNewName] = useState(name);
    const [newEmail, setNewEmail] = useState(email);
    const [isLoading, setIsLoading] = useState(false);

    const handleSaveNameAndEmail = async () => {
        setIsLoading(true);

        try {
            // Only send the values that have actually changed
            const nameChanged = newName !== name;
            const emailChanged = newEmail !== email;

            // Basic validation
            if (nameChanged && (!newName || newName.trim() === "")) {
                showToast({
                    title: "Name cannot be empty",
                    color: "danger",
                });
                setIsLoading(false);
                return;
            }

            if (emailChanged && (!newEmail || newEmail.trim() === "")) {
                showToast({
                    title: "Email cannot be empty",
                    color: "danger",
                });
                setIsLoading(false);
                return;
            }

            if (!nameChanged && !emailChanged) {
                showToast({
                    title: "No changes to save",
                    description: "You haven't made any changes to your profile",
                    color: "warning",
                });
                onUpdateProfileClose();
                setIsLoading(false);
                return;
            }

            const response = await settingsApi.updateDetails(
                nameChanged ? newName.trim() : null,
                emailChanged ? newEmail.trim() : null
            );

            if (response.success) {
                // Update the parent component state only if API call was successful
                if (nameChanged) setName(newName.trim());
                if (emailChanged) setEmail(newEmail.trim());

                console.log("res emial", response)

                if (response.success) {
                    setIsEmailChange(true);
                    showToast({
                        title: "Email verification required",
                        description:
                            "Please check your email for OTP verification",
                        color: "warning",
                    });
                } else {
                    showToast({
                        title: "Profile updated successfully",
                        color: "success",
                    });
                }
            } else {
                showToast({
                    title: response.message || "Failed to update profile",
                    color: "danger",
                });
            }
        } catch (error) {
            console.error("Error updating profile:", error);
            showToast({
                title: "Failed to update profile",
                description: "Please try again later",
                color: "danger",
            });
        } finally {
            setIsLoading(false);
        }

        onUpdateProfileClose();
    };

    useEffect(() => {
        setNewName(name);
        setNewEmail(email);
    }, [name, openUpdateProfileModal, email]);

    return (
        <Modal
            className="pb-2"
            isOpen={openUpdateProfileModal}
            onClose={handleProfileUpdateModalClose}
        >
            <ModalContent>
                <ModalHeader>
                    <div className="text-base">Profile Information</div>
                </ModalHeader>

                <ModalBody>
                    <div className="flex flex-col justify-center gap-6">
                        <div className="flex flex-col justify-center gap-4">
                            <div className="flex flex-col">
                                <label className="text-xs font-medium text-gray-700 mb-1">
                                    Name
                                    <span className="ml-1 text-[#F31260]">
                                        *
                                    </span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    className="w-full bg-[#F4F4F5] rounded-[12px] px-3 py-2 text-sm focus:outline-none h-[38px]"
                                />
                            </div>
                            {/* Email */}
                            <div className="flex flex-col">
                                <label className="text-xs font-medium text-gray-700 mb-1">
                                    Email
                                    <span className="ml-1 text-[#F31260]">
                                        *
                                    </span>
                                </label>
                                <input
                                    type="email"
                                    value={newEmail}
                                    onChange={(e) =>
                                        setNewEmail(e.target.value)
                                    }
                                    placeholder="Enter your email"
                                    className="w-full bg-[#F4F4F5] rounded-[12px] px-3 py-2 text-sm focus:outline-none h-[38px]"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            <Button
                                className="bg-[#F4F4F5] border border-[#D4D4D8] rounded-[14px]"
                                data-focus="bg-[#F4F4F5] border border-[#D4D4D8]"
                                size="md"
                                onPress={onUpdateProfileClose}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="bg-[#605BFF] text-white rounded-[14px]"
                                data-focus="bg-[#605BFF] text-white"
                                size="md"
                                onPress={handleSaveNameAndEmail}
                                isLoading={isLoading}
                                disabled={isLoading}
                            >
                                {isLoading ? "Saving..." : "Save"}
                            </Button>
                        </div>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
};

const OtpInput = ({ otp, setOtp }) => {
    const inputsRef = useRef([]);

    const handleChange = (value, index) => {
        if (/[^0-9]/.test(value)) return; // allow only numbers

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // auto move to next
        if (value && index < 5) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    return (
        <div className="flex gap-2">
            {otp.map((digit, index) => (
                <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    ref={(el) => (inputsRef.current[index] = el)}
                    className="w-10 h-10 text-center bg-[#F4F4F5] rounded-lg 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
            ))}
        </div>
    );
};

const ProfileTab = () => {
    const { is_verified: isVerified } = useSelector((state) => state.auth);

    // Store answers by client type
    const [answers, setAnswers] = useState({
        creator: [],
        business: [],
        personal: []
    });
    
    // Temporary answers for current client type
    const [tempAnswers, setTempAnswers] = useState([]);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

    const [questions, setQuestions] = useState([]);
    const [email, setEmail] = useState("");
    const [clientType, setClientType] = useState("");
    const [is_verified, setIsVerified] = useState(isVerified);
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [isEmailChange, setIsEmailChange] = useState(false);
    const [otp, setOtp] = useState(new Array(6).fill(""));

    // Password change form state
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    // const [openUpdateProfileModal, setOpenUpdateProfileModal] = useState(false);

    const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

    const [isSaving, setIsSaving] = useState(false);

    const [otherInputs, setOtherInputs] = useState({});
const [showOtherInputs, setShowOtherInputs] = useState({});

// Add these helper functions before the handleAnswerChange function
const handleOtherInputChange = (questionId, value) => {
    setOtherInputs(prev => ({
        ...prev,
        [questionId]: value
    }));
};

const getOtherInputValue = (questionId) => {
    return otherInputs[questionId] || "";
};

const shouldShowOtherInput = (questionId) => {
    return showOtherInputs[questionId] || false;
};

    // Use HeroUI's useDisclosure hook for modals
    const {
        isOpen: isVerifyEmailOpen,
        onOpen: onVerifyEmailOpen,
        onClose: onVerifyEmailClose,
    } = useDisclosure();

    const {
        isOpen: isChangePasswordOpen,
        onOpen: onChangePasswordOpen,
        onClose: onChangePasswordClose,
    } = useDisclosure();

    const {
        isOpen: openUpdateProfileModal,
        onOpen: onUpdateProfileOpen,
        onClose: onUpdateProfileClose,
    } = useDisclosure();

    useEffect(() => {
        if (!clientType) return;

        const fetchQuestions = async () => {
            try {
                setIsLoadingQuestions(true);
                const response = await settingsApi.getQuestions(clientType);
                console.log(
                    "Fetching questions for client type:",
                    clientType,
                    response
                );

                if (response.success) {
                    setQuestions(response.questions || []);
                } else {
                    console.error(
                        "Failed to fetch questions:",
                        response.message
                    );
                    showToast({
                        title: "Failed to fetch questions",
                        color: "danger",
                    });
                }
            } catch (err) {
                console.error("Error fetching questions:", err);
                showToast({
                    title: "Failed to fetch questions",
                    color: "danger",
                });
            } finally {
                setIsLoadingQuestions(false); // stop loading
            }
        };

        fetchQuestions();
    }, [clientType]); // runs every time clientType changes

    
    // useEffect(() => {
    //     fetchProfileDetails()
    // }, [email, is_verified]);

    const fetchProfileDetails = async () => {
        setLoading(true);
        try {
            const response = await settingsApi.getProfileDetails();
            console.log("Profile details response:", response);

            if (response.success) {
                console.log("Profile details fetched successfully", response);
                setEmail(response.email);
                setIsVerified(response.is_verified);
                setName(response.name);
                
                // Initialize answers structure
                const groupedAnswers = {
                    creator: [],
                    business: [],
                    personal: []
                };

                // Group answers by client type - ensure each answer has client_type
                (response?.answers || []).forEach(answer => {
                    const answerClientType = (answer.client_type || response.client_type).toLowerCase();
                    if (groupedAnswers[answerClientType]) {
                        groupedAnswers[answerClientType].push({
                            question_id: answer.question_id,
                            answer_text: answer.answer_text || [],
                            client_type: answerClientType
                        });
                    }
                });

                const normalizedClientType = response.client_type?.toLowerCase();
                setAnswers(groupedAnswers);
                setClientType(normalizedClientType);
                // Set tempAnswers with the correct client type answers
                setTempAnswers(groupedAnswers[normalizedClientType] || []);

                const newOtherInputs = {};
                const newShowOtherInputs = {};

                (groupedAnswers[normalizedClientType] || []).forEach(answer => {
                    if (Array.isArray(answer.answer_text) && answer.answer_text.length > 1 && answer.answer_text[0] === "Other") {
                        newShowOtherInputs[answer.question_id] = true;
                        newOtherInputs[answer.question_id] = answer.answer_text[1];
                    }
                });

                setShowOtherInputs(newShowOtherInputs);
                setOtherInputs(newOtherInputs);

                setQuestions(response.questions || []);
                setHasUnsavedChanges(false); // Reset unsaved changes flag
            } else {
                console.error(
                    "Failed to fetch profile details:",
                    response.message
                );
            }
        } catch (error) {
            console.error("Error fetching profile details:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {

        fetchProfileDetails();
    }, []); // runs once on mount

    // Update tempAnswers when clientType changes
    useEffect(() => {
        if (clientType && answers[clientType]) {
            setTempAnswers(answers[clientType]);
            setHasUnsavedChanges(false);
        }
    }, [clientType, answers]);

    const getAnswerValue = (questionId) => {
        const answer = tempAnswers.find(a => a.question_id === questionId);
        return answer?.answer_text?.[0] || "";
    };

    // const handleAnswerChange = (questionId, newValue) => {
    //     const updatedTempAnswers = [...tempAnswers];
    //     const existingAnswerIndex = updatedTempAnswers.findIndex(a => a.question_id === questionId);
        
    //     if (existingAnswerIndex > -1) {
    //         updatedTempAnswers[existingAnswerIndex] = {
    //             ...updatedTempAnswers[existingAnswerIndex],
    //             answer_text: [newValue]
    //         };
    //     } else {
    //         updatedTempAnswers.push({
    //             question_id: questionId,
    //             answer_text: [newValue],
    //             client_type: clientType
    //         });
    //     }
        
    //     setTempAnswers(updatedTempAnswers);
    //     setHasUnsavedChanges(true);
    // };

    // const handleAnswerChange = (questionId, newValue, type) => {
    //     const updatedTempAnswers = [...tempAnswers];
    //     const existingIndex = updatedTempAnswers.findIndex(a => a.question_id === questionId);

    //     let answer_text = [];

    //     if (type === "Multi") {
    //         answer_text = Array.isArray(newValue) ? newValue : [];
    //     } else {
    //         answer_text = [newValue]; // Text or Single always wrapped in array
    //     }

    //     if (existingIndex > -1) {
    //         updatedTempAnswers[existingIndex] = {
    //         ...updatedTempAnswers[existingIndex],
    //         answer_text
    //         };
    //     } else {
    //         updatedTempAnswers.push({
    //         question_id: questionId,
    //         answer_text,
    //         client_type: clientType
    //         });
    //     }

    //     setTempAnswers(updatedTempAnswers);
    //     setHasUnsavedChanges(true);
    // };

// Add this useEffect after your existing useEffect hooks
useEffect(() => {
    setOtherInputs({});
    setShowOtherInputs({});
}, [clientType]);

const handleAnswerChange = (questionId, newValue, type) => {
    const updatedTempAnswers = [...tempAnswers];
    const existingIndex = updatedTempAnswers.findIndex(a => a.question_id === questionId);

    let answer_text = [];

    if (type === "Multi") {
        // For multi-select, keep "Other" selected and show input
        if (Array.isArray(newValue) && newValue.includes("Other")) {
            setShowOtherInputs(prev => ({ ...prev, [questionId]: true }));
        } else {
            setShowOtherInputs(prev => ({ ...prev, [questionId]: false }));
            // Clear other input when Other is deselected
            setOtherInputs(prev => ({ ...prev, [questionId]: "" }));
        }
        answer_text = Array.isArray(newValue) ? newValue : [];
    } else if (type === "Single") {
        // For single-select, show input when "Other" is selected
        if (newValue === "Other") {
            setShowOtherInputs(prev => ({ ...prev, [questionId]: true }));
        } else {
            setShowOtherInputs(prev => ({ ...prev, [questionId]: false }));
            // Clear other input when Other is deselected
            setOtherInputs(prev => ({ ...prev, [questionId]: "" }));
        }
        answer_text = [newValue];
    } else {
        answer_text = [newValue]; // Text type
    }

    if (existingIndex > -1) {
        updatedTempAnswers[existingIndex] = {
            ...updatedTempAnswers[existingIndex],
            answer_text
        };
    } else {
        updatedTempAnswers.push({
            question_id: questionId,
            answer_text,
            client_type: clientType
        });
    }

    setTempAnswers(updatedTempAnswers);
    setHasUnsavedChanges(true);
};

const handleOtherTextChange = (questionId, text, type) => {
    // Update the other input value
    handleOtherInputChange(questionId, text);
    
    // Update the answer with the custom text, but keep "Other" selected in UI
    const updatedTempAnswers = [...tempAnswers];
    const existingIndex = updatedTempAnswers.findIndex(a => a.question_id === questionId);
    
    let answer_text = [];
    
    if (type === "Single") {
        // For single select, replace the answer with custom text
        answer_text = [text || "Other"];
    } else if (type === "Multi") {
        // For multi select, keep other selections and replace "Other" with custom text
        const currentAnswer = tempAnswers.find(a => a.question_id === questionId);
        const currentValues = currentAnswer?.answer_text || [];
        
        // Replace "Other" with custom text, keep other selections
        answer_text = currentValues.map(val => val === "Other" ? text : val);
        
        // If no "Other" exists yet, add the custom text
        if (!currentValues.includes("Other") && text) {
            answer_text.push(text);
        }
    }
    
    if (existingIndex > -1) {
        updatedTempAnswers[existingIndex] = {
            ...updatedTempAnswers[existingIndex],
            answer_text
        };
    } else {
        updatedTempAnswers.push({
            question_id: questionId,
            answer_text,
            client_type: clientType
        });
    }
    
    setTempAnswers(updatedTempAnswers);
    setHasUnsavedChanges(true);
};



    const handleClientTypeChange = async (client_type) => {
        // If there are unsaved changes, ask for confirmation
        if (hasUnsavedChanges) {
            const confirmed = window.confirm("You have unsaved changes. Are you sure you want to switch client type?");
            if (!confirmed) {
                return;
            }
        }

        try {
            // Store current answers if they are modified
            if (hasUnsavedChanges) {
                setAnswers(prev => ({
                    ...prev,
                    [clientType]: tempAnswers
                }));
            }

            // Set the new client type
            const normalizedClientType = client_type.toLowerCase();
            setClientType(normalizedClientType);
            
            // Load existing answers for the new client type
            setTempAnswers(answers[normalizedClientType] || []);
            
            // Reset unsaved changes flag
            setHasUnsavedChanges(false);

            console.log('Switching to client type:', normalizedClientType);
            console.log('Loading answers:', answers[normalizedClientType]);
        } catch (err) {
            console.error("Error changing client type:", err);
        }
    }

    const handleChangePassword = async () => {
        // Validation
        if (!currentPassword || !newPassword || !confirmPassword) {
            // toast.error("Please fill in all password fields");
            showToast({
                title: "Please fill in all password fields",
                color: "danger",
            });
            return;
        }

        if (newPassword !== confirmPassword) {
            // toast.error("New passwords don't match");
            showToast({
                title: "New passwords don't match",
                color: "danger",
            });
            return;
        }

        setIsChangingPassword(true);

        try {
            const response = await settingsApi.changePassword(
                currentPassword,
                newPassword
            );

            if (response.success) {
                // toast.success("Password changed successfully");
                showToast({
                    title: "Password changed successfully",
                    color: "success",
                });
                // Reset form and close modal
                setCurrentPassword("");
                setNewPassword("");
                setConfirmPassword("");
                onChangePasswordClose();
            } else {
                // toast.error(response.message || "Failed to change password");
                showToast({
                    title: response.message || "Failed to change password",
                    color: "danger",
                });
            }
        } catch (err) {
            console.error("Error changing password:", err);
            // toast.error("Failed to change password");
            showToast({
                title: "Failed to change password",
                color: "danger",
            });
        } finally {
            setIsChangingPassword(false);
        }
    };

    const handlePasswordModalClose = () => {
        // Reset form when modal closes
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        onChangePasswordClose();
    };

    const handleProfileUpdateModalClose = () => {
        onUpdateProfileClose();
    };


    const handleSaveProfile = async () => {
    try {
        setIsSaving(true);
        
        // Update answers for current client type
        const updatedAnswers = {
            ...answers,
            [clientType]: tempAnswers
        };
        
        // Get only the modified answers for the current client type
        const modifiedAnswers = tempAnswers.filter(answer => {
            const originalAnswer = answers[clientType]?.find(a => a.question_id === answer.question_id);
            return !originalAnswer || 
                   JSON.stringify(originalAnswer.answer_text) !== JSON.stringify(answer.answer_text);
        });

        if (modifiedAnswers.length >= 0) {
            const response = await settingsApi.updateProfileDetails(
                modifiedAnswers,
                clientType
            );

            if (response.success) {
                // Update the main answers state with the saved changes
                setAnswers(updatedAnswers);
                setHasUnsavedChanges(false);
                
                showToast({
                    title: "Profile updated successfully",
                    color: "success",
                });

                fetchProfileDetails();
            }
        }
    } catch (err) {
        console.error("Error saving profile:", err);
        showToast({
            title: "Failed to update profile",
            color: "danger",
        });
    } finally {
        setIsSaving(false);
    }
};

useEffect(() => {
    const handleBeforeUnload = (e) => {
        if (hasUnsavedChanges) {
            e.preventDefault();
            e.returnValue = '';
        }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
        window.removeEventListener('beforeunload', handleBeforeUnload);
    };
}, [hasUnsavedChanges]);


    const handleOpenVerifyEmail = () => {
        // 1. reset OTP
        setOtp(new Array(6).fill(""));

        // 2. send OTP (API call)
        // sendOtpToEmail();

        // 3. open modal
        onVerifyEmailOpen();
    };

    const handleVerify = async () => {
        const code = otp.join(""); // "123456"
        console.log("Entered OTP:", code);
        try {
            const response = await settingsApi.verifyMail(email, code);

            if (response.success) {
                console.log("Successful in handleVerify ProfileTabew");
                showToast({
                    title: "Email verified successfully",
                    color: "success",
                });
                setIsEmailChange(false);
                setIsVerified(true);
            } else {
                console.log("Hi else in verifyMail");
                showToast({
                    title: response.message || "Failed to verify OTP",
                    color: "danger",
                });
            }
        } catch (err) {
            console.error("Error verifying OTP:", err);
            showToast({
                title: "Failed to verify OTP",
                color: "danger",
            });
            return;
        }

        onVerifyEmailClose();
    };

    const handleResendOtp = async () => {
        try {
            const response = await settingsApi.resendOtp();

            if (response.success) {
                showToast({
                    title: "OTP resent successfully",
                    color: "success",
                });
            } else {
                showToast({
                    title: response.message || "Failed to resend OTP",
                    color: "danger",
                });
            }
        } catch (err) {
            console.error("Error resending OTP:", err);
            showToast({
                title: "Failed to resend OTP",
                color: "danger",
            });
            return;
        }
    };

    return (
        <div className="w-full p-4 sm:p-6 space-y-8 sm:space-y-10 overflow-y-auto 
                pb-28 sm:pb-10">
            <Card
                className="w-full border-1 border-[#E4E4E7] p-0 sm:p-4"
                key="profile-card"
                shadow="none"
            >
                <CardHeader className="flex justify-between items-center">
                    <h3 className="p-0">Profile Information</h3>
                    <Button
                        className="flex w-8 h-8 sm:w-10 sm:h-10 justify-center items-center bg-[#605BFF] rounded-xl"
                        onPress={onUpdateProfileOpen}
                        data-focus="bg-[#605BFF]"
                        isIconOnly
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.33398 14.6661H14.6673M1.33398 14.6661V11.3328L8.00065 4.66611M1.33398 14.6661L4.66732 14.6661L11.334 7.99944M8.00065 4.66611L10.3912 2.27557L10.3926 2.27415C10.7217 1.94508 10.8865 1.78026 11.0765 1.71852C11.2439 1.66414 11.4242 1.66414 11.5916 1.71852C11.7814 1.78021 11.9461 1.94485 12.2747 2.27345L13.7245 3.72328C14.0545 4.0533 14.2196 4.21838 14.2814 4.40865C14.3358 4.57602 14.3358 4.75631 14.2814 4.92368C14.2196 5.11382 14.0548 5.27865 13.7252 5.60819L13.7245 5.6089L11.334 7.99944M8.00065 4.66611L11.334 7.99944"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </Button>
                </CardHeader>
                <div className="px-3">
                    <Divider />
                </div>
                <CardBody className="flex flex-col gap-4 pl-5">
                    <div className="flex flex-col items-start justify-center gap-[10px]">
                        <h4 className="text-sm sm:text-base p-0">Name</h4>
                        <p className="text-[#71717A] text-sm sm:text-base">
                            {name ? (
                                name
                            ) : (
                                <span className="inline-block h-4 w-28 bg-gray-200 rounded animate-pulse"></span>
                            )}
                        </p>
                    </div>
                    <div className="flex justify-between items-center gap-4">
                        <div className="flex flex-col items-start justify-center gap-[10px]">
                            <h4 className="text-sm sm:text-base p-0">Email</h4>
                            <p className="text-[#71717A] text-sm sm:text-base">
                                {email ? (
                                    email
                                ) : (
                                    <span className="inline-block h-4 w-40 bg-gray-200 rounded animate-pulse"></span>
                                )}
                            </p>
                        </div>
                        {email && (isEmailChange) && (
                            <Button
                                className="text-xs sm:text-sm bg-[#F4F4F5] text-black rounded-xl border-1 border-[#D4D4D8]"
                                onPress={handleOpenVerifyEmail}
                                data-focus="border border-[#D4D4D8]"
                            >
                                Verify Email
                            </Button>
                        )}
                    </div>
                    <div className="flex justify-between items-center gap-4">
                        <div className="flex flex-col items-start justify-center gap-[10px]">
                            <h4 className="text-sm sm:text-base p-0">
                                Password
                            </h4>
                            <p className="text-[#71717A] text-sm sm:text-base">
                                ••••••••••
                            </p>
                        </div>
                        <Button
                            className="text-xs sm:text-sm bg-[#F4F4F5] text-black rounded-xl border-1 border-[#D4D4D8]"
                            onPress={onChangePasswordOpen}
                            data-focus="border border-[#D4D4D8] bg-[#F4F4F5]"
                        >
                            Change Password
                        </Button>
                    </div>
                </CardBody>
            </Card>

            <Card
                className="w-full border-1 border-[#E4E4E7] p-0 sm:p-4"
                key="userdetails-card"
                shadow="none"
            >
                <CardHeader className="flex justify-between items-center">
                    <h3 className="p-0">User Details</h3>
                </CardHeader>
                <div className="px-3">
                    <Divider />
                </div>
                <CardBody className="flex flex-col">
                    <div className="flex flex-col md:flex-row justify-center items-stretch mt-4 gap-4">
                        <button
                            type="button"
                            onClick={() => handleClientTypeChange("creator")}
                            className="w-full md:w-1/3 h-16 sm:h-20 md:h-24 px-3 sm:px-4 border rounded-lg flex flex-row items-center gap-3 sm:gap-4 bg-white cursor-pointer transition-colors outline-none focus:ring-0 active:ring-0 border-[#D4D4D8]"
                        >
                            <span className="flex items-center justify-center mr-2">
                                <span
                                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-colors border-[#D4D4D8] ${clientType === "creator" ? "ring-2 ring-[#605BFF] ring-opacity-30" : ""}`}
                                    style={{ background: "#ffffff" }}
                                >
                                    {clientType === "creator" && (
                                        <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#605BFF] block"></span>
                                    )}
                                </span>
                            </span>
                            <img
                                src="/assets/Settings/creator.png"
                                alt="Creator"
                                className="hidden lg:block md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-lg"
                            />
                            <div>
                                <h4 className="font-semibold text-sm sm:text-base md:text-lg p-0">
                                    Creator
                                </h4>
                                <p className="text-gray-500 text-xs sm:text-sm text-start">
                                    to monetize my audience
                                </p>
                            </div>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleClientTypeChange("business")}
                            className="w-full md:w-1/3 h-16 sm:h-20 md:h-24 px-3 sm:px-4 border rounded-lg flex flex-row items-center gap-3 sm:gap-4 bg-white cursor-pointer transition-colors outline-none focus:ring-0 active:ring-0 border-[#D4D4D8]"
                        >
                            <span className="flex items-center justify-center mr-2">
                                <span
                                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-colors border-[#D4D4D8] ${clientType === "business" ? "ring-2 ring-[#605BFF] ring-opacity-30" : ""}`}
                                    style={{ background: "#ffffff" }}
                                >
                                    {clientType === "business" && (
                                        <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#605BFF] block"></span>
                                    )}
                                </span>
                            </span>
                            <img
                                src="/assets/Settings/business.png"
                                alt="Business"
                                className="hidden lg:block md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-lg"
                            />
                            <div>
                                <h4 className="font-semibold text-sm sm:text-base md:text-lg p-0">
                                    Business
                                </h4>
                                <p className="text-gray-500 text-xs sm:text-sm text-start">
                                    to lead generations
                                </p>
                            </div>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleClientTypeChange("personal")}
                            className="w-full md:w-1/3 h-16 sm:h-20 md:h-24 px-3 sm:px-4 border rounded-lg flex flex-row items-center gap-3 sm:gap-4 bg-white cursor-pointer transition-colors outline-none focus:ring-0 active:ring-0 border-[#D4D4D8]"
                        >
                            <span className="flex items-center justify-center mr-2">
                                <span
                                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-colors border-[#D4D4D8] ${clientType === "personal" ? "ring-2 ring-[#605BFF] ring-opacity-30" : ""}`}
                                    style={{ background: "#ffffff" }}
                                >
                                    {clientType === "personal" && (
                                        <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#605BFF] block"></span>
                                    )}
                                </span>
                            </span>
                            <img
                                src="/assets/Settings/personal.png"
                                alt="Personal"
                                className="hidden lg:block md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-lg"
                            />
                            <div>
                                <h4 className="font-semibold text-sm sm:text-base md:text-lg p-0">
                                    Personal
                                </h4>
                                <p className="text-gray-500 text-xs sm:text-sm text-start">
                                    for sharing social presence
                                </p>
                            </div>
                        </button>
                    </div>

                    {clientType === "creator" && (
                        <>
                            {isLoadingQuestions ? (
                                <div className="space-y-3 mt-4">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <div
                                            key={i}
                                            className="h-12 bg-gray-200 rounded-lg animate-pulse"
                                        />
                                    ))}
                                </div>
                            ) : (
                                // <Accordion variant="light" className="w-full">
                                //     {questions.map((q, idx) => {
                                //         const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);
                                //         const answer =
                                //             answerObj &&
                                //             answerObj.answer_text &&
                                //             answerObj.answer_text.length > 0
                                //                 ? answerObj.answer_text[0]
                                //                 : "";
                                        
                                //         console.log("answerobj", answer);
                                //         return (
                                //             <AccordionItem
                                //                 key={q.question_id}
                                //                 title={q.question_text}
                                //                 indicator={<ChevronDown />}
                                //             >
                                //                 <div className="font-medium text-gray-700 text-xs sm:text-sm mb-4">
                                //                     {answer || (
                                //                         <span className="italic text-gray-400">
                                //                             No answer
                                //                         </span>
                                //                     )}
                                //                 </div>
                                //                 <RadioGroup
                                //                     value={getAnswerValue(q.question_id)}
                                //                     onChange={(e) => handleAnswerChange(q.question_id, e.target.value)}
                                //                 >
                                //                     {q.options && q.options.map((option) => (
                                //                         <Radio key={option} value={option} className="mb-1">
                                //                             {option}
                                //                         </Radio>
                                //                     ))}
                                //                 </RadioGroup>
                                //             </AccordionItem>
                                //         );
                                //     })}
                                // </Accordion>
//                                 <Accordion variant="light" className="w-full">
//   {questions.map((q) => {
//     const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);
//     const currentAnswer = answerObj?.answer_text || [];

//     return (
//       <AccordionItem
//         key={q.question_id}
//         title={q.question_text}
//         indicator={<ChevronDown />}
//       >
//         <div className="font-medium text-gray-700 mb-4">
//           {currentAnswer.length > 0 ? currentAnswer.join(", ") : (
//             <span className="italic text-gray-400">No answer</span>
//           )}
//         </div>

//         {/* Render input depending on type */}
//         {q.answer_type === "Text" && (
//           <Input
//             placeholder="Type your answer"
//             value={currentAnswer[0] || ""}
//             onChange={(e) =>
//               handleAnswerChange(q.question_id, e.target.value, "Text")
//             }
//             classNames={{
//                 inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
//                 input: "focus:outline-none focus:ring-0",
//             }}
//           />
//         )}

//         {q.answer_type === "Single" && (
//           <RadioGroup
//             value={currentAnswer[0] || ""}
//             onChange={(e) =>
//               handleAnswerChange(q.question_id, e.target.value, "Single")
//             }
//           >
//             {q.options.map((option) => (
//               <Radio key={option} value={option} className="mb-1">
//                 {option}
//               </Radio>
//             ))}
//           </RadioGroup>
//         )}

//         {q.answer_type === "Multi" && (
//           <CheckboxGroup
//             value={currentAnswer}
//             onChange={(values) =>
//               handleAnswerChange(q.question_id, values, "Multi")
//             }
//           >
//             {q.options.map((option) => (
//               <Checkbox key={option} value={option} className="mb-1">
//                 {option}
//               </Checkbox>
//             ))}
//           </CheckboxGroup>
//         )}
//       </AccordionItem>
//     );
//   })}
// </Accordion>

<Accordion variant="light" className="w-full">
  {questions.map((q) => {
    const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);
    const currentAnswer = answerObj?.answer_text || [];


    return (
      <AccordionItem
        key={q.question_id}
        title={q.question_text}
        indicator={<ChevronDown />}
      >
<div className="font-medium text-gray-700 mb-4">
  {currentAnswer.length > 0 ? (
    currentAnswer[0][0] === "Other" && currentAnswer[0].length > 1
      ? currentAnswer[0][1]
      : currentAnswer.join(", ")
  ) : (
    <span className="italic text-gray-400">No answer</span>
  )}
</div>

        {/* Render input depending on type */}
        {q.answer_type === "Text" && (
          <Input
            placeholder="Type your answer"
            value={currentAnswer[0] || ""}
            onChange={(e) =>
              handleAnswerChange(q.question_id, e.target.value, "Text")
            }
            classNames={{
                inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
                input: "focus:outline-none focus:ring-0",
            }}
          />
        )}

        {q.answer_type === "Single" && (
  <div className="space-y-3">
    <RadioGroup
      value={
  currentAnswer.length > 0 && currentAnswer[0][0] === "Other" 
    ? "Other" 
    : (currentAnswer[0] || "")
}

      onChange={(e) =>
        handleAnswerChange(q.question_id, e.target.value, "Single")
      }
    >
      {q.options.map((option) => (
        <Radio key={option} value={option} className="mb-1">
          {option}
        </Radio>
      ))}
    </RadioGroup>
    
    {shouldShowOtherInput(q.question_id) && q.options.includes("Other") && (
      <div className="ml-6">
        <Input
          placeholder="Please specify"
          value={getOtherInputValue(q.question_id)}
          onChange={(e) => handleOtherTextChange(q.question_id, e.target.value, "Single")}
          size="sm"
          classNames={{
            inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
            input: "focus:outline-none focus:ring-0",
          }}
        />
      </div>
    )}
  </div>
)}

        {q.answer_type === "Multi" && (
          <div className="space-y-3">
            <CheckboxGroup
              value={
  currentAnswer.length > 0 && currentAnswer[0] === "Other"
    ? ["Other", ...currentAnswer.slice(2)] // Keep "Other" and any options after the custom text
    : currentAnswer
}
              onChange={(values) =>
                handleAnswerChange(q.question_id, values, "Multi")
              }
            >
              {q.options.map((option) => (
                <Checkbox key={option} value={option} className="mb-1">
                  {option}
                </Checkbox>
              ))}
            </CheckboxGroup>
            
            {(shouldShowOtherInput(q.question_id) || (currentAnswer.length > 0 && currentAnswer[0] === "Other")) && q.options.includes("Other") && (
              <div className="ml-6">
                <Input
                  placeholder="Please specify"
                  value={getOtherInputValue(q.question_id)}
                  onChange={(e) => handleOtherTextChange(q.question_id, e.target.value, "Multi")}
                  size="sm"
                  classNames={{
                    inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
                    input: "focus:outline-none focus:ring-0",
                  }}
                />
              </div>
            )}
          </div>
        )}
      </AccordionItem>
    );
  })}
</Accordion>

                            )}
                        </>
                    )}
                    {clientType === "business" && (
                        <>
                            {isLoadingQuestions ? (
                                <div className="space-y-3 mt-4">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <div
                                            key={i}
                                            className="h-12 bg-gray-200 rounded-lg animate-pulse"
                                        />
                                    ))}
                                </div>
                            ) : (
                                // <Accordion variant="light" className="w-full">
                                //     {questions.map((q, idx) => {
                                //         const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);
                                //         const answer =
                                //             answerObj &&
                                //             answerObj.answer_text &&
                                //             answerObj.answer_text.length > 0
                                //                 ? answerObj.answer_text[0]
                                //                 : "";
                                //         return (
                                //             <AccordionItem
                                //                 key={q.question_id}
                                //                 title={q.question_text}
                                //                 indicator={<ChevronDown />}
                                //             >
                                //                 <div className="font-medium text-gray-700 mb-4">
                                //                     {answer || (
                                //                         <span className="italic text-gray-400">
                                //                             No answer
                                //                         </span>
                                //                     )}
                                //                 </div>
                                //                 <RadioGroup
                                //                     value={getAnswerValue(q.question_id)}
                                //                     onChange={(e) => handleAnswerChange(q.question_id, e.target.value)}
                                //                 >
                                //                     {q.options && q.options.map((option) => (
                                //                         <Radio key={option} value={option} className="mb-1">
                                //                             {option}
                                //                         </Radio>
                                //                     ))}
                                //                 </RadioGroup>
                                //             </AccordionItem>
                                //         );
                                //     })}
                                // </Accordion>
//                                 <Accordion variant="light" className="w-full">
//   {questions.map((q) => {
//     const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);
//     const currentAnswer = answerObj?.answer_text || [];

//     return (
//       <AccordionItem
//         key={q.question_id}
//         title={q.question_text}
//         indicator={<ChevronDown />}
//       >
//         <div className="font-medium text-gray-700 mb-4">
//           {currentAnswer.length > 0 ? currentAnswer.join(", ") : (
//             <span className="italic text-gray-400">No answer</span>
//           )}
//         </div>

//         {/* Render input depending on type */}
//         {q.answer_type === "Text" && (
//           <Input
//             placeholder="Type your answer"
//             value={currentAnswer[0] || ""}
//             onChange={(e) =>
//               handleAnswerChange(q.question_id, e.target.value, "Text")
//             }
//             classNames={{
//                 inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
//                 input: "focus:outline-none focus:ring-0",
//             }}
//           />
//         )}

//         {q.answer_type === "Single" && (
//           <RadioGroup
//             value={currentAnswer[0] || ""}
//             onChange={(e) =>
//               handleAnswerChange(q.question_id, e.target.value, "Single")
//             }
//           >
//             {q.options.map((option) => (
//               <Radio key={option} value={option} className="mb-1">
//                 {option}
//               </Radio>
//             ))}
//           </RadioGroup>
//         )}

//         {q.answer_type === "Multi" && (
//           <CheckboxGroup
//             value={currentAnswer}
//             onChange={(values) =>
//               handleAnswerChange(q.question_id, values, "Multi")
//             }
//           >
//             {q.options.map((option) => (
//               <Checkbox key={option} value={option} className="mb-1">
//                 {option}
//               </Checkbox>
//             ))}
//           </CheckboxGroup>
//         )}
//       </AccordionItem>
//     );
//   })}
// </Accordion>

<Accordion variant="light" className="w-full">
  {questions.map((q) => {
    const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);
    const currentAnswer = answerObj?.answer_text || [];

    return (
      <AccordionItem
        key={q.question_id}
        title={q.question_text}
        indicator={<ChevronDown />}
      >
<div className="font-medium text-gray-700 mb-4">
  {currentAnswer.length > 0 ? (
    currentAnswer[0][0] === "Other" && currentAnswer[0].length > 1
      ? currentAnswer[0][1]
      : currentAnswer.join(", ")
  ) : (
    <span className="italic text-gray-400">No answer</span>
  )}
</div>

        {/* Render input depending on type */}
        {q.answer_type === "Text" && (
          <Input
            placeholder="Type your answer"
            value={currentAnswer[0] || ""}
            onChange={(e) =>
              handleAnswerChange(q.question_id, e.target.value, "Text")
            }
            classNames={{
                inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
                input: "focus:outline-none focus:ring-0",
            }}
          />
        )}

        {q.answer_type === "Single" && (
  <div className="space-y-3">
    <RadioGroup
      value={
  currentAnswer.length > 0 && currentAnswer[0][0] === "Other" 
    ? "Other" 
    : (currentAnswer[0] || "")
}

      onChange={(e) =>
        handleAnswerChange(q.question_id, e.target.value, "Single")
      }
    >
      {q.options.map((option) => (
        <Radio key={option} value={option} className="mb-1">
          {option}
        </Radio>
      ))}
    </RadioGroup>
    
    {(shouldShowOtherInput(q.question_id) || (currentAnswer.length > 0 && currentAnswer[0] === "Other")) && q.options.includes("Other") && (
      <div className="ml-6">
        <Input
          placeholder="Please specify"
          value={getOtherInputValue(q.question_id)}
          onChange={(e) => handleOtherTextChange(q.question_id, e.target.value, "Single")}
          size="sm"
          classNames={{
            inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
            input: "focus:outline-none focus:ring-0",
          }}
        />
      </div>
    )}
  </div>
)}

        {q.answer_type === "Multi" && (
          <div className="space-y-3">
            <CheckboxGroup
              value={
  currentAnswer.length > 0 && currentAnswer[0] === "Other"
    ? ["Other", ...currentAnswer.slice(2)] // Keep "Other" and any options after the custom text
    : currentAnswer
}
              onChange={(values) =>
                handleAnswerChange(q.question_id, values, "Multi")
              }
            >
              {q.options.map((option) => (
                <Checkbox key={option} value={option} className="mb-1">
                  {option}
                </Checkbox>
              ))}
            </CheckboxGroup>
            
            {(shouldShowOtherInput(q.question_id) || (currentAnswer.length > 0 && currentAnswer[0] === "Other")) && q.options.includes("Other") && (
              <div className="ml-6">
                <Input
                  placeholder="Please specify"
                  value={getOtherInputValue(q.question_id)}
                  onChange={(e) => handleOtherTextChange(q.question_id, e.target.value, "Multi")}
                  size="sm"
                  classNames={{
                    inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
                    input: "focus:outline-none focus:ring-0",
                  }}
                />
              </div>
            )}
          </div>
        )}
      </AccordionItem>
    );
  })}
</Accordion>

                            )}
                        </>
                    )}
                    {clientType === "personal" && (
                        <>
                            {isLoadingQuestions ? (
                                <div className="space-y-3 mt-4">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <div
                                            key={i}
                                            className="h-12 bg-gray-200 rounded-lg animate-pulse"
                                        />
                                    ))}
                                </div>
                            ) : (
                                // <Accordion variant="light" className="w-full">
                                //     {questions.map((q) => {
                                //         const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);

                                //         const answer =
                                //             answerObj &&
                                //             answerObj?.answer_text &&
                                //             answerObj?.answer_text.length > 0
                                //                 ? answerObj?.answer_text[0]
                                //                 : "";

                                //         console.log(
                                //             "answerobj",
                                //             answer,
                                //             answerObj
                                //         );

                                //         return (
                                //             <AccordionItem
                                //                 key={q.question_id}
                                //                 title={q.question_text}
                                //                 indicator={<ChevronDown />}
                                //             >
                                //                 <div className="font-medium text-gray-700 mb-4">
                                //                     {answer || (
                                //                         <span className="italic text-gray-400">
                                //                             No answer
                                //                         </span>
                                //                     )}
                                //                 </div>
                                //                 <RadioGroup
                                //                     value={getAnswerValue(q.question_id)}
                                //                     onChange={(e) => handleAnswerChange(q.question_id, e.target.value)}
                                //                 >
                                //                     {q.options && q.options.map((option) => (
                                //                         <Radio key={option} value={option} className="mb-1">
                                //                             {option}
                                //                         </Radio>
                                //                     ))}
                                //                 </RadioGroup>
                                //             </AccordionItem>
                                //         );
                                //     })}
                                // </Accordion>
//                                 <Accordion variant="light" className="w-full">
//   {questions.map((q) => {
//     const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);
//     const currentAnswer = answerObj?.answer_text || [];

//     return (
//       <AccordionItem
//         key={q.question_id}
//         title={q.question_text}
//         indicator={<ChevronDown />}
//       >
//         <div className="font-medium text-gray-700 mb-4">
//           {currentAnswer.length > 0 ? currentAnswer.join(", ") : (
//             <span className="italic text-gray-400">No answer</span>
//           )}
//         </div>

//         {/* Render input depending on type */}
//         {q.answer_type === "Text" && (
//           <Input
//             placeholder="Type your answer"
//             value={currentAnswer[0] || ""}
//             onChange={(e) =>
//               handleAnswerChange(q.question_id, e.target.value, "Text")
//             }
//             classNames={{
//                 inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
//                 input: "focus:outline-none focus:ring-0",
//             }}
//           />
//         )}

//         {q.answer_type === "Single" && (
//           <RadioGroup
//             value={currentAnswer[0] || ""}
//             onChange={(e) =>
//               handleAnswerChange(q.question_id, e.target.value, "Single")
//             }
//           >
//             {q.options.map((option) => (
//               <Radio key={option} value={option} className="mb-1">
//                 {option}
//               </Radio>
//             ))}
//           </RadioGroup>
//         )}

//         {q.answer_type === "Multi" && (
//           <CheckboxGroup
//             value={currentAnswer}
//             onChange={(values) =>
//               handleAnswerChange(q.question_id, values, "Multi")
//             }
//           >
//             {q.options.map((option) => (
//               <Checkbox key={option} value={option} className="mb-1">
//                 {option}
//               </Checkbox>
//             ))}
//           </CheckboxGroup>
//         )}
//       </AccordionItem>
//     );
//   })}
// </Accordion>

<Accordion variant="light" className="w-full">
  {questions.map((q) => {
    const answerObj = tempAnswers.find((a) => a.question_id === q.question_id);
    const currentAnswer = answerObj?.answer_text || [];
    console.log("curren ansnsnss", currentAnswer, currentAnswer.length)

    return (
      <AccordionItem
        key={q.question_id}
        title={q.question_text}
        indicator={<ChevronDown />}
      >
<div className="font-medium text-gray-700 mb-4">
  {currentAnswer.length > 0 ? (
    currentAnswer[0][0] === "Other" && currentAnswer[0].length > 1
      ? currentAnswer[0][1]
      : currentAnswer.join(", ")
  ) : (
    <span className="italic text-gray-400">No answer</span>
  )}
</div>

        {/* Render input depending on type */}
        {q.answer_type === "Text" && (
          <Input
            placeholder="Type your answer"
            value={currentAnswer[0] || ""}
            onChange={(e) =>
              handleAnswerChange(q.question_id, e.target.value, "Text")
            }
            classNames={{
                inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
                input: "focus:outline-none focus:ring-0",
            }}
          />
        )}

        {q.answer_type === "Single" && (
  <div className="space-y-3">
    <RadioGroup
      value={
  currentAnswer.length > 0 && currentAnswer[0][0] === "Other" 
    ? "Other" 
    : (currentAnswer[0] || "")
}

      onChange={(e) =>
        handleAnswerChange(q.question_id, e.target.value, "Single")
      }
    >
      {q.options.map((option) => (
        <Radio key={option} value={option} className="mb-1">
          {option}
        </Radio>
      ))}
    </RadioGroup>
    
    {shouldShowOtherInput(q.question_id) && q.options.includes("Other") && (
      <div className="ml-6">
        <Input
          placeholder="Please specify"
          value={getOtherInputValue(q.question_id)}
          onChange={(e) => handleOtherTextChange(q.question_id, e.target.value, "Single")}
          size="sm"
          classNames={{
            inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
            input: "focus:outline-none focus:ring-0",
          }}
        />
      </div>
    )}
  </div>
)}

        {q.answer_type === "Multi" && (
          <div className="space-y-3">
            <CheckboxGroup
              value={
  currentAnswer.length > 0 && currentAnswer[0] === "Other"
    ? ["Other", ...currentAnswer.slice(2)] // Keep "Other" and any options after the custom text
    : currentAnswer
}
              onChange={(values) =>
                handleAnswerChange(q.question_id, values, "Multi")
              }
            >
              {q.options.map((option) => (
                <Checkbox key={option} value={option} className="mb-1">
                  {option}
                </Checkbox>
              ))}
            </CheckboxGroup>
            
            {shouldShowOtherInput(q.question_id) && q.options.includes("Other") && (
              <div className="ml-6">
                <Input
                  placeholder="Please specify"
                  value={getOtherInputValue(q.question_id)}
                  onChange={(e) => handleOtherTextChange(q.question_id, e.target.value, "Multi")}
                  size="sm"
                  classNames={{
                    inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
                    input: "focus:outline-none focus:ring-0",
                  }}
                />
              </div>
            )}
          </div>
        )}
      </AccordionItem>
    );
  })}
</Accordion>

                            )}
                        </>
                    )}
                </CardBody>

                {hasUnsavedChanges && (
                    <div className="text-warning text-sm mt-4 mb-2 text-center">
                        You have unsaved changes. Click Save to keep your changes.
                    </div>
                )}
                <CardFooter className="flex justify-end">
                    <Button
                        className="text-center text-sm sm:text-base bg-[#605BFF] text-white rounded-xl"
                        onPress={handleSaveProfile}
                        isLoading={isSaving}
                        isDisabled={isSaving}
                    >
                        {isSaving ? "Saving..." : "Save"}
                    </Button>
                </CardFooter>
            </Card>

            {/* Verify Email Modal */}
            <Modal
                isOpen={isVerifyEmailOpen}
                onClose={onVerifyEmailClose}
                size="md"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1 text-sm sm:text-base">
                                Verify Email ID
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <p>{`We've sent you an OTP`}</p>
                                    <div className="flex flex-col gap-2">
                                        <div className="text-[#52525B] text-xs">
                                            OTP
                                        </div>
                                        <OtpInput otp={otp} setOtp={setOtp} />
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter className="flex justify-between">
                                <div className="flex items-center text-xs text-[#52525B] gap-3">
                                    <span>Didn’t receive code? </span>
                                    <Button
                                        variant="light"
                                        size="sm"
                                        className="p-0 h-auto min-h-0 w-auto text-indigo-600 font-medium"
                                        onPress={handleResendOtp} // <-- function to resend OTP
                                        data-hover="bg-transparent"
                                        disableRipple
                                    >
                                        Resend Code
                                    </Button>
                                </div>
                                <div className="flex justify-end gap-2">
                                    {/* <Button
                                        color="danger"
                                        variant="light"
                                        onPress={onClose}
                                    >
                                        Cancel
                                    </Button> */}
                                    <Button
                                        color="primary"
                                        onPress={handleVerify}
                                    >
                                        Verify
                                    </Button>
                                </div>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Change Password Modal */}
            <Modal
                isOpen={isChangePasswordOpen}
                onClose={handlePasswordModalClose}
                size="md"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1 text-sm sm:text-base">
                                Change Password
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <Input
                                        type="password"
                                        label="Current Password"
                                        placeholder="Enter current password"
                                        value={currentPassword}
                                        onChange={(e) =>
                                            setCurrentPassword(e.target.value)
                                        }
                                        className="w-full"
                                        isRequired
                                    />
                                    <Input
                                        type="password"
                                        label="New Password"
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={(e) =>
                                            setNewPassword(e.target.value)
                                        }
                                        className="w-full"
                                        isRequired
                                        description="Password must be at least 6 characters long"
                                    />
                                    <Input
                                        type="password"
                                        label="Confirm New Password"
                                        placeholder="Confirm new password"
                                        value={confirmPassword}
                                        onChange={(e) =>
                                            setConfirmPassword(e.target.value)
                                        }
                                        className="w-full"
                                        isRequired
                                        color={
                                            confirmPassword &&
                                            newPassword !== confirmPassword
                                                ? "danger"
                                                : "default"
                                        }
                                        errorMessage={
                                            confirmPassword &&
                                            newPassword !== confirmPassword
                                                ? "Passwords don't match"
                                                : ""
                                        }
                                    />
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button
                                    color="danger"
                                    variant="light"
                                    onPress={handlePasswordModalClose}
                                    isDisabled={isChangingPassword}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    color="primary"
                                    onPress={handleChangePassword}
                                    isLoading={isChangingPassword}
                                    isDisabled={
                                        !currentPassword ||
                                        !newPassword ||
                                        !confirmPassword ||
                                        newPassword !== confirmPassword
                                    }
                                >
                                    {isChangingPassword
                                        ? "Changing..."
                                        : "Change Password"}
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            <UpdateProfileModal
                name={name}
                email={email}
                openUpdateProfileModal={openUpdateProfileModal}
                handleProfileUpdateModalClose={handleProfileUpdateModalClose}
                setName={setName}
                setEmail={setEmail}
                onUpdateProfileClose={onUpdateProfileClose}
                setIsEmailChange={setIsEmailChange}
            />
        </div>
    );
};

export default ProfileTab;
