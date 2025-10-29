import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/auth'; // Update this path to your auth.js file
import EmailSentConfirmation from './EmailSentConfirmation';
import AnimationBackground from './AnimationBackground'


export default function LoginForgotPwd() {
  const [email, setEmail] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const validateEmail = (email) => {
    // Basic email validation - checks for @ and at least one dot after @
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    
    // Clear any previous error messages
    setErrorMessage('');
    
    // Only validate if there's some input (to avoid showing error when field is empty)
    if (newEmail.trim() !== '') {
      setIsEmailValid(validateEmail(newEmail));
    } else {
      setIsEmailValid(true);
    }
  };

  const handleResetPassword = async () => {
    // Clear previous errors
    setErrorMessage('');
    
    // Validate email first
    if (!email.trim()) {
      setIsEmailValid(false);
      setErrorMessage('Please enter your email address');
      return;
    }
    
    if (!validateEmail(email)) {
      setIsEmailValid(false);
      setErrorMessage('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    
    try {
      // Call the forgot password API
      const response = await authService.forgotPassword(email);
      
      if (response.success) {
        // Navigate to EmailSentConfirmation component with email as state
        navigate('/EmailSentConfirmation', { 
          state: { 
            email,
            message: response.message || 'Reset link sent to your email'
          } 
        });
      } else {
        setErrorMessage(response.message || 'Failed to send reset link');
      }
    } catch (error) {
      console.error('Error sending reset link:', error);
      
      // Handle different types of errors
      if (error.message.includes('User not found')) {
        setErrorMessage('No account found with this email address');
      } else if (error.message.includes('Please enter your email')) {
        setErrorMessage('Please enter your email address');
      } else {
        setErrorMessage(error.message || 'Failed to send reset link. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/signin');
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white">
      <div className="flex flex-col md:flex-row w-full md:gap-[80px] p-5 md:p-[35px] md:pl-[40px] md:pr-[40px]">
        {/* Left Section */}
        <div className="w-full md:w-1/2 flex flex-col md:px-8 py-[20px]">
          <div className="mb-[5px]">
            <img className="h-[40px]" src="/assets/Logos/logo.svg" alt="Logo" />
          </div>
          <div className="mb-4 md:mb-8 mt-4 md:mt-[40px]">
            <h1 className="text-xl md:text-[30px] font-[600] leading-tight md:leading-[35px] mt-4 md:mt-[30px] mb-2">Forgot password ?</h1>
            <p className="text-sm md:text-[20px] font-[400] leading-normal md:leading-[40px] text-[#52525B] pt-1 md:pt-[5px]">
              All good. Enter your account's email address and we will send you a link to reset your password.
            </p>
          </div>
          <div className="mt-6 md:mt-[70px]">
            <div className="mb-5">
              <label 
                className={`block mb-2 font-[400] text-[12px] leading-[16px] ${!isEmailValid || errorMessage ? 'text-[#F31260]' : 'text-[#52525B]'}`}
              >
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter email address"
                disabled={isLoading}
                className={`w-full h-12 rounded-[12px] px-4 py-3 font-[400] text-[16px] leading-[24px] outline-none transition-colors ${
                  isEmailValid && !errorMessage
                    ? 'bg-[#F4F4F5] text-[#71717A]' 
                    : 'bg-[rgba(253,208,223,1)] text-[#71717A]'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              />
              {(!isEmailValid || errorMessage) && (
                <p className="text-[rgba(243,18,96,1)] text-[12px] mt-1">
                  {errorMessage || 'Invalid Email address'}
                </p>
              )}
            </div>
            <button
              onClick={handleResetPassword}
              disabled={isLoading}
              className={`w-full h-12 rounded-[14px] text-white font-medium mt-[10px] mb-[10px] pl-[24px] pr-[24px] transition-all ${
                isLoading 
                  ? 'bg-[#605BFF]/50 cursor-not-allowed' 
                  : 'bg-[#605BFF] hover:bg-[#605BFF]/90'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Sending...
                </div>
              ) : (
                'Send Reset Link'
              )}
            </button>
            <div className="flex items-center justify-center mt-4">
              <a
                onClick={handleBackToLogin}
                className="font-[400] text-[12px] leading-[16px] text-[#605BFF] cursor-pointer hover:underline"
              >
                Back to sign in
              </a>
            </div>
          </div>
        </div>
        {/* Right Section - Image Placeholder */}
        <div className="hidden md:block md:w-1/2 bg-gray-200 rounded-lg my-0 md:my-8">
          {/* This section will only show on medium screens and above */}
          <img src="/assets/Forgot password.svg" alt="" />
        </div>
      </div>
    </div>
  );
}