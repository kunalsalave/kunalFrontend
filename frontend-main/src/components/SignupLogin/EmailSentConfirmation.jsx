import { useLocation, useNavigate } from 'react-router-dom';
import AnimationBackground from './AnimationBackground'
export default function EmailSentConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get the email from location state or use a fallback
  const email = location.state?.email || '';
  
  const handleBackToLogin = () => {
    navigate('/signin');
  };

  
  return (
    <div className="flex h-screen w-screen bg-white p-4">
      <div className="w-full flex flex-col md:flex-row gap-4 md:gap-8">
        {/* Left Section */}
        <div className="w-full md:w-1/2 flex flex-col p-4 md:p-8">
          {/* Logo */}
          <div className="mb-5">
            <div className="text-2xl font-medium flex items-center">
              <img
                src="/assets/Logos/logo.svg"
                alt="SocialAddress Logo"
                className="h-12"
              />
            </div>
          </div>
          
          {/* Email illustration and content */}
          <div className="mt-8 mb-6">
            {/* Green background with email image */}
            <div className="w-full max-w-md mb-8">
              <img
                src="/assets/EmailsentConfirm.svg"
                alt="Email Confirmation"
                className="w-full rounded-lg"
              />
            </div>
            
            <h1 className="text-3xl font-bold mb-3">Check your email</h1>
            <p className="text-gray-600">
              We just sent you an email with password reset instructions for your account;
              <br />
              <span className="font-bold text-black">{email}</span>
            </p>
            <br></br>
            <br></br>
             <button
              onClick={handleBackToLogin}
              className="text-sm text-indigo-600 hover:underline"
            >
              Back to Sign In
            </button>
  
          </div>
          </div>
          
  
        
        {/* Right Section - With rounded corners and proper sizing */}
        <div className="hidden md:block w-1/2 bg-gray-200 rounded-[20px] relative">
          {/* <img
            src="/assets/Signup/YourImage.svg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover rounded-[20px]"
          /> */}
          <AnimationBackground/>
        </div>
      </div>
    </div>
  );
}