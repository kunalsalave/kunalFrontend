import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authAPI, authUtils } from "../../services/auth";
import {
  updateUserRole,
  setLoginFailure,
  setIsFromRoleForm,
} from "../../redux/actions/authActions";
import showToast from "../../utils/showToast";
import AnimationBackground from './AnimationBackground.jsx'

export default function SignupRoleForm() {
  const [selectedOption, setSelectedOption] = useState("");
  const [showError, setShowError] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { username } = useSelector((state) => state.auth);

  // Load reCAPTCHA script
  useEffect(() => {
    const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
    if (!siteKey) return;

    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    document.body.appendChild(script);

    return () => document.body.removeChild(script);
  }, []);

  // Check username/session
  useEffect(() => {
    let timer;
    const checkSession = async () => {
      try {
        const loggedIn = await authUtils.isLoggedIn();
        if (!loggedIn) {
          showToast({
            title: "Not Signed In",
            description: "Please sign in to continue. Redirecting...",
            color: "danger",
          });
          timer = setTimeout(() => navigate("/signin"), 3000);
        } else if (!username) {
          showToast({
            title: "Username Missing",
            description: "Redirecting to claim username...",
            color: "danger",
          });
          timer = setTimeout(() => navigate("/claim-username"), 3000);
        }
      } catch (error) {
        dispatch(setLoginFailure(error.message));
        navigate("/signin");
      }
    };
    checkSession();

    return () => timer && clearTimeout(timer);
  }, [navigate, username, dispatch]);

  const goNext = async () => {
    if (!selectedOption) {
      setShowError(true);
      showToast({
        title: "Missing Selection",
        description: "Please select an option to continue",
        color: "danger",
      });
      return;
    }

    try {
      const roleUpdateResponse = await dispatch(
        updateUserRole({ client_type: selectedOption })
      );

      if (!roleUpdateResponse.success) {
        throw new Error("Failed to update role");
      }

      dispatch(setIsFromRoleForm(true));

      navigate(
        selectedOption === "Business"
          ? "/signup/signupbusinessdetails"
          : "/signup/question-flow",
        { state: { clientType: selectedOption, fromRoleForm: true } }
      );
    } catch (err) {
      showToast({
        title: "Error",
        description: err.message,
        color: "danger",
      });
    }
  };

  const OptionCard = ({ id, title, subtitle, img }) => (
    <div
      onClick={() => setSelectedOption(id)}
      className={`w-full max-w-[588px] h-[112px] border rounded-[12px] flex items-center px-4 cursor-pointer transition-all ${
        selectedOption === id
          ? "border-[#605BFF] bg-blue-50 shadow-sm"
          : "border-gray-200 hover:border-gray-300"
      }`}
    >
      <div className="mr-4">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            selectedOption === id ? "border-[#605BFF] bg-[#605BFF]" : "border-gray-300"
          }`}
        >
          {selectedOption === id && (
            <div className="w-2 h-2 bg-white rounded-full" />
          )}
        </div>
      </div>
      <div className="flex items-center">
        <img src={img} alt={title} className="w-14 h-14 mr-3" />
        <div>
          <h3 className="font-medium text-gray-900">{title}</h3>
          <p className="text-gray-600 text-sm">{subtitle}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-screen bg-white">
      
      <div className="flex flex-col w-full lg:w-1/2 items-center justify-center px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-[28px] lg:text-[36px] font-semibold mb-2">
            What will you use SocialAddress for?
          </h1>
          <p className="text-[16px] lg:text-[20px] text-[#52525B]">
            This will help us personalize your experience
          </p>
        </div>

        {/* Options */}
        <div className="w-full max-w-[588px] flex flex-col gap-[24px]">
          <OptionCard
            id="Creator"
            title="Creator"
            subtitle="to monetize my audience"
            img="/assets/Signup/image 1.svg"
          />
          <OptionCard
            id="Business"
            title="Business"
            subtitle="for lead generation"
            img="/assets/Signup/image 2.svg"
          />
          <OptionCard
            id="personal"
            title="Personal"
            subtitle="For sharing social presence"
            img="/assets/Signup/image 3.svg"
          />
        </div>

        {/* ✅ Bigger Next Button */}
        <button
          onClick={goNext}
          disabled={!selectedOption}
          className={`mt-10 w-full max-w-[588px] h-[60px] flex items-center justify-center gap-[8px] rounded-[14px] px-[24px] font-medium text-white text-lg transition-all ${
            selectedOption
              ? "bg-[#605BFF] hover:bg-[#4e47e5] shadow-md"
              : "bg-[#605BFF] opacity-50 cursor-not-allowed"
          }`}
        >
          Next →
        </button>
      </div>
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gray-50">
        {/* <img
          src="/assets/Signup/placeholder-illustration.svg"
          alt="Signup Illustration"
          className="max-w-md"
        /> */}
        <AnimationBackground/>
      </div>
    </div>
  );
}
