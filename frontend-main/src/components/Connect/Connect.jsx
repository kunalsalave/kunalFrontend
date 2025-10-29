import React, { useEffect, useState } from "react";
import Sidebar from "../pix-editor-utils/Sidebar";
import EmployeeCard from "./EmployeeCard";
import { Plus, Lock } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { connectAPI } from "../../services/connect";
import { paymentApi } from "../../services/payment";
import PurchaseModal from "./PurchaseModal";
import { useSelector } from "react-redux";
import ConnectHeader from "./ConnectHeader.jsx";
import showToast from "../../utils/showToast.js";
import { Button } from "@heroui/react";
import UpgradeToPro from "../common/UpgradeToPro";


const Connect = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [currentTab, setCurrentTab] = useState("Connect");

    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");

    const location = useLocation();
    const navigate = useNavigate();

    const [totalCards, setTotalCards] = useState(0);

    const [liveEmployees, setLiveEmployees] = useState([]);
    const [expiredEmployees, setExpiredEmployees] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const handleOpenModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    const { username, fullName, email, plan, cards } = useSelector(
        (state) => state.auth
    );

    const [showMobilePreview, setShowMobilePreview] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isProcessingPayment, setIsProcessingPayment] = useState(false);

    const userSettings = useSelector((state) => state.auth.userSettings);
    const canAccessConnect = userSettings?.navbar?.connect || false;

    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const upgradeDescription = "Upgrade to Pro to view Connect and access Connect Cards.";

    // const [purchasedCardCount, setPurchasedCardCount] = useState(0);

    // Load Razorpay script
    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleProceedToPay = async (amount, cardCount) => {
        try {
            setIsProcessingPayment(true);

            // Load Razorpay script
            const isScriptLoaded = await loadRazorpayScript();
            if (!isScriptLoaded) {
                alert("Failed to load payment gateway. Please try again.");
                return;
            }

            // Create order on backend for connect cards
            const orderResponse = await paymentApi.createOrder(
                amount * 100, // Amount in paise (multiply by 100)
                "Connect Cards", // payment_type
                cardCount, // value (quantity of cards)
                null // username not needed for connect cards
            );

            if (!orderResponse.success) {
                throw new Error(
                    orderResponse.message || "Failed to create order"
                );
            }

            const { order, paymentRecord } = orderResponse;

            // Close the purchase modal since payment modal will open
            handleCloseModal();

            // Razorpay payment options
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Your Razorpay Key ID
                amount: order.amount,
                currency: order.currency,
                name: "SocialAddress",
                description: `${cardCount} Connect Card${cardCount > 1 ? "s" : ""}`,
                order_id: order.id,
                prefill: {
                    name: fullName,
                    email: email || "", // Add user email if available
                    contact: "", // Add user phone if available
                },
                theme: {
                    color: "#605BFF",
                },
                handler: async function (response) {
                    try {
                        setIsProcessingPayment(true);

                        // Verify payment on backend
                        const verifyResponse = await paymentApi.verifyPayment(
                            response.razorpay_order_id,
                            response.razorpay_payment_id,
                            response.razorpay_signature,
                            null // username not needed for connect cards
                        );

                        if (verifyResponse.success) {
                            showToast({
                                title: "🎉 Payment Successful",
                                description: `${cardCount} digital connect card${cardCount > 1 ? "s" : ""} activated.`,
                                color: "success",
                            });

                            setTimeout(() => {
                                window.location.reload();
                            }, 1500); // small delay so toast is visible

                            // console.log("paymentrecord", paymentRecord, purchasedCardCount);
                            // setPurchasedCardCount(paymentRecord.quantity);

                            // Refresh employee data
                        } else {
                            throw new Error(
                                verifyResponse.message ||
                                    "Payment verification failed"
                            );
                        }
                    } catch (error) {
                        console.error("Payment verification error:", error);
                        alert(
                            "❌ Payment completed but verification failed. Please contact support."
                        );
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

            // Open Razorpay checkout
            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (error) {
            console.error("Payment error:", error);
            alert(
                `❌ ${error.message || "Failed to initiate payment. Please try again."}`
            );
            setIsProcessingPayment(false);
        }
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

    // Handle search input with debounce
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedQuery(searchQuery);
        }, 300); // adjust delay as needed (300ms is standard)

        return () => {
            clearTimeout(handler); // cleanup on unmount or query change
        };
    }, [searchQuery]);

    const filteredLiveEmployees = liveEmployees.filter(
        (emp) =>
            emp.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
            emp.designation.toLowerCase().includes(debouncedQuery.toLowerCase())
    );

    console.log("filtered employees", filteredLiveEmployees);

    const filteredExpiredEmployees = expiredEmployees.filter(
        (emp) =>
            emp.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
            emp.designation.toLowerCase().includes(debouncedQuery.toLowerCase())
    );

    const fetchEmployees = async () => {
        if(canAccessConnect) {const res = await connectAPI.getAllCards();
        console.log("result from fetchEmployee", res);
        if (res.success) {
            const live = [];
            const expired = [];

            setTotalCards(res?.data?.cards);

            console.log("cards all", res.data.cards);

            res?.data?.cards.forEach((emp) => {
                const card = {
                    name: emp.name,
                    user_name: emp.user_name,
                    designation: emp.designation,
                    email: emp.email,
                    mobile_number: emp.mobile_number,
                    whatsapp_number: emp.whatsapp_number,
                    address1: emp.address1,
                    address2: emp.address2,
                    status: emp.status || "live",
                    // end_date: emp.end_date,
                    design_id: emp.design_id,
                    card_id: emp.card_id,
                    profile_url: emp.profile_url,
                };

                if (emp.status === "live") {
                    live.push(card);
                } else {
                    expired.push(card);
                }
            });

            setLiveEmployees(live);
            setExpiredEmployees(expired);
        } else {
            console.error("Failed to load employee cards:", res.message);
        }}
    };

    // Fetch employee cards on mount
    useEffect(() => {
        fetchEmployees().catch((error) => {
            console.error("Error fetching employees:", error);
            // Optionally show an error toast/message to the user
        });

        // Set up periodic refresh if needed
        // const refreshInterval = setInterval(fetchEmployees, 300000); // Refresh every 5 minutes

        // return () => clearInterval(refreshInterval);
    }, []); // Empty dependency array since we only want to run on mount

    const deleteEmployee = async (card_id) => {
        try {
            const res = await connectAPI.deleteEmployee(card_id);
            if (res.data.success) {
                setLiveEmployees((prev) =>
                    prev.filter((emp) => emp.card_id !== card_id)
                );
                setExpiredEmployees((prev) =>
                    prev.filter((emp) => emp.card_id !== card_id)
                );
                // alert("Employee deleted successfully");
                showToast({
                    title: "Employee deleted successfully",
                    color: "success",
                })
            } else {
                console.error("Failed to delete employee:", res.message);
            }
        } catch (error) {
            console.error("Error while deleting employee:", error);
        }
    };

    // On page load, check if location.state has a new employee
    useEffect(() => {
        if (location.state?.newEmployee) {
            const newEmp = location.state.newEmployee;
            setLiveEmployees((prev) => {
                // Prevent duplicates by checking if already exists
                const exists = prev.some(
                    (e) => e.name === newEmp.name && e.role === newEmp.role
                );
                return exists ? prev : [newEmp, ...prev];
            });

            // Clear the location state to prevent re-adding on refresh
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    const handleAddNewCard = (e) => {
        console.log("total cartds", totalCards, cards);
        if(totalCards.length >= cards){
            showToast({
                title: "Card limit reached",
                description: "Please purchase more cards to add new ones.",
                color: "danger"
            })
            return;
        } 


        if (cards === 0) {
            showToast({
                title: "No Cards Available",
                description: "Please purchase more cards to add new ones.",
                color: "danger",
            });
            return;
        }

        if (plan !== "professional") {
            setShowUpgradeModal(true)
            console.log("In professional plan part");
            showToast({
                title: "Out of plan",
                description: "Connect cards is only for pro account",
                color: "danger",
            });

            return;
        }

        navigate("/Connect-Card");
        // }
    };

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar
                currentTab={currentTab}
                setCurrentTab={setCurrentTab}
                navigate={navigate}
            />
            <div className="flex flex-col flex-1 ">
                <ConnectHeader
                    showMobilePreview={showMobilePreview}
                    setShowMobilePreview={handleMobilePreviewToggle}
                    back={false}
                />

                {/* {canAccessConnect ? ( */}
                    <div className="flex-1 overflow-y-auto px-5 scrollbar-hide pb-24 sm:pb-28 md:pb-32 lg:pb-0">
                    {/* Shared Container for search bar + cards */}
                        <div className="px-3 py-4">
                            {/* Search Bar and Action Buttons */}
                            <div className="flex flex-wrap items-center justify-between gap-7 py-4">
                                <div className="flex-1 min-w-[250px] relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <svg
                                            width="18"
                                            height="18"
                                            viewBox="0 0 18 18"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="text-[#A1A1AA]"
                                        >
                                            <path
                                                d="M11.5 11.5L16.5 16.5M7.33333 13.1667C4.11167 13.1667 1.5 10.555 1.5 7.33333C1.5 4.11167 4.11167 1.5 7.33333 1.5C10.555 1.5 13.1667 4.11167 13.1667 7.33333C13.1667 10.555 10.555 13.1667 7.33333 13.1667Z"
                                                stroke="#A1A1AA"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Search Employees or Designation..."
                                        value={searchQuery}
                                        onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                        }
                                        className="w-full pl-10 pr-4 py-2 rounded-[14px] focus:outline-none bg-[#F4F4F5] focus:ring-2 focus:ring-blue-500 shadow-sm"
                                    />
                                </div>

                                {/* Buttons */}
                                <div className="flex flex-row gap-3">
                                    <Button 
                                        className={`bg-[#F4F4F5] border border-[#D4D4D8] text-black rounded-[14px]
                                                ${!canAccessConnect ? 'cursor-not-allowed' : 'cursor-pointer'}
                                            `}
                                        onPress={handleOpenModal}
                                        data-focus='bg-[#F4F4F5] border border-[#D4D4D8]'
                                        disabled={!canAccessConnect}
                                    >
                                        Purchase Cards
                                    </Button>

                                    <Button
                                        className="flex items-center gap-2 bg-[#605BFF] border border-blue-600 text-white rounded-[14px]"
                                        onPress={handleAddNewCard}
                                    >
                                        <Plus size={18} className="text-white" />
                                        <span>Add new card</span>
                                    </Button>
                                </div>
                                <PurchaseModal
                                    isOpen={showModal}
                                    onClose={handleCloseModal}
                                    onProceed={handleProceedToPay}
                                    isProcessing={isProcessingPayment}
                                />
                            </div>

                            {/* Live Cards Section */}
                            <div className="flex flex-col">
                                <section className="mt-4 w-full">
                                    <h3 className="text-lg font-semibold mb-4">
                                        Live Cards ({filteredLiveEmployees.length}/
                                        {cards - filteredExpiredEmployees.length}){/* /{purchasedCardCount || 0}) */}
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                                        {filteredLiveEmployees.map((emp, i) => (
                                            <EmployeeCard
                                                key={i}
                                                type="Live"
                                                emp={emp}
                                                onEdit={() =>
                                                    navigate("/Connect-Card", {
                                                        state: {
                                                            employeeToEdit: emp,
                                                            formMode: "edit",
                                                        },
                                                    })
                                                }
                                                onDelete={() =>
                                                    deleteEmployee(emp.card_id)
                                                }
                                                client_username={username}
                                                fullName={fullName}
                                                email={email}
                                            />
                                        ))}
                                    </div>
                                </section>
                                {/* Expired Cards Section */}
                                <section className="mt-8 w-full">
                                    <h3 className="text-lg font-semibold mb-4">
                                        Expired Cards
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                                        {filteredExpiredEmployees.map((emp, i) => (
                                            <EmployeeCard
                                                key={i}
                                                type="Expired"
                                                emp={emp}
                                                onDelete={() =>
                                                    deleteEmployee(emp.card_id)
                                                }
                                                client_username={username}
                                            />
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                {/* // ) : ( */}
                    {/* <div className="flex flex-col items-center justify-center h-full bg-gray-100 rounded-lg cursor-pointer"
                        onClick={() => setShowUpgradeModal(true)}>
                        <Lock className="w-12 h-12 text-gray-400 mb-4" />
                        <p className="text-gray-600 font-semibold">Connect is a Pro feature</p>
                        <p className="text-sm text-gray-500">
                            Upgrade your plan to view Connect.
                        </p>
                    </div> */}
                {/* // )} */}
            </div>
                <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description={upgradeDescription}
            />
        </div>
    );
};
export default Connect;
