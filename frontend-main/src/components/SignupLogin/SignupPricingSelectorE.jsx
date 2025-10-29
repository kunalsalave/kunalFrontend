// import React, { useState, useEffect } from "react";
// import { Copy } from "lucide-react";
// import TemplateGallery from "../TemplateGallery";
// import { useProfile } from "../../contexts/ProfileContext";
// import { useNavigate } from "react-router-dom";
// import { paymentApi } from "../../services/payment";
// import { authAPI } from "../../services/auth";
// import { useSelector, useDispatch } from "react-redux"; // MODIFIED: Added useDispatch
// import showToast from "../../utils/toast"; 
// import { fetchUserInfo } from "../../redux/actions/authActions";


// export default function planselector() {
//     const navigate = useNavigate();
//     const dispatch = useDispatch(); // NEW: Initialize dispatch
//     const [selectedPlan, setSelectedPlan] = useState("lifetimefree");
//     const [showTemplateGallery, setShowTemplateGallery] = useState(false);
//     const [showProfileModal, setShowProfileModal] = useState(false);
//     const [templateGalleryKey, setTemplateGalleryKey] = useState(0);
//     const { fullName, email, localUsername } = useSelector((state) => state.auth);

//     useEffect(() => {
//         const checkUserData = async () => {
//             if (!fullName || !email) {
//                 try {
//                     const userResponse = await authAPI.getMe();
//                     if (userResponse.success && userResponse.user) {
//                         console.log("User data fetched:", userResponse.user);
//                     }
//                 } catch (error) {
//                     console.error("Error fetching user data:", error);
//                 }
//             }
//         };
//         checkUserData();
//     }, [fullName, email]);

//     useEffect(() => {
//         const script = document.createElement("script");
//         script.src = "https://checkout.razorpay.com/v1/checkout.js";
//         script.async = true;
//         document.body.appendChild(script);
//         return () => {
//             document.body.removeChild(script);
//         };
//     }, []);

//     const plans = [
//         {
//             id: "lifetimefree",
//             name: "Lifetime Free Plan",
//             price: 950,
//             priceInPaise: 95000,
//             billingInfo: "lifetime",
//             description: "Perfect for individuals",
//             features: [
//                 "Lifetime valid SocialAddress account",
//                 "Access to Sam AI (5 credits/day) and max 30/month",
//                 "Unlimited Links",
//                 "1 video embed + social icons",
//                 "Basic customization options",
//                 "QR code",
//                 "Quick Analytics",
//                 "Essential media storage",
//             ],
//         },
//         {
//             id: "professional",
//             name: "PRO Plan",
//             price: 7500,
//             priceInPaise: 750000,
//             billingInfo: "/ year",
//             description: "Powerful tools for creators, freelancers, and businesses are ready to grow their social presence.",
//             features: [
//                 "Full Access to SocialAddress",
//                 "Sam AI Access (x credits/month)",
//                 "Unlimited Content Blocks",
//                 "Personalized PIX Gallery",
//                 "Private Groups & Post Scheduler",
//                 "Advanced Theme Customization",
//                 "Save your Templates",
//                 "Subscriber Data Collection",
//                 "Enhanced Analytics Dashboard",
//                 "Smart Connect Cards",
//                 "Dynamic QR Code",
//                 "PWA App",
//             ],
//         },
//     ];

//     // NEW: Helper function to determine the correct redirect path
//     const getNextPathAfterPayment = async () => {
//         try {
//             const userInfoResponse = await authAPI.getUserInfo();
//             if (userInfoResponse.success && userInfoResponse.user) {
//                 const user = userInfoResponse.user;
//                 if (user.client_type === "Creator" || user.client_type === "personal") {
//                     return "/signup/question-flow";
//                 } else if (user.client_type === "Business") {
//                     return "/signup/signupbusinessdetails";
//                 }
//             }
//         } catch (error) {
//             console.error("Error determining next path:", error);
//         }
//         return "/signup/SignupRoleform"; // Fallback path
//     };

//     const handleVerification = async (
//         razorpay_order_id,
//         razorpay_payment_id,
//         razorpay_signature
//     ) => {
//         console.log("🚀 PAYMENT VERIFICATION STARTED");
//         try {
//             const response = await paymentApi.verifyPayment(
//                 razorpay_order_id,
//                 razorpay_payment_id,
//                 razorpay_signature,
//                 localUsername
//             );
//             await dispatch(fetchUserInfo());
//             if (response.success) {
//                 if (response.paymentData?.username_was_taken) {

//                     showToast({
//                         title: "Username Taken",
//                         description: "This username was claimed during your payment. Please choose a new one.",
//                         color: "danger",
//                     });
                    
//                     navigate("/claim-username"); 
//                     return;
//                 }
                
//                 // On successful payment without issues, navigate to the next step
//                 const nextPath = await getNextPathAfterPayment();
//                 navigate(nextPath);

//             } else {
//                 showToast({
//                     title: "Verification Failed",
//                     description: response.message || "Payment verification failed.",
//                     color: "danger",
//                 });
//             }
//         } catch (err) {
//             showToast({
//                 title: "Verification Error",
//                 description: "An unexpected error occurred during verification.",
//                 color: "danger",
//             });
//         }
//     };

//     const handlePlanSelect = async (planId) => {
//         setSelectedPlan(planId);
//         try {
//             const selectedPlanDetails = plans.find((p) => p.id === planId);
//             if (!selectedPlanDetails) return;

//             const createOrderResponse = await paymentApi.createOrder(
//                 selectedPlanDetails.priceInPaise,
//                 "subscription",
//                 planId,
//                 localUsername
//             );

//             if (!createOrderResponse.success) {
//                 if (createOrderResponse.status === 409 || createOrderResponse.status === 422) {
            
//                     showToast({
//                         title: "Username Not Available",
//                         description: "This username is no longer available. Please choose a new one",
//                         color: "danger",
//                     });
                    
//                     setTimeout(() => {
//                         navigate("/claim-username"); 
//                     }, 3000);
//                     return;
//                 }

//                 showToast({
//                     title: "Order Creation Failed",
//                     description: createOrderResponse.message || "Could not create payment order.",
//                     color: "danger",
//                 });
//                 return;
//             }
            
//             const order_id = createOrderResponse.order?.id;
//             if (!order_id) return;

//             const options = {
//                 key: import.meta.env.VITE_RAZORPAY_KEY_ID,
//                 amount: selectedPlanDetails.priceInPaise,
//                 order_id: order_id,
//                 name: "SocialAddress",
//                 description: "Subscription Payment",
//                 handler: async (response) => {
//                     await handleVerification(
//                         response.razorpay_order_id,
//                         response.razorpay_payment_id,
//                         response.razorpay_signature
//                     );
//                 },
//                 prefill: {
//                     name: fullName,
//                     email: email,
//                 },
//             };

//             const razorpay = new window.Razorpay(options);
//             razorpay.open();
//         } catch (err) {
//             showToast({
//                 title: "Payment Error",
//                 description: "An unexpected error occurred.",
//                 color: "danger",
//             });
//         }
//     };
    
//     const handleProfileModalClose = () => {
//         setShowProfileModal(false);
//         setTimeout(() => {
//             setTemplateGalleryKey((prev) => prev + 1);
//         }, 100);
//     };

//     if (showTemplateGallery) {
//         return (
//             <div className="relative">
//                 <div className={showProfileModal ? "pointer-events-none" : ""}>
//                     <TemplateGallery key={templateGalleryKey} />
//                 </div>
//                 <ProfileModal
//                     isOpen={showProfileModal}
//                     onClose={handleProfileModalClose}
//                 />
//             </div>
//         );
//     }

//     return (
//         <div className="max-w-5xl mx-auto p-4 sm:p-6">
//             {/* <div className="flex items-center justify-between mb-6">
//                 <div className="w-full max-w-xs sm:max-w-md mx-auto">
//                     <div className="flex items-center">
//                         <div className="h-1 bg-blue-500 w-1/2 rounded"></div>
//                         <div className="h-1 bg-gray-200 w-1/2 rounded"></div>
//                     </div>
//                 </div>
//             </div> */}

//             <h1 className="text-xl sm:text-2xl font-bold text-center mb-2">
//                 Find Right Plan For Your Need
//             </h1>
//             <p className="text-center text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base px-2">
//                 Select the plan that best suits your needs. All plans include
//                 our core features, with varying levels of capability.
//             </p>

//             <div className="flex justify-center">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full max-w-4xl">
//                     {plans.map((plan) => (
//                         <div
//                             // key={plan.id}
//                             onClick={() => setSelectedPlan(plan.id)}
//                             className={`border rounded-lg p-4 sm:p-6 transition-all cursor-pointer flex flex-col ${
//                                 plan.id === selectedPlan
//                                     ? "border-blue-500 ring-2 ring-blue-200"
//                                     : "border-gray-200 hover:border-gray-300"
//                             }`}
//                         >
//                             {/* <h3 className="font-medium mb-2 text-base sm:text-lg">
//                                 {plan.name}
//                             </h3>
//                             <div className="flex items-baseline mb-3 sm:mb-4">
//                                 <span className="text-2xl sm:text-3xl font-bold">
//                                     ₹{plan.price}
//                                 </span>
//                                 <span className="text-gray-500 ml-1 text-sm sm:text-base">
//                                     /{plan.billingInfo}
//                                 </span>
//                             </div>
//                             <p className="text-sm text-gray-600 mb-3 sm:mb-4 flex-grow">
//                                 {plan.description}
//                             </p>
                            
//                             <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
//                                 {plan.features.map((feature, index) => (
//                                     <div key={index} className="flex items-start">
//                                         <svg
//                                             className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
//                                             fill="none"
//                                             stroke="currentColor"
//                                             viewBox="0 0 24 24"
//                                         >
//                                             <path
//                                                 strokeLinecap="round"
//                                                 strokeLinejoin="round"
//                                                 strokeWidth="2"
//                                                 d="M5 13l4 4L19 7"
//                                             ></path>
//                                         </svg>
//                                         <span className="text-xs sm:text-sm">
//                                             {feature}
//                                         </span>
//                                     </div>
//                                 ))}
//                             </div> */}
                            

//                             <button
//                                 id={`rzp-button-${plan.id}`}
//                                 className={`w-full py-2 px-4 rounded-md text-center text-sm sm:text-base font-medium mt-auto ${
//                                     plan.id === selectedPlan
//                                         ? "bg-blue-500 text-white"
//                                         : "border border-gray-300 text-blue-500"
//                                 }`}
//                                 onClick={(e) => {
//                                     e.stopPropagation();
//                                     handlePlanSelect(plan.id);
//                                 }}
//                             >
//                                 Get started
//                             </button>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// }







import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import { paymentApi } from "../../services/payment";
import { authAPI } from "../../services/auth";
import { useSelector, useDispatch } from "react-redux"; // MODIFIED: Added useDispatch
import showToast from "../../utils/toast"; 
import { fetchUserInfo } from "../../redux/actions/authActions";


export default function PlanSelector() {
    const navigate = useNavigate();
    const dispatch = useDispatch(); // NEW: Initialize dispatch
    const [selectedPlan, setSelectedPlan] = useState("lifetimefree");
    const { fullName, email, localUsername } = useSelector((state) => state.auth);
    const [animate, setAnimate] = useState(false);
const [hoveredCard, setHoveredCard] = useState(null);
    useEffect(() => {
        const checkUserData = async () => {
            if (!fullName || !email) {
                try {
                    const userResponse = await authAPI.getMe();
                    if (userResponse.success && userResponse.user) {
                        console.log("User data fetched:", userResponse.user);
                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                }
            }
        };
        checkUserData();
    }, [fullName, email]);

    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        document.body.appendChild(script);
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    useEffect(() => {
        setAnimate(true);
        const timer = setTimeout(() => setAnimate(false), 1000);
        return () => clearTimeout(timer);
      }, []);
    

    const pricingPlans = [
        {
            id: "Lifetime Free",
            name: "Lifetime Free Plan",
            price: 950,
            priceInPaise: 95000,
            billingInfo: "lifetime",
            description: "Perfect for individuals",
            features: [
        "Lifetime valid SocialAddress account",
        "Access to Sam AI (Limited credits/day)",
        "Unlimited Links",
        "1 video embed + social icons",
        "Basic customization options",
        "QR code",
        "Quick Analytics",
        "Essential media storage"

      ],
        },
        {
            id: "Pro",
            name: "PRO Plan",
            price: 7500,
            priceInPaise: 750000,
            billingInfo: "/ year",
            description: "Ideal for growing businesses and teams",
            features: [
                "Full Access to SocialAddress",
                "Sam AI Access (x credits/month)",
                "Unlimited Content Blocks",
                "Personalized PIX Gallery",
                "Private Groups & Post Scheduler",
                "Advanced Theme Customization",
                "Save your Templates",
                "Subscriber Data Collection",
                "Enhanced Analytics Dashboard",
                "Smart Connect Cards",
                "Dynamic QR Code",
                // "PWA App",
            ],
        },
    ];

    // NEW: Helper function to determine the correct redirect path
    const getNextPathAfterPayment = async () => {
        try {
            const userInfoResponse = await authAPI.getUserInfo();
            if (userInfoResponse.success && userInfoResponse.user) {
                const user = userInfoResponse.user;
                if (user.client_type === "Creator" || user.client_type === "personal") {
                    return "/signup/question-flow";
                } else if (user.client_type === "Business") {
                    return "/signup/signupbusinessdetails";
                }
            }
        } catch (error) {
            console.error("Error determining next path:", error);
        }
        return "/signup/SignupRoleform"; // Fallback path
    };

    const handleVerification = async (
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    ) => {
        console.log("🚀 PAYMENT VERIFICATION STARTED");
        try {
            const response = await paymentApi.verifyPayment(
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
                localUsername
            );
            await dispatch(fetchUserInfo());
            if (response.success) {
                if (response.paymentData?.username_was_taken) {

                    showToast({
                        title: "Username Taken",
                        description: "This username was claimed during your payment. Please choose a new one.",
                        color: "danger",
                    });
                    
                    navigate("/claim-username"); 
                    return;
                }
                
                // On successful payment without issues, navigate to the next step
                const nextPath = await getNextPathAfterPayment();
                navigate(nextPath);

            } else {
                showToast({
                    title: "Verification Failed",
                    description: response.message || "Payment verification failed.",
                    color: "danger",
                });
            }
        } catch (err) {
            showToast({
                title: "Verification Error",
                description: "An unexpected error occurred during verification.",
                color: "danger",
            });
        }
    };

    const handlePlanSelect = async (planId) => {
        setSelectedPlan(planId);
        try {
            const selectedPlanDetails = pricingPlans.find((p) => p.id === planId);
            if (!selectedPlanDetails) return;

            let plan = "";

            
           
            if(planId==="Lifetime Free"){
                plan="lifetimefree";
            }
            else if(planId==="Pro"){
                plan="professional";
            }

            const createOrderResponse = await paymentApi.createOrder(
                selectedPlanDetails.priceInPaise,
                "SA Page",
                plan,
                localUsername
                
            );
            if (!createOrderResponse.success) {
                if (createOrderResponse.status === 409 || createOrderResponse.status === 422) {
            
                    showToast({
                        title: "Username Not Available",
                        description: "This username is no longer available. Please choose a new one",
                        color: "danger",
                    });
                    
                    setTimeout(() => {
                        navigate("/claim-username"); 
                    }, 3000);
                    return;
                }

                showToast({
                    title: "Order Creation Failed",
                    description: createOrderResponse.message || "Could not create payment order.",
                    color: "danger",
                });
                return;
            }
            
            const order_id = createOrderResponse.order?.id;
            if (!order_id) return;

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: selectedPlanDetails.priceInPaise,
                order_id: order_id,
                name: "SocialAddress",
                description: "Subscription Payment",
                handler: async (response) => {
                    await handleVerification(
                        response.razorpay_order_id,
                        response.razorpay_payment_id,
                        response.razorpay_signature
                    );
                },
                prefill: {
                    name: fullName,
                    email: email,
                },
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (err) {
            showToast({
                title: "Payment Error",
                description: "An unexpected error occurred.",
                color: "danger",
            });
        }
    };
    
    


    return (
        <div className="max-w-5xl mx-auto p-4 sm:p-6">
            {/* <div className="flex items-center justify-between mb-6">
                <div className="w-full max-w-xs sm:max-w-md mx-auto">
                    <div className="flex items-center">
                        <div className="h-1 bg-blue-500 w-1/2 rounded"></div>
                        <div className="h-1 bg-gray-200 w-1/2 rounded"></div>
                    </div>
                </div>
            </div> */}

            <h1 className="text-xl sm:text-2xl font-bold text-center mb-2">
                Find Right Plan For Your Need
            </h1>
            <p className="text-center text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base px-2">
                Select the plan that best suits your needs. All plans include
                our core features, with varying levels of capability.
            </p>

            <div className="flex justify-center">
                {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full max-w-4xl ">
                    {pricingPlans.map((plan) => (
                        

                        // <div
                        //                      onClick={() => setSelectedPlan(plan.id)}
                        //     className={`border rounded-lg p-4 sm:p-6 transition-all cursor-pointer flex flex-col ${
                        //         plan.id === selectedPlan
                        //             ? "border-purple-500 ring-2 ring-purple-200"
                        //             : "border-gray-200 hover:border-gray-300"
                        //     }`}
                        // >

                        <div
  onClick={() => setSelectedPlan(plan.id)}
  className={`relative border rounded-lg p-4 sm:p-6 transition-all cursor-pointer flex flex-col ${
    plan.id === selectedPlan
      ? "border-purple-500 ring-2 ring-purple-200"
      : "border-gray-200 hover:border-gray-300"
  }`}
>

                       
                                          {
                                            plan.id==='Pro'?(
                                               <div className="absolute top-4 sm:top-3 right-2 sm:right-3 bg-hero-purple-radial text-white text-xs font-bold py-1 sm:py-2 px-3 sm:px-4 rounded-full shadow-md transform rotate-6 transition-all duration-300 hover:rotate-12 font-Causten">
                    25% OFF
                  </div>
                                            ):null
                                          }
                                          <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 font-Causten 3xl:text-2xl">{plan.id}</h3>
                                          <div className="mb-4 font-Causten">
                                            <div className="flex items-end">
                                              <span className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 transition-all font-Causten duration-500 ${animate ? 'transform scale-110' : ''}`}>
                        
                                                ₹{plan.price}
                                              {plan.id === "Pro" ? (
                                                    <span className="text-gray-600 ml-1 mb-1 text-sm sm:text-base font-light font-Causten">
                                                        /year
                                                    </span>
                                                    ) : null}  
                                              
                                              {plan.id==="Pro" ? (<p className='text-2xl text-gray-600 font-light line-through font-Causten'>₹10,000</p>):null } 
                                              </span>
                                                

                                            </div>
                                          </div>
                                          <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base font-Causten 3xl:text-2xl">{plan.description}</p>
                        
                                          <div className="space-y-3 sm:space-y-4 flex-grow mb-6 sm:mb-8 font-Causten">
                                            {plan.features.map((feature, i) => (
                                              <div key={i} className="flex items-center transition-all duration-300 hover:transform hover:translate-x-1 font-Causten">
                                                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                                </svg>
                                                <span className="text-sm sm:text-base 3xl:text-2xl">{feature}</span>
                                              </div>
                                            ))}
                                          </div>
                        
                                          <button
                                id={`rzp-button-${plan.id}`}
                                className={`w-full py-2 px-4 rounded-md text-center text-sm sm:text-base font-medium mt-auto ${
                                    plan.id === selectedPlan
                                        ? "bg-black text-white"
                                        : "border border-gray-300 text-black"
                                }`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handlePlanSelect(plan.id);
                                }}
                            >
                                Get started
                            </button>
                                        </div>
                    ))}
                </div> */}

                <div
  onClick={() => setSelectedPlan(plan.id)}
  className={`relative border rounded-lg p-4 sm:p-6 transition-all cursor-pointer flex flex-col ${
    plan.id === selectedPlan
      ? "border-purple-500 ring-2 ring-purple-200"
      : "border-gray-200 hover:border-gray-300"
  }`}
>
  {plan.id === "Pro" && (
    <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 bg-hero-purple-radial text-white text-xs font-bold py-1 sm:py-2 px-3 sm:px-4 rounded-full shadow-md transform rotate-6 transition-all duration-300 hover:rotate-12 font-Causten">
      25% OFF
    </div>
  )}
  {/* rest of the card */}

   <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 font-Causten 3xl:text-2xl">{plan.id}</h3>
                                          <div className="mb-4 font-Causten">
                                            <div className="flex items-end">
                                              <span className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 transition-all font-Causten duration-500 ${animate ? 'transform scale-110' : ''}`}>
                        
                                                ₹{plan.price}
                                              {plan.id === "Pro" ? (
                                                    <span className="text-gray-600 ml-1 mb-1 text-sm sm:text-base font-light font-Causten">
                                                        /year
                                                    </span>
                                                    ) : null}  
                                              
                                              {plan.id==="Pro" ? (<p className='text-2xl text-gray-600 font-light line-through font-Causten'>₹10,000</p>):null } 
                                              </span>
                                                

                                            </div>
                                          </div>
                                          <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base font-Causten 3xl:text-2xl">{plan.description}</p>
                        
                                          <div className="space-y-3 sm:space-y-4 flex-grow mb-6 sm:mb-8 font-Causten">
                                            {plan.features.map((feature, i) => (
                                              <div key={i} className="flex items-center transition-all duration-300 hover:transform hover:translate-x-1 font-Causten">
                                                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                                </svg>
                                                <span className="text-sm sm:text-base 3xl:text-2xl">{feature}</span>
                                              </div>
                                            ))}
                                          </div>
                        
                                          <button
                                id={`rzp-button-${plan.id}`}
                                className={`w-full py-2 px-4 rounded-md text-center text-sm sm:text-base font-medium mt-auto ${
                                    plan.id === selectedPlan
                                        ? "bg-black text-white"
                                        : "border border-gray-300 text-black"
                                }`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handlePlanSelect(plan.id);
                                }}
                            >
                                Get started
                            </button>
                            
                                        </div>
                    ))}
</div>

            </div>
        </div>
        
    );
}





