import React from "react";
import "./accordion-overrides.css";
import Sidebar from "../pix-editor-utils/Sidebar";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../pix-editor-utils/Header";
import {
    Tabs,
    Tab,
    Card,
    CardHeader,
    CardBody,
    CardFooter,
    Divider,
    Accordion,
    AccordionItem,
    Input,
    Progress,
    Button,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
} from "@heroui/react";
import { ChevronLeft } from "lucide-react";
import UpgradeToPro from "../common/UpgradeToPro";
import { paymentApi } from "../../services/payment";
import showToast from "../../utils/showToast";

const RECHARGE_PLAN_PRICE = 7500;

const RechargeModal = ({ show, onClose, plan_end_date }) => {

    const { username, fullName, email, plan, cards } = useSelector(
        (state) => state.auth
    );

    const features = [
        "SAM AI",
        "Unlimited Security Groups",
        "Schedule",
        "PIX",
        "Connect Cards",
    ];

    const CheckIcon = () => (
        <svg
            className="h-5 w-5 text-green-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
        >
            <path d="M20 6L9 17l-5-5"></path>
        </svg>
    );
    const newDate = new Date(plan_end_date)
    const newValidity = newDate.setFullYear(newDate.getFullYear() + 1)
    const formatedValidity = new Date(newValidity).toISOString().split("T")[0];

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

            // Load Razorpay script
            const isScriptLoaded = await loadRazorpayScript();
            if (!isScriptLoaded) {
                alert("Failed to load payment gateway. Please try again.");
                return;
            }

            // Create order on backend for connect cards
            const orderResponse = await paymentApi.createOrder(
                amount * 100, // Amount in paise (multiply by 100)
                "SA Page Recharge", // payment_type
                plan, // value (quantity of cards)
                null // username not needed for connect cards
            );

            if (!orderResponse.success) {
                throw new Error(
                    orderResponse.message || "Failed to create order"
                );
            }

            const { order, paymentRecord } = orderResponse;

            // Close the purchase modal since payment modal will open
            onClose();

            // Razorpay payment options
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Your Razorpay Key ID
                amount: order.amount,
                currency: order.currency,
                name: "SocialAddress",
                description: `SA Page Recharge`,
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
                                description: `SA Page Recharge is successfull!`,
                                color: "success",
                            });

                            setTimeout(() => {
                                window.location.reload();
                            }, 1500); 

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

    return (
        <Modal backdrop="blur" isOpen={show} onClose={onClose}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col items-center gap-2 pt-8">
                            <div className="text-2xl font-bold text-gray-800 inline-flex items-center gap-2">
                                <span>Recharge your Plan</span>
                            </div>
                        </ModalHeader>

                        <ModalBody>
                            <div className="text-left">
                                <h3 className="mb-2 text-lg font-semibold text-gray-800">
                                    What you will get
                                </h3>
                                <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                                    {features.map((feature, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-3"
                                        >
                                            <CheckIcon />
                                            <span className="text-sm text-gray-700">
                                                {feature}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center justify-start gap-3 mt-6">
                                <div className="text-sm font-medium text-gray-600">
                                    Valid until:
                                </div>
                                <div className="text-sm font-semibold text-gray-900">
                                    {formatedValidity}
                                </div>
                            </div>
                        </ModalBody>

                        <ModalFooter>
                            <div className="flex w-full items-center justify-between">
                                <div>
                                    <span className="text-2xl font-bold text-gray-800">
                                        ₹{RECHARGE_PLAN_PRICE}
                                    </span>
                                    <span className="text-sm text-gray-500">
                                        /year
                                    </span>
                                </div>
                                <Button
                                    color="primary"
                                    className="rounded-lg bg-gray-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-900"
                                    onPress={() => handleProceedToPay(RECHARGE_PLAN_PRICE)}
                                    isLoading={isProcessingPayment}
                                    disabled={isProcessingPayment}
                                >
                                    Recharge now
                                </Button>
                            </div>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

const Payments = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPayments = async () => {
            setLoading(true);
            try {
                const res = await paymentApi.getDetails();
                console.log("payment details", res);

                if (res.success) {
                    // Assuming backend sends { success: true, payments: [...] }
                    setPayments(res.payments || []);
                }
            } catch (error) {
                console.error("Error fetching payment details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPayments();
    }, []);

    function formatDate(isoString) {
        const date = new Date(isoString);

        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
        const year = date.getFullYear();

        return `${day}-${month}-${year}`;
    }

    return (
        <Card key="payments-tab" shadow="none" className="w-full">
            <CardBody className="flex flex-col gap-6">
                {loading ? (
                    <>
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="flex flex-col sm:flex-row justify-between items-start sm:items-center rounded-[20px] bg-gray-100 border border-[#E4E4E7] py-4 sm:py-6 px-4 sm:px-5 gap-4 sm:gap-0 animate-pulse"
                            >
                                <div className="flex flex-col gap-2 w-full">
                                    <div className="h-4 w-32 bg-gray-300 rounded"></div>
                                    <div className="h-3 w-24 bg-gray-200 rounded"></div>
                                    <div className="h-3 w-20 bg-gray-200 rounded"></div>
                                </div>
                                <div className="h-6 w-16 bg-gray-300 rounded"></div>
                            </div>
                        ))}
                    </>
                ) : (
                    <>
                        {payments?.map((payment) => (
                            <div
                                key={payment.payment_id}
                                className="flex flex-col sm:flex-row justify-between items-start sm:items-center rounded-[20px] bg-white border border-[#E4E4E7] py-4 sm:py-6 px-4 sm:px-5 gap-4 sm:gap-0"
                            >
                                {/* Payment Info */}
                                <div className="flex flex-col gap-1">
                                    <div className="text-sm sm:text-base font-semibold p-0">
                                        {payment.payment_type}
                                        {/* {payment.payment_type === "Connect Cards" && payment.value
                                            ? ` (${payment.value})`
                                            : ""} */}
                                    </div>
                                    <p className="text-[#71717A] text-xs sm:text-sm">
                                        {payment.transaction_id || "TXN"}
                                    </p>
                                    <p className="text-[#71717A] text-xs sm:text-sm">
                                        {formatDate(payment.date)}
                                    </p>
                                </div>
                                <div className="flex items-center justify-center font-medium">
                                    {`₹ ${payment.amount}`}
                                </div>
                            </div>
                        ))}
                    </>
                )}
            </CardBody>
        </Card>
    );
};

const BillingAddressCard = () => {
    const { billing_address } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        companyName: "",
        address: "",
        state: "",
        city: "",
        zipCode: "",
    });

    const [loading, setLoading] = useState(false);
    console.log("billing_address from redux:", billing_address);
    useEffect(() => {
        if (billing_address) {
            setFormData({
                companyName: billing_address.name || "",
                address: billing_address.address || "",
                state: billing_address.state || "",
                city: billing_address.city || "",
                zipCode: billing_address.zip_code || "",
            });
        }
    }, [billing_address]);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSave = async () => {
        const { companyName, address, state, city, zipCode } = formData;

        try {
            setLoading(true);
            const res = await paymentApi.saveBillingDetails(
                companyName,
                address,
                state,
                city,
                zipCode
            );
            console.log("Billing saved:", res);

            if (res.success) {
                showToast({
                    title: "Billing address saved successfully!",
                    color: "success",
                });
            } else {
                showToast({
                    title: "Failed to save billing address.",
                    color: "success",
                });
            }
        } catch (error) {
            console.error("Error saving billing address:", error);
            showToast({
                title: "Something went wrong. Please try again.",
                color: "danger",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card key={"billing-address-card"} className="w-full" shadow="none">
            <CardBody className="flex flex-col gap-6 py-2">
                <div className="flex flex-col gap-6">
                    {/* Company Name */}
                    <div className="flex flex-col">
                        <label
                            htmlFor="companyName"
                            className="text-sm mb-1 text-[#71717A]"
                        >
                            Company Name
                        </label>
                        <Input
                            id="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            placeholder="Enter Company Name"
                            className="w-full rounded-lg"
                            classNames={{
                                input: "border-0 outline-none ring-0 focus:ring-0 focus:border-0 active:ring-0 active:border-0 shadow-none",
                                base: "border-0 outline-none ring-0 focus:ring-0 focus-border-0 active:ring-0 active:border-0 shadow-none",
                            }}
                        />
                    </div>

                    {/* Address */}
                    <div className="flex flex-col">
                        <label
                            htmlFor="address"
                            className="text-sm mb-1 text-[#71717A]"
                        >
                            Address
                        </label>
                        <Input
                            id="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter Company Address"
                            className="w-full rounded-lg"
                            classNames={{
                                input: "border-0 outline-none ring-0 focus:ring-0 focus:border-0 active:ring-0 active:border-0 shadow-none",
                                base: "border-0 outline-none ring-0 focus:ring-0 focus-border-0 active:ring-0 active:border-0 shadow-none",
                            }}
                        />
                    </div>

                    {/* State, City, Zip */}
                    <div className="flex sm:flex-row flex-col justify-center gap-10">
                        <div className="w-full sm:w-1/3 flex flex-col">
                            <label
                                htmlFor="state"
                                className="text-sm mb-1 text-[#71717A]"
                            >
                                State
                            </label>
                            <Input
                                id="state"
                                value={formData.state}
                                onChange={handleChange}
                                placeholder="State"
                                classNames={{
                                    input: "border-0 outline-none ring-0 focus:ring-0 focus:border-0 active:ring-0 active:border-0 shadow-none",
                                    base: "border-0 outline-none ring-0 focus:ring-0 focus-border-0 active:ring-0 active:border-0 shadow-none",
                                }}
                            />
                        </div>
                        <div className="w-full sm:w-1/3 flex flex-col">
                            <label
                                htmlFor="city"
                                className="text-sm mb-1 text-[#71717A]"
                            >
                                City
                            </label>
                            <Input
                                id="city"
                                value={formData.city}
                                onChange={handleChange}
                                placeholder="City"
                                classNames={{
                                    input: "border-0 outline-none ring-0 focus:ring-0 focus:border-0 active:ring-0 active:border-0 shadow-none",
                                    base: "border-0 outline-none ring-0 focus:ring-0 focus-border-0 active:ring-0 active:border-0 shadow-none",
                                }}
                            />
                        </div>
                        <div className="w-full sm:w-1/3 flex flex-col">
                            <label
                                htmlFor="zipCode"
                                className="text-sm mb-1 text-[#71717A]"
                            >
                                ZIP Code
                            </label>
                            <Input
                                id="zipCode"
                                value={formData.zipCode}
                                onChange={handleChange}
                                placeholder="ZIP Code"
                                classNames={{
                                    input: "border-0 outline-none ring-0 focus:ring-0 focus:border-0 active:ring-0 active:border-0 shadow-none",
                                    base: "border-0 outline-none ring-0 focus:ring-0 focus-border-0 active:ring-0 active:border-0 shadow-none",
                                }}
                            />
                        </div>
                    </div>
                </div>
            </CardBody>

            <CardFooter className="flex justify-end">
                <Button
                    onPress={handleSave}
                    isLoading={loading}
                    className="text-center bg-[#605BFF] text-white rounded-lg"
                    size="md"
                >
                    Save
                </Button>
            </CardFooter>
        </Card>
    );
};

const PlanAndBillingTab = ({ plan, plan_end_date }) => {
    const formattedDate = new Date(plan_end_date).toISOString().split("T")[0];
    const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const upgradeDescription = "";

    const [showRechargeModal, setShowRechargeModal] = useState(false);

    const isPro = plan === "professional";

    return (
        <div className="p-4 sm:p-6 w-full flex flex-col justify-center space-y-8 sm:space-y-10 mb-20 sm:mb-0">
            <Card
                className="w-full p-4 border border-[#E4E4E7]"
                shadow="none"
                key="plan-card"
            >
                <CardHeader className="flex justify-between items-center">
                    <h3 className="p-0">Plan</h3>
                </CardHeader>
                <Divider className="mx-3 mb-1" />
                <CardBody className="flex flex-col gap-6">
                    {isPro ? (
                        // --- Professional plan ---
                        <>
                            <div className="flex flex-col gap-2">
                                <h4 className="p-0">Plan</h4>
                                <p className="text-[#71717A]">
                                    {capitalize(plan)}
                                </p>
                            </div>

                            <div className="flex flex-row items-end justify-between gap-2">
                                <div className="flex flex-col gap-2">
                                    <h4 className="p-0">Validity</h4>
                                    <p className="text-[#71717A]">
                                        {formattedDate}
                                    </p>
                                </div>
                                <Button
                                    size="md"
                                    className="bg-[#F4F4F5] text-black rounded-xl border border-[#D4D4D8]"
                                    data-focus="border border-[#D4D4D8]"
                                    onPress={() => setShowRechargeModal(true)}
                                >
                                    Recharge
                                </Button>
                            </div>
                        </>
                    ) : (
                        // --- Free plan (or not professional) ---
                        <div className="flex flex-row items-center justify-between">
                            <div className="flex flex-col gap-2">
                                <h4 className="p-0">Plan</h4>
                                <p className="text-[#71717A]">
                                    {plan === "lifetimefree" ? "Lifetime" : plan.charAt(0).toUpperCase() + plan.slice(1)}
                                </p>
                            </div>
                            <Button
                                size="md"
                                className="bg-[#F4F4F5] text-black rounded-xl border border-[#D4D4D8]"
                                data-focus="border border-[#D4D4D8]"
                                onPress={() => setShowUpgradeModal(true)}
                            >
                                Upgrade
                            </Button>
                        </div>
                    )}
                </CardBody>

                {/* <CardFooter className={`p-2 flex justify-end ${plan === 'professional' ? 'hidden' : ''}`}>
                    <Button className='text-center bg-[#605BFF] text-white rounded-lg'
                        fullWidth
                        onPress={() => setShowUpgradeModal(true)}
                    >
                        Upgrade Plan
                    </Button>
                </CardFooter> */}
            </Card>

            <Card
                className="w-full p-4 border border-[#E4E4E7]"
                shadow="none"
                key="billing-card"
            >
                <CardHeader className="flex justify-between items-center">
                    <h3 className="p-0">Billing Details</h3>
                </CardHeader>
                <Divider className="mx-3" />
                <CardBody className="flex flex-col gap-6">
                    <Tabs variant="light" radius="full">
                        <Tab
                            key={"payment-method"}
                            title="Payments"
                            className="w-full"
                        >
                            <Payments />
                        </Tab>
                        {/* <Tab key={"invoices"} title="Invoices" className='w-full'>
                            <InvoicesTab />
                        </Tab> */}
                        <Tab
                            key={"billing-address"}
                            title="Billing Address"
                            className="w-full"
                        >
                            <BillingAddressCard />
                        </Tab>
                    </Tabs>
                </CardBody>
                {/* <CardFooter className='p-2'>

                </CardFooter> */}
            </Card>
            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description={upgradeDescription}
            />
            <RechargeModal
                show={showRechargeModal}
                onClose={() => setShowRechargeModal(false)}
                plan_end_date={plan_end_date}
            />
        </div>
    );
};

export default PlanAndBillingTab;
