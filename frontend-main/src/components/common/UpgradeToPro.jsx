import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
import { useSelector, useDispatch } from "react-redux";
import { paymentApi } from "../../services/payment.js"
import showToast from "../../utils/showToast.js";

const AMOUNT = 7500;

const UpgradeToPro = ({ show, onClose, description }) => {
  

  const { username, fullName, email, plan, cards } = useSelector(
        (state) => state.auth
    );

  // The features list and CheckIcon remain the same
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
          "Upgrade Plan", // payment_type
          "professional", // value (quantity of cards)
          null, // username not needed for connect cards
          null,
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
            description: `Upgrade Storage`,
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
                            description: `Upgrade Plan is successfull!`,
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
              <h2 className="text-2xl font-bold text-gray-800 inline-flex items-center gap-2">
                <span>Upgrade To</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-600 px-4 py-2 text-white">
                  <svg width="20" height="18" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.83329 12.5607H12.1666M7.20796 0.737993C7.23673 0.68573 7.27901 0.642148 7.33037 0.611795C7.38173 0.581442 7.4403 0.56543 7.49996 0.56543C7.55962 0.56543 7.61818 0.581442 7.66955 0.611795C7.72091 0.642148 7.76318 0.68573 7.79196 0.737993L9.75996 4.47399C9.80689 4.5605 9.87239 4.63555 9.95176 4.69374C10.0311 4.75193 10.1224 4.79183 10.219 4.81057C10.3156 4.8293 10.4152 4.82642 10.5106 4.80211C10.606 4.77781 10.6948 4.73269 10.7706 4.66999L13.622 2.22733C13.6767 2.18281 13.7441 2.1568 13.8146 2.15306C13.8851 2.14932 13.9549 2.16802 14.014 2.20649C14.0732 2.24496 14.1186 2.3012 14.1437 2.36712C14.1689 2.43304 14.1725 2.50524 14.154 2.57333L12.2646 9.40399C12.2261 9.54377 12.143 9.66716 12.028 9.75547C11.913 9.84377 11.7723 9.89217 11.6273 9.89333H3.37329C3.22818 9.89231 3.08736 9.84398 2.97222 9.75567C2.85707 9.66735 2.77389 9.54388 2.73529 9.40399L0.846624 2.57399C0.828124 2.50591 0.831705 2.43371 0.856851 2.36779C0.881998 2.30187 0.927412 2.24562 0.986558 2.20716C1.0457 2.16869 1.11553 2.14998 1.18598 2.15373C1.25644 2.15747 1.32389 2.18347 1.37862 2.22799L4.22929 4.67066C4.30516 4.73335 4.39396 4.77847 4.48933 4.80278C4.5847 4.82708 4.68427 4.82997 4.78089 4.81123C4.87751 4.7925 4.96878 4.7526 5.04815 4.6944C5.12752 4.63621 5.19303 4.56117 5.23996 4.47466L7.20796 0.737993Z" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Pro
                </span>
              </h2>
            </ModalHeader>

            <ModalBody>
              <p className="mb-8 text-sm text-gray-500 text-center">
                {description || "Please upgrade your account to continue."}
              </p>
              <div className="text-left">
                <h3 className="mb-4 text-lg font-semibold text-gray-800">
                  What you will get
                </h3>
                <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckIcon />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ModalBody>

            <ModalFooter>
              <div className="flex w-full items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-gray-800">₹{AMOUNT}</span>
                  <span className="text-sm text-gray-500">/year</span>
                </div>
                <Button
                  color="primary"
                  className="rounded-lg bg-gray-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-900"
                  onPress={() => handleProceedToPay(AMOUNT)}
                  isDisabled={isProcessingPayment}
                  isLoading={isProcessingPayment}
                >
                  Upgrade now
                </Button>
              </div>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default UpgradeToPro;