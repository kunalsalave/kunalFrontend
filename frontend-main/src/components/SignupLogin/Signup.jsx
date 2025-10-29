    // import React, { useState, useEffect } from "react";
    // import { useNavigate } from "react-router-dom";
    // import { useDispatch, useSelector } from "react-redux";
    // import { authAPI, authUtils } from "../../services/auth";
    // import { setUsername } from "../../redux/actions/authActions";
    // import showToast from "../../utils/showToast";
    // import AnimationBackground from './AnimationBackground';

    // export const reservedUsernames = new Set([
    //     "signup", "signin", "login", "admin", "india", "support", "administrator",
    //     "moderator", "superuser", "contact", "about", "members", "member", "terms",
    //     "profile", "policy", "privacy", "editor", "settings", "connect",
    //     "forgotpassword", "resetpassword",
    // ]);

    // const Signup = () => {
    //     const navigate = useNavigate();
    //     const dispatch = useDispatch();

    //     const { username: existingUsername, role, clientType } = useSelector((state) => state.auth);

        
    //     const [error, setError] = useState("");
    //     const [isChecking, setIsChecking] = useState(false);
    //     const [isAvailable, setIsAvailable] = useState(false);
    //     const [isAuthenticated, setIsAuthenticated] = useState(false);
    //     const [isLoading, setIsLoading] = useState(false);
        
    //     const isClaimMode = location.pathname === "/claim-username";
    //     const [socialAddress, setSocialAddress] = useState(isClaimMode ? (existingUsername || "") : "");

    //     const validateInput = (value) => {
    //     if (value && value.length < 5) return "Username must be at least 5 characters long.";
    //     if (value && !/^[a-zA-Z0-9]+$/.test(value)) return "Username can only contain letters and numbers.";
    //     if (value && reservedUsernames.has(value.toLowerCase())) return "This username is already taken.";
    //     return "";
    // };


    //     useEffect(() => {
    //         const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
    //         if (!siteKey) {
    //             console.error("reCAPTCHA site key is missing!");
    //             return;
    //         }
    //         const script = document.createElement("script");
    //         script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    //         script.async = true;
    //         document.body.appendChild(script);

    //         return () => {
    //             document.body.removeChild(script);
    //         };
    //     }, []);

    //     useEffect(() => {
    //         const checkAuth = async () => {
    //             const loggedIn = await authUtils.isLoggedIn();
    //             setIsAuthenticated(loggedIn);
    //         };
    //         checkAuth();

    //         if (isClaimMode) {
    //             const message = `Your previous username '${existingUsername}' was taken. Please select a new one.`;
    //             setError(message);
    //             showToast({
    //                 title: message,
    //                 color: 'danger',
    //             });
    //         }
    //     }, [isClaimMode, existingUsername]);

    // useEffect(() => {
    //     const validationError = socialAddress ? validateInput(socialAddress) : "";
    //     if (!socialAddress || validationError) {
    //         setIsAvailable(false);
    //         setIsChecking(false);
    //         setError(validationError || (isClaimMode && existingUsername ? error : ""));
    //         return;
    //     }

    //     const handler = setTimeout(async () => {
    //         setIsChecking(true);
    //         try {
    //             const response = await authAPI.checkUsername(socialAddress.toLowerCase());
    //             if (response.success && response.available) {
    //                 setIsAvailable(true);
    //                 setError("");
    //             } else {
    //                 setIsAvailable(false);
    //                 setError(response.message || "This username is already taken.");
    //             }
    //         } catch (err) {
    //             setError("Could not check username. Please try again.");
    //             setIsAvailable(false);
    //         } finally {
    //             setIsChecking(false);
    //         }
    //     }, 500);

    //     return () => clearTimeout(handler);
    // }, [socialAddress, isClaimMode]);


    //     const handleInputChange = (e) => {
    //         const value = e.target.value;
    //         setSocialAddress(value);
    //         setIsAvailable(false);
    //     };

    //     const handleNext = async () => {
    //         if (isNextButtonDisabled()) return;
    //         setIsLoading(true);

    //         try {
    //             const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

    //             await new Promise((resolve) => {
    //                 window.grecaptcha.ready(resolve);
    //             });

    //             const token = await window.grecaptcha.execute(siteKey, { action: "claim_username" });

    //             const captchaResult = await authAPI.verifyCaptcha(token);

    //             if (!captchaResult.success) {
    //                 showToast({
    //                     title: "Captcha Failed",
    //                     description: captchaResult.message || "Please try again.",
    //                     color: "danger",
    //                 });
    //                 setIsLoading(false);
    //                 return;
    //             }

    //             dispatch(setUsername(socialAddress));

    //             let redirectPath;
    //             let successDescription;

    //             if (!isClaimMode) {
    //                 redirectPath = "/signup/signupuserdetail";
    //                 successDescription = "Great choice! Let's get your details.";
    //             } else {
    //                 if (role === "client" && !clientType) {
    //                     redirectPath = "/signup/SignupRoleForm";
    //                     successDescription = "Username claimed! Now, please select your role.";
    //                 } else if (role === "user") {
    //                     redirectPath = "/signup/signuppricingselector";
    //                     successDescription = "Username claimed! Let's get you set up with a plan.";
    //                 } else {
    //                     redirectPath = "/signin";
    //                     successDescription = "Redirecting to Signin...";
    //                 }
    //                 // if (role === "client") {
    //                 //     // if (!existingUsername) {
    //                 //     //     // TODO: API call to handle null username case when available
    //                 //     //     // const response = await authAPI.someUsernameAPI(socialAddress);
    //                 //     //     // if (response.success) {
    //                 //     //     //     redirectPath = "/signup/SignupRoleForm";
    //                 //     //     //     successDescription = "Username claimed! Now, please select your role.";
    //                 //     //     // }
    //                 //     // }
    //                 //     redirectPath = "/signup/SignupRoleForm";
    //                 //     successDescription = "Username claimed! Now, please select your role.";
    //                 // } else if (role === "user") {
    //                 //     redirectPath = "/signup/signuppricingselector";
    //                 //     successDescription = "Username claimed! Let's get you set up with a plan.";
    //                 // } else {
    //                 //     redirectPath = "/signin";
    //                 //     successDescription = "Redirecting to Signin...";
    //                 // }
    //             }

    //             showToast({
    //                 title: "Success!",
    //                 description: successDescription,
    //                 color: "success",
    //             });

    //             setTimeout(() => {
    //                 navigate(redirectPath, { state: { username: socialAddress } });
    //                 setIsLoading(false);
    //             }, 1500);
    //         } catch (error) {
    //             setIsLoading(false);
    //             showToast({
    //                 title: "Error",
    //                 description: error.message || "Something went wrong. Please try again.",
    //                 color: "danger",
    //             });
    //         }
    //     };

    //     const handleKeyPress = (e) => {
    //         if (e.key === "Enter" && !isNextButtonDisabled()) {
    //             e.preventDefault();
    //             handleNext();
    //         }
    //     };
        
    //     const handleBackToLogin = () => navigate("/signin");
    //     const isNextButtonDisabled = () => !isAvailable || isChecking || isLoading;

    //     const getStatusMessage = () => {
    //         if (!socialAddress || validateInput(socialAddress)) return null;
    //         if (isChecking) return <p className="text-xs text-[#605BFF] mt-1">Checking...</p>;
    //         if (isAvailable) return <p className="text-xs text-green-600 mt-1">Username is available!</p>;
    //         return null;
    //     };

    //     return (
    //         <div className="flex h-auto w-screen  bg-white">
    //             <div className="flex flex-col md:flex-row w-full mx-auto gap-[80px] px-[40px] py-[40px]">
    //                 <div className="w-full md:w-1/2 flex flex-col max-h-screen justify-between">
    //                     <div>
    //                         <div className="">
    //                             <img className="h-[40px] w-auto" src="/assets/Logos/logo.svg" alt="Logo" />
    //                         </div>
    //                         <div className="">
    //                             <h1 className="text-[36px] font-semibold leading-tight mb-2">
    //                                 {isClaimMode ? "Claim Your New SocialAddress" : "Create your SocialAddress"}
    //                             </h1>
    //                             <p className="text-base text-[#52525B] leading-6">
    //                                 {isClaimMode 
    //                                     ? "Your previous choice is no longer available. Please select a new one to continue."
    //                                     : "Create an account and start building your social presence."}
    //                             </p>
    //                         </div>
    //                         <div className="">
    //                             <label className="block mb-1 text-xs text-[#52525B]">
    //                                 {isClaimMode ? "New SocialAddress" : "Claim your SocialAddress"}
    //                             </label>
    //                             <input
    //                                 type="text"
    //                                 value={socialAddress}
    //                                 onChange={handleInputChange}
    //                                 onKeyPress={handleKeyPress}
    //                                 placeholder="socialaddress.ai/yourname"
    //                                 className={`w-full max-w-[604px] h-12 bg-gray-50 rounded-[12px] px-4 py-3 text-base outline-none transition-all focus:ring-2 focus:ring-[#605BFF] focus:border-transparent ${
    //                                     error && !isChecking ? "border-2 border-red-500 text-red-600" : isAvailable ? "border-2 border-green-500" : "border border-gray-200"
    //                                 }`}
    //                             />
    //                             {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    //                             {getStatusMessage()}
    //                         </div>
    //                         <button
    //                             onClick={handleNext}
    //                             disabled={isNextButtonDisabled()}
    //                             className={`w-full max-w-[604px] h-12 text-white rounded-[12px] font-medium flex items-center justify-center transition-all duration-200 ${
    //                                 isNextButtonDisabled() ? "bg-white cursor-not-allowed" : "bg-[#605BFF] hover:bg-[#5048E5]"
    //                             }`}
    //                         >
    //                             <span>{isLoading ? "Saving..." : (isClaimMode ? "Claim and Continue" : "Next")}</span>
    //                         </button>
    //                         {!isAuthenticated && !isClaimMode && (
    //                             <div className="flex items-center mt-6">
    //                                 <span className="text-sm text-gray-600">Already have an account?</span>
    //                                 <button onClick={handleBackToLogin} className="ml-2 text-sm text-[#605BFF] hover:underline">
    //                                     Sign In
    //                                 </button>
    //                             </div>
    //                         )}
    //                     </div>
    //                 </div>
    //                 <div className="hidden md:block w-1/2 rounded-[20px] relative">
    //                     <AnimationBackground />
    //                 </div>
    //             </div>
    //         </div>
    //     );
    // };

    // export default Signup;


// import React,{useState,useEffect} from 'react'
    
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { authAPI, authUtils } from "../../services/auth";
// import { setUsername } from "../../redux/actions/authActions";
// import showToast from "../../utils/showToast";
// import AnimationBackground from './AnimationBackground';

// export const reservedUsernames = new Set([
//     "signup", "signin", "login", "admin", "india", "support", "administrator",
//     "moderator", "superuser", "contact", "about", "members", "member", "terms",
//     "profile", "policy", "privacy", "editor", "settings", "connect",
//     "forgotpassword", "resetpassword",
// ]);

// const Signup = () => {
//       const navigate = useNavigate();
//     const dispatch = useDispatch();

//     const { username: existingUsername, role, clientType } = useSelector((state) => state.auth);

    
//     const [error, setError] = useState("");
//     const [isChecking, setIsChecking] = useState(false);
//     const [isAvailable, setIsAvailable] = useState(false);
//     const [isAuthenticated, setIsAuthenticated] = useState(false);
//     const [isLoading, setIsLoading] = useState(false);
    
//     const isClaimMode = location.pathname === "/claim-username";
//     const [socialAddress, setSocialAddress] = useState(isClaimMode ? (existingUsername || "") : "");

//     const validateInput = (value) => {
//     if (value && value.length < 5) return "Username must be at least 5 characters long.";
//     if (value && !/^[a-zA-Z0-9]+$/.test(value)) return "Username can only contain letters and numbers.";
//     if (value && reservedUsernames.has(value.toLowerCase())) return "This username is already taken.";
//     return "";
// };


//     useEffect(() => {
//         const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
//         if (!siteKey) {
//             console.error("reCAPTCHA site key is missing!");
//             return;
//         }
//         const script = document.createElement("script");
//         script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
//         script.async = true;
//         document.body.appendChild(script);

//         return () => {
//             document.body.removeChild(script);
//         };
//     }, []);

//     useEffect(() => {
//         const checkAuth = async () => {
//             const loggedIn = await authUtils.isLoggedIn();
//             setIsAuthenticated(loggedIn);
//         };
//         checkAuth();

//         if (isClaimMode) {
//             const message = `Your previous username '${existingUsername}' was taken. Please select a new one.`;
//             setError(message);
//             showToast({
//                 title: message,
//                 color: 'danger',
//             });
//         }
//     }, [isClaimMode, existingUsername]);

// useEffect(() => {
//     const validationError = socialAddress ? validateInput(socialAddress) : "";
//     if (!socialAddress || validationError) {
//         setIsAvailable(false);
//         setIsChecking(false);
//         setError(validationError || (isClaimMode && existingUsername ? error : ""));
//         return;
//     }

//     const handler = setTimeout(async () => {
//         setIsChecking(true);
//         try {
//             const response = await authAPI.checkUsername(socialAddress.toLowerCase());
//             if (response.success && response.available) {
//                 setIsAvailable(true);
//                 setError("");
//             } else {
//                 setIsAvailable(false);
//                 setError(response.message || "This username is already taken.");
//             }
//         } catch (err) {
//             setError("Could not check username. Please try again.");
//             setIsAvailable(false);
//         } finally {
//             setIsChecking(false);
//         }
//     }, 500);

//     return () => clearTimeout(handler);
// }, [socialAddress, isClaimMode]);


//     const handleInputChange = (e) => {
//         const value = e.target.value;
//         setSocialAddress(value);
//         setIsAvailable(false);
//     };

//     const handleNext = async () => {
//         if (isNextButtonDisabled()) return;
//         setIsLoading(true);

//         try {
//             const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

//             await new Promise((resolve) => {
//                 window.grecaptcha.ready(resolve);
//             });

//             const token = await window.grecaptcha.execute(siteKey, { action: "claim_username" });

//             const captchaResult = await authAPI.verifyCaptcha(token);

//             if (!captchaResult.success) {
//                 showToast({
//                     title: "Captcha Failed",
//                     description: captchaResult.message || "Please try again.",
//                     color: "danger",
//                 });
//                 setIsLoading(false);
//                 return;
//             }

//             dispatch(setUsername(socialAddress));

//             let redirectPath;
//             let successDescription;

//             if (!isClaimMode) {
//                 redirectPath = "/signup/signupuserdetail";
//                 successDescription = "Great choice! Let's get your details.";
//             } else {
//                 if (role === "client" && !clientType) {
//                     redirectPath = "/signup/SignupRoleForm";
//                     successDescription = "Username claimed! Now, please select your role.";
//                 } else if (role === "user") {
//                     redirectPath = "/signup/signuppricingselector";
//                     successDescription = "Username claimed! Let's get you set up with a plan.";
//                 } else {
//                     redirectPath = "/signin";
//                     successDescription = "Redirecting to Signin...";
//                 }
//                 // if (role === "client") {
//                 //     // if (!existingUsername) {
//                 //     //     // TODO: API call to handle null username case when available
//                 //     //     // const response = await authAPI.someUsernameAPI(socialAddress);
//                 //     //     // if (response.success) {
//                 //     //     //     redirectPath = "/signup/SignupRoleForm";
//                 //     //     //     successDescription = "Username claimed! Now, please select your role.";
//                 //     //     // }
//                 //     // }
//                 //     redirectPath = "/signup/SignupRoleForm";
//                 //     successDescription = "Username claimed! Now, please select your role.";
//                 // } else if (role === "user") {
//                 //     redirectPath = "/signup/signuppricingselector";
//                 //     successDescription = "Username claimed! Let's get you set up with a plan.";
//                 // } else {
//                 //     redirectPath = "/signin";
//                 //     successDescription = "Redirecting to Signin...";
//                 // }
//             }

//             showToast({
//                 title: "Success!",
//                 description: successDescription,
//                 color: "success",
//             });

//             setTimeout(() => {
//                 navigate(redirectPath, { state: { username: socialAddress } });
//                 setIsLoading(false);
//             }, 1500);
//         } catch (error) {
//             setIsLoading(false);
//             showToast({
//                 title: "Error",
//                 description: error.message || "Something went wrong. Please try again.",
//                 color: "danger",
//             });
//         }
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === "Enter" && !isNextButtonDisabled()) {
//             e.preventDefault();
//             handleNext();
//         }
//     };
    
//     const handleBackToLogin = () => navigate("/signin");
//     const isNextButtonDisabled = () => !isAvailable || isChecking || isLoading;

//     const getStatusMessage = () => {
//         if (!socialAddress || validateInput(socialAddress)) return null;
//         if (isChecking) return <p className="text-xs text-[#605BFF] mt-1">Checking...</p>;
//         if (isAvailable) return <p className="text-xs text-green-600 mt-1">Username is available!</p>;
//         return null;
//     };

//     // const isClaimMode = location.pathname === "/claim-username";
//     // const [socialAddress, setSocialAddress] = useState(isClaimMode ? (existingUsername || "") : "");
   
//     return (
//     <div className='p-[2rem] h-[100vh]'>
//        <div className='flex  max-sm:flex-col gap-[2.7vw] justify-center items-center'>
//          {/* Left Section */}
//          <div>
//             <div className='h-[87.5vh] w-[44.16vw] rounded-[20px] overflow-auto'>
                  
//                   {/* Logo */}
//                                     <div className='p-[3.14vw] h-[8.92vw] w-[43vh] '>
//                      <img src="/assets/Logos/logo.svg" alt="" />
//                   </div>
//                   {/* Create your socila address */}


                
                



// <div className='h-auto py-[4.5rem] px-[1.25rem]' >
//                         <h2 className='font-[600] text-[2.25em]'>Create your socialaddress</h2>
//                         <p className='mt-[1em] font-[400] text-[1.25rem] text-[#52525B]'>Create an account to start building your Social Presences</p>
//                 </div>
//                 <div className="">
//                              <label className="block mb-1 text-xs text-[#52525B]">
//                                  {isClaimMode ? "New SocialAddress" : "Claim your SocialAddress"}
//                              </label>
//                              <input
//                                 type="text"
//                                 value={socialAddress}
//                                 onChange={handleInputChange}
//                                 onKeyPress={handleKeyPress}
//                                 placeholder="socialaddress.ai/yourname"
//                                 className={`w-full  h-[16.31%] bg-gray-50 rounded-[12px] px-4 py-3 text-base outline-none transition-all focus:ring-2 focus:ring-[#605BFF] focus:border-transparent ${
//                                     error && !isChecking ? "border-2 border-red-500 text-red-600" : isAvailable ? "border-2 border-green-500" : "border border-gray-200"
//                                 }`}
//                             />
//                             {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
//                             {getStatusMessage()}
//                         </div>

//                          <button
//                             onClick={handleNext}
//                             disabled={isNextButtonDisabled()}
//                             className={`w-full max-w-[604px] h-12 text-white rounded-[12px] font-medium flex items-center justify-center transition-all duration-200 ${
//                                 isNextButtonDisabled() ? "bg-white cursor-not-allowed" : "bg-[#605BFF] hover:bg-[#5048E5]"
//                             }`}
//                         >
//                             <span>{isLoading ? "Saving..." : (isClaimMode ? "Claim and Continue" : "Next")}</span>
//                         </button>
//                         {!isAuthenticated && !isClaimMode && (
//                             <div className="flex items-center mt-6">
//                                 <span className="text-sm text-gray-600">Already have an account?</span>
//                                 <button onClick={handleBackToLogin} className="ml-2 text-sm text-[#605BFF] hover:underline">
//                                     Sign In
//                                 </button>
//                             </div>
//                         )}
//          </div>
         
//          <div className='flex flex-col h-auto  gap-[1.5em] py-[4em] px-[1.25em]'>
     
                        
// </div>
    
//          </div>
//          {/* right Section */}
//          <div className='h-[88.57vh] w-[44.16vw] bg-gray-500 rounded-[20px]'>
                   
//          </div>

//        </div>
//     </div>
//   )
// }

// export default Signup




// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { authAPI, authUtils } from "../../services/auth";
// import { setUsername } from "../../redux/actions/authActions";
// import showToast from "../../utils/showToast";
// import AnimationBackground from './AnimationBackground';

// export const reservedUsernames = new Set([
//     "signup", "signin", "login", "admin", "india", "support", "administrator",
//     "moderator", "superuser", "contact", "about", "members", "member", "terms",
//     "profile", "policy", "privacy", "editor", "settings", "connect",
//     "forgotpassword", "resetpassword",
// ]);

// const Signup = () => {
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     const { username: existingUsername, role, clientType } = useSelector((state) => state.auth);

    
//     const [error, setError] = useState("");
//     const [isChecking, setIsChecking] = useState(false);
//     const [isAvailable, setIsAvailable] = useState(false);
//     const [isAuthenticated, setIsAuthenticated] = useState(false);
//     const [isLoading, setIsLoading] = useState(false);
    
//     const isClaimMode = location.pathname === "/claim-username";
//     const [socialAddress, setSocialAddress] = useState(isClaimMode ? (existingUsername || "") : "");

//     const validateInput = (value) => {
//     if (value && value.length < 5) return "Username must be at least 5 characters long.";
//     if (value && !/^[a-zA-Z0-9]+$/.test(value)) return "Username can only contain letters and numbers.";
//     if (value && reservedUsernames.has(value.toLowerCase())) return "This username is already taken.";
//     return "";
// };


//     useEffect(() => {
//         const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
//         if (!siteKey) {
//             console.error("reCAPTCHA site key is missing!");
//             return;
//         }
//         const script = document.createElement("script");
//         script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
//         script.async = true;
//         document.body.appendChild(script);

//         return () => {
//             document.body.removeChild(script);
//         };
//     }, []);

//     useEffect(() => {
//         const checkAuth = async () => {
//             const loggedIn = await authUtils.isLoggedIn();
//             setIsAuthenticated(loggedIn);
//         };
//         checkAuth();

//         if (isClaimMode) {
//             const message = `Your previous username '${existingUsername}' was taken. Please select a new one.`;
//             setError(message);
//             showToast({
//                 title: message,
//                 color: 'danger',
//             });
//         }
//     }, [isClaimMode, existingUsername]);

// useEffect(() => {
//     const validationError = socialAddress ? validateInput(socialAddress) : "";
//     if (!socialAddress || validationError) {
//         setIsAvailable(false);
//         setIsChecking(false);
//         setError(validationError || (isClaimMode && existingUsername ? error : ""));
//         return;
//     }

//     const handler = setTimeout(async () => {
//         setIsChecking(true);
//         try {
//             const response = await authAPI.checkUsername(socialAddress.toLowerCase());
//             if (response.success && response.available) {
//                 setIsAvailable(true);
//                 setError("");
//             } else {
//                 setIsAvailable(false);
//                 setError(response.message || "This username is already taken.");
//             }
//         } catch (err) {
//             setError("Could not check username. Please try again.");
//             setIsAvailable(false);
//         } finally {
//             setIsChecking(false);
//         }
//     }, 500);

//     return () => clearTimeout(handler);
// }, [socialAddress, isClaimMode]);


//     const handleInputChange = (e) => {
//         const value = e.target.value;
//         setSocialAddress(value);
//         setIsAvailable(false);
//     };

//     const handleNext = async () => {
//         if (isNextButtonDisabled()) return;
//         setIsLoading(true);

//         try {
//             const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

//             await new Promise((resolve) => {
//                 window.grecaptcha.ready(resolve);
//             });

//             const token = await window.grecaptcha.execute(siteKey, { action: "claim_username" });

//             const captchaResult = await authAPI.verifyCaptcha(token);

//             if (!captchaResult.success) {
//                 showToast({
//                     title: "Captcha Failed",
//                     description: captchaResult.message || "Please try again.",
//                     color: "danger",
//                 });
//                 setIsLoading(false);
//                 return;
//             }

//             dispatch(setUsername(socialAddress));

//             let redirectPath;
//             let successDescription;

//             if (!isClaimMode) {
//                 redirectPath = "/signup/signupuserdetail";
//                 successDescription = "Great choice! Let's get your details.";
//             } else {
//                 if (role === "client" && !clientType) {
//                     redirectPath = "/signup/SignupRoleForm";
//                     successDescription = "Username claimed! Now, please select your role.";
//                 } else if (role === "user") {
//                     redirectPath = "/signup/signuppricingselector";
//                     successDescription = "Username claimed! Let's get you set up with a plan.";
//                 } else {
//                     redirectPath = "/signin";
//                     successDescription = "Redirecting to Signin...";
//                 }
//             }

//             showToast({
//                 title: "Success!",
//                 description: successDescription,
//                 color: "success",
//             });

//             setTimeout(() => {
//                 navigate(redirectPath, { state: { username: socialAddress } });
//                 setIsLoading(false);
//             }, 1500);
//         } catch (error) {
//             setIsLoading(false);
//             showToast({
//                 title: "Error",
//                 description: error.message || "Something went wrong. Please try again.",
//                 color: "danger",
//             });
//         }
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === "Enter" && !isNextButtonDisabled()) {
//             e.preventDefault();
//             handleNext();
//         }
//     };
    
//     const handleBackToLogin = () => navigate("/signin");
//     const isNextButtonDisabled = () => !isAvailable || isChecking || isLoading;

//     const getStatusMessage = () => {
//         if (!socialAddress || validateInput(socialAddress)) return null;
//         if (isChecking) return <p className="text-xs text-[#605BFF] mt-1">Checking...</p>;
//         if (isAvailable) return <p className="text-xs text-green-600 mt-1">Username is available!</p>;
//         return null;
//     };

//     return (
//         <div className="flex min-h-screen w-screen bg-white">
//             <div className="flex flex-col lg:flex-row w-full mx-auto max-w-7xl gap-4 sm:gap-8 md:gap-12 lg:gap-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 py-6 sm:py-8 md:py-10 lg:py-12">
//                 {/* Left Content Section */}
//                 <div className="w-full lg:w-1/2 flex flex-col justify-center min-h-screen lg:min-h-auto">
//                     <div className="space-y-6 sm:space-y-8">
//                         {/* Logo */}
//                         <div className="mb-6 sm:mb-8">
//                             <img 
//                                 className="h-8 sm:h-10 w-auto" 
//                                 src="/assets/Logos/logo.svg" 
//                                 alt="Logo" 
//                             />
//                         </div>

//                         {/* Heading Section */}
//                         <div className="space-y-3 sm:space-y-4">
//                             <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[36px] font-semibold leading-tight">
//                                 {isClaimMode ? "Claim Your New SocialAddress" : "Create your SocialAddress"}
//                             </h1>
//                             <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-md">
//                                 {isClaimMode 
//                                     ? "Your previous choice is no longer available. Please select a new one to continue."
//                                     : "Create an account and start building your social presence."}
//                             </p>
//                         </div>

//                         {/* Input Section */}
//                         <div className="space-y-4 sm:space-y-5">
//                             <label className="block text-xs sm:text-sm text-[#52525B]">
//                                 {isClaimMode ? "New SocialAddress" : "Claim your SocialAddress"}
//                             </label>
//                             <input
//                                 type="text"
//                                 value={socialAddress}
//                                 onChange={handleInputChange}
//                                 onKeyPress={handleKeyPress}
//                                 placeholder="socialaddress.ai/yourname"
//                                 className={`w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-[604px] h-11 sm:h-12 bg-gray-50 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base outline-none transition-all focus:ring-2 focus:ring-[#605BFF] focus:border-transparent ${
//                                     error && !isChecking ? "border-2 border-red-500 text-red-600" : isAvailable ? "border-2 border-green-500" : "border border-gray-200"
//                                 }`}
//                             />
//                             {error && <p className="text-xs sm:text-sm text-red-600">{error}</p>}
//                             {getStatusMessage()}
//                         </div>

//                         {/* Button Section */}
//                         <button
//                             onClick={handleNext}
//                             disabled={isNextButtonDisabled()}
//                             className={`w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-[604px] h-11 sm:h-12 text-white rounded-xl font-medium text-sm sm:text-base flex items-center justify-center transition-all duration-200 ${
//                                 isNextButtonDisabled() ? "bg-gray-300 cursor-not-allowed" : "bg-[#605BFF] hover:bg-[#5048E5] active:bg-[#4540D4]"
//                             }`}
//                         >
//                             <span>{isLoading ? "Saving..." : (isClaimMode ? "Claim and Continue" : "Next")}</span>
//                         </button>

//                         {/* Sign In Link */}
//                         {!isAuthenticated && !isClaimMode && (
//                             <div className="flex items-center justify-center sm:justify-start pt-4 sm:pt-6">
//                                 <span className="text-xs sm:text-sm text-gray-600">Already have an account?</span>
//                                 <button 
//                                     onClick={handleBackToLogin} 
//                                     className="ml-2 text-xs sm:text-sm text-[#605BFF] hover:underline font-medium"
//                                 >
//                                     Sign In
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 </div>

//                 {/* Right Animation Section - Hidden on small screens */}
//                 <div className="hidden md:block lg:w-1/2 rounded-2xl relative min-h-[400px] lg:min-h-[600px]">
//                     <AnimationBackground />
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Signup;




// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { authAPI, authUtils } from "../../services/auth";
// import { setUsername } from "../../redux/actions/authActions";
// import showToast from "../../utils/showToast";
// import AnimationBackground from './AnimationBackground';

// export const reservedUsernames = new Set([
//     "signup", "signin", "login", "admin", "india", "support", "administrator",
//     "moderator", "superuser", "contact", "about", "members", "member", "terms",
//     "profile", "policy", "privacy", "editor", "settings", "connect",
//     "forgotpassword", "resetpassword",
// ]);

// const Signup = () => {
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     const { username: existingUsername, role, clientType } = useSelector((state) => state.auth);

    
//     const [error, setError] = useState("");
//     const [isChecking, setIsChecking] = useState(false);
//     const [isAvailable, setIsAvailable] = useState(false);
//     const [isAuthenticated, setIsAuthenticated] = useState(false);
//     const [isLoading, setIsLoading] = useState(false);
    
//     const isClaimMode = location.pathname === "/claim-username";
//     const [socialAddress, setSocialAddress] = useState(isClaimMode ? (existingUsername || "") : "");

//     const validateInput = (value) => {
//     if (value && value.length < 5) return "Username must be at least 5 characters long.";
//     if (value && !/^[a-zA-Z0-9]+$/.test(value)) return "Username can only contain letters and numbers.";
//     if (value && reservedUsernames.has(value.toLowerCase())) return "This username is already taken.";
//     return "";
// };


//     useEffect(() => {
//         const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
//         if (!siteKey) {
//             console.error("reCAPTCHA site key is missing!");
//             return;
//         }
//         const script = document.createElement("script");
//         script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
//         script.async = true;
//         document.body.appendChild(script);

//         return () => {
//             document.body.removeChild(script);
//         };
//     }, []);

//     useEffect(() => {
//         const checkAuth = async () => {
//             const loggedIn = await authUtils.isLoggedIn();
//             setIsAuthenticated(loggedIn);
//         };
//         checkAuth();

//         if (isClaimMode) {
//             const message = `Your previous username '${existingUsername}' was taken. Please select a new one.`;
//             setError(message);
//             showToast({
//                 title: message,
//                 color: 'danger',
//             });
//         }
//     }, [isClaimMode, existingUsername]);

// useEffect(() => {
//     const validationError = socialAddress ? validateInput(socialAddress) : "";
//     if (!socialAddress || validationError) {
//         setIsAvailable(false);
//         setIsChecking(false);
//         setError(validationError || (isClaimMode && existingUsername ? error : ""));
//         return;
//     }

//     const handler = setTimeout(async () => {
//         setIsChecking(true);
//         try {
//             const response = await authAPI.checkUsername(socialAddress.toLowerCase());
//             if (response.success && response.available) {
//                 setIsAvailable(true);
//                 setError("");
//             } else {
//                 setIsAvailable(false);
//                 setError(response.message || "This username is already taken.");
//             }
//         } catch (err) {
//             setError("Could not check username. Please try again.");
//             setIsAvailable(false);
//         } finally {
//             setIsChecking(false);
//         }
//     }, 500);

//     return () => clearTimeout(handler);
// }, [socialAddress, isClaimMode]);


//     const handleInputChange = (e) => {
//         const value = e.target.value;
//         setSocialAddress(value);
//         setIsAvailable(false);
//     };

//     const handleNext = async () => {
//         if (isNextButtonDisabled()) return;
//         setIsLoading(true);

//         try {
//             const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

//             await new Promise((resolve) => {
//                 window.grecaptcha.ready(resolve);
//             });

//             const token = await window.grecaptcha.execute(siteKey, { action: "claim_username" });

//             const captchaResult = await authAPI.verifyCaptcha(token);

//             if (!captchaResult.success) {
//                 showToast({
//                     title: "Captcha Failed",
//                     description: captchaResult.message || "Please try again.",
//                     color: "danger",
//                 });
//                 setIsLoading(false);
//                 return;
//             }

//             dispatch(setUsername(socialAddress));

//             let redirectPath;
//             let successDescription;

//             if (!isClaimMode) {
//                 redirectPath = "/signup/signupuserdetail";
//                 successDescription = "Great choice! Let's get your details.";
//             } else {
//                 if (role === "client" && !clientType) {
//                     redirectPath = "/signup/SignupRoleForm";
//                     successDescription = "Username claimed! Now, please select your role.";
//                 } else if (role === "user") {
//                     redirectPath = "/signup/signuppricingselector";
//                     successDescription = "Username claimed! Let's get you set up with a plan.";
//                 } else {
//                     redirectPath = "/signin";
//                     successDescription = "Redirecting to Signin...";
//                 }
//             }

//             showToast({
//                 title: "Success!",
//                 description: successDescription,
//                 color: "success",
//             });

//             setTimeout(() => {
//                 navigate(redirectPath, { state: { username: socialAddress } });
//                 setIsLoading(false);
//             }, 1500);
//         } catch (error) {
//             setIsLoading(false);
//             showToast({
//                 title: "Error",
//                 description: error.message || "Something went wrong. Please try again.",
//                 color: "danger",
//             });
//         }
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === "Enter" && !isNextButtonDisabled()) {
//             e.preventDefault();
//             handleNext();
//         }
//     };
    
//     const handleBackToLogin = () => navigate("/signin");
//     const isNextButtonDisabled = () => !isAvailable || isChecking || isLoading;

//     const getStatusMessage = () => {
//         if (!socialAddress || validateInput(socialAddress)) return null;
//         if (isChecking) return <p className="text-xs sm:text-sm text-[#605BFF] mt-1">Checking...</p>;
//         if (isAvailable) return <p className="text-xs sm:text-sm text-green-600 mt-1">Username is available!</p>;
//         return null;
//     };

//     return (
//         <div className="flex min-h-screen w-screen bg-white">
//             <div className="flex flex-col lg:flex-row w-full mx-auto max-w-7xl gap-4 sm:gap-6 md:gap-8 lg:gap-12 xl:gap-16 2xl:gap-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 py-6 sm:py-8 md:py-10 lg:py-12">
//                 {/* Left Content Section */}
//                 <div className="w-full lg:w-1/2 flex flex-col justify-center min-h-screen lg:min-h-auto">
//                     <div className="space-y-4 sm:space-y-6 md:space-y-8">
//                         {/* Logo */}
//                         <div className="mb-4 sm:mb-6 md:mb-8">
//                             <img 
//                                 className="h-6 sm:h-8 md:h-10 w-auto" 
//                                 src="/assets/Logos/logo.svg" 
//                                 alt="Logo" 
//                             />
//                         </div>

//                         {/* Heading Section */}
//                         <div className="space-y-2 sm:space-y-3 md:space-y-4">
//                             <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[36px] font-semibold leading-tight text-gray-900">
//                                 {isClaimMode ? "Claim Your New SocialAddress" : "Create your SocialAddress"}
//                             </h1>
//                             <p className="text-sm sm:text-base md:text-lg text-[#52525B] leading-relaxed max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
//                                 {isClaimMode 
//                                     ? "Your previous choice is no longer available. Please select a new one to continue."
//                                     : "Create an account and start building your social presence."}
//                             </p>
//                         </div>

//                         {/* Input Section */}
//                         <div className="space-y-3 sm:space-y-4 md:space-y-5">
//                             <label className="block text-xs sm:text-sm md:text-base text-[#52525B] font-medium">
//                                 {isClaimMode ? "New SocialAddress" : "Claim your SocialAddress"}
//                             </label>
//                             <div className="w-full">
//                                 <input
//                                     type="text"
//                                     value={socialAddress}
//                                     onChange={handleInputChange}
//                                     onKeyPress={handleKeyPress}
//                                     placeholder="socialaddress.ai/yourname"
//                                     className={`w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl h-10 sm:h-11 md:h-12 lg:h-13 bg-gray-50 rounded-lg sm:rounded-xl px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-sm sm:text-base md:text-lg outline-none transition-all duration-200 focus:ring-2 focus:ring-[#605BFF] focus:border-transparent focus:bg-white ${
//                                         error && !isChecking ? "border-2 border-red-500 text-red-600 bg-red-50" : isAvailable ? "border-2 border-green-500 bg-green-50" : "border border-gray-200 hover:border-gray-300"
//                                     }`}
//                                 />
//                                 {error && <p className="text-xs sm:text-sm md:text-base text-red-600 mt-1 sm:mt-2">{error}</p>}
//                                 {getStatusMessage()}
//                             </div>
//                         </div>

//                         {/* Button Section */}
//                         <div className="pt-2 sm:pt-4">
//                             <button
//                                 onClick={handleNext}
//                                 disabled={isNextButtonDisabled()}
//                                 className={`w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl h-10 sm:h-11 md:h-12 lg:h-13 text-white rounded-lg sm:rounded-xl font-medium text-sm sm:text-base md:text-lg flex items-center justify-center transition-all duration-200 ${
//                                     isNextButtonDisabled() ? "bg-gray-300 cursor-not-allowed opacity-60" : "bg-[#605BFF] hover:bg-[#5048E5] active:bg-[#4540D4] hover:shadow-lg active:scale-[0.98]"
//                                 }`}
//                             >
//                                 <span className="flex items-center gap-2">
//                                     {isLoading && (
//                                         <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                                         </svg>
//                                     )}
//                                     {isLoading ? "Saving..." : (isClaimMode ? "Claim and Continue" : "Next")}
//                                 </span>
//                             </button>
//                         </div>

//                         {/* Sign In Link */}
//                         {!isAuthenticated && !isClaimMode && (
//                             <div className="flex items-center justify-center sm:justify-start pt-4 sm:pt-6 md:pt-8">
//                                 <span className="text-xs sm:text-sm md:text-base text-gray-600">Already have an account?</span>
//                                 <button 
//                                     onClick={handleBackToLogin} 
//                                     className="ml-2 text-xs sm:text-sm md:text-base text-[#605BFF] hover:text-[#5048E5] hover:underline font-medium transition-colors duration-200"
//                                 >
//                                     Sign In
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 </div>

//                 {/* Right Animation Section - Hidden on small screens */}
//                 <div className="hidden md:block lg:w-1/2 rounded-xl lg:rounded-2xl relative min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] xl:min-h-[600px]">
//                     <AnimationBackground />
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Signup;




import React, { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authAPI, authUtils } from "../../services/auth";
import { setLocalUsername,setUsername,logoutUser } from "../../redux/actions/authActions";
import showToast from "../../utils/showToast";
import AnimationBackground from './AnimationBackground';

// Note: Add this to your tailwind.config.js for 3xl breakpoint:
// module.exports = {
//   theme: {
//     extend: {
//       screens: {
//         '3xl': '2560px',
//       }
//     }
//   }
// }

export const reservedUsernames = new Set([
    // Original reserved names
    "signup", "signin", "login", "admin", "india", "support", "administrator",
    "moderator", "superuser", "contact", "about", "members", "member", "terms",
    "profile", "policy", "privacy", "editor", "settings", "connect",
    "forgotpassword", "resetpassword",
    "blog",
    "claim-username",
    "templates",
    "pricing",
    "learn",
    "emailsentconfirmation",
    "loginpwdchange",
    "forgot-passoword",
    "auth",
    "alltemplates",
    "reset-password",
    "creator",
    "businesses",
    "refund",
    "home",
    "connect-card",
    "security",
    "analytics",
    "asksam",
    "pix",
    "subscribers",
    "imageupload",
    "design",
    "album",
    "qr",
    "general-metrics",
    "tp2",
    "vl2",
]);

const Signup = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { localUsername: existingUsername,username, role, clientType,client_id } = useSelector((state) => state.auth);

     const location = useLocation(); 
    const [error, setError] = useState("");
    const [isChecking, setIsChecking] = useState(false);
    const [isAvailable, setIsAvailable] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const isClaimMode = location.pathname === "/claim-username";
    // const [socialAddress, setSocialAddress] = useState(isClaimMode ? (existingUsername || "") : "");

    const [socialAddress, setSocialAddress] = useState(() => {
        if (location.state?.username) {
            return location.state.username; // Username from landing page
        }
        return isClaimMode ? (existingUsername || "") : "";
    });

    useEffect(() => {
        if (location.state?.username && location.state?.fromLanding) {
            setSocialAddress(location.state.username);
        }
    }, [location.state]);

    const validateInput = (value) => {
    if (value && value.length < 5) return "Username must be at least 5 characters long.";
    if (value && !/^[a-zA-Z0-9]+$/.test(value)) return "Username can only contain letters and numbers.";
    if (value && reservedUsernames.has(value.toLowerCase())) return "This username is already taken.";
    return "";
};


    useEffect(() => {
        const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
        if (!siteKey) {
            console.error("reCAPTCHA site key is missing!");
            return;
        }
        const script = document.createElement("script");
        script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    useEffect(() => {
        const checkAuth = async () => {
            const loggedIn = await authUtils.isLoggedIn();
            setIsAuthenticated(loggedIn);
        };
        checkAuth();

        if (isClaimMode) {
            const message = `Your previous username '${existingUsername}' was taken. Please select a new one.`;
            setError(message);
            showToast({
                title: message,
                color: 'danger',
            });
        }
    }, [isClaimMode, existingUsername]);

useEffect(() => {
    const validationError = socialAddress ? validateInput(socialAddress) : "";
    if (!socialAddress || validationError) {
        setIsAvailable(false);
        setIsChecking(false);
        setError(validationError || (isClaimMode && existingUsername ? error : ""));
        return;
    }

    const handler = setTimeout(async () => {
        setIsChecking(true);
        try {
            const response = await authAPI.checkUsername(socialAddress.toLowerCase());
            if (response.success && response.available) {
                setIsAvailable(true);
                setError("");
            } else {
                setIsAvailable(false);
                setError(response.message || "This username is already taken.");
            }
        } catch (err) {
            setError("Could not check username. Please try again.");
            setIsAvailable(false);
        } finally {
            setIsChecking(false);
        }
    }, 500);

    return () => clearTimeout(handler);
}, [socialAddress, isClaimMode]);


    const handleInputChange = (e) => {
        const value = e.target.value;
        setSocialAddress(value);
        setIsAvailable(false);
    };

    const handleNext = async () => {
        if (isNextButtonDisabled()) return;
        setIsLoading(true);

        try {
            const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

            await new Promise((resolve) => {
                window.grecaptcha.ready(resolve);
            });

            const token = await window.grecaptcha.execute(siteKey, { action: "claim_username" });

            const captchaResult = await authAPI.verifyCaptcha(token);

            if (!captchaResult.success) {
                showToast({
                    title: "Captcha Failed",
                    description: captchaResult.message || "Please try again.",
                    color: "danger",
                });
                setIsLoading(false);
                return;
            }
            if (!isClaimMode) {
                await dispatch(logoutUser());
            }
            dispatch(setLocalUsername(socialAddress));

            let redirectPath;
            let successDescription;

            if (!isClaimMode) {
                redirectPath = "/signup/signupuserdetail";
                successDescription = "Great choice! Let's get your details.";
            } else {
                if(role==="client" && client_id&&!username){
                    try {
                    const response = await authAPI.updateUserName({user_name: socialAddress});
                    if (response.success) {
                        dispatch(setUsername(socialAddress));
                        successDescription = "Username claimed! Now, please select your role.";
                        redirectPath = "/signup/SignupRoleForm";
                    } else {
                        if(response.status=200){
                        successDescription = response.message || "Failed to claim username. Please try again.";
                        }
                        else{
                            showToast({
                                title: "Error",
                                description: response.message || "Failed to claim username. Please try again.",
                                color: "danger",})
                        }
                    }
                } catch (error) {
                    console.error("Error updating user role:", error);
                    successDescription = "An unexpected error occurred. Please try again later.";
                }

                }
                else if (role === "client" && !clientType) {
                    redirectPath = "/signup/SignupRoleForm";
                    successDescription = "Username already claimed! Now, please select your role.";
                } 
                else if (role === "user") {
                    redirectPath = "/signup/signuppricingselector";
                    successDescription = "Username claimed! Let's get you set up with a plan.";
                } else {
                    redirectPath = "/signin";
                    successDescription = "Redirecting to Signin...";
                }
            }

            showToast({
                title: "Success!",
                description: successDescription,
                color: "success",
            });

            setTimeout(() => {
                navigate(redirectPath, { state: { username: socialAddress } });
                setIsLoading(false);
            }, 1500);
        } catch (error) {
            setIsLoading(false);
            showToast({
                title: "Error",
                description: error.message || "Something went wrong. Please try again.",
                color: "danger",
            });
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !isNextButtonDisabled()) {
            e.preventDefault();
            handleNext();
        }
    };
    
    const handleBackToLogin = () => navigate("/signin");
    const isNextButtonDisabled = () => !isAvailable || isChecking || isLoading;

    const getStatusMessage = () => {
        if (!socialAddress || validateInput(socialAddress)) return null;
        if (isChecking) return <p className="text-xs sm:text-sm text-[#605BFF] mt-1">Checking...</p>;
        if (isAvailable) return <p className="text-xs sm:text-sm text-green-600 mt-1">Username is available!</p>;
        return null;
    };

    

return (
    <div className="flex min-h-screen w-screen bg-white">
        <div className="flex flex-col lg:flex-row w-full max-w-none gap-0 px-0 py-0">
            
            {/* Left Content Section */}
            <div className="w-full lg:w-1/2 flex flex-col justify-start bg-white px-8 md:px-12 lg:px-16 xl:px-20 4xl:px-28 5xl:px-36 py-8 md:py-12 lg:py-16 xl:py-20 4xl:py-24 5xl:py-32">
                <div className="space-y-6 md:space-y-8 4xl:space-y-12 5xl:space-y-16 max-w-lg 4xl:max-w-2xl 5xl:max-w-3xl">
                    
                    {/* Logo */}
                    <div className="mb-8 md:mb-12 4xl:mb-16 5xl:mb-20">
                        <img 
                            className="h-6 md:h-8 3xl:h-12 4xl:h-12 5xl:h-16 w-auto" 
                            src="/assets/Logos/logo.svg" 
                            alt="Logo" 
                        />
                    </div>

                    {/* Heading Section */}
                    <div className="space-y-3 md:space-y-4 4xl:space-y-6 5xl:space-y-8">
                        <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl  3xl:text-6xl 5xl:text-7xl font-bold leading-tight text-gray-900">
                            {isClaimMode ? "Claim Your New SocialAddress" : "Create your SocialAddress"}
                        </h1>
                        <p className="text-sm md:text-base lg:text-lg 3xl:text-3xl 5xl:text-2xl text-gray-600 leading-relaxed">
                            {isClaimMode 
                                ? "Your previous choice is no longer available. Please select a new one to continue."
                                : "Create an account to start building your Social Presence"}
                        </p>
                    </div>

                    {/* Input Section */}
                    <div className="space-y-4 md:space-y-6 4xl:space-y-8 5xl:space-y-10 pt-4 md:pt-8 4xl:pt-12 5xl:pt-16">
                        <label className="block text-xs md:text-sm 3xl:text-2xl 5xl:text-lg text-gray-700 font-medium">
                            {isClaimMode ? "New SocialAddress" : "Claim your SocialAddress"}
                        </label>
                        <div className="w-full">
                            <input
                                type="text"
                                value={socialAddress}
                                onChange={handleInputChange}
                                onKeyPress={handleKeyPress}
                                placeholder="socialaddress.ai/yourname"
                                className={`w-full max-w-md 4xl:max-w-lg 5xl:max-w-xl h-10 md:h-12 4xl:h-14 5xl:h-16 bg-gray-50 rounded-lg px-3 md:px-4 4xl:px-5 5xl:px-6 py-2 md:py-3 text-sm md:text-base 3xl:text-lg 5xl:text-xl outline-none transition-all duration-200 focus:ring-2 focus:ring-[#605BFF] focus:border-transparent focus:bg-white ${
                                    error && !isChecking ? "border-2 border-red-500 text-red-600 bg-red-50" : isAvailable ? "border-2 border-green-500 bg-green-50" : "border border-gray-200 hover:border-gray-300"
                                }`}
                            />
                            
                            {error && <p className="text-xs md:text-sm 3xl:text-xl 5xl:text-lg text-red-600 mt-1 md:mt-2">{error}</p>}
                            {getStatusMessage()}
                        </div>
                    </div>

                    {/* Button Section */}
                    <div className="pt-4 md:pt-6 4xl:pt-8 5xl:pt-10">
                        <button
                            onClick={handleNext}
                            disabled={isNextButtonDisabled()}
                            className={`w-full max-w-md 4xl:max-w-lg 5xl:max-w-xl h-10 md:h-12 4xl:h-14 5xl:h-16 text-white rounded-lg font-medium text-sm md:text-base 3xl:text-lg 5xl:text-xl flex items-center justify-center transition-all duration-200 ${
                                isNextButtonDisabled() ? "bg-gray-300 cursor-not-allowed opacity-60" : "bg-[#605BFF] hover:bg-[#5048E5] active:bg-[#4540D4] hover:shadow-lg active:scale-[0.98]"
                            }`}
                        >
                            <span className="flex items-center gap-2">
                                {isLoading && (
                                    <svg className="animate-spin h-4 w-4 4xl:h-5 4xl:w-5 5xl:h-6 5xl:w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                )}
                                {isLoading ? "Saving..." : (isClaimMode ? "Claim and Continue" : "Next")}
                            </span>
                        </button>
                        
                        {/* Helper text under button */}
                        <p className="text-xs md:text-sm 3xl:text-xl 5xl:text-lg text-gray-500 mt-2 md:mt-3 4xl:mt-4 5xl:mt-5">
                            By signing up you agree to our terms and conditions of service and our privacy policy
                        </p>
                    </div>

                    {/* Sign In Link */}
                    {!isAuthenticated && !isClaimMode && (
                        <div className="flex items-center justify-start pt-6 md:pt-8 4xl:pt-10 5xl:pt-12">
                            <span className="text-xs md:text-sm 3xl:text-xl 5xl:text-lg text-gray-600">Already have an account?</span>
                            <button 
                                onClick={handleBackToLogin} 
                                className="ml-2 text-xs md:text-sm 3xl:text-xl 5xl:text-lg text-[#605BFF] hover:text-[#5048E5] hover:underline font-medium transition-colors duration-200"
                            >
                                Sign In
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Section - Matches the gray area in your image */}
            <div className=" flex justify-center items-center max-sm:hidden lg:block lg:w-1/2  relative overflow-hidden ">
                <AnimationBackground />
            </div>
        </div>
    </div>
);
};




export default Signup;