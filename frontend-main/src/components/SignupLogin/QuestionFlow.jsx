import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { authAPI, authUtils } from '../../services/auth';
import { submitAnswers, clearAnswers, setLoginFailure } from '../../redux/actions/authActions';
import SingleCorrectQuestion from './SingleCorrectQuestion';
import MultiCorrectQuestion from './MultiCorrectQuestion';
import showToast from '../../utils/toast';

export default function QuestionFlow() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  
  const { clientType: clientTypeFromRedux, isLoading } = useSelector((state) => state.auth);
  const clientTypeFromLocation = location.state?.clientType;

  const clientType = clientTypeFromLocation || clientTypeFromRedux;

  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    if (!clientType) {
      showToast({
        title: 'Error',
        description: 'Client type is missing. Please start the process from role selection.',
        color: 'error',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      setTimeout(() => {
        navigate('/signup/roleform'); 
      }, 2000);
      return;
    }

    const fetchQuestions = async () => {
      try {
        const response = await authAPI.getQuestions(clientType);
        if (response.success && response.questions && response.questions.length > 0) {
          setQuestions(response.questions);
          const startIndex = clientType === 'Business' ? 3 : 0;
          if (response.questions.length <= startIndex) {
            handleComplete();
            return;
          }
          setCurrentQuestionIndex(startIndex);
          setCurrentQuestion(response.questions[startIndex]);
        } else {
          showToast({
            title: 'Success',
            description: 'No specific questions for this role. Proceeding to the next step.',
            color: 'success',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
          handleComplete();
        }
      } catch (error) {
        handleAuthError(error);
      }
    };

    fetchQuestions();
  }, [clientType, navigate]);

  const handleAuthError = (error) => {
    if (error.message?.includes('You need to sign in') || error.response?.status === 401) {
      showToast({
        title: 'Error',
        description: 'Session expired. Redirecting to sign-in...',
        color: 'error',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
      setTimeout(() => navigate('/signin'), 3000);
    } else {
      const errorMessage = 'Failed to load questions: ' + (error.message || 'Unknown error');
      dispatch(setLoginFailure(errorMessage));
      setError(errorMessage);
    }
  };

  const handleAnswer = async (answer) => {
    if (answer?.question_id && Array.isArray(answer.chosen_options) && answer.chosen_options.length > 0) {
      setIsSubmitting(true);
      try {
        const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

        await new Promise((resolve) => {
            window.grecaptcha.ready(resolve);
        });

        const token = await window.grecaptcha.execute(siteKey, { action: "Question_Flow" });

        const captchaResult = await authAPI.verifyCaptcha(token);

        if (!captchaResult.success) {
            toast.error(captchaResult.message || "Captcha verification failed. Please try again.");
            return;
        }
        if (!clientType) throw new Error('Client type is missing');
        const userInfo = await authUtils.getUserInfo();
        if (!userInfo || !userInfo.user_id) throw new Error('You need to sign in to access this resource');

        const validAnswer = {
          ...answer,
          chosen_options: answer.chosen_options.filter((opt) => typeof opt === 'string' && opt.trim() !== '')
        };

        if (validAnswer.chosen_options.length === 0) {
          throw new Error('Invalid answer format.');
        }

        const response = await dispatch(
          submitAnswers({
            client_type: clientType,
            answers: [validAnswer],
          })
        );
        if (!response.success) throw new Error(response.message || 'Failed to submit answer');
        // showToast({
        //   title: 'Success',
        //   description: 'Answer submitted successfully!',
        //   color: 'success',
        //   shouldShowTimeoutProgress: true,
        //   timeout: 3000,
        // });
      } catch (error) {
        const errorMessage = error.message || 'An unexpected error occurred';
        if (errorMessage.includes('You need to sign in') || error.response?.status === 401) {
          showToast({
            title: 'Error',
            description: 'Session expired. Redirecting to sign-in...',
            color: 'error',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
          setTimeout(() => navigate('/signin'), 3000);
        } else {
          dispatch(setLoginFailure(`Submission failed: ${errorMessage}`));
          setError(`Submission failed: ${errorMessage}`);
          showToast({
            title: 'Error',
            description: `Error: ${errorMessage}. Please try again.`,
            color: 'error',
            shouldShowTimeoutProgress: true,
            timeout: 3000,
          });
        }
      } finally {
        setIsSubmitting(false);
      }
    } else {
      showToast({
        title: 'Error',
        description: 'Invalid answer format.',
        color: 'error',
        shouldShowTimeoutProgress: true,
        timeout: 3000,
      });
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      setCurrentQuestion(questions[nextIndex]);
    } else {
      handleComplete();
    }
  };

  const handleSkip = () => {
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      setCurrentQuestion(questions[nextIndex]);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    showToast({
      title: 'Success',
      description: 'Profile setup completed! Please complete your profile.',
      color: 'success',
      shouldShowTimeoutProgress: true,
      timeout: 3000,
    });
    
    dispatch(clearAnswers());
    
    setTimeout(() => {
      navigate('/signup/signupimageupload', {
        state: {
          fromQuestionFlow: true,
          clientType,
          submissionComplete: true,
        },
      });
    }, 1000);
  };

  useEffect(() => {
    const checkSession = async () => {
      const loggedIn = await authUtils.isLoggedIn();
      if (!loggedIn) {
        showToast({
          title: 'Error',
          description: 'Session expired. Redirecting to sign-in...',
          color: 'error',
          shouldShowTimeoutProgress: true,
          timeout: 3000,
        });
        setTimeout(() => navigate('/signin'), 3000);
      }
    };
    checkSession();
  }, [navigate]);

  const retrySubmission = () => {
    setError(null);
    handleComplete();
  };

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-screen text-center">
        <div className="text-red-600 mb-4 max-w-md">{error}</div>
        <div className="space-x-3">
          <button onClick={retrySubmission} disabled={isSubmitting} className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50">
            {isSubmitting ? 'Retrying...' : 'Retry Submission'}
          </button>
          <button onClick={() => navigate('/signup')} className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
            Back to Signup
          </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4">Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
      

      <div className="max-w-4xl mx-auto px-4 py-8">
        {currentQuestion.answer_type === 'Single' ? (
          <SingleCorrectQuestion question={currentQuestion} onNext={handleNext} onSkip={handleSkip} onAnswer={handleAnswer} currentStep={currentQuestionIndex + 1} totalSteps={questions.length} isSubmitting={isSubmitting} />
        ) : (
          <MultiCorrectQuestion question={currentQuestion} onNext={handleNext} onSkip={handleSkip} onAnswer={handleAnswer} currentStep={currentQuestionIndex + 1} totalSteps={questions.length} isSubmitting={isSubmitting} />
        )}
      </div>
  );
}