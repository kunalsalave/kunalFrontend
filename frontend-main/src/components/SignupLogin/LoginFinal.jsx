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
    <div className="flex flex-col items-center justify-center min-h-screen bg-white relative">
      <div className="w-full max-w-md p-6">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center">
            <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
              S
            </div>
            <div className="ml-2 text-gray-700 text-lg font-medium">social<span className="text-orange-500">address</span></div>
          </div>
        </div>

        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Password changed</h1>
          <p className="text-gray-500 mt-1">Your password has been changed successfully</p>
        </div>

        <div className="mt-8">
          <button
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Go back to Login
          </button>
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