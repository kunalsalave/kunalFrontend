import { useState, useEffect } from "react";

export default function SingleCorrectQuestion({
  question,
  onNext,
  onSkip,
  onAnswer,
  currentStep,
  totalSteps,
  isSubmitting,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [otherText, setOtherText] = useState("");
  const [showOtherInput, setShowOtherInput] = useState(false);

  // Reset whenever question changes
  useEffect(() => {
    setSelectedOption("");
    setOtherText("");
    setShowOtherInput(false);
  }, [question]);
  const handleChange = (value) => {
    if (value === 'Other') {
      setShowOtherInput(true);
      setSelectedOption(value);
    } else {
      setShowOtherInput(false);
      setOtherText('');
      setSelectedOption(value);
    }
  };
  const handleSubmit = () => {
    if (!selectedOption) return;

    const answer =
      showOtherInput && otherText.trim()
        ? otherText.trim()
        : selectedOption;

    onAnswer({
      question_id: question.question_id,
      chosen_options: [answer],
    });

    onNext();
  };

  return (
    <div className="flex flex-col min-h-screen bg-white px-4 py-6">
      <div className="w-full max-w-2xl mx-auto flex flex-col flex-grow">
        {/* Progress + Skip */}
        <div className="flex items-center justify-between mb-6">
          <div className="h-1 bg-gray-200 rounded-full flex-grow mr-4">
            <div
              className="h-1 bg-blue-600 rounded-full transition-all"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
          <button
            onClick={onSkip}
            disabled={isSubmitting}
            className="flex items-center justify-center text-sm font-medium text-gray-700 
                       w-[61px] h-[28px] gap-1 rounded-xl px-2 bg-[#F4F4F5] 
                       disabled:opacity-50"
          >
            <span className="hidden sm:inline">Skip</span>
            <span className="sm:hidden">&raquo;&raquo;</span>
          </button>
        </div>

        {/* Question */}
        <h1 className="text-2xl font-bold text-center mb-2">
          {question.question_text}
        </h1>
        <p className="text-gray-600 text-center mb-6 text-sm">
          This will help us personalize your experience
        </p>

        {/* Dropdown */}
        <select
          value={selectedOption}
          onChange={(e) => handleChange(e.target.value)}
          disabled={isSubmitting}
          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Select an option</option>
          {question.options.map((option, idx) => (
            <option key={idx} value={option}>
              {option}
            </option>
          ))}
        </select>

        {/* Other input */}
        {showOtherInput && question.options.includes('Other') && (
          <div className="mt-4">
            <label className="block text-sm text-gray-700 mb-1">
              Please specify
            </label>
            <input
              type="text"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-md 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={otherText}
              onChange={(e) => setOtherText(e.target.value)}
              placeholder="Enter your answer"
              disabled={isSubmitting}
            />
          </div>
        )}

        {/* Button aligned with content */}
        <button
          onClick={handleSubmit}
          disabled={!selectedOption || isSubmitting}
          className={`w-full mt-6
                      flex items-center justify-center gap-2 
                      rounded-md py-3 
                      text-white transition-colors
                      ${
                        !selectedOption || isSubmitting
                          ? "bg-blue-400 cursor-not-allowed opacity-70"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
        >
          <span>Next</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
