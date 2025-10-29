
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function SignupContentCreationForm() {
  const [formState, setFormState] = useState({
    domain: '',
    platform: '',
    businessSize: ''
  });

  const handleChange = (field, value) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };
  const navigate=useNavigate();
  const handleClick=()=>{
    navigate('/signup/signupmonetizationform')
  }
  

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
      <div className="w-full max-w-xl">
        {/* Progress bar and Skip button */}
        <div className="flex items-center justify-between mb-8">
          <div className="h-1 bg-gray-200 rounded-full flex-grow">
            <div className="h-1 bg-blue-500 rounded-full w-1/3"></div>
          </div>
          <button onClick={handleClick} className="ml-4 text-gray-500 text-sm font-medium">Skip</button>
        </div>
        
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-2">What type of Content do you Create?</h1>
        <p className="text-gray-600 text-center mb-8">This will help up personalize your experience</p>
        
        {/* Form Fields */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Type of Content</label>
            <div className="relative">
              <select 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg appearance-none"
                value={formState.domain}
                onChange={(e) => handleChange('domain', e.target.value)}
              >
                <option value="">Select the domain of business</option>
                <option value="tech">Technology</option>
                <option value="health">Health & Wellness</option>
                <option value="finance">Finance</option>
                <option value="education">Education</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-gray-700 mb-1">Select the platform</label>
            <div className="relative">
              <select 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg appearance-none"
                value={formState.platform}
                onChange={(e) => handleChange('platform', e.target.value)}
              >
                <option value="">Select the platform</option>
                <option value="instagram">Instagram</option>
                <option value="youtube">YouTube</option>
                <option value="linkedin">LinkedIn</option>
                <option value="tiktok">TikTok</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-gray-700 mb-1">Select the size of business</label>
            <div className="relative">
              <select 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg appearance-none"
                value={formState.businessSize}
                onChange={(e) => handleChange('businessSize', e.target.value)}
              >
                <option value="">Select the size of business</option>
                <option value="small">Small (1-10 employees)</option>
                <option value="medium">Medium (11-50 employees)</option>
                <option value="large">Large (51-200 employees)</option>
                <option value="enterprise">Enterprise (201+ employees)</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
          
          {/* Next Button */}
          <button onClick={handleClick} className="w-full bg-blue-500 text-white p-3 rounded-lg font-medium flex items-center justify-center space-x-2 mt-4">
            <span>Next</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}


//skip button at top right