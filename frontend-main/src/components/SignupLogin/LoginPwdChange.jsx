import { useState, useEffect } from 'react';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import authService from '../../services/auth'; // Adjust path

export default function PasswordChangeForm() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordMismatch, setPasswordMismatch] = useState(false);
  const [showCriteria, setShowCriteria] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [validations, setValidations] = useState({
    hasEightChars: false,
    hasMixedCase: false,
    hasSymbol: false,
    hasNumber: false,
  });
  const [passwordStrength, setPasswordStrength] = useState("Weak Password");

  // Get params from URL
  const getParamsFromUrl = () => {
    const urlParams = new URLSearchParams(window.location.search);
    return {
      token: urlParams.get('token'),
      fullname: urlParams.get('fullname')
    };
  };

  const { fullname, token } = getParamsFromUrl();

  useEffect(() => {
    const hasEightChars = newPassword.length >= 8;
    const hasMixedCase = /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword);
    const hasSymbol = /[@#$%^&*(),.?":{}|<>]/.test(newPassword);
    const hasNumber = /\d/.test(newPassword);

    setValidations({ hasEightChars, hasMixedCase, hasSymbol, hasNumber });

    const validCount = [hasEightChars, hasMixedCase, hasSymbol, hasNumber].filter(Boolean).length;
    setPasswordStrength(validCount >= 3 ? "Strong Password" : "Weak Password");

    if (confirmPassword.length > 0) {
      setPasswordMismatch(newPassword !== confirmPassword);
    } else {
      setPasswordMismatch(false);
    }

    if (hasEightChars && hasMixedCase && hasSymbol && hasNumber) {
      setShowCriteria(false);
    }
  }, [newPassword, confirmPassword]);

  const redirectToLogin = () => {
    window.location.href = '/signin';
  };

  const handleResetPassword = async () => {
    if (newPassword === confirmPassword && validations.hasEightChars && validations.hasMixedCase && validations.hasSymbol && validations.hasNumber) {
      setIsLoading(true);
      setError('');
      setSuccess('');

      try {
        if (!token) {
          setError('Invalid reset token. Please request a new password reset link.');
          setIsLoading(false);
          return;
        }

        const resetData = {
          token,
          new_password: newPassword,
          confirm_password: confirmPassword
        };

        const response = await authService.resetPassword(resetData);

        if (response.success) {
          setSuccess('Password changed successfully! Redirecting to login...');
          setTimeout(() => redirectToLogin(), 2000);
        } else {
          setError(response.message || 'Failed to reset password. Please try again.');
        }
      } catch (error) {
        console.error('Password reset error:', error);
        setError(error.message || 'An error occurred while resetting password. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const isPasswordValid = validations.hasEightChars && validations.hasMixedCase && validations.hasSymbol && validations.hasNumber;

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 space-y-6">
        
        {/* Logo */}
        <div className="flex justify-center">
          <img className="h-10" src="/assets/Logos/logo.svg" alt="Logo" />
        </div>

        {/* Greeting (two-line, fallback if no fullname) */}
        <h1 className="text-xl font-semibold leading-snug text-center text-black">
          Hi {fullname || "socialaddress user"} <br />
          Let's secure your account
        </h1>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-sm text-green-600">{success}</p>
          </div>
        )}

        {/* New Password Field */}
        <div className="space-y-1">
          <label className={`block text-xs ${
            newPassword.length > 0 && isPasswordValid 
              ? "text-green-500" 
              : newPassword.length > 0 
                ? "text-red-500" 
                : "text-gray-500"
          }`}>
            New Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              onFocus={() => setShowCriteria(true)}
              disabled={isLoading}
              className={`w-full h-10 rounded-lg px-4 text-sm outline-none ${
                newPassword.length > 0 
                  ? isPasswordValid
                    ? "bg-green-50 border border-green-500" 
                    : "bg-red-50 border border-red-500"
                  : "bg-gray-100"
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {newPassword.length > 0 && (
            <p className={`text-xs ${
              isPasswordValid ? "text-green-500" : "text-red-500"
            }`}>
              {passwordStrength}
            </p>
          )}
        </div>

        {/* Password Criteria */}
        {showCriteria && !isPasswordValid && (
          <div className="bg-gray-50 border p-3 rounded-md space-y-1 text-xs">
            <p className="font-semibold">Your password must contain:</p>
            {[
              ['At least 8 characters', validations.hasEightChars],
              ['At least one uppercase and lowercase character', validations.hasMixedCase],
              ['At least one symbol (@, $, !, %, *, ?, &)', validations.hasSymbol],
              ['At least one number', validations.hasNumber]
            ].map(([text, valid], idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <span className={valid ? "text-green-500" : "text-red-500"}>{valid ? '✓' : '✕'}</span>
                <span className={valid ? "text-green-500" : "text-red-500"}>{text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Confirm Password Field */}
        <div className="space-y-1">
          <label className={`block text-xs ${
            confirmPassword.length > 0
              ? passwordMismatch 
                ? "text-red-500" 
                : "text-green-500" 
              : "text-gray-500"
          }`}>
            Re-Enter Your Password
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-Enter Your Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isLoading}
              className={`w-full h-10 rounded-lg px-4 text-sm outline-none ${
                confirmPassword.length > 0
                  ? passwordMismatch
                    ? "bg-red-50 border border-red-500" 
                    : "bg-green-50 border border-green-500"
                  : "bg-gray-100"
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              disabled={isLoading}
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {confirmPassword.length > 0 && passwordMismatch && (
            <p className="text-xs text-red-500 mt-1">Password does not match</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleResetPassword}
            disabled={!isPasswordValid || passwordMismatch || confirmPassword.length === 0 || isLoading}
            className={`w-full h-10 rounded-lg text-white font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
              isPasswordValid && !passwordMismatch && confirmPassword.length > 0 && !isLoading
                ? "hover:opacity-90"
                : "cursor-not-allowed opacity-70"
            }`}
            style={{ backgroundColor: "#605BFF" }}
          >
            {isLoading && <Loader2 size={16} className="animate-spin" />}
            {isLoading ? 'Resetting Password...' : 'Reset Password'}
          </button>
        </div>

        {/* Back to Login Link */}
        <div className="text-center">
          <button
            type="button"
            onClick={redirectToLogin}
            className="text-sm underline"
            style={{ color: "#605BFF" }}
            disabled={isLoading}
          >
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
