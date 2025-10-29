import { useState, useCallback, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    setLoginSuccess,
    setUserData,
    setUserDetails,
    setUsername,
} from "../../redux/actions/authActions";
import { authAPI } from "../../services/auth";
import showToast from "../../utils/showToast";
import AnimationBackground from './AnimationBackground'

const MobileView = ({
    formData,
    handleChange,
    handleSubmit,
    handleGoogleSignUp,
    errors,
    setErrors,
    termsAccepted,
    setTermsAccepted,
    isLoading,
}) => {
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const passwordRequirements = [
        { id: "length", text: "At least 8 characters", test: (pwd) => pwd.length >= 8 },
        {
            id: "case",
            text: "At least one uppercase and lowercase character",
            test: (pwd) => /[A-Z]/.test(pwd) && /[a-z]/.test(pwd),
        },
        {
            id: "symbol",
            text: "At least one symbol (@, $, !, %, *, ?, &)",
            test: (pwd) => /[@$!%*?&]/.test(pwd),
        },
        { id: "number", text: "At least one number", test: (pwd) => /\d/.test(pwd) },
    ];

    const unmetRequirements = passwordRequirements.filter(
        (req) => !req.test(formData.password)
    );

    const handleSignIn = () => {
        window.location.href = "/signin";
    };

    return (
        <div className="flex flex-col w-full min-h-screen bg-white p-6 md:hidden">
            <div>
                <img
                    className="h-10"
                    src="/assets/Logos/logo.svg"
                    alt="SocialAddress Logo"
                />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-black">Get started</h1>
                <p className="text-gray-500 text-sm">
                    Create an account and start building your Social Presence
                </p>
            </div>
            <div className="space-y-2">
                <button
                    type="button"
                    onClick={handleGoogleSignUp}
                    disabled={isLoading}
                    className="w-full h-12 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-3 transition-colors"
                >
                    <img src="/assets/Icons/Google.svg" alt="Google logo" className="w-5 h-5" />
                    <span className="text-gray-700 text-sm">Sign up with Google</span>
                </button>
                {/* <button
                    type="button"
                    disabled={isLoading}
                    className="w-full h-12 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-3 transition-colors"
                >
                    <img src="/assets/Icons/Apple.svg" alt="Apple logo" className="w-5 h-5" />
                    <span className="text-gray-700 text-sm">Sign up with Apple</span>
                </button>
                <button
                    type="button"
                    disabled={isLoading}
                    className="w-full h-12 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-3 transition-colors"
                >
                    <img src="/assets/Icons/Facebook.svg" alt="Facebook logo" className="w-5 h-5" />
                    <span className="text-gray-700 text-sm">Sign up with Facebook</span>
                </button> */}
            </div>
            <div className="flex items-center my-3">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="px-4 text-black font-bold">Or</span>
                <div className="flex-1 border-t border-gray-200"></div>
            </div>
            <div className="space-y-3">
                <div>
                    <label htmlFor="mobile-name" className="block mb-1 text-sm text-gray-700">
                        Name
                    </label>
                    <input
                        type="text"
                        id="mobile-name"
                        name="name"
                        placeholder="Enter Full Name"
                        className={`w-full h-12 bg-gray-50 rounded-lg px-4 py-2 text-sm border outline-none focus:bg-white focus:ring-1 transition-all ${
                            errors.name
                                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                                : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                        }`}
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        disabled={isLoading}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                    <label htmlFor="mobile-email" className="block mb-1 text-sm text-gray-700">
                        Mail ID
                    </label>
                    <input
                        type="email"
                        id="mobile-email"
                        name="email"
                        placeholder="Enter Mail ID"
                        className={`w-full h-12 bg-gray-50 rounded-lg px-4 py-2 text-sm border outline-none focus:bg-white focus:ring-1 transition-all ${
                            errors.email
                                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                                : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                        }`}
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        disabled={isLoading}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div className="relative">
                    <label htmlFor="mobile-password" className="block mb-1 text-sm text-gray-700">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="mobile-password"
                            name="password"
                            placeholder="Enter Password"
                            className={`w-full h-12 bg-gray-50 rounded-lg px-4 py-2 text-sm border outline-none focus:bg-white focus:ring-1 transition-all pr-10 ${
                                errors.password
                                    ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                                    : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                            }`}
                            value={formData.password}
                            onChange={handleChange}
                            onFocus={() => setIsPasswordFocused(true)}
                            onBlur={() => setIsPasswordFocused(false)}
                            autoComplete="new-password"
                            disabled={isLoading}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                        </button>
                    </div>
                    {isPasswordFocused && formData.password && unmetRequirements.length > 0 && (
                        <div className="absolute left-0 w-full mt-1 z-10">
                            <div className="bg-white bg-opacity-90 backdrop-blur-md border border-gray-200 rounded-lg shadow-lg p-3 transition-all duration-300">
                                <p className="text-sm text-gray-700 mb-2">Your password must contain:</p>
                                <ul className="space-y-1">
                                    {unmetRequirements.map((req) => (
                                        <li key={req.id} className="flex items-center text-xs text-red-500">
                                            <span className="mr-2">✘</span>
                                            {req.text}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>
                <div className="flex items-start mb-3">
                    <input
                        type="checkbox"
                        id="mobile-terms"
                        className="mt-1 mr-3 w-4 h-4"
                        checked={termsAccepted}
                        onChange={(e) => {
                            setTermsAccepted(e.target.checked);
                            if (e.target.checked) {
                                setErrors((prevErrors) => ({ ...prevErrors, terms: "" }));
                            }
                        }}
                        disabled={isLoading}
                    />
                    <label htmlFor="mobile-terms" className="text-xs text-gray-600 leading-relaxed cursor-pointer">
                        By signing up, you agree to our{" "}
                        <a
                            href="/Terms"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                            onClick={(e) => e.stopPropagation()}
                        >
                            Terms of Service
                        </a>{" "}
                        and{" "}
                        <a
                            href="/privacy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                            onClick={(e) => e.stopPropagation()}
                        >
                            Privacy Policy
                        </a>
                        .
                    </label>
                </div>
                {errors.terms && <p className="text-red-500 text-xs mb-2">{errors.terms}</p>}
                {errors.apis && <p className="text-red-500 text-xs mb-2">{errors.apis}</p>}
                <button
                    type="submit"
                    disabled={isLoading || !termsAccepted}
                    onClick={handleSubmit}
                    className="w-full h-12 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-medium text-sm transition-colors flex items-center justify-center"
                >
                    {isLoading ? (
                        <>
                            <svg
                                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                            </svg>
                            Creating Account...
                        </>
                    ) : (
                        "Sign Up"
                    )}
                </button>
            </div>
            <div className="flex items-center justify-center text-sm pt-3">
                <span className="text-gray-700">Already have an account?</span>
                <button onClick={handleSignIn} className="ml-1 text-blue-500 font-medium">
                    Sign In
                </button>
            </div>
        </div>
    );
};

const DesktopView = ({
    formData,
    handleChange,
    handleSubmit,
    handleGoogleSignUp,
    errors,
    setErrors,
    termsAccepted,
    setTermsAccepted,
    isLoading,
}) => {
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const passwordRequirements = [
        { id: "length", text: "At least 8 characters", test: (pwd) => pwd.length >= 8 },
        {
            id: "case",
            text: "At least one uppercase and lowercase character",
            test: (pwd) => /[A-Z]/.test(pwd) && /[a-z]/.test(pwd),
        },
        {
            id: "symbol",
            text: "At least one symbol (@, $, !, *, %, ?, &)",
            test: (pwd) => /[@$!%*?&]/.test(pwd),
        },
        { id: "number", text: "At least one number", test: (pwd) => /\d/.test(pwd) },
    ];

    const unmetRequirements = passwordRequirements.filter(
        (req) => !req.test(formData.password || "")
    );

    const handleSignIn = () => {
        window.location.href = "/signin";
    };

    return (
        <div className="hidden md:flex h-screen w-screen overflow-hidden bg-white">
      <div className="w-1/2 flex items-center justify-center">
        <div className="w-3/4 h-auto bg-gray-200 rounded-3xl">
                   <AnimationBackground />
                </div>
            </div> 
            

            {/* <div className="w-1/2 flex flex-col justify-center px-16 py-8">
                <div className="mb-6">
                    <img className="h-10" src="/assets/Logos/logo.svg" alt="SocialAddress Logo" />
                </div>
                <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-1">Get Started</h1>
                    <p className="text-gray-500 text-base">
                        Create an account and start building your Social Presence
                    </p>
                </div>
                <form onSubmit={handleSubmit} autoComplete="off">
                    <div className="space-y-2">
                        <div>
                            <label htmlFor="name" className="block mb-1 text-sm text-gray-700">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter Full Name"
                                className={`w-full h-10 bg-gray-50 rounded-lg px-3 py-2 text-sm border outline-none focus:bg-white focus:ring-1 transition-all ${
                                    errors.name
                                        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                                        : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                                }`}
                                value={formData.name}
                                onChange={handleChange}
                                autoComplete="name"
                                disabled={isLoading}
                            />
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label htmlFor="email" className="block mb-1 text-sm text-gray-700">
                                Mail ID
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter Mail ID"
                                className={`w-full h-10 bg-gray-50 rounded-lg px-3 py-2 text-sm border outline-none focus:bg-white focus:ring-1 transition-all ${
                                    errors.email
                                        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                                        : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                                }`}
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                                disabled={isLoading}
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>
                        <div className="relative">
                            <label htmlFor="password" className="block mb-1 text-sm text-gray-700">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    placeholder="Enter Password"
                                    className={`w-full h-10 bg-gray-50 rounded-lg px-3 py-2 text-sm border outline-none focus:bg-white focus:ring-1 transition-all pr-10 ${
                                        errors.password
                                            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                                            : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                                    }`}
                                    value={formData.password}
                                    onChange={handleChange}
                                    onFocus={() => setIsPasswordFocused(true)}
                                    onBlur={() => setIsPasswordFocused(false)}
                                    autoComplete="new-password"
                                    disabled={isLoading}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                </button>
                            </div>
                            {isPasswordFocused && formData.password && unmetRequirements.length > 0 && (
                                <div className="absolute left-0 w-full mt-1 z-10">
                                    <div className="bg-white bg-opacity-90 backdrop-blur-md border border-gray-200 rounded-lg shadow-lg p-3 transition-all duration-300">
                                        <p className="text-sm text-gray-700 mb-2">Your password must contain:</p>
                                        <ul className="space-y-1">
                                            {unmetRequirements.map((req) => (
                                                <li key={req.id} className="flex items-center text-xs text-red-500">
                                                    <span className="mr-2">✘</span>
                                                    {req.text}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}
                            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                        </div>
                        <div className="flex items-start mb-3">
                            <input
                                type="checkbox"
                                id="terms-checkbox"
                                className="mt-1 mr-3 w-4 h-4"
                                checked={termsAccepted}
                                onChange={(e) => {
                                    setTermsAccepted(e.target.checked);
                                    if (e.target.checked) {
                                        setErrors((prevErrors) => ({ ...prevErrors, terms: "" }));
                                    }
                                }}
                                disabled={isLoading}
                            />
                            <label htmlFor="terms-checkbox" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
                                By signing up, you agree to our{" "}
                                <a
                                    href="/Terms"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    Terms of Service
                                </a>{" "}
                                and{" "}
                                <a
                                    href="/privacy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    Privacy Policy
                                </a>
                                .
                            </label>
                        </div>
                        {errors.terms && <p className="text-red-500 text-xs mb-2">{errors.terms}</p>}
                        {errors.apis && <p className="text-red-500 text-xs mb-2">{errors.apis}</p>}
                        <button
                            type="submit"
                            disabled={isLoading || !termsAccepted}
                            className="w-full h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-medium text-smaller transition-colors flex items-center justify-center"
                        >
                            {isLoading ? (
                                <>
                                    <svg
                                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        ></circle>
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        ></path>
                                    </svg>
                                    Creating Account...
                                </>
                            ) : (
                                "Sign Up"
                            )}
                        </button>
                    </div>
                </form>
                <div className="flex items-center my-3">
                    <div className="flex-1 border-t border-gray-200"></div>
                    <span className="px-4 text-black font-bold">Or</span>
                    <div className="flex-1 border-t border-gray-200"></div>
                </div>
                <div className="space-y-2">
                    <button
                        type="button"
                        onClick={handleGoogleSignUp}
                        disabled={isLoading}
                        className="w-full h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-3 transition-colors"
                    >
                        <img src="/assets/Icons/Google.svg" alt="Google logo" className="w-4 h-4" />
                        <span className="text-gray-700 text-sm">Sign up with Google</span>
                    </button>
                    <button
                        type="button"
                        disabled={isLoading}
                        className="w-full h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-3 transition-colors"
                    >
                        <img src="/assets/Icons/Apple.svg" alt="Apple logo" className="w-4 h-4" />
                        <span className="text-gray-700 text-sm">Sign up with Apple</span>
                    </button>
                    <button
                        type="button"
                        disabled={isLoading}
                        className="w-full h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-3 transition-colors"
                    >
                        <img src="/assets/Icons/Facebook.svg" alt="Facebook logo" className="w-4 h-4" />
                        <span className="text-gray-700 text-sm">Sign up with Facebook</span>
                    </button>
                </div>
                <div className="flex items-center justify-center text-sm pt-3">
                    <span className="text-gray-700">Already have an account?</span>
                    <button onClick={handleSignIn} className="ml-1 text-blue-500 font-medium">
                        Sign In
                    </button>
                </div>
            </div> */}
            {/* <div className="w-full  lg:w-1/2 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 py-4 sm:py-6 md:py-8 h-auto">
    <div className="mb-0 sm:mb-4 lx:mt-[80px]">
        <img className="h-8 sm:h-10" src="/assets/Logos/logo.svg" alt="SocialAddress Logo" />
    </div>
    <div className="mb-2 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Get Started</h1>
        <p className="text-gray-500 text-sm sm:text-base">
            Create an account and start building your Social Presence
        </p>
    </div>
    <form onSubmit={handleSubmit} autoComplete="off">
        <div className="space-y-2">
            <div>
                <label htmlFor="name" className="block mb-1 text-xs sm:text-sm text-gray-700">
                    Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter Full Name"
                    className={`w-full h-9 sm:h-10 bg-gray-50 rounded-lg px-3 py-2 text-xs sm:text-sm border outline-none focus:bg-white focus:ring-1 transition-all ${
                        errors.name
                            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                            : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                    }`}
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    disabled={isLoading}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
                <label htmlFor="email" className="block mb-1 text-xs sm:text-sm text-gray-700">
                    Mail ID
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter Mail ID"
                    className={`w-full h-9 sm:h-10 bg-gray-50 rounded-lg px-3 py-2 text-xs sm:text-sm border outline-none focus:bg-white focus:ring-1 transition-all ${
                        errors.email
                            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                            : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                    }`}
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    disabled={isLoading}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div className="relative">
                <label htmlFor="password" className="block mb-1 text-xs sm:text-sm text-gray-700">
                    Password
                </label>
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        placeholder="Enter Password"
                        className={`w-full h-9 sm:h-10 bg-gray-50 rounded-lg px-3 py-2 text-xs sm:text-sm border outline-none focus:bg-white focus:ring-1 transition-all pr-8 sm:pr-10 ${
                            errors.password
                                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                                : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                        }`}
                        value={formData.password}
                        onChange={handleChange}
                        onFocus={() => setIsPasswordFocused(true)}
                        onBlur={() => setIsPasswordFocused(false)}
                        autoComplete="new-password"
                        disabled={isLoading}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        <svg width="14" height="14" className="sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    </button>
                </div>
                {isPasswordFocused && formData.password && unmetRequirements.length > 0 && (
                    <div className="absolute left-0 w-full mt-1 z-10">
                        <div className="bg-white bg-opacity-90 backdrop-blur-md border border-gray-200 rounded-lg shadow-lg p-2 sm:p-3 transition-all duration-300">
                            <p className="text-xs sm:text-sm text-gray-700 mb-1 sm:mb-2">Your password must contain:</p>
                            <ul className="space-y-0.5 sm:space-y-1">
                                {unmetRequirements.map((req) => (
                                    <li key={req.id} className="flex items-center text-xs text-red-500">
                                        <span className="mr-2">✘</span>
                                        {req.text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
            <div className="flex items-start mb-2 sm:mb-3">
                <input
                    type="checkbox"
                    id="terms-checkbox"
                    className="mt-0.5 sm:mt-1 mr-2 sm:mr-3 w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
                    checked={termsAccepted}
                    onChange={(e) => {
                        setTermsAccepted(e.target.checked);
                        if (e.target.checked) {
                            setErrors((prevErrors) => ({ ...prevErrors, terms: "" }));
                        }
                    }}
                    disabled={isLoading}
                />
                <label htmlFor="terms-checkbox" className="text-xs sm:text-sm text-gray-600 leading-relaxed cursor-pointer">
                    By signing up, you agree to our{" "}
                    <a
                        href="/Terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                        onClick={(e) => e.stopPropagation()}
                    >
                        Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                        onClick={(e) => e.stopPropagation()}
                    >
                        Privacy Policy
                    </a>
                    .
                </label>
            </div>
            {errors.terms && <p className="text-red-500 text-xs mb-2">{errors.terms}</p>}
            {errors.apis && <p className="text-red-500 text-xs mb-2">{errors.apis}</p>}
            <button
                type="submit"
                disabled={isLoading || !termsAccepted}
                className="w-full h-9 sm:h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-medium text-xs sm:text-sm transition-colors flex items-center justify-center"
            >
                {isLoading ? (
                    <>
                        <svg
                            className="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            ></circle>
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                        </svg>
                        Creating Account...
                    </>
                ) : (
                    "Sign Up"
                )}
            </button>
        </div>
    </form>
    <div className="flex items-center my-2 sm:my-3">
        <div className="flex-1 border-t border-gray-200"></div>
        <span className="px-3 sm:px-4 text-black font-bold text-xs sm:text-sm">Or</span>
        <div className="flex-1 border-t border-gray-200"></div>
    </div>
    <div className="space-y-2">
        <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={isLoading}
            className="w-full h-9 sm:h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 transition-colors"
        >
            <img src="/assets/Icons/Google.svg" alt="Google logo" className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-gray-700 text-xs sm:text-sm">Sign up with Google</span>
        </button>
        <button
            type="button"
            disabled={isLoading}
            className="w-full h-9 sm:h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 transition-colors"
        >
            <img src="/assets/Icons/Apple.svg" alt="Apple logo" className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-gray-700 text-xs sm:text-sm">Sign up with Apple</span>
        </button>
        <button
            type="button"
            disabled={isLoading}
            className="w-full h-9 sm:h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 transition-colors"
        >
            <img src="/assets/Icons/Facebook.svg" alt="Facebook logo" className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-gray-700 text-xs sm:text-sm">Sign up with Facebook</span>
        </button>
    </div>
    <div className="flex items-center justify-center text-xs sm:text-sm pt-2 sm:pt-3">
        <span className="text-gray-700">Already have an account?</span>
        <button onClick={handleSignIn} className="ml-1 text-blue-500 font-medium">
            Sign In
        </button>
    </div>
</div> */}
<div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 py-4 lg:py-0 sm:py-6 md:py-8 h-auto lg:min-h-0">
    <div className=" sm:mb-6">
        <img className="h-8 sm:h-10" src="/assets/Logos/logo.svg" alt="SocialAddress Logo" />
    </div>
    <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Get Started</h1>
        <p className="text-gray-500 text-sm sm:text-base">
            Create an account and start building your Social Presence
        </p>
    </div>
    <form onSubmit={handleSubmit} autoComplete="off">
        <div className="space-y-2">
            <div>
                <label htmlFor="name" className="block mb-1 text-xs sm:text-sm text-gray-700">
                    Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter Full Name"
                    className={`w-full h-9 sm:h-10 bg-gray-50 rounded-lg px-3 py-2 text-xs sm:text-sm border outline-none focus:bg-white focus:ring-1 transition-all ${
                        errors.name
                            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                            : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                    }`}
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    disabled={isLoading}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
                <label htmlFor="email" className="block mb-1 text-xs sm:text-sm text-gray-700">
                    Mail ID
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter Mail ID"
                    className={`w-full h-9 sm:h-10 bg-gray-50 rounded-lg px-3 py-2 text-xs sm:text-sm border outline-none focus:bg-white focus:ring-1 transition-all ${
                        errors.email
                            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                            : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                    }`}
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    disabled={isLoading}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div className="relative">
                <label htmlFor="password" className="block mb-1 text-xs sm:text-sm text-gray-700">
                    Password
                </label>
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        placeholder="Enter Password"
                        className={`w-full h-9 sm:h-10 bg-gray-50 rounded-lg px-3 py-2 text-xs sm:text-sm border outline-none focus:bg-white focus:ring-1 transition-all pr-8 sm:pr-10 ${
                            errors.password
                                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                                : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
                        }`}
                        value={formData.password}
                        onChange={handleChange}
                        onFocus={() => setIsPasswordFocused(true)}
                        onBlur={() => setIsPasswordFocused(false)}
                        autoComplete="new-password"
                        disabled={isLoading}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        <svg width="14" height="14" className="sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    </button>
                </div>
                {isPasswordFocused && formData.password && unmetRequirements.length > 0 && (
                    <div className="absolute left-0 w-full mt-1 z-10">
                        <div className="bg-white bg-opacity-90 backdrop-blur-md border border-gray-200 rounded-lg shadow-lg p-2 sm:p-3 transition-all duration-300">
                            <p className="text-xs sm:text-sm text-gray-700 mb-1 sm:mb-2">Your password must contain:</p>
                            <ul className="space-y-0.5 sm:space-y-1">
                                {unmetRequirements.map((req) => (
                                    <li key={req.id} className="flex items-center text-xs text-red-500">
                                        <span className="mr-2">✘</span>
                                        {req.text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
            <div className="flex items-start mb-2 sm:mb-3">
                <input
                    type="checkbox"
                    id="terms-checkbox"
                    className="mt-0.5 sm:mt-1 mr-2 sm:mr-3 w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
                    checked={termsAccepted}
                    onChange={(e) => {
                        setTermsAccepted(e.target.checked);
                        if (e.target.checked) {
                            setErrors((prevErrors) => ({ ...prevErrors, terms: "" }));
                        }
                    }}
                    disabled={isLoading}
                />
                <label htmlFor="terms-checkbox" className="text-xs sm:text-sm text-gray-600 leading-relaxed cursor-pointer">
                    By signing up, you agree to our{" "}
                    <a
                        href="/Terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                        onClick={(e) => e.stopPropagation()}
                    >
                        Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                        onClick={(e) => e.stopPropagation()}
                    >
                        Privacy Policy
                    </a>
                    .
                </label>
            </div>
            {errors.terms && <p className="text-red-500 text-xs mb-2">{errors.terms}</p>}
            {errors.apis && <p className="text-red-500 text-xs mb-2">{errors.apis}</p>}
            <button
                type="submit"
                disabled={isLoading || !termsAccepted}
                className="w-full h-9 sm:h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-medium text-xs sm:text-sm transition-colors flex items-center justify-center"
            >
                {isLoading ? (
                    <>
                        <svg
                            className="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            ></circle>
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                        </svg>
                        Creating Account...
                    </>
                ) : (
                    "Sign Up"
                )}
            </button>
        </div>
    </form>
    <div className="flex items-center my-2 sm:my-3">
        <div className="flex-1 border-t border-gray-200"></div>
        <span className="px-3 sm:px-4 text-black font-bold text-xs sm:text-sm">Or</span>
        <div className="flex-1 border-t border-gray-200"></div>
    </div>
    <div className="space-y-2">
        <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={isLoading}
            className="w-full h-9 sm:h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 transition-colors"
        >
            <img src="/assets/Icons/Google.svg" alt="Google logo" className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-gray-700 text-xs sm:text-sm">Sign up with Google</span>
        </button>
        {/* <button
            type="button"
            disabled={isLoading}
            className="w-full h-9 sm:h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 transition-colors"
        >
            <img src="/assets/Icons/Apple.svg" alt="Apple logo" className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-gray-700 text-xs sm:text-sm">Sign up with Apple</span>
        </button>
        <button
            type="button"
            disabled={isLoading}
            className="w-full h-9 sm:h-10 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 transition-colors"
        >
            <img src="/assets/Icons/Facebook.svg" alt="Facebook logo" className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-gray-700 text-xs sm:text-sm">Sign up with Facebook</span>
        </button> */}
    </div>
    <div className="flex items-center justify-center text-xs sm:text-sm pt-2 sm:pt-2 lg:pt-3 pb-2 sm:pb-4 lg:pb-0">
        <span className="text-gray-700">Already have an account?</span>
        <button onClick={handleSignIn} className="ml-1 text-blue-500 font-medium">
            Sign In
        </button>
    </div>
</div>
        </div>
    );
};

export default function SignupUserDetails() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState({});
    const [termsAccepted, setTermsAccepted] = useState(false);
    const { isLoading, error: apiError } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    // Get username from navigation state
    const usernameFromRedux = useSelector((state) => state.auth.username);
    const username = usernameFromRedux || location.state?.username || "";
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

    // Redirect to /signup if username is missing
    if (!username) {
        navigate("/signup");
        return null;
    }

    const handleChange = useCallback(
        (e) => {
            const { name, value } = e.target;
            setFormData((prevState) => ({
                ...prevState,
                [name]: value,
            }));
            if (errors[name] || errors.apis) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    [name]: "",
                    apis: "",
                }));
            }
        },
        [errors]
    );

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters long";
        } else if (!/[A-Z]/.test(formData.password) || !/[a-z]/.test(formData.password)) {
            newErrors.password = "Password must contain both uppercase and lowercase letters";
        } else if (!/[@$!%*?&]/.test(formData.password)) {
            newErrors.password = "Password must contain at least one symbol";
        } else if (!/\d/.test(formData.password)) {
            newErrors.password = "Password must contain at least one number";
        }

        if (!termsAccepted) {
            newErrors.terms = "You must accept the Terms of Service and Privacy Policy";
        }

        return newErrors;
    };

    const handleSubmit = useCallback(
        async (e) => {
            e.preventDefault();
            setErrors({});
            const formErrors = validateForm();
            if (Object.keys(formErrors).length > 0) {
                setErrors(formErrors);
                return;
            }

            const userData = {
                full_name: formData.name,
                email: formData.email,
                password: formData.password,
                username: username,
                terms_accepted: termsAccepted,
            };

            try {
                dispatch({ type: "SET_LOADING", payload: true }); // Manual loading start

                const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
                let token;
                await new Promise((resolve) => {
                    window.grecaptcha.ready(async () => {
                        token = await window.grecaptcha.execute(siteKey, { action: "signup" });
                        resolve();
                    });
                });

                const captchaResult = await authAPI.verifyCaptcha(token);
                if (!captchaResult.success) {
                    showToast({
                        title: "Captcha Failed",
                        description: captchaResult.message || "Please try again.",
                        color: "danger",
                    });
                    dispatch({ type: "SET_LOADING", payload: false }); // Manual loading end
                    return;
                }

                // Direct registration call with manual dispatch logic
                const response = await authAPI.register(userData);
                if (response.success) {
                    dispatch(setUserDetails({ fullName: userData.full_name, email: userData.email }));
                    if (userData.username) {
                        dispatch(setUsername(userData.username));
                    }
                    showToast({
                        title: "Success",
                        description: "Registration successful! Verify Your Email",
                        color: "success",
                    });
                    navigate("/signup/signupotpverification", {
                        state: {
                            email: userData.email,
                            full_name: userData.full_name,
                            user_id: response.user?.user_id,
                        },
                    });
                } else {
                    showToast({
                        title: "Error",
                        description: response.message || "Registration failed.",
                        color: "danger",
                    });
                    if (response.status === 409) {
                        setErrors({ email: "Email already in use" });
                    } else if (response.field === "email") {
                        setErrors({ email: response.message });
                    } else if (response.field === "password") {
                        setErrors({ password: response.message });
                    } else if (response.field === "terms_accepted" || response.message.toLowerCase().includes("terms")) {
                        setErrors({ terms: "You must accept the Terms of Service and Privacy Policy" });
                    } else {
                        setErrors({ apis: response.message || "Registration failed" });
                    }
                }
            } catch (error) {
                showToast({
                    title: "Error",
                    description: error.message || "Something went wrong.",
                    color: "danger",
                });
                setErrors({ apis: error.message || "Something went wrong" });
            } finally {
                dispatch({ type: "SET_LOADING", payload: false }); // Manual loading end
            }
        },
        [formData, username, termsAccepted, dispatch, navigate]
    );

    const handleGoogleSignUp = async () => {
        try {
            sessionStorage.setItem("postAuthRedirect", location.pathname);
            sessionStorage.setItem("signupUsername", username);
            authAPI.initiateGoogleSignUpAuth();
        } catch (err) {
            setErrors({ apis: err.message || "Google sign-up error occurred." });
        }
    };

    useEffect(() => {
        const handleGoogleCallback = async () => {
            if (location.pathname === "/auth/google/callback") {
                const result = await authAPI.handleGoogleCallback();
                if (result.success && result.user) {
                    dispatch(setLoginSuccess({ user: result.user }));
                    const userResponse = await authAPI.getUserInfo();
                    if (userResponse.success && userResponse.user) {
                        dispatch(
                            setUserData({
                                user_id: userResponse.user.user_id,
                                email: userResponse.user.email,
                                role: userResponse.user.role,
                                full_name: userResponse.user.full_name || "",
                                profile_url: userResponse.user.profile_url || "/assets/AboutUs/Women.png",
                                client_id: userResponse.user.client_id || null,
                                username: userResponse.user.username || sessionStorage.getItem("signupUsername") || "",
                                client_type: userResponse.user.client_type || "",
                            })
                        );
                        dispatch(
                            setUserDetails({
                                fullName: userResponse.user.full_name || "",
                                email: userResponse.user.email,
                            })
                        );
                        navigate("/signup/SignupRoleForm", {
                            state: { username: sessionStorage.getItem("signupUsername") },
                        });
                    } else {
                        setErrors({ apis: userResponse.message || "Failed to fetch user info" });
                        navigate("/signup");
                    }
                } else {
                    setErrors({ apis: result.message || "Google authentication failed" });
                    navigate("/signup");
                }
                sessionStorage.removeItem("signupUsername");
            }
        };
        handleGoogleCallback();
    }, [location, navigate, dispatch]);

    return (
  <div className="w-full min-h-screen">
    <MobileView
      className="block md:hidden"
      formData={formData}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      handleGoogleSignUp={handleGoogleSignUp}
      errors={{ ...errors, api: apiError }}
      setErrors={setErrors}
      termsAccepted={termsAccepted}
      setTermsAccepted={setTermsAccepted}
      isLoading={isLoading}
    />
    <DesktopView
      className="hidden md:flex"
      formData={formData}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      handleGoogleSignUp={handleGoogleSignUp}
      errors={{ ...errors, api: apiError }}
      setErrors={setErrors}
      termsAccepted={termsAccepted}
      setTermsAccepted={setTermsAccepted}
      isLoading={isLoading}
    />
  </div>
);
}





// import { useState, useCallback, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import {
//     setLoginSuccess,
//     setUserData,
//     setUserDetails,
//     setUsername,
// } from "../../redux/actions/authActions";
// import { authAPI } from "../../services/auth";
// import showToast from "../../utils/showToast";
// import AnimationBackground from './AnimationBackground'

// const MobileView = ({
//     formData,
//     handleChange,
//     handleSubmit,
//     handleGoogleSignUp,
//     errors,
//     setErrors,
//     termsAccepted,
//     setTermsAccepted,
//     isLoading,
// }) => {
//     const [isPasswordFocused, setIsPasswordFocused] = useState(false);
//     const [showPassword, setShowPassword] = useState(false);

//     const passwordRequirements = [
//         { id: "length", text: "At least 8 characters", test: (pwd) => pwd.length >= 8 },
//         {
//             id: "case",
//             text: "At least one uppercase and lowercase character",
//             test: (pwd) => /[A-Z]/.test(pwd) && /[a-z]/.test(pwd),
//         },
//         {
//             id: "symbol",
//             text: "At least one symbol (@, $, !, %, *, ?, &)",
//             test: (pwd) => /[@$!%*?&]/.test(pwd),
//         },
//         { id: "number", text: "At least one number", test: (pwd) => /\d/.test(pwd) },
//     ];

//     const unmetRequirements = passwordRequirements.filter(
//         (req) => !req.test(formData.password)
//     );

//     const handleSignIn = () => {
//         window.location.href = "/signin";
//     };

//     return (
//         <div className="flex flex-col w-full min-h-screen bg-white p-4 sm:p-6 md:p-8 lg:hidden">
//             <div className="mb-4 sm:mb-6 md:mb-8">
//                 <img
//                     className="h-8 sm:h-10 md:h-12"
//                     src="/assets/Logos/logo.svg"
//                     alt="SocialAddress Logo"
//                 />
//             </div>
//             <div className="mb-4 sm:mb-6 md:mb-8">
//                 <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-1 sm:mb-2">Get started</h1>
//                 <p className="text-gray-500 text-xs sm:text-sm md:text-base">
//                     Create an account and start building your Social Presence
//                 </p>
//             </div>
//             <div className="space-y-2 sm:space-y-3 md:space-y-4">
//                 <button
//                     type="button"
//                     onClick={handleGoogleSignUp}
//                     disabled={isLoading}
//                     className="w-full h-10 sm:h-12 md:h-14 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 md:gap-4 transition-colors"
//                 >
//                     <img src="/assets/Icons/Google.svg" alt="Google logo" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
//                     <span className="text-gray-700 text-xs sm:text-sm md:text-base">Sign up with Google</span>
//                 </button>
//                 <button
//                     type="button"
//                     disabled={isLoading}
//                     className="w-full h-10 sm:h-12 md:h-14 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 md:gap-4 transition-colors"
//                 >
//                     <img src="/assets/Icons/Apple.svg" alt="Apple logo" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
//                     <span className="text-gray-700 text-xs sm:text-sm md:text-base">Sign up with Apple</span>
//                 </button>
//                 <button
//                     type="button"
//                     disabled={isLoading}
//                     className="w-full h-10 sm:h-12 md:h-14 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 sm:gap-3 md:gap-4 transition-colors"
//                 >
//                     <img src="/assets/Icons/Facebook.svg" alt="Facebook logo" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
//                     <span className="text-gray-700 text-xs sm:text-sm md:text-base">Sign up with Facebook</span>
//                 </button>
//             </div>
//             <div className="flex items-center my-3 sm:my-4 md:my-6">
//                 <div className="flex-1 border-t border-gray-200"></div>
//                 <span className="px-3 sm:px-4 md:px-6 text-black font-bold text-xs sm:text-sm md:text-base">Or</span>
//                 <div className="flex-1 border-t border-gray-200"></div>
//             </div>
//             <div className="space-y-2 sm:space-y-3 md:space-y-4">
//                 <div>
//                     <label htmlFor="mobile-name" className="block mb-1 sm:mb-2 text-xs sm:text-sm md:text-base text-gray-700">
//                         Name
//                     </label>
//                     <input
//                         type="text"
//                         id="mobile-name"
//                         name="name"
//                         placeholder="Enter Full Name"
//                         className={`w-full h-10 sm:h-12 md:h-14 bg-gray-50 rounded-lg px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-xs sm:text-sm md:text-base border outline-none focus:bg-white focus:ring-1 transition-all ${
//                             errors.name
//                                 ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                                 : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
//                         }`}
//                         value={formData.name}
//                         onChange={handleChange}
//                         autoComplete="name"
//                         disabled={isLoading}
//                     />
//                     {errors.name && <p className="text-red-500 text-xs sm:text-sm md:text-base mt-1">{errors.name}</p>}
//                 </div>
//                 <div>
//                     <label htmlFor="mobile-email" className="block mb-1 sm:mb-2 text-xs sm:text-sm md:text-base text-gray-700">
//                         Mail ID
//                     </label>
//                     <input
//                         type="email"
//                         id="mobile-email"
//                         name="email"
//                         placeholder="Enter Mail ID"
//                         className={`w-full h-10 sm:h-12 md:h-14 bg-gray-50 rounded-lg px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-xs sm:text-sm md:text-base border outline-none focus:bg-white focus:ring-1 transition-all ${
//                             errors.email
//                                 ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                                 : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
//                         }`}
//                         value={formData.email}
//                         onChange={handleChange}
//                         autoComplete="email"
//                         disabled={isLoading}
//                     />
//                     {errors.email && <p className="text-red-500 text-xs sm:text-sm md:text-base mt-1">{errors.email}</p>}
//                 </div>
//                 <div className="relative">
//                     <label htmlFor="mobile-password" className="block mb-1 sm:mb-2 text-xs sm:text-sm md:text-base text-gray-700">
//                         Password
//                     </label>
//                     <div className="relative">
//                         <input
//                             type={showPassword ? "text" : "password"}
//                             id="mobile-password"
//                             name="password"
//                             placeholder="Enter Password"
//                             className={`w-full h-10 sm:h-12 md:h-14 bg-gray-50 rounded-lg px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-xs sm:text-sm md:text-base border outline-none focus:bg-white focus:ring-1 transition-all pr-10 sm:pr-12 md:pr-14 ${
//                                 errors.password
//                                     ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                                     : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
//                             }`}
//                             value={formData.password}
//                             onChange={handleChange}
//                             onFocus={() => setIsPasswordFocused(true)}
//                             onBlur={() => setIsPasswordFocused(false)}
//                             autoComplete="new-password"
//                             disabled={isLoading}
//                         />
//                         <button
//                             type="button"
//                             onClick={() => setShowPassword(!showPassword)}
//                             className="absolute right-3 sm:right-4 md:right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                         >
//                             <svg width="14" height="14" className="sm:w-4 sm:h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                                 <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                                 <circle cx="12" cy="12" r="3" />
//                             </svg>
//                         </button>
//                     </div>
//                     {isPasswordFocused && formData.password && unmetRequirements.length > 0 && (
//                         <div className="absolute left-0 w-full mt-1 z-10">
//                             <div className="bg-white bg-opacity-90 backdrop-blur-md border border-gray-200 rounded-lg shadow-lg p-2 sm:p-3 md:p-4 transition-all duration-300">
//                                 <p className="text-xs sm:text-sm md:text-base text-gray-700 mb-1 sm:mb-2">Your password must contain:</p>
//                                 <ul className="space-y-1">
//                                     {unmetRequirements.map((req) => (
//                                         <li key={req.id} className="flex items-center text-xs sm:text-sm text-red-500">
//                                             <span className="mr-2">✘</span>
//                                             {req.text}
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </div>
//                         </div>
//                     )}
//                     {errors.password && <p className="text-red-500 text-xs sm:text-sm md:text-base mt-1">{errors.password}</p>}
//                 </div>
//                 <div className="flex items-start mb-2 sm:mb-3 md:mb-4">
//                     <input
//                         type="checkbox"
//                         id="mobile-terms"
//                         className="mt-1 mr-2 sm:mr-3 md:mr-4 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5"
//                         checked={termsAccepted}
//                         onChange={(e) => {
//                             setTermsAccepted(e.target.checked);
//                             if (e.target.checked) {
//                                 setErrors((prevErrors) => ({ ...prevErrors, terms: "" }));
//                             }
//                         }}
//                         disabled={isLoading}
//                     />
//                     <label htmlFor="mobile-terms" className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed cursor-pointer">
//                         By signing up, you agree to our{" "}
//                         <a
//                             href="/Terms"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-blue-600 hover:underline"
//                             onClick={(e) => e.stopPropagation()}
//                         >
//                             Terms of Service
//                         </a>{" "}
//                         and{" "}
//                         <a
//                             href="/privacy"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-blue-600 hover:underline"
//                             onClick={(e) => e.stopPropagation()}
//                         >
//                             Privacy Policy
//                         </a>
//                         .
//                     </label>
//                 </div>
//                 {errors.terms && <p className="text-red-500 text-xs sm:text-sm md:text-base mb-2">{errors.terms}</p>}
//                 {errors.apis && <p className="text-red-500 text-xs sm:text-sm md:text-base mb-2">{errors.apis}</p>}
//                 <button
//                     type="submit"
//                     disabled={isLoading || !termsAccepted}
//                     onClick={handleSubmit}
//                     className="w-full h-10 sm:h-12 md:h-14 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-medium text-xs sm:text-sm md:text-base transition-colors flex items-center justify-center"
//                 >
//                     {isLoading ? (
//                         <>
//                             <svg
//                                 className="animate-spin -ml-1 mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 text-white"
//                                 xmlns="http://www.w3.org/2000/svg"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                             >
//                                 <circle
//                                     className="opacity-25"
//                                     cx="12"
//                                     cy="12"
//                                     r="10"
//                                     stroke="currentColor"
//                                     strokeWidth="4"
//                                 ></circle>
//                                 <path
//                                     className="opacity-75"
//                                     fill="currentColor"
//                                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                                 ></path>
//                             </svg>
//                             Creating Account...
//                         </>
//                     ) : (
//                         "Sign Up"
//                     )}
//                 </button>
//             </div>
//             <div className="flex items-center justify-center text-xs sm:text-sm md:text-base pt-3 sm:pt-4 md:pt-6">
//                 <span className="text-gray-700">Already have an account?</span>
//                 <button onClick={handleSignIn} className="ml-1 sm:ml-2 text-blue-500 font-medium">
//                     Sign In
//                 </button>
//             </div>
//         </div>
//     );
// };

// const DesktopView = ({
//     formData,
//     handleChange,
//     handleSubmit,
//     handleGoogleSignUp,
//     errors,
//     setErrors,
//     termsAccepted,
//     setTermsAccepted,
//     isLoading,
// }) => {
//     const [isPasswordFocused, setIsPasswordFocused] = useState(false);
//     const [showPassword, setShowPassword] = useState(false);

//     const passwordRequirements = [
//         { id: "length", text: "At least 8 characters", test: (pwd) => pwd.length >= 8 },
//         {
//             id: "case",
//             text: "At least one uppercase and lowercase character",
//             test: (pwd) => /[A-Z]/.test(pwd) && /[a-z]/.test(pwd),
//         },
//         {
//             id: "symbol",
//             text: "At least one symbol (@, $, !, *, %, ?, &)",
//             test: (pwd) => /[@$!%*?&]/.test(pwd),
//         },
//         { id: "number", text: "At least one number", test: (pwd) => /\d/.test(pwd) },
//     ];

//     const unmetRequirements = passwordRequirements.filter(
//         (req) => !req.test(formData.password || "")
//     );

//     const handleSignIn = () => {
//         window.location.href = "/signin";
//     };

//     return (
//         <div className="hidden lg:flex h-screen w-screen overflow-hidden bg-white">
//             <div className="w-1/2 flex items-center justify-center p-6 lg:p-8 xl:p-10 2xl:p-12">
//                 <div className="w-full h-full bg-gray-200 rounded-2xl lg:rounded-3xl xl:rounded-3xl 2xl:rounded-3xl">
//                    <AnimationBackground />
//                 </div>
//             </div>
//             <div className="w-1/2 flex flex-col justify-center px-8 lg:px-12 xl:px-16 2xl:px-20 py-6 lg:py-8 xl:py-10 2xl:py-12">
//                 <div className="max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px] mx-auto">
//                     <div className="mb-4 lg:mb-6 xl:mb-8 2xl:mb-10">
//                         <img className="h-8 lg:h-10 xl:h-12 2xl:h-14" src="/assets/Logos/logo.svg" alt="SocialAddress Logo" />
//                     </div>
//                     <div className="mb-4 lg:mb-6 xl:mb-8 2xl:mb-10">
//                         <h1 className="text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold mb-1 lg:mb-2 xl:mb-3 2xl:mb-4">Get Started</h1>
//                         <p className="text-gray-500 text-sm lg:text-base xl:text-lg 2xl:text-xl">
//                             Create an account and start building your Social Presence
//                         </p>
//                     </div>
//                     <form onSubmit={handleSubmit} autoComplete="off">
//                         <div className="space-y-2 lg:space-y-3 xl:space-y-4 2xl:space-y-5">
//                             <div>
//                                 <label htmlFor="name" className="block mb-1 lg:mb-2 text-xs lg:text-sm xl:text-base 2xl:text-lg text-gray-700">
//                                     Name
//                                 </label>
//                                 <input
//                                     type="text"
//                                     id="name"
//                                     name="name"
//                                     placeholder="Enter Full Name"
//                                     className={`w-full h-8 lg:h-10 xl:h-12 2xl:h-14 bg-gray-50 rounded-lg px-2 lg:px-3 xl:px-4 2xl:px-5 py-1 lg:py-2 xl:py-3 text-xs lg:text-sm xl:text-base 2xl:text-lg border outline-none focus:bg-white focus:ring-1 transition-all ${
//                                         errors.name
//                                             ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                                             : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
//                                     }`}
//                                     value={formData.name}
//                                     onChange={handleChange}
//                                     autoComplete="name"
//                                     disabled={isLoading}
//                                 />
//                                 {errors.name && <p className="text-red-500 text-xs lg:text-sm xl:text-base mt-1">{errors.name}</p>}
//                             </div>
//                             <div>
//                                 <label htmlFor="email" className="block mb-1 lg:mb-2 text-xs lg:text-sm xl:text-base 2xl:text-lg text-gray-700">
//                                     Mail ID
//                                 </label>
//                                 <input
//                                     type="email"
//                                     id="email"
//                                     name="email"
//                                     placeholder="Enter Mail ID"
//                                     className={`w-full h-8 lg:h-10 xl:h-12 2xl:h-14 bg-gray-50 rounded-lg px-2 lg:px-3 xl:px-4 2xl:px-5 py-1 lg:py-2 xl:py-3 text-xs lg:text-sm xl:text-base 2xl:text-lg border outline-none focus:bg-white focus:ring-1 transition-all ${
//                                         errors.email
//                                             ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                                             : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
//                                     }`}
//                                     value={formData.email}
//                                     onChange={handleChange}
//                                     autoComplete="email"
//                                     disabled={isLoading}
//                                 />
//                                 {errors.email && <p className="text-red-500 text-xs lg:text-sm xl:text-base mt-1">{errors.email}</p>}
//                             </div>
//                             <div className="relative">
//                                 <label htmlFor="password" className="block mb-1 lg:mb-2 text-xs lg:text-sm xl:text-base 2xl:text-lg text-gray-700">
//                                     Password
//                                 </label>
//                                 <div className="relative">
//                                     <input
//                                         type={showPassword ? "text" : "password"}
//                                         id="password"
//                                         name="password"
//                                         placeholder="Enter Password"
//                                         className={`w-full h-8 lg:h-10 xl:h-12 2xl:h-14 bg-gray-50 rounded-lg px-2 lg:px-3 xl:px-4 2xl:px-5 py-1 lg:py-2 xl:py-3 text-xs lg:text-sm xl:text-base 2xl:text-lg border outline-none focus:bg-white focus:ring-1 transition-all pr-8 lg:pr-10 xl:pr-12 2xl:pr-14 ${
//                                             errors.password
//                                                 ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                                                 : "border-gray-200 focus:border-indigo-500 focus:ring-indigo-200"
//                                         }`}
//                                         value={formData.password}
//                                         onChange={handleChange}
//                                         onFocus={() => setIsPasswordFocused(true)}
//                                         onBlur={() => setIsPasswordFocused(false)}
//                                         autoComplete="new-password"
//                                         disabled={isLoading}
//                                     />
//                                     <button
//                                         type="button"
//                                         onClick={() => setShowPassword(!showPassword)}
//                                         className="absolute right-2 lg:right-3 xl:right-4 2xl:right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                                     >
//                                         <svg width="14" height="14" className="lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                                             <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                                             <circle cx="12" cy="12" r="3" />
//                                         </svg>
//                                     </button>
//                                 </div>
//                                 {isPasswordFocused && formData.password && unmetRequirements.length > 0 && (
//                                     <div className="absolute left-0 w-full mt-1 z-10">
//                                         <div className="bg-white bg-opacity-90 backdrop-blur-md border border-gray-200 rounded-lg shadow-lg p-2 lg:p-3 xl:p-4 2xl:p-5 transition-all duration-300">
//                                             <p className="text-xs lg:text-sm xl:text-base 2xl:text-lg text-gray-700 mb-1 lg:mb-2">Your password must contain:</p>
//                                             <ul className="space-y-1">
//                                                 {unmetRequirements.map((req) => (
//                                                     <li key={req.id} className="flex items-center text-xs lg:text-sm xl:text-base text-red-500">
//                                                         <span className="mr-2">✘</span>
//                                                         {req.text}
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     </div>
//                                 )}
//                                 {errors.password && <p className="text-red-500 text-xs lg:text-sm xl:text-base mt-1">{errors.password}</p>}
//                             </div>
//                             <div className="flex items-start mb-2 lg:mb-3 xl:mb-4 2xl:mb-5">
//                                 <input
//                                     type="checkbox"
//                                     id="terms-checkbox"
//                                     className="mt-1 mr-2 lg:mr-3 xl:mr-4 w-3 h-3 lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6"
//                                     checked={termsAccepted}
//                                     onChange={(e) => {
//                                         setTermsAccepted(e.target.checked);
//                                         if (e.target.checked) {
//                                             setErrors((prevErrors) => ({ ...prevErrors, terms: "" }));
//                                         }
//                                     }}
//                                     disabled={isLoading}
//                                 />
//                                 <label htmlFor="terms-checkbox" className="text-xs lg:text-sm xl:text-base 2xl:text-lg text-gray-600 leading-relaxed cursor-pointer">
//                                     By signing up, you agree to our{" "}
//                                     <a
//                                         href="/Terms"
//                                         target="_blank"
//                                         rel="noopener noreferrer"
//                                         className="text-blue-600 hover:underline"
//                                         onClick={(e) => e.stopPropagation()}
//                                     >
//                                         Terms of Service
//                                     </a>{" "}
//                                     and{" "}
//                                     <a
//                                         href="/privacy"
//                                         target="_blank"
//                                         rel="noopener noreferrer"
//                                         className="text-blue-600 hover:underline"
//                                         onClick={(e) => e.stopPropagation()}
//                                     >
//                                         Privacy Policy
//                                     </a>
//                                     .
//                                 </label>
//                             </div>
//                             {errors.terms && <p className="text-red-500 text-xs lg:text-sm xl:text-base mb-2">{errors.terms}</p>}
//                             {errors.apis && <p className="text-red-500 text-xs lg:text-sm xl:text-base mb-2">{errors.apis}</p>}
//                             <button
//                                 type="submit"
//                                 disabled={isLoading || !termsAccepted}
//                                 className="w-full h-8 lg:h-10 xl:h-12 2xl:h-14 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-medium text-xs lg:text-sm xl:text-base 2xl:text-lg transition-colors flex items-center justify-center"
//                             >
//                                 {isLoading ? (
//                                     <>
//                                         <svg
//                                             className="animate-spin -ml-1 mr-1 lg:mr-2 h-3 w-3 lg:h-4 lg:w-4 xl:h-5 xl:w-5 text-white"
//                                             xmlns="http://www.w3.org/2000/svg"
//                                             fill="none"
//                                             viewBox="0 0 24 24"
//                                         >
//                                             <circle
//                                                 className="opacity-25"
//                                                 cx="12"
//                                                 cy="12"
//                                                 r="10"
//                                                 stroke="currentColor"
//                                                 strokeWidth="4"
//                                             ></circle>
//                                             <path
//                                                 className="opacity-75"
//                                                 fill="currentColor"
//                                                 d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                                             ></path>
//                                         </svg>
//                                         Creating Account...
//                                     </>
//                                 ) : (
//                                     "Sign Up"
//                                 )}
//                             </button>
//                         </div>
//                     </form>
//                     <div className="flex items-center my-2 lg:my-3 xl:my-4 2xl:my-5">
//                         <div className="flex-1 border-t border-gray-200"></div>
//                         <span className="px-3 lg:px-4 xl:px-5 2xl:px-6 text-black font-bold text-xs lg:text-sm xl:text-base 2xl:text-lg">Or</span>
//                         <div className="flex-1 border-t border-gray-200"></div>
//                     </div>
//                     <div className="space-y-2 lg:space-y-3 xl:space-y-4 2xl:space-y-5">
//                         <button
//                             type="button"
//                             onClick={handleGoogleSignUp}
//                             disabled={isLoading}
//                             className="w-full h-8 lg:h-10 xl:h-12 2xl:h-14 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 lg:gap-3 xl:gap-4 2xl:gap-5 transition-colors"
//                         >
//                             <img src="/assets/Icons/Google.svg" alt="Google logo" className="w-3 h-3 lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" />
//                             <span className="text-gray-700 text-xs lg:text-sm xl:text-base 2xl:text-lg">Sign up with Google</span>
//                         </button>
//                         <button
//                             type="button"
//                             disabled={isLoading}
//                             className="w-full h-8 lg:h-10 xl:h-12 2xl:h-14 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 lg:gap-3 xl:gap-4 2xl:gap-5 transition-colors"
//                         >
//                             <img src="/assets/Icons/Apple.svg" alt="Apple logo" className="w-3 h-3 lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" />
//                             <span className="text-gray-700 text-xs lg:text-sm xl:text-base 2xl:text-lg">Sign up with Apple</span>
//                         </button>
//                         <button
//                             type="button"
//                             disabled={isLoading}
//                             className="w-full h-8 lg:h-10 xl:h-12 2xl:h-14 rounded-lg border border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 lg:gap-3 xl:gap-4 2xl:gap-5 transition-colors"
//                         >
//                             <img src="/assets/Icons/Facebook.svg" alt="Facebook logo" className="w-3 h-3 lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" />
//                             <span className="text-gray-700 text-xs lg:text-sm xl:text-base 2xl:text-lg">Sign up with Facebook</span>
//                         </button>
//                     </div>
//                     <div className="flex items-center justify-center text-xs lg:text-sm xl:text-base 2xl:text-lg pt-2 lg:pt-3 xl:pt-4 2xl:pt-5">
//                         <span className="text-gray-700">Already have an account?</span>
//                         <button onClick={handleSignIn} className="ml-1 lg:ml-2 text-blue-500 font-medium">
//                             Sign In
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default function SignupUserDetails() {
//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         password: "",
//     });
//     const [errors, setErrors] = useState({});
//     const [termsAccepted, setTermsAccepted] = useState(false);
//     const { isLoading, error: apiError } = useSelector((state) => state.auth);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const location = useLocation();

//     // Get username from navigation state
//     const usernameFromRedux = useSelector((state) => state.auth.username);
//     const username = usernameFromRedux || location.state?.username || "";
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

//     // Redirect to /signup if username is missing
//     if (!username) {
//         navigate("/signup");
//         return null;
//     }

//     const handleChange = useCallback(
//         (e) => {
//             const { name, value } = e.target;
//             setFormData((prevState) => ({
//                 ...prevState,
//                 [name]: value,
//             }));
//             if (errors[name] || errors.apis) {
//                 setErrors((prevErrors) => ({
//                     ...prevErrors,
//                     [name]: "",
//                     apis: "",
//                 }));
//             }
//         },
//         [errors]
//     );

//     const validateForm = () => {
//         const newErrors = {};

//         if (!formData.name.trim()) {
//             newErrors.name = "Name is required";
//         }

//         if (!formData.email.trim()) {
//             newErrors.email = "Email is required";
//         } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//             newErrors.email = "Please enter a valid email address";
//         }

//         if (!formData.password.trim()) {
//             newErrors.password = "Password is required";
//         } else if (formData.password.length < 8) {
//             newErrors.password = "Password must be at least 8 characters long";
//         } else if (!/[A-Z]/.test(formData.password) || !/[a-z]/.test(formData.password)) {
//             newErrors.password = "Password must contain both uppercase and lowercase letters";
//         } else if (!/[@$!%*?&]/.test(formData.password)) {
//             newErrors.password = "Password must contain at least one symbol";
//         } else if (!/\d/.test(formData.password)) {
//             newErrors.password = "Password must contain at least one number";
//         }

//         if (!termsAccepted) {
//             newErrors.terms = "You must accept the Terms of Service and Privacy Policy";
//         }

//         return newErrors;
//     };

//     const handleSubmit = useCallback(
//         async (e) => {
//             e.preventDefault();
//             setErrors({});
//             const formErrors = validateForm();
//             if (Object.keys(formErrors).length > 0) {
//                 setErrors(formErrors);
//                 return;
//             }

//             const userData = {
//                 full_name: formData.name,
//                 email: formData.email,
//                 password: formData.password,
//                 username: username,
//                 terms_accepted: termsAccepted,
//             };

//             try {
//                 dispatch({ type: "SET_LOADING", payload: true }); // Manual loading start

//                 const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
//                 let token;
//                 await new Promise((resolve) => {
//                     window.grecaptcha.ready(async () => {
//                         token = await window.grecaptcha.execute(siteKey, { action: "signup" });
//                         resolve();
//                     });
//                 });

//                 const captchaResult = await authAPI.verifyCaptcha(token);
//                 if (!captchaResult.success) {
//                     showToast({
//                         title: "Captcha Failed",
//                         description: captchaResult.message || "Please try again.",
//                         color: "danger",
//                     });
//                     dispatch({ type: "SET_LOADING", payload: false }); // Manual loading end
//                     return;
//                 }

//                 // Direct registration call with manual dispatch logic
//                 const response = await authAPI.register(userData);
//                 if (response.success) {
//                     dispatch(setUserDetails({ fullName: userData.full_name, email: userData.email }));
//                     if (userData.username) {
//                         dispatch(setUsername(userData.username));
//                     }
//                     showToast({
//                         title: "Success",
//                         description: "Registration successful! Verify Your Email",
//                         color: "success",
//                     });
//                     navigate("/signup/signupotpverification", {
//                         state: {
//                             email: userData.email,
//                             full_name: userData.full_name,
//                             user_id: response.user?.user_id,
//                         },
//                     });
//                 } else {
//                     showToast({
//                         title: "Error",
//                         description: response.message || "Registration failed.",
//                         color: "danger",
//                     });
//                     if (response.status === 409) {
//                         setErrors({ email: "Email already in use" });
//                     } else if (response.field === "email") {
//                         setErrors({ email: response.message });
//                     } else if (response.field === "password") {
//                         setErrors({ password: response.message });
//                     } else if (response.field === "terms_accepted" || response.message.toLowerCase().includes("terms")) {
//                         setErrors({ terms: "You must accept the Terms of Service and Privacy Policy" });
//                     } else {
//                         setErrors({ apis: response.message || "Registration failed" });
//                     }
//                 }
//             } catch (error) {
//                 showToast({
//                     title: "Error",
//                     description: error.message || "Something went wrong.",
//                     color: "danger",
//                 });
//                 setErrors({ apis: error.message || "Something went wrong" });
//             } finally {
//                 dispatch({ type: "SET_LOADING", payload: false }); // Manual loading end
//             }
//         },
//         [formData, username, termsAccepted, dispatch, navigate]
//     );

//     const handleGoogleSignUp = async () => {
//         try {
//             sessionStorage.setItem("postAuthRedirect", location.pathname);
//             sessionStorage.setItem("signupUsername", username);
//             authAPI.initiateGoogleSignUpAuth();
//         } catch (err) {
//             setErrors({ apis: err.message || "Google sign-up error occurred." });
//         }
//     };

//     useEffect(() => {
//         const handleGoogleCallback = async () => {
//             if (location.pathname === "/auth/google/callback") {
//                 const result = await authAPI.handleGoogleCallback();
//                 if (result.success && result.user) {
//                     dispatch(setLoginSuccess({ user: result.user }));
//                     const userResponse = await authAPI.getUserInfo();
//                     if (userResponse.success && userResponse.user) {
//                         dispatch(
//                             setUserData({
//                                 user_id: userResponse.user.user_id,
//                                 email: userResponse.user.email,
//                                 role: userResponse.user.role,
//                                 full_name: userResponse.user.full_name || "",
//                                 profile_url: userResponse.user.profile_url || "/assets/AboutUs/Women.png",
//                                 client_id: userResponse.user.client_id || null,
//                                 username: userResponse.user.username || sessionStorage.getItem("signupUsername") || "",
//                                 client_type: userResponse.user.client_type || "",
//                             })
//                         );
//                         dispatch(
//                             setUserDetails({
//                                 fullName: userResponse.user.full_name || "",
//                                 email: userResponse.user.email,
//                             })
//                         );
//                         navigate("/signup/SignupRoleForm", {
//                             state: { username: sessionStorage.getItem("signupUsername") },
//                         });
//                     } else {
//                         setErrors({ apis: userResponse.message || "Failed to fetch user info" });
//                         navigate("/signup");
//                     }
//                 } else {
//                     setErrors({ apis: result.message || "Google authentication failed" });
//                     navigate("/signup");
//                 }
//                 sessionStorage.removeItem("signupUsername");
//             }
//         };
//         handleGoogleCallback();
//     }, [location, navigate, dispatch]);

//     return (
//         <>
//             <MobileView
//                 formData={formData}
//                 handleChange={handleChange}
//                 handleSubmit={handleSubmit}
//                 handleGoogleSignUp={handleGoogleSignUp}
//                 errors={{ ...errors, api: apiError }}
//                 setErrors={setErrors}
//                 termsAccepted={termsAccepted}
//                 setTermsAccepted={setTermsAccepted}
//                 isLoading={isLoading}
//             />
//             <DesktopView
//                 formData={formData}
//                 handleChange={handleChange}
//                 handleSubmit={handleSubmit}
//                 handleGoogleSignUp={handleGoogleSignUp}
//                 errors={{ ...errors, api: apiError }}
//                 setErrors={setErrors}
//                 termsAccepted={termsAccepted}
//                 setTermsAccepted={setTermsAccepted}
//                 isLoading={isLoading}
//             />
//         </>
//     );
// }