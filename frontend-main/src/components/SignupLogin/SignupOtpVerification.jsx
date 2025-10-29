import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { authAPI, authUtils } from "../../services/auth";
import showToast from "../../utils/toast";
// The InputOtp component from @heroui/react is no longer needed.
// import { InputOtp } from "@heroui/react"; 
import AnimationBackground from './AnimationBackground';

export default function SignupOtpVerification() {
    const [otp, setOtp] = useState("");
    const [timer, setTimer] = useState(60);
    const [isRunning, setRunning] = useState(true);
    const [error, setError] = useState(false);
    const [errorType, setErrorType] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();
    const { localUsername } = useSelector((state) => state.auth);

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

    const getEmailForOTP = () => {
        const emailFromState = location.state?.email;
        const registrationData = sessionStorage.getItem("registrationData");
        let emailFromRegistration = null;
        if (registrationData) {
            try {
                const regData = JSON.parse(registrationData);
                emailFromRegistration = regData.email;
            } catch (e) {
                console.error("Failed to parse registration data from sessionStorage", e);
            }
        }
        return emailFromState || emailFromRegistration || "";
    };

    const email = getEmailForOTP();

    useEffect(() => {
        if (!email || typeof email !== "string" || email.trim() === "") {
            showToast({
                title: "Error",
                description: "No email found. Redirecting to signup...",
                color: "danger",
            });
            navigate("/signup");
        }
    }, [email, navigate]);

    useEffect(() => {
        if (!isRunning) return;
        if (timer === 0) {
            setRunning(false);
            return;
        }
        const id = setInterval(() => setTimer((t) => t - 1), 1000);
        return () => clearInterval(id);
    }, [timer, isRunning]);

    const displayToast = (message, type = "error") => {
        setError(true);
        setErrorType(type);
        showToast({
            title: type === "success" ? "Success" : "Error",
            description: message,
            color: type === "success" ? "success" : "danger",
        });
    };

    const clearError = () => {
        setError(false);
        setErrorType("");
    };

    const handleResend = async () => {
        if (!email || typeof email !== "string") {
            displayToast("Email not found. Please go back to signup.");
            return;
        }
        setIsResending(true);
        clearError();
        try {
            const response = await authAPI.resendOtp({ email: email.trim() });
            if (response.success) {
                setTimer(60);
                setRunning(true);
                setOtp("");
                displayToast("New verification code sent to your email", "success");
            } else {
                displayToast(response.message || "Failed to send verification code");
            }
        } catch (error) {
            const errorMsg = error.response?.data?.message || error.message || "Failed to send verification code";
            displayToast(errorMsg);
        } finally {
            setIsResending(false);
        }
    };

    const handleVerify = async () => {
        if (!email || typeof email !== "string") {
            displayToast("Email not found. Please go back to signup.");
            return;
        }
        if (otp.length < 6) {
            displayToast("Please enter the complete 6-digit code");
            return;
        }
        if (!/^\d{6}$/.test(otp.trim())) {
            displayToast("Please enter a valid 6-digit numeric code");
            return;
        }
        setIsLoading(true);
        clearError();
        try {
            const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
            await new Promise((resolve) => {
                window.grecaptcha.ready(resolve);
            });
            const token = await window.grecaptcha.execute(siteKey, { action: "verify_otp" });
            const captchaResult = await authAPI.verifyCaptcha(token);

            if (!captchaResult.success) {
                displayToast(captchaResult.message || "Captcha verification failed. Please try again.");
                setIsLoading(false);
                return;
            }

            const verificationData = { email: email.trim(), otp: otp.trim() };
            const response = await authAPI.verifyEmail(verificationData);

            if (response.success) {
                displayToast("Email verified successfully!", "success");
                const userResponse = await authAPI.getMe();
                const isLoggedIn = await authUtils.isLoggedIn();
                if (!isLoggedIn || !userResponse.user) {
                    displayToast("Failed to fetch user data after verification. Please sign in.");
                    setTimeout(() => navigate("/signin"), 3000);
                    return;
                }

                sessionStorage.removeItem("registrationData");
                const { user } = userResponse;
                if (user.role === "client") {
                    navigate("/Home");
                } else if (!localUsername) {
                    navigate("/claim-username");
                } else {
                    const usernameCheck = await authAPI.checkUsername(localUsername);
                    if (usernameCheck.success && usernameCheck.available) {
                        navigate("/signup/signuppricingselector");
                    } else {
                        displayToast("Username no longer available. Please choose a different one.");
                        navigate("/claim-username");
                    }
                }
            } else {
                handleVerificationError(response);
            }
        } catch (error) {
            handleVerificationError(error.response?.data || error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerificationError = (errorData) => {
        const message = errorData.message || "Verification failed";
        const type = errorData.errorType || "unknown";
        setOtp(""); 
        switch (type) {
            case "otp_expired":
                displayToast("OTP has expired. Please request a new one.");
                break;
            case "otp_not_found":
            case "otp_invalid":
                displayToast("Incorrect code. Please try again or request a new one.");
                break;
            case "already_verified":
                displayToast("Email already verified. Redirecting to login...");
                setTimeout(() => navigate("/signin"), 2000);
                break;
            case "user_not_found":
                displayToast("User not found. Please go back to signup.");
                setTimeout(() => navigate("/signup"), 3000);
                break;
            default:
                displayToast(message);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !isLoading && otp.trim().length === 6) {
            handleVerify();
        }
    };

    const handleOtpChange = (e) => {
        const value = e.target.value;
        const cleanedValue = value.replace(/[^0-9]/g, "").slice(0, 6);
        setOtp(cleanedValue);
        if (error) {
            clearError();
        }
    };

    const getButtonState = () => {
        if (isLoading) return { disabled: true, text: "Verifying...", className: "bg-indigo-400 cursor-not-allowed" };
        if (otp.length < 6) return { disabled: true, text: "Verify", className: "bg-indigo-400 cursor-not-allowed" };
        return { disabled: false, text: "Verify", className: "bg-indigo-500 hover:bg-indigo-600" };
    };

    const buttonState = getButtonState();
    const isInvalid = error && errorType !== "success";

    return (
        <div className="flex h-auto overflow-hidden w-full">
            {/* Left Panel */}
            <div className="flex flex-col justify-center w-full lg:w-1/2 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-6 sm:py-8 md:py-10 lg:py-12">
                <div className="flex flex-col gap-6 sm:gap-8 md:gap-10 max-w-[604px] mx-auto lg:mx-0">
                    <img
                        src="/assets/Logos/logo.svg"
                        alt="Social Address Logo"
                        className="h-10 sm:h-12 md:h-14 self-start"
                    />
                    <div className="space-y-1 sm:space-y-2">
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                            Enter your code
                        </h1>
                        <p className="text-sm sm:text-base text-gray-600">
                            We've sent a 6-digit code to
                            <span className="font-medium text-gray-800"> {email}</span>
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label className={`block text-xs font-medium ${isInvalid ? "text-red-600" : "text-gray-500"}`}>
                            VERIFICATION CODE
                        </label>
                        
                        {/* --- MODIFICATION START --- */}
                        {/* Replaced the InputOtp component with a standard styled input */}
                        <input
                            type="tel" // Use "tel" for numeric keyboards on mobile
                            inputMode="numeric" // Hint for numeric input
                            autoComplete="one-time-code" // Helps browsers/OS suggest the OTP
                            value={otp}
                            onChange={handleOtpChange}
                            onKeyDown={handleKeyDown}
                            disabled={isLoading}
                            maxLength={6}
                            placeholder="Enter Code"
                            className={`
                                w-full h-[42px] px-3 py-2 
                                text-base text-gray-800 
                                border ${isInvalid ? 'border-red-500' : 'border-gray-300'} 
                                rounded-xl 
                                shadow-sm 
                                transition-colors 
                                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                                placeholder:text-gray-400
                            `}
                        />
                        {/* --- MODIFICATION END --- */}

                        {otp.length > 0 && otp.length < 6 && !isLoading && (
                            <p className="text-xs text-gray-500">{6 - otp.length} more digits needed</p>
                        )}
                    </div>

                    <button
                        onClick={handleVerify}
                        disabled={buttonState.disabled}
                        className={`w-full text-white py-3 rounded-lg font-medium transition text-base ${buttonState.className}`}
                    >
                        {buttonState.text}
                    </button>

                    <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-700">Didn't receive the code?</span>
                        {isRunning ? (
                            <span className="text-gray-500 font-mono">Resend in {timer}s</span>
                        ) : (
                            <button
                                onClick={handleResend}
                                disabled={isResending}
                                className={`font-medium transition ${isResending ? "text-gray-400 cursor-not-allowed" : "text-indigo-600 hover:text-indigo-700 hover:underline"}`}
                            >
                                {isResending ? "Sending..." : "Resend code"}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Panel */}
            <div className="hidden lg:flex w-1/2 p-4 items-center justify-center min-h-screen">
                <div className="w-full max-w-[800px] h-auto rounded-2xl bg-gray-200">
                    <AnimationBackground />
                </div>
            </div>
        </div>
    );
}