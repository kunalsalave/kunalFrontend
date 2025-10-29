import React from "react";
import { useEffect, useRef, useState } from "react";
// import { toast } from "react-hot-toast";
import showToast from "../../utils/showToast";
import { paymentApi } from "../../services/payment";
import { Modal, ModalBody, ModalContent, ModalHeader, ModalFooter, Button } from "@heroui/react";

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

const RECHARGE_AMOUT = 750

export default function EmployeeCard({ type, emp, onEdit, onDelete, client_username, fullName, email }) {
  console.log("emp card", emp)
  const { name: name, designation: role, design_id: design_id, user_name: user_name, profile_url: profile_url } = emp;

  const [confirmOpen, setConfirmOpen] = useState(false);

  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [openLeft, setOpenLeft] = useState(false);
  const buttonRef = useRef();

  const menuRef = useRef();
  const [url, setUrl] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
      if (typeof window !== 'undefined' && user_name) {
        setUrl(`${window.origin}/${client_username}/${user_name}`);
      }
  }, [user_name, client_username]);

  const handleCopyEmployeeCard = () => {
    if (url) {
      navigator.clipboard.writeText(url).then(() => {
        setIsCopied(true);
        // toast.success("Copied!");
        showToast({
          title: 'URL Copied!',
          color: 'success',
        })
        setTimeout(() => setIsCopied(false), 1100);
      })
    }
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = () => {
    if (!menuOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const screenWidth = window.innerWidth;

      // If button is too close to right edge OR screen is small -> open left
      if (rect.right + 180 > screenWidth || screenWidth < 640) {
        setOpenLeft(true);
      } else {
        setOpenLeft(false);
      }
    }
    setMenuOpen((prev) => !prev);
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRechargeCard = async () => {
    try {
      setIsProcessingPayment(true);

      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
          alert("Failed to load payment gateway. Please try again.");
          return;
      }

      // Create order on backend for connect cards
      const orderResponse = await paymentApi.createOrder(
        RECHARGE_AMOUT * 100, // Amount in paise (multiply by 100)
        "Recharge Cards", // payment_type
        null, // value (quantity of cards)
        null, // username not needed for connect cards
        emp.card_id,
      );

      if (!orderResponse.success) {
        throw new Error(
          orderResponse.message || "Failed to create order"
        );
      }

      const { order, paymentRecord } = orderResponse;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Your Razorpay Key ID
        amount: order.amount,
        currency: order.currency,
        name: "SocialAddress",
        description: `1 Connect Card`,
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
                title: "Card Added",
                description: "🎉 Payment successful! 1 digital connect card activated.",
                color: "success",
              })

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
  }

  const iconMap = {
    Edit: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.33301 14.6681H14.6663M1.33301 14.6681V11.3347L7.99967 4.66807M1.33301 14.6681L4.66634 14.668L11.333 8.00139M7.99967 4.66807L10.3902 2.27752L10.3916 2.2761C10.7207 1.94703 10.8855 1.78221 11.0755 1.72047C11.2429 1.66609 11.4232 1.66609 11.5906 1.72047C11.7804 1.78216 11.9451 1.9468 12.2737 2.27541L13.7235 3.72524C14.0535 4.05525 14.2186 4.22033 14.2804 4.41061C14.3348 4.57798 14.3348 4.75826 14.2804 4.92563C14.2186 5.11577 14.0538 5.2806 13.7243 5.61015L13.7235 5.61085L11.333 8.00139M7.99967 4.66807L11.333 8.00139" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    ),
    "Copy Link": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.5 6.5V4.16683C6.5 3.23341 6.5 2.76635 6.68166 2.40983C6.84144 2.09623 7.09623 1.84144 7.40983 1.68166C7.76635 1.5 8.23341 1.5 9.16683 1.5H13.8335C14.7669 1.5 15.2334 1.5 15.5899 1.68166C15.9035 1.84144 16.1587 2.09623 16.3185 2.40983C16.5002 2.76635 16.5002 3.23306 16.5002 4.16648V8.83317C16.5002 9.76659 16.5002 10.2333 16.3185 10.5898C16.1587 10.9034 15.9033 11.1587 15.5897 11.3185C15.2335 11.5 14.7675 11.5 13.8359 11.5H11.5M6.5 6.5H4.16683C3.23341 6.5 2.76635 6.5 2.40983 6.68166C2.09623 6.84144 1.84144 7.09623 1.68166 7.40983C1.5 7.76635 1.5 8.23341 1.5 9.16683V13.8335C1.5 14.7669 1.5 15.2334 1.68166 15.5899C1.84144 15.9035 2.09623 16.1587 2.40983 16.3185C2.766 16.5 3.23249 16.5 4.16409 16.5H8.83629C9.76789 16.5 10.2337 16.5 10.5899 16.3185C10.9035 16.1587 11.1587 15.9033 11.3185 15.5897C11.5 15.2335 11.5 14.7675 11.5 13.8359V11.5M6.5 6.5H8.8335C9.76692 6.5 10.2334 6.5 10.5899 6.68166C10.9035 6.84144 11.1587 7.09623 11.3185 7.40983C11.5 7.766 11.5 8.2325 11.5 9.16412L11.5 11.5" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    ),
    Delete: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.6663 8.33333V14.1667M8.33301 8.33333V14.1667M4.99967 5V14.8333C4.99967 15.7668 4.99967 16.2331 5.18133 16.5897C5.34112 16.9033 5.5959 17.1587 5.90951 17.3185C6.26568 17.5 6.73217 17.5 7.66377 17.5H12.3356C13.2672 17.5 13.733 17.5 14.0892 17.3185C14.4028 17.1587 14.6584 16.9033 14.8182 16.5897C14.9997 16.2335 14.9997 15.7675 14.9997 14.8359V5M4.99967 5H6.66634M4.99967 5H3.33301M6.66634 5H13.333M6.66634 5C6.66634 4.22343 6.66634 3.83534 6.79321 3.52905C6.96236 3.12067 7.28661 2.79602 7.69499 2.62687C8.00127 2.5 8.38977 2.5 9.16634 2.5H10.833C11.6096 2.5 11.9979 2.5 12.3041 2.62687C12.7125 2.79602 13.0369 3.12067 13.2061 3.52905C13.3329 3.83534 13.333 4.22343 13.333 5M13.333 5H14.9997M14.9997 5H16.6663" stroke="#F31260" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    ),
    Recharge: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.6662 6.66667H15.8328V2.5M15.5906 13.6308C14.814 14.8265 13.6746 15.7418 12.3396 16.2423C11.0046 16.7428 9.54414 16.802 8.17293 16.4114C6.80172 16.0208 5.5921 15.2011 4.72119 14.0723C3.85029 12.9434 3.36433 11.565 3.33447 10.1396C3.30461 8.71412 3.7322 7.31668 4.55507 6.15234C5.37794 4.98801 6.55246 4.11833 7.90611 3.67065C9.25976 3.22298 10.7214 3.22083 12.0762 3.66496C13.4311 4.10909 14.6078 4.97579 15.4337 6.13796" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    ),
    Open: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="#71717A" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    )
  };

  const handlers = {
    Edit: () => {
      console.log("Edit clicked");
      if (onEdit) onEdit();
    },
    "Copy Link": () => {
      console.log("Copy Link clicked");
      handleCopyEmployeeCard();
    },
    Delete: () => {
      setConfirmOpen(true);
      // if(onDelete) onDelete();
    },
    Recharge: () => {
      console.log("Recharge clicked");
      handleRechargeCard()
    },
    Open: () => {
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    }
  };

  const options =
    type === "Live"
      ? ["Edit", "Open", "Copy Link", "Delete"]
      : ["Recharge", "Delete"];

  const getLiveStyle = (type) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    backgroundColor: type.toLowerCase() === 'live' ? '#EFEAFF' : '#F3126033',
    color: type.toLowerCase() === 'live' ? '#605BFF' : '#F31260',
    fontSize: '0.875rem',
    fontWeight: '500',
    padding: '0.25rem 0.625rem',
    borderRadius: '9999px',
    height: 'fit-content',
  });

  console.log(`profileurlcard ${name}`, profile_url)

  return (
    <div className="w-full h-auto bg-white rounded-xl border border-gray-200 px-4 py-2 flex flex-col gap-3">
      {/* Top Row - Live badge */}
      <div className="flex justify-between items-start">
        {/* Profile image and details */}
        <div className="flex gap-2 flex-col">
          <div className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden">
            {/* Image goes here */}
            <img src={profile_url} alt="" className="w-full h-full object-cover"/>
          </div>
          <div className="flex flex-col justify-center max-w-[120px]">
            <div className="text-black text-[14px] leading-tight truncate">
              {name}
            </div>
            <div className="text-[#A1A1AA] text-xs mt-[2px] truncate">
              {role}
            </div>
          </div>
        </div>

        {/* Live badge */}
        <div style={getLiveStyle(type)}>
          {/* SVG dot placeholder */}
          <div className="">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="8" height="8" rx="4" fill={`${type.toLowerCase() === 'live' ? '#605BFF' : '#F31260'}`}/>
            </svg>
          </div>
          <span className="text-xs font-normal">{type}</span>
        </div>
      </div>

      {/* Bottom row - tag and menu */}
      <div className="flex justify-between items-center relative">
        <div className="bg-[#F4F4F4] text-black text-xs font-medium text-nowrap px-2 py-1 rounded-[14px] h-6 ">
          {cardDesigns.find((design) => design.design_id === design_id)?.title}
        </div>

        {/* SVG menu icon placeholder */}
        <div className="relative">
          <button 
            ref={buttonRef}
            className="w-5 h-5 flex items-center justify-center pb-0.5"
            onClick={toggleMenu}
          >
            <div className="">
              <svg width="14" height="4" viewBox="0 0 14 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.167 2.0013C11.167 2.46154 11.5401 2.83463 12.0003 2.83463C12.4606 2.83463 12.8337 2.46154 12.8337 2.0013C12.8337 1.54106 12.4606 1.16797 12.0003 1.16797C11.5401 1.16797 11.167 1.54106 11.167 2.0013Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M6.16699 2.0013C6.16699 2.46154 6.54009 2.83463 7.00033 2.83463C7.46056 2.83463 7.83366 2.46154 7.83366 2.0013C7.83366 1.54106 7.46056 1.16797 7.00033 1.16797C6.54009 1.16797 6.16699 1.54106 6.16699 2.0013Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M1.16699 2.0013C1.16699 2.46154 1.54009 2.83463 2.00033 2.83463C2.46056 2.83463 2.83366 2.46154 2.83366 2.0013C2.83366 1.54106 2.46056 1.16797 2.00033 1.16797C1.54009 1.16797 1.16699 1.54106 1.16699 2.0013Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </button>
          {menuOpen && (
            <div
              ref={menuRef}
              className={`absolute bottom-full mt-1 z-10 w-[169px] bg-white border border-gray-200 rounded-2xl shadow-xl overflow-x-hidden
                ${openLeft ? "right-0" : "left-0"}`}
            >
              {options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setMenuOpen(false);
                    if (handlers[option]) handlers[option]();
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    option === "Delete" ? "text-[#F31260]" : "text-[#11181C]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5">{iconMap[option]}</div>
                    <div className="text-sm h-5 w-[109px]">{option}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        size="sm"
        placement="center"
      >
        <ModalContent>
          <ModalHeader className="text-lg font-semibold">
            Confirm Delete
          </ModalHeader>
          <ModalBody>
            <p className="text-sm text-gray-600 ">
              Are you sure you want to delete <b className="truncate max-w-[120px] overflow-hidden whitespace-nowrap inline-block align-bottom">{name}</b>?
            </p>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="light"
              onPress={() => setConfirmOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onPress={() => {
                setConfirmOpen(false);
                if (onDelete) onDelete();
              }}
              className="bg-[#F15A47] text-white"
            >
              Delete
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
