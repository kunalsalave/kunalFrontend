// import { useState, useEffect } from "react";
// import { CheckCircle } from "lucide-react";

// export default function PasswordChangedSuccess() {
//   const [showToast, setShowToast] = useState(true);

//   useEffect(() => {
//     // Auto-hide toast after 5 seconds
//     const timer = setTimeout(() => {
//       setShowToast(false);
//     }, 5000);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="flex flex-col items-center w-full max-w-md mx-auto pt-6">
//       <div className="relative mb-[100px]">
        

// <div className="mb-4">
//                         <img className="h-8" src="../src/assets/Logos/logo.svg" alt="Logo" />
//                     </div>

//         <div className="text-center mt-[150px] mb-6">
//           <h1 className="text-2xl font-semibold text-gray-800">Password changed</h1>
//           <p className="text-gray-500 mt-1">Your password has been changed successfully</p>
//         </div>

//         <div className="mt-8">
//           <button
//             className="w-full h-12 rounded-[14px] bg-[#605BFF] text-white font-medium mt-[10px] mb-[10px] pl-[24px] pr-[24px] hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
//           >
//             Go back to Login
//           </button>
//         </div>
//       </div>

//       {/* Toast Notification */}
//       {showToast && (
//         <div className="fixed bottom-4 right-4 flex items-center space-x-2 bg-green-50 border border-green-200 px-4 py-2 rounded-md shadow-sm animate-fade-in">
//           <CheckCircle size={18} className="text-green-500" />
//           <span className="text-sm text-green-700">Password Changed Successfully</span>
//         </div>
//       )}
//     </div>
//   );
// }




// import { useState, useEffect } from "react";
// import { CheckCircle } from "lucide-react";

// export default function PasswordChangedSuccess() {
//   const [showToast, setShowToast] = useState(true);
  
//   useEffect(() => {
//     // Auto-hide toast after 5 seconds
//     const timer = setTimeout(() => {
//       setShowToast(false);
//     }, 5000);
//     return () => clearTimeout(timer);
//   }, []);
  
//   return (
//     <div className="flex flex-col items-center justify-between w-full max-w-md mx-auto h-screen px-4 py-6">
//       {/* Top section with logo and content */}
//       <div className="w-full flex flex-col items-center">
//         <div className="mb-4">
//           <img className="h-8" src="../src/assets/Logos/logo.svg" alt="Logo" />
//         </div>
        
//         <div className="text-center mt-16 md:mt-[150px]">
//           <h1 className="text-xl md:text-2xl font-semibold text-gray-800">Password changed</h1>
//           <p className="text-sm md:text-base text-gray-500 mt-1">Your password has been changed successfully</p>
//         </div>
//       </div>
      
//       {/* Button - positioned at bottom on mobile */}
//       <div className="w-full mt-auto">
//         <button
//           className="w-full h-12 rounded-[14px] bg-[#605BFF] text-white font-medium hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
//         >
//           Go back to Login
//         </button>
//       </div>
      
//       {/* Toast Notification */}
//       {showToast && (
//         <div className="fixed bottom-4 right-4 flex items-center space-x-2 bg-green-50 border border-green-200 px-4 py-2 rounded-md shadow-sm animate-fade-in">
//           <CheckCircle size={18} className="text-green-500" />
//           <span className="text-sm text-green-700">Password Changed Successfully</span>
//         </div>
//       )}
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";

export default function PasswordChangedSuccess() {
  const [showToast, setShowToast] = useState(true);
  
  useEffect(() => {
    // Auto-hide toast after 5 seconds
    const timer = setTimeout(() => {
      setShowToast(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto pt-6 px-4 md:px-0 h-screen md:h-auto">
      {/* This is the container that preserves desktop layout but adjusts for mobile */}
      <div className="relative w-full flex flex-col items-center md:mb-[100px]">
        <div className="mb-4">
          <img className="h-8" src="/assets/Logos/logo.svg" alt="Logo" />
        </div>
        
        {/* Content section */}
        <div className="text-center mt-16 md:mt-[150px] mb-6">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800">Password changed</h1>
          <p className="text-sm md:text-base text-gray-500 mt-1">Your password has been changed successfully</p>
        </div>
        
        {/* Button - stays in normal flow on desktop, moves to bottom on mobile */}
        <div className="w-full mt-auto md:mt-8 fixed bottom-6 left-0 right-0 px-4 md:px-0 md:static">
          <div className="max-w-md mx-auto">
            <button
              className="w-full h-12 rounded-[14px] bg-[#605BFF] text-white font-medium hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              Go back to Login
            </button>
          </div>
        </div>
      </div>
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 flex items-center space-x-2 bg-green-50 border border-green-200 px-4 py-2 rounded-md shadow-sm animate-fade-in">
          <CheckCircle size={18} className="text-green-500" />
          <span className="text-sm text-green-700">Password Changed Successfully</span>
        </div>
      )}
    </div>
  );
}