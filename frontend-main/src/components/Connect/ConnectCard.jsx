import React, { useState, useEffect } from "react";
import Sidebar from "../pix-editor-utils/Sidebar.jsx";
// import Header from '../pix-editor-utils/Header';
import EmployeeForm from "./EmployeeForm.jsx";
import CardDesignOption from "./CardDesignOption.jsx";
import ConnectMobilePreview from "./ConnectMobilePreview.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import { useDesign } from "../../contexts/DesignContext.jsx";
import { ChevronLeft } from "lucide-react";
import { connectAPI } from "../../services/connect.js";
import SocialAddressCard from "../ShareArea/SocialAddressCard.jsx";
import ConnectHeader from "./ConnectHeader.jsx";
import { editorApi } from "../../services/editor.js";
// import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import showToast from "../../utils/showToast.js";

import compact from './DesignImages/compact.png'
import compact_card from './DesignImages/compact_card.png'
import classic from './DesignImages/classic.png'
import classic_card from './DesignImages/classic_card.png'
import circular from './DesignImages/circular.png'
import circular_card from './DesignImages/circular_card.png'
import no_banner from './DesignImages/no_banner.png'
import no_banner_card from './DesignImages/no_banner_card.png'

const cardDesigns = [
  { design_id: 1, title: "Compact", image: compact},
  { design_id: 2, title: "Classic", image: classic},
  { design_id: 3, title: "Circular", image: circular},
  { design_id: 4, title: "No Banner", image: no_banner},
  // { design_id: 5, title: "Elegant", image: },
  { design_id: 6, title: "Compact Card", image: compact_card},
  { design_id: 7, title: "Classic Card", image: classic_card},
  { design_id: 8, title: "Circular Card", image: circular_card},
  { design_id: 9, title: "No Banner Card", image: no_banner_card},
    // { design_id: 10, title: "10", image: },
]

const ConnectCard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [currentTab, setCurrentTab] = useState("Connect");
    const [selectedDesign, setSelectedDesign] = useState(cardDesigns[0]); // Default to first design
    const { designConfig, updateDesignConfig } = useDesign();

    const [showMobilePreview, setShowMobilePreview] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);

    const { user, username, fullName, profile_url } = useSelector(
        (state) => state.auth
    );

    const [profileUsername, setProfileUsername] = useState(
        username || "durgesh_tekale"
    );
    const [tagLine, setTagLine] = useState("");
    const [qrCodeUrl, setQrCodeUrl] = useState(null);

    const config = designConfig;
    console.log("design config in connect card", designConfig)
    const getCurrentBannerImage = () => {
        if (config.banner_library_id !== null && config.banner_mediaUrl) {
            return config.banner_mediaUrl;
        }
        return config.header_design?.banner_source_url || null;
    };

    const getDesignProps = () => {
        if (!config) return { bgProps: null, headerTextIcons: null };

        const { appearance, page_props, desktop_background } = config;
        const backgroundType = appearance?.background;

        let bgProps = null;

        if (backgroundType === "solid") {
            bgProps = {
            type: "solid",
            color: page_props.background,
            };
        }

        if (backgroundType === "gradient") {
            bgProps = {
            type: "gradient",
            colors: page_props.background,
            gradientType: page_props.gradient_type || "linear",
            };
        }

        if (backgroundType === "dual_color") {
            if (desktop_background.type === "solid") {
                bgProps = {
                type: "solid",
                // color: [desktop_background.background[0]],
                color: page_props.background[0] || page_props.background,
                };
            } else if (desktop_background.type === "gradient") {
                bgProps = {
                type: "solid",
                // colors: desktop_background.background,
                // gradientType: desktop_background.gradient_type || "linear",
                // colorCount: desktop_background.color_count,
                color: page_props.background[0] || page_props.background,
                };
            }
        }

        if (backgroundType === "image") {
            bgProps = {
            type: "image",
            imageUrl: appearance.background_image_url || config.background_source_url || "",
            filter: page_props?.filter || "none",
            };
        }

        if (backgroundType === "video") {
            bgProps = {
            type: "video",
            videoUrl: appearance.background_video_url || config.background_mediaUrl || "",
            thumbnail: appearance.background_thumbnail || "",
            filter: page_props?.filter || "none",
            };
        }

        if (backgroundType === "animation") {
            bgProps = {
            type: "animation",
            animationType: page_props.animation,
            backgroundColor: page_props.background,
            };
        }

        function getContrastColor(hex) {
            // Remove hash if present
            hex = hex.replace("#", "");

            // Convert shorthand form (#fff) to full form (#ffffff)
            if (hex.length === 3) {
                hex = hex.split("").map(c => c + c).join("");
            }

            // Convert to RGB
            const r = parseInt(hex.substr(0, 2), 16);
            const g = parseInt(hex.substr(2, 2), 16);
            const b = parseInt(hex.substr(4, 2), 16);

            // Calculate luminance
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

            // Return black or white based on luminance threshold
            return luminance > 0.5 ? "#000000" : "#ffffff";
        }

        const headerTextIconsClr = page_props["header-text-icons"]
        const socialIconsSVGColor = getContrastColor(headerTextIconsClr);


        return {
            bgProps,
            headerTextIcons: headerTextIconsClr,
            svgColor: socialIconsSVGColor,
        };
    };



    useEffect(() => {
        const fetchTagline = async () => {
            const response = await editorApi.getWebPage(username);
            console.log("Tagline in ConnectCard", response.description);
            setTagLine(response.description || "");
        };

        fetchTagline();
    }, [username]);

    const [formData, setFormData] = useState({
        name: "",
        user_name: "",
        designation: "",
        email: "",
        countryCode1: "+91",
        mobile_number: "",
        countryCode2: "+91",
        whatsapp_number: "",
        address1: "",
        address2: "",
        design_id: selectedDesign.design_id,
    });

    const location = useLocation();
    const navigate = useNavigate();

    const employeeToEdit = location.state?.employeeToEdit;
    const formMode = location.state?.formMode || "add"; // default to 'add

    useEffect(() => {
        if (employeeToEdit) {
            setFormData({
                name: employeeToEdit.name || "",
                user_name: employeeToEdit.user_name || "",
                designation: employeeToEdit.designation || "",
                email: employeeToEdit.email || "",
                countryCode1: "+91",
                mobile_number: employeeToEdit.mobile_number || "",
                countryCode2: "+91",
                whatsapp_number: employeeToEdit.whatsapp_number || "",
                address1: employeeToEdit.address1 || "",
                address2: employeeToEdit.address2 || "",
                design_id: employeeToEdit.design_id || "",
                card_id: employeeToEdit.card_id,
            });
            // Set selectedDesign to match backend design_id
            const foundDesign = cardDesigns.find(d => d.design_id === employeeToEdit.design_id);
            if (foundDesign) {
                setSelectedDesign(foundDesign);
            }
            setProfileImage(employeeToEdit.profile_url || null);
        } else {
            // If adding new card, default to first design
            setSelectedDesign(cardDesigns[0]);
        }
    }, [employeeToEdit]);

    const [profileImage, setProfileImage] = useState(null);

    const addImageUpload = async (card_id) => {
        // e.preventDefault();
        try {
            if (profileImage) {
                // Convert data URL to Blob for upload
                const response = await fetch(profileImage);
                const blob = await response.blob();
                const file = new File([blob], "profile.jpg", {
                    type: "image/jpeg",
                });

                // Upload the image using authAPI
                // const uploadResponse = await authAPI.uploadPicture(file);
                // if (!uploadResponse.success) {
                //   setError("Failed to upload profile picture");
                //   return;
                // }

                const filename = file.name.replace(/\s+/g, "_");
                const contentType = file.type;
                const uploadUrlResponse =
                    await editorApi.getUploadUrl(contentType);
                if (!uploadUrlResponse.success) {
                    // setError(
                    // 	(prev) => prev + `Failed to get upload URL for ${filename}. `
                    // );
                    // toast.error(`Failed to get upload URL for ${filename}`);
                    showToast({
                        title: 'Upload Error',
                        description: `Failed to get upload URL for ${filename}`,
                        color: 'danger',
                    })
                    return;
                }
                const { url, s3Key } = uploadUrlResponse;

                const s3Response = await fetch(url, {
                    method: "PUT",
                    body: file,
                    headers: { "Content-Type": contentType },
                });
                if (!s3Response.ok) {
                    throw new Error(
                        `S3 upload failed with status ${s3Response.status}`
                    );
                }
                await new Promise((resolve) => setTimeout(resolve, 1000));

                try {
                    const targetType = "connect";
                    const targetId = card_id;

                    const notifyResponse = await editorApi.uploadData(
                        targetType,
                        targetId,
                        "image",
                        s3Key
                    );
                    if (notifyResponse.success) {
                        // toast.success(
                        //     `Image ${filename} uploaded successfully`
                        // );
                        showToast({
                            title: 'Upload Success',
                            description: `Image ${filename} uploaded successfully`,
                            color: 'success',
                        })
                    } else {
                        console.log("Notify response:", notifyResponse);
                        // setError(
                        // 	(prev) => prev + `Failed to notify backend for ${filename}. `
                        // );
                        // toast.error(`Failed to notify backend for ${filename}`);
                        showToast({
                            title: 'Notification Error',
                            description: `Failed to notify backend for ${filename}`,
                            color: 'danger',
                        })
                    }
                } catch {
                    // setError(
                    // 	(prev) => prev + `Error notifying backend for ${filename}. `
                    // );
                    // toast.error(`Error notifying backend for ${filename}`);
                    showToast({
                        title: 'Notification Error',
                        description: `Error notifying backend for ${filename}`,
                        color: 'danger',
                    })
                }
            }
            navigate("/Connect");
        } catch (err) {
            // setError(err.message || "Failed to proceed");
        }
    };

    const handleSaveEmployee = async (employeeData) => {
        try {
            const response = await connectAPI.addEmployee(employeeData);
            console.log("card response", response);

            // Handle different backend responses
            if (!response.success) {
                // Show specific error message from backend
                showToast({
                    title: "Failed to add employee",
                    description: response.message,
                    color: "danger",
                });
                // Do NOT reset or navigate, stay on page to let user fix inputs
                return;
            }

            // If employee saved successfully
            if (profileImage) {
                await addImageUpload(response.data.card_id);
            }

            showToast({
                title: "Employee saved successfully!",
                color: "success",
            });

            console.log("coming bakc to connect")

            handleReset();
            navigate("/Connect", {
                replace: true,
                state: {
                    refresh: true,
                    timestamp: Date.now(),
                },
            });

        } catch (error) {
            console.error("Error saving employee:", error);
            showToast({
                title: error.response?.data?.message || error.message || "Error adding employee",
                color: "danger",
            });
            // stay on page, let user correct inputs
        }
    };

    const handleUpdateEmployee = async (employeeData) => {
        const { card_id, ...updatedData } = employeeData;
        if (!card_id) {
            console.error("Missing card_id in update payload");
            alert("Unable to update: card_id is missing.");
            return;
        }

        console.log("Updating employee with data:", updatedData, card_id);
        const response = await connectAPI.updateEmployee(card_id, updatedData);
        console.log("printing response", response);

        if (response.data.success) {
            if (profileImage) {
                await addImageUpload(card_id);
            }
            handleReset();
            showToast({
                title: "Employee updated successfully!",
                color: "success",
            })
            navigate("/Connect", { replace: true });
        } else {
            alert(`Failed to update employee: ${response.message}`);
        }
    };

    const handleReset = () => {
        setFormData({
            name: "",
            user_name: "",
            designation: "",
            email: "",
            countryCode1: "+91",
            mobile_number: "",
            countryCode2: "+91",
            whatsapp_number: "",
            address1: "",
            address2: "",
            design_id: "",
        });
        setProfileImage(null);
    };

    const handleMobilePreviewToggle = (show) => {
        if (show) {
            setShowMobilePreview(true);
            setTimeout(() => setIsAnimating(true), 10); // Small delay to trigger animation
        } else {
            setIsAnimating(false);
            setTimeout(() => setShowMobilePreview(false), 500); // Wait for animation to complete
        }
    };

    const getQRCode = async () => {
        try {
            const response = await connectAPI.getClientQRCode(username);
            console.log("got qr code", response.data);
            if (response.data instanceof Blob) {
                const objectURL = URL.createObjectURL(response.data);
                setQrCodeUrl(objectURL);
            } else {
                console.error("Unexpected QR code response format", response);
            }
        } catch (err) {
            console.error("Failed to fetch QR Code:", err);
        }
    };

    

    useEffect(() => {
        getQRCode();
    }, []);

    return (
        <div className="flex h-screen">
            <Sidebar
                currentTab={currentTab}
                setCurrentTab={setCurrentTab}
                navigate={navigate}
            />

            {/* Main Content Section */}
            <div className="flex flex-col flex-1 overflow-y-auto">
                <ConnectHeader
                    title={username}
                    showMobilePreview={showMobilePreview}
                    setShowMobilePreview={handleMobilePreviewToggle}
                    back={true}
                    mobilePreview={true}
                    formMode={formMode}
                    name={formData?.user_name}
                />

                <div className="flex flex-1 flex-col xl:flex-row gap-7">
                    {/* Left Column: Card Designs + Form */}
                    <div className="flex-1 flex flex-col px-8 gap-6 my-10">
                        {/* Card Designs Section */}
                        <section
                            className="px-6 border border-[#D4D4D8] 
              rounded-xl lg:max-h-[364px] overflow-y-auto lg:overflow-x-hidden scrollbar-hide py-4"
                        >
                            <div className="flex flex-col justify-between">
                                <h2 className="text-xl font-semibold mb-4">
                                    Card Designs
                                </h2>

                                {/* Horizontal scroll on small screens, vertical grid on large */}
                                <div className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto  scroll-smooth">
                                    {cardDesigns.map((design) => (
                                        <div
                                            className="flex-shrink-0 w-40 lg:w-auto"
                                            key={design.design_id}
                                        >
                                            <CardDesignOption
                                                image={design.image}
                                                title={design.title}
                                                isSelected={
                                                    selectedDesign.design_id ===
                                                    design.design_id
                                                }
                                                onClick={() => {
                                                    setSelectedDesign(design);
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        design_id:
                                                            design.design_id,
                                                    }));
                                                }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Employee Form Section */}
                        <div className="border border-[#D4D4D8] rounded-xl px-4 sm:px-6 py-4 w-full mx-auto mb-24 lg:mb-0">
                            <EmployeeForm
                                formData={formData}
                                setFormData={setFormData}
                                profileImage={profileImage}
                                setProfileImage={setProfileImage}
                                onSave={handleSaveEmployee}
                                onEdit={handleUpdateEmployee}
                                formMode={formMode}
                                user={user}
                            />
                        </div>
                    </div>

                    {/* Right Column: Mobile Preview */}
                    {!showMobilePreview && (<div className="xl:flex flex-col border-l-1 hidden">
                        {/* <MobilePreviewComponent /> */}
                        <div className="h-full px-2 rounded-2xl">
                            <ConnectMobilePreview
                                profileUsername={
                                    formData.user_name || "username"
                                }
                                design={selectedDesign}
                                formData={formData}
                                profileImage={profileImage}
                                brandName={username}
                                bannerImage={
                                    getCurrentBannerImage() ||
                                    "./Designs/banner.jpg"
                                }
                                onSave={handleSaveEmployee}
                                tagLine={tagLine}
                                qrCodeUrl={qrCodeUrl}
                                designProps={getDesignProps()}
                                card_id={formData.card_id}
                                variant={"preview"}
                                formMode={formMode}
                            />
                        </div>
                    </div>)}

                    {showMobilePreview && (
                        <div className="fixed inset-0 z-50 xl:hidden">
                            {/* Backdrop */}
                            <div
                                className={`absolute inset-0 bg-black transition-opacity duration-500 ease-in-out ${
                                    isAnimating
                                        ? "bg-opacity-50"
                                        : "bg-opacity-0"
                                }`}
                                onClick={() => handleMobilePreviewToggle(false)}
                            />

                            {/* Full Screen Overlay */}
                            <div
                                className={`absolute top-0 right-0 h-full w-full bg-white shadow-2xl transform transition-transform duration-500 ease-in-out flex flex-col ${
                                    isAnimating
                                        ? "translate-x-0"
                                        : "translate-x-full"
                                }`}
                            >
                                <div className="flex items-center justify-between p-4 border-b bg-gray-50 flex-shrink-0">
                                    <button
                                        onClick={() =>
                                            handleMobilePreviewToggle(false)
                                        }
                                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                                    >
                                        <ChevronLeft className="w-5 h-5 text-gray-600" />
                                    </button>
                                    <h3 className="text-lg font-semibold text-gray-900 p-0">
                                        Social Address
                                    </h3>
                                    <div className="relative">
                                        <button
                                            onClick={() =>
                                                setShowShareModal(
                                                    (prev) => !prev
                                                )
                                            }
                                            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                                        >
                                            <img
                                                src="/assets/Share.svg"
                                                alt="Share"
                                                className="w-5 h-5"
                                            />
                                        </button>
                                        {showShareModal && (
                                            <div className="absolute right-0 top-12 mt-2 z-50">
                                                <SocialAddressCard />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Scrollable body that grows with content */}
                                <div className="flex-1 overflow-y-auto">
                                    <div className="w-full flex justify-center py-4">
                                        <ConnectMobilePreview
                                            profileUsername={formData.user_name || "username"}
                                            design={selectedDesign}
                                            formData={formData}
                                            profileImage={profileImage}
                                            brandName={username}
                                            bannerImage={
                                                getCurrentBannerImage() || "./Designs/banner.jpg"
                                            }
                                            onSave={handleSaveEmployee}
                                            tagLine={tagLine}
                                            qrCodeUrl={qrCodeUrl}
                                            designProps={getDesignProps()}
                                            card_id={formData.card_id}
                                            variant={"preview"}
                                            formMode={formMode}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ConnectCard;