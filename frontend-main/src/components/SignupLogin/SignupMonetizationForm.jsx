

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MonetizationForm() {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const navigate = useNavigate();

  /* -------- helpers -------- */
  const toggleOption = (idx) =>
    setSelectedOptions((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );

  const next = () => navigate('/signup/SignupImageUpload');

  /* -------- dummy data -------- */
  const creatorOptions = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    title: 'Creator',
    description: 'to monetize my audience',
  }));

  /* -------- UI -------- */
  return (
    /* mobile: lock to viewport, desktop: normal flow */
    <div className="flex flex-col h-screen overflow-hidden md:h-auto md:overflow-visible max-w-md md:max-w-3xl mx-auto px-4 md:px-6 py-4 md:py-6">
      {/* -------- TOP BAR -------- */}
      <div className="hidden md:flex items-center justify-between">
        {/* progress bar (desktop only) */}
        <div className="w-full max-w-md mx-auto">
          <div className="flex items-center mb-8">
            <div className="h-1 bg-blue-500 w-1/2 rounded" />
            <div className="h-1 bg-gray-200 w-1/2 rounded" />
          </div>
        </div>
        <button onClick={next} className="text-gray-500 font-medium">
          Skip &gt;
        </button>
      </div>

      {/* -------- HEADING -------- */}
      <h1 className="text-2xl font-bold text-center mb-2">
        How you would like to make money&nbsp;?
      </h1>
      <p className="text-center text-gray-600 mb-4 md:mb-8 text-sm">
        This will help us personalize your experience
      </p>

      {/* -------- OPTIONS GRID -------- */}
      <div className="flex-1 grid grid-cols-2 gap-3 md:gap-4 overflow-y-auto md:overflow-visible">
        {creatorOptions.map((opt, idx) => (
          <label
            key={opt.id}
            htmlFor={`option-${idx}`}
            className={`relative flex items-start p-3 md:p-4 border rounded-md cursor-pointer
                        ${
                          selectedOptions.includes(idx)
                            ? 'border-blue-500'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
          >
            {/* real input (invisible) */}
            <input
              id={`option-${idx}`}
              type="checkbox"
              checked={selectedOptions.includes(idx)}
              onChange={() => toggleOption(idx)}
              className="sr-only"
            />

            {/* faux checkbox */}
            <span
              className={`w-5 h-5 mr-2 border rounded flex-shrink-0
                          ${
                            selectedOptions.includes(idx)
                              ? 'border-blue-500 flex items-center justify-center'
                              : 'border-gray-300'
                          }`}
            >
              {selectedOptions.includes(idx) && (
                <span className="w-3 h-3 bg-blue-500 block rounded-sm" />
              )}
            </span>

            {/* text */}
            <div className="leading-tight">
              <p className="font-medium text-sm">{opt.title}</p>
              <p className="text-xs text-gray-500">{opt.description}</p>
            </div>
          </label>
        ))}
      </div>

      {/* -------- SKIP (mobile only) -------- */}
      <button
        onClick={next}
        className="block md:hidden text-gray-500 font-medium mx-auto mt-2"
      >
        Skip&nbsp;»
      </button>

      {/* -------- NEXT BUTTON -------- */}
      <button
        onClick={next}
        className="mt-3 md:mt-8 bg-blue-500 hover:bg-blue-600 text-white w-full py-3 rounded
                   flex items-center justify-center"
      >
        <span className="mr-2">Next</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
