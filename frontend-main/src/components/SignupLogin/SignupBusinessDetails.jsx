import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { submitAnswers, setLoginFailure } from '../../redux/actions/authActions';
import { authAPI } from '../../services/auth';
import showToast from '../../utils/toast';

export default function SignupBusinessDetails() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [showError, setShowError] = useState(false);
  const [errorAnimation, setErrorAnimation] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const clientType = location.state?.clientType || 'Business';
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
    const fetchBusinessQuestions = async () => {
      if (clientType !== 'Business') {
        setError('This page is only for Business type clients.');
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const response = await authAPI.getQuestions(clientType);
        
        if (response.success && response.questions && response.questions.length >= 3) {
          const businessQuestions = response.questions.slice(0, 3);
          setQuestions(businessQuestions);

          const initialAnswers = {};
          businessQuestions.forEach(q => {
            initialAnswers[q.question_id] = '';
          });
          setAnswers(initialAnswers);
          setError(null);
        } else {
          throw new Error('Could not load required business questions.');
        }
      } catch (err) {
        setError(err.message || 'An unexpected error occurred while fetching questions.');
        showToast({
          title: 'Error',
          description: err.message || 'Could not load questions.',
          color: 'error',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        dispatch(setLoginFailure(err.message));
      } finally {
        setLoading(false);
      }
    };

    fetchBusinessQuestions();
  }, [clientType, dispatch]);

  const handleChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    if (showError) {
      setShowError(false);
    }
  };

  const handleSubmit = async () => {
    const allFieldsFilled = questions.every(q => answers[q.question_id] && answers[q.question_id].trim() !== '');

    if (!allFieldsFilled) {
      setShowError(true);
      setErrorAnimation(true);
      setTimeout(() => setErrorAnimation(false), 500);
      showToast({
        title: 'Error',
        description: 'Please fill in all fields as they are mandatory.',
        color: 'error',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      return;
    }

    try {
        const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

        await new Promise((resolve) => {
            window.grecaptcha.ready(resolve);
        });

        const token = await window.grecaptcha.execute(siteKey, { action: "Auth_Flow_Business_Details" });

        const captchaResult = await authAPI.verifyCaptcha(token);

        if (!captchaResult.success) {
            toast.error(captchaResult.message || "Captcha verification failed. Please try again.");
            return;
        }
      const businessDetails = questions.map(question => ({
        question_id: question.question_id,
        chosen_options: [answers[question.question_id].trim()],
      }));

      const response = await dispatch(
        submitAnswers({
          client_type: clientType,
          answers: businessDetails,
        })
      );
      if (!response.success) throw new Error(response.message || 'Failed to submit answers');
      showToast({
        title: 'Success',
        description: 'Business details submitted successfully!',
        color: 'success',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });

      navigate('/signup/question-flow', {
        state: {
          clientType,
          fromBusinessDetails: true,
        },
      });
    } catch (err) {
      dispatch(setLoginFailure(err.message || 'Failed to process business details'));
      showToast({
        title: 'Error',
        description: err.message || 'An unexpected error occurred',
        color: 'error',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
    }
  };
  
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [answers, questions]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4">Loading Business Details Form...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-screen text-center text-red-600">
        <p>Error: {error}</p>
        <button onClick={() => navigate('/signup/roleform')} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-white px-4 md:px-6 py-4 md:py-6">

      <div className="w-full max-w-md mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">Business Details</h1>
        <p className="text-center text-gray-600 mb-8 text-sm">
          Please provide your business information.
        </p>

        {showError && (
          <div
            className={`mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700 text-sm ${
              errorAnimation ? 'animate-slide-down' : ''
            }`}
          >
             <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
             </svg>
            <span>All Fields are Required</span>
          </div>
        )}

        <div className="space-y-4">
          {questions.map((question) => (
            <div key={question.question_id}>
              <label htmlFor={question.question_id} className="block text-sm text-gray-700 mb-1">
                {question.question_text}
              </label>
              <input
                id={question.question_id}
                type="text"
                name={question.question_id}
                value={answers[question.question_id] || ''}
                onChange={(e) => handleChange(e.target.name, e.target.value)}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={`Enter ${question.question_text.toLowerCase()}`}
              />
            </div>
          ))}
        </div>
        <button
    onClick={handleSubmit}
    className="mt-8 w-full max-w-2xl mx-auto bg-blue-600 text-white py-3 rounded-md flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors disabled:opacity-50"
  >
    <span>Next</span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  </button>
      </div>
      <div className="mt-auto">
  
</div>

      
      
    </div>
  );
}