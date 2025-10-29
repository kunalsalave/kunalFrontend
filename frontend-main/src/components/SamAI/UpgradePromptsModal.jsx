import React, { useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
import { useSelector } from "react-redux";
import { paymentApi } from "../../services/payment.js";
import showToast from "../../utils/toast";

// --- Top-Up Plans (base monthly prices) ---
const topupPlans = [
  {
    id: "mini_boost",
    name: "Mini Boost",
    monthlyPrice: 200,
    extraCredits: "+100 Prompts",
    dailyLimit: "20 / day",
    monthlyLimit: "300 / month",
    effective: "₹2.00 / credit",
  },
  {
    id: "standard_boost",
    name: "Standard Boost",
    monthlyPrice: 875,
    extraCredits: "+500 Prompts",
    dailyLimit: "50 / day",
    monthlyLimit: "700 / month",
    effective: "₹1.75 / credit",
  },
  {
    id: "pro_boost",
    name: "Pro Boost",
    monthlyPrice: 1500,
    extraCredits: "+1,000 Prompts",
    dailyLimit: "75 / day",
    monthlyLimit: "1,200 / month",
    effective: "₹1.50 / credit",
  },
];

// --- Helper: compute price display ---
const getPlanPrice = (plan, cycle) => {
  if (cycle === "Monthly") {
    return {
      display: `₹${plan.monthlyPrice} /month`,
      amount: plan.monthlyPrice,
    };
  } else {
    const yearlyAmount = plan.monthlyPrice * 12 * 0.9; // 10% off
    return {
      display: `₹${yearlyAmount.toLocaleString()} /year`,
      amount: yearlyAmount,
    };
  }
};

const UpgradePromptsModal = ({ isOpen, onClose }) => {
  const [billingCycle, setBillingCycle] = useState("Monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const { fullName, email } = useSelector((state) => state.auth);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleProceedToPay = async () => {
    if (!selectedPlan) return;
    try {
      setIsProcessingPayment(true);
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        alert("Failed to load payment gateway. Please try again.");
        return;
      }

      console.log("Initiating order creation for plan:", selectedPlan);

      const orderResponse = await paymentApi.createOrder(
        selectedPlan.amount * 100,
        "SAM Credits",
        selectedPlan.id + "-" + billingCycle.toLowerCase(),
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
        description: `Upgrade to ${selectedPlan.name}`,
        order_id: order.id,
        prefill: { name: fullName, email: email || "" },
        theme: { color: "#605BFF" },
        handler: async function (response) {
          try {
            const verifyResponse = await paymentApi.verifyPayment(
              response.razorpay_order_id,
              response.razorpay_payment_id,
              response.razorpay_signature
            );
            if (verifyResponse.success) {
              showToast({
                title: "🎉 Payment Successful",
                description: "Your plan has been upgraded!",
                color: "success",
              });
              setTimeout(() => window.location.reload(), 1500);
            } else {
              throw new Error(
                verifyResponse.message || "Payment verification failed"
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
            setIsProcessingPayment(false);
          },
        },
      };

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
  
  const [price, cycleText] = selectedPlan?.price.split("/") ?? ["", ""];

  return (
    <Modal isOpen={isOpen} onClose={onClose} backdrop="blur">
        <ModalContent>
            {(onClose) => (
                <>
                    <ModalHeader className="flex flex-col items-center gap-1 pt-2 pb-4">
          <div className="flex items-center gap-2">
            
            <h2 className="text-xl font-bold">Upgrade Your Prompt Limits</h2>
          </div>
        </ModalHeader>
                    <ModalBody>
                        
                        <div className="bg-gray-100 p-1 rounded-lg flex w-max mx-auto">
                            <button
                            onClick={() => setBillingCycle("Monthly")}
                            className={`px-8 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                                billingCycle === "Monthly"
                                ? "bg-white text-black shadow-sm"
                                : "bg-transparent text-gray-500"
                            }`}
                            >
                            Monthly
                            </button>
                            <button
                            onClick={() => setBillingCycle("Yearly")}
                            className={`px-8 py-1.5 text-sm font-semibold rounded-md transition-colors relative ${
                                billingCycle === "Yearly"
                                ? "bg-white text-black shadow-sm"
                                : "bg-transparent text-gray-500"
                            }`}
                            >
                            Yearly
                            {billingCycle === "Yearly" && (
                                <span className="absolute -top-3 right-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                                10% OFF
                                </span>
                            )}
                            </button>
                        </div>

                        {/* Plans */}
                        <div className="w-full space-y-4 mt-4">
                            {topupPlans.map((plan) => {
                                const { display, amount } = getPlanPrice(plan, billingCycle);
                                return (
                                <div
                                    key={plan.id}
                                    onClick={() =>
                                    setSelectedPlan({ ...plan, amount, price: display })
                                    }
                                    className={`p-4 w-full rounded-lg cursor-pointer border-2 transition-colors ${
                                    selectedPlan?.id === plan.id
                                        ? "border-blue-600 bg-blue-50/50"
                                        : "border-gray-200"
                                    }`}
                                >
                                    <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-lg font-bold">{plan.name}</h4>
                                        <p className="text-2xl font-bold">{display}</p>
                                    </div>
                                    <div className="text-right text-sm">
                                        <p className="font-semibold">{plan.extraCredits}</p>
                                        <p>{plan.dailyLimit}</p>
                                        <p className="text-gray-500">{plan.monthlyLimit}</p>
                                        {/* <p className="text-gray-400 text-xs">{plan.effective}</p> */}
                                        
                                    </div>
                                    
                                    </div>
                                </div>
                                );
                            })}
                        </div>
                    </ModalBody>
                    <ModalFooter>
                        <div className="flex w-full items-center justify-between">
                            {selectedPlan ? (
                                <>
                                <div>
                                    <span className="text-2xl font-bold text-gray-800">{price}</span>
                                    <span className="text-sm text-gray-500">/{cycleText}</span>
                                </div>
                                <Button
                                    onPress={handleProceedToPay}
                                    isDisabled={isProcessingPayment}
                                    isLoading={isProcessingPayment}
                                    className="rounded-lg bg-gray-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-900"
                                >
                                    Upgrade now
                                </Button>
                                </>
                            ) : (
                                <div className="w-full text-center">
                                    <p className="text-sm text-gray-500">Select a plan to continue</p>
                                </div>
                            )}
                        </div>
                    </ModalFooter>
                </>
            )}
        </ModalContent>
    </Modal>
  );
};

export default UpgradePromptsModal;