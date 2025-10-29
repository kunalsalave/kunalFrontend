import React, { useState, useEffect,useRef  } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    loginUser,
    setLoginSuccess,
    setUserData,
    setUserDetails,
} from "../../redux/actions/authActions";
import { authAPI } from "../../services/auth";
import showToast from "../../utils/showToast";
import LoginAnimation from "./LoginAnimation";

export default function Login() {
    const [email, setEmail] = useState("");
    const [isEmailValid, setIsEmailValid] = useState(true);
    const [password, setPassword] = useState("");
    const [isPasswordValid, setIsPasswordValid] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const hasRedirected = useRef(false);
    const { client_id, user } = useSelector((state) => state.auth);

    const validateEmail = (emailAddress) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(emailAddress);
    };


    // Verify impersonation token function
 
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
        const params = new URLSearchParams(location.search);
        const errorParam = params.get("error");

        if (errorParam) {
            let toastTitle = "Authentication Failed";
            let toastDescription = "An unknown authentication error occurred.";

            if (errorParam === "google") {
                toastTitle = "Account Not Found";
                toastDescription =
                    "No account found with this Google email. Please create an account first.";
            }

            showToast({
                title: toastTitle,
                description: toastDescription,
                color: "danger",
            });

            navigate("/signin", { replace: true });
        }
    }, [location.search, navigate]);

    useEffect(() => {
    if (client_id && !hasRedirected.current) { 
        hasRedirected.current = true; 

        let redirectPath = "/";
        let successDescription = "Welcome back!";

        if (user.role === "client") {
            if (user.client_type) {
                redirectPath = "/Home";
                successDescription = "Welcome back! Redirecting to your dashboard.";

                showToast({
                    title: "Already Signed In",
                    description: successDescription,
                    color: "success",
                });

                setTimeout(() => {
                    navigate(redirectPath);
                }, 100);
                    } 
        }
        
    }
}, []);


    const handleEmailChange = (e) => {
        const newEmail = e.target.value;
        setEmail(newEmail);
        if (newEmail.trim() !== "") {
            setIsEmailValid(validateEmail(newEmail));
        } else {
            setIsEmailValid(true);
        }
    };

    const handlePasswordChange = (e) => {
        const newPassword = e.target.value;
        setPassword(newPassword);
        if (newPassword.trim() !== "") {
            setIsPasswordValid(newPassword.length >= 6);
        } else {
            setIsPasswordValid(true);
        }
    };

    const handleSignIn = async () => {
        const emailValid = validateEmail(email);
        const passwordValid = password.length >= 8;

        setIsEmailValid(emailValid);
        setIsPasswordValid(passwordValid);

        if (!emailValid || !passwordValid) {
            return;
        }

        try {
            setIsLoading(true);

            const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
            const token = await window.grecaptcha.execute(siteKey, { action: "login" });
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

            const result = await dispatch(loginUser({ email: email.trim(), password }));

            setIsLoading(false);

            if (result.success) {
                const user = result.user;
                let redirectPath = "/";
                let successDescription = "Redirecting to your dashboard...";

                if (user.role === "client") {
                    if (user.client_type) {
                        redirectPath = "/Home";
                        successDescription = "Welcome back! Redirecting to your dashboard.";
                    } 
                    else if(!user.username) {
                        redirectPath = "/claim-username";
                        successDescription = "Please claim your username.";
                    }else {
                        redirectPath = "/signup/SignupRoleForm";
                        successDescription = "Welcome back! Please select your role to continue.";
                    }
                } else if (user.role === "user") {
                    if (user.username) {
                        redirectPath = "/claim-username";
                        successDescription = "Please confirm your username.";
                    } else {
                        redirectPath = "/claim-username";
                        successDescription = "Let's set up your username.";
                    }
                } else if (user.role === "visitor") {
                    redirectPath = "/";
                    successDescription = "Let's get you started!";
                }

                showToast({
                    title: "Login Successful",
                    description: successDescription,
                    color: "success",
                });

                setTimeout(() => {
                    navigate(redirectPath);
                }, 1500);
            } else {
                if (result.status === 403 && result.message?.includes("not_verified")) {
                    showToast({
                        title: "Verification Required",
                        description: "Redirecting to email verification...",
                        color: "warning",
                    });
                    setTimeout(() => {
                        navigate("/signup/signupotpverification", { state: { email } });
                    }, 1500);
                } else {
                    showToast({
                        title: "Login Failed",
                        description: result.message || "An unknown error occurred.",
                        color: "danger",
                    });
                }
            }
        } catch (err) {
            setIsLoading(false);
            showToast({
                title: "Error",
                description: err.message || "Something went wrong.",
                color: "danger",
            });
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            setIsLoading(true);
            sessionStorage.setItem("postAuthRedirect", location.pathname);
            authAPI.initiateGoogleAuth();
        } catch (err) {
            setIsLoading(false);
            showToast({
                title: "Google Sign-In Error",
                description: err.message || "Could not initiate Google sign-in.",
                color: "danger",
            });
        }
    };

    useEffect(() => {
        const handleGoogleCallback = async () => {
            setIsLoading(true);
            const result = await authAPI.handleGoogleCallback();

            if (result.success && result.user) {
                dispatch(setLoginSuccess({ user: result.user }));
                const userResponse = await dispatch(fetchUserInfo());

                setIsLoading(false);

                if (userResponse.success && userResponse.user) {
                    const user = userResponse.user;
                    let redirectPath = "/";
                    let successDescription = "Welcome back!";

                    if (user.role === "client") {
                        if (user.client_type) {
                            redirectPath = "/Home";
                        } else if (!user.username) {
                            redirectPath = "/claim-username";
                            successDescription = "Please claim your username.";
                        } else {
                            redirectPath = "/signup/SignupRoleForm";
                            successDescription = "Please select your role to continue.";
                        }
                    } else if (user.role === "user") {
                        if (user.username) {
                            redirectPath = "/claim-username";
                            successDescription = "Please confirm your username.";
                        } else {
                            redirectPath = "/claim-username";
                            successDescription = "Let's set up your username.";
                        }
                    } else if (user.role === "visitor") {
                        redirectPath = "/";
                        successDescription = "Let's get you started!";
                    }

                    showToast({
                        title: "Login Successful",
                        description: successDescription,
                        color: "success",
                    });

                    setTimeout(() => {
                        navigate(redirectPath);
                    }, 1500);
                } else {
                    showToast({
                        title: "Authentication Error",
                        description:
                            userResponse.message || "Failed to fetch user information.",
                        color: "danger",
                    });
                    navigate("/signin", { replace: true });
                }
            } else {
                setIsLoading(false);
                showToast({
                    title: "Google Authentication Failed",
                    description:
                        result.message || "An error occurred during Google sign-in.",
                    color: "danger",
                });
                navigate("/signin", { replace: true });
            }
        };

        if (location.pathname === "/auth/google/callback") {
            handleGoogleCallback();
        }
    }, [location, navigate, dispatch]);

    const handleForgotPassword = () => {
        navigate("/signin/forgot-password");
    };

    const handleCreateAccount = () => {
        navigate("/signup");
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="flex min-h-screen w-full overflow-hidden bg-white">
            <div className="flex flex-col md:flex-row w-full md:w-5/6 mx-auto gap-6 p-6">
                <div className="w-full md:w-1/2 flex flex-col justify-between">
                    <div>
                        <div className="mb-4">
                            <img
                                className="h-10 w-auto"
                                src="/assets/Logos/logo.svg"
                                alt="Logo"
                            />
                        </div>
                        <div className="mt-4">
                            <h1 className="text-2xl font-semibold text-gray-800">
                                Sign In
                            </h1>
                            <p className="text-sm text-gray-500">
                                Welcome Back! Please enter your details
                            </p>
                        </div>
                        <div className="mt-6 space-y-4">
                            <div>
                                <label
                                    className={`block mb-1 text-xs ${
                                        isEmailValid ? "text-gray-500" : "text-red-600"
                                    }`}
                                >
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={handleEmailChange}
                                    placeholder="Enter email address"
                                    disabled={isLoading}
                                    className={`w-full h-12 rounded-lg px-4 py-2 text-base outline-none transition-colors ${
                                        isEmailValid
                                            ? "bg-gray-100 text-gray-600"
                                            : "bg-red-50 text-gray-700"
                                    } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                                />
                                {!isEmailValid && (
                                    <p className="text-red-600 text-xs mt-1">
                                        Invalid email address
                                    </p>
                                )}
                            </div>
                            <div>
                                <label
                                    className={`block mb-1 text-xs ${
                                        isPasswordValid ? "text-gray-500" : "text-red-600"
                                    }`}
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={handlePasswordChange}
                                        placeholder="Enter password"
                                        disabled={isLoading}
                                        className={`w-full h-12 rounded-lg px-4 py-2 text-base outline-none transition-colors ${
                                            isPasswordValid
                                                ? "bg-gray-100 text-gray-600"
                                                : "bg-red-50 text-gray-700"
                                        } ${
                                            isLoading ? "opacity-50 cursor-not-allowed" : ""
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                        disabled={isLoading}
                                        className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                                            isLoading
                                                ? "opacity-50 cursor-not-allowed"
                                                : "text-gray-500 hover:text-gray-700"
                                        }`}
                                    >
                                        {showPassword ? (
                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                            >
                                                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                                <line x1="1" y1="1" x2="23" y2="23" />
                                            </svg>
                                        ) : (
                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                            >
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                {!isPasswordValid && (
                                    <p className="text-red-600 text-xs mt-1">
                                        Password must be at least 8 characters
                                    </p>
                                )}
                            </div>
                            <button
                                onClick={handleSignIn}
                                disabled={isLoading}
                                className={`w-full h-12 rounded-lg font-medium text-white transition-colors ${
                                    isLoading
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-[#605BFF] hover:bg-[#4f4bcc]"
                                }`}
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                        Signing in...
                                    </div>
                                ) : (
                                    "Sign In"
                                )}
                            </button>
                            <div className="flex flex-col md:flex-row items-center justify-between gap-2">
                                <button
                                    onClick={handleForgotPassword}
                                    disabled={isLoading}
                                    className={`text-[#605BFF] text-sm ${
                                        isLoading
                                            ? "opacity-50 cursor-not-allowed"
                                            : "hover:underline"
                                    }`}
                                >
                                    Forgot Password?
                                </button>
                                <div className="flex items-center">
                                    <span className="text-sm text-gray-500">
                                        Don't have an account?
                                    </span>
                                    <button
                                        onClick={handleCreateAccount}
                                        disabled={isLoading}
                                        className={`ml-1 text-sm text-[#605BFF] ${
                                            isLoading
                                                ? "opacity-50 cursor-not-allowed"
                                                : "hover:underline"
                                        }`}
                                    >
                                        Create New Account
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center my-4">
                                <div className="flex-grow border-t border-gray-300"></div>
                                <span className="mx-4 text-sm text-gray-500">Or</span>
                                <div className="flex-grow border-t border-gray-300"></div>
                            </div>
                            <div className="space-y-3">
                                <button
                                    onClick={handleGoogleSignIn}
                                    disabled={isLoading}
                                    className={`w-full h-12 rounded-lg border border-gray-300 flex items-center justify-center text-gray-700 transition-colors ${
                                        isLoading
                                            ? "opacity-50 cursor-not-allowed"
                                            : "hover:bg-gray-50"
                                    }`}
                                >
                                    <img
                                        src="/assets/Icons/Google.svg"
                                        alt="Google logo"
                                        className="w-5 h-5 mr-2"
                                    />
                                    <span>Sign in with Google</span>
                                </button>
                                {/* <button
                                    disabled={isLoading}
                                    className={`w-full h-12 rounded-lg border border-gray-300 flex items-center justify-center text-gray-700 transition-colors ${
                                        isLoading
                                            ? "opacity-50 cursor-not-allowed"
                                            : "hover:bg-gray-50"
                                    }`}
                                >
                                    <img
                                        src="/assets/Icons/Apple.svg"
                                        alt="Apple logo"
                                        className="w-5 h-5 mr-2"
                                    />
                                    <span>Sign in with Apple</span>
                                </button>
                                <button
                                    disabled={isLoading}
                                    className={`w-full h-12 rounded-lg border border-gray-300 flex items-center justify-center text-gray-700 transition-colors ${
                                        isLoading
                                            ? "opacity-50 cursor-not-allowed"
                                            : "hover:bg-gray-50"
                                    }`}
                                >
                                    <img
                                        src="/assets/Icons/Facebookicon.svg"
                                        alt="Facebook logo"
                                        className="w-5 h-5 mr-2"
                                    />
                                    <span>Sign in with Facebook</span>
                                </button> */}
                            </div>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 text-center mt-6">
                        By signing in, you agree to our{" "}
                        <a
                            href="/Terms"
                            className="underline hover:text-[#605BFF]"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Terms of Service
                        </a>{" "}
                        and{" "}
                        <a
                            href="/privacy"
                            className="underline hover:text-[#605BFF]"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Privacy Policy
                        </a>
                        .
                    </p>
                </div>
                <div className="hidden md:block w-1/2 bg-gray-200 rounded-2xl relative overflow-hidden">
                    <LoginAnimation />
                </div>
            </div>
        </div>
    );
}