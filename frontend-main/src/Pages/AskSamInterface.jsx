import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

// const AskSamInterface = ({ isVisiblePhase= false }) => {

const AskSamInterface = ({ isVisiblePhase = true }) => {
  // console.log(isVisiblePhase);
  const [currentStep, setCurrentStep] = useState(-1);
  const [showCheckmark, setShowCheckmark] = useState(false);
  const timersRef = useRef([]);
 console.log(isVisiblePhase)
  const tasks = [
    "Analyzing the current layout",
    "Set Album Banner",
    "Check Streams Analytics",
    "Create 'Fan Favorite'",
    "Add Tracks"
  ];

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    // Always clear any previous timers when prop flips
    clearTimers();

    if (!isVisiblePhase) {
      // Reset everything when not active
      setCurrentStep(-1);
      setShowCheckmark(false);
      return;
    }

    // Start fresh when active turns true
    setCurrentStep(-1);
    setShowCheckmark(false);

    // Per-step timings (fits inside your 8s visible window)
    const STEP_MS = 1200;        // time between steps
    const CHECK_FLASH_MS = 200;  // checkmark lead-in before text

    tasks.forEach((_, i) => {
      // Show the checkmark for the step
      const t1 = setTimeout(() => {
        setCurrentStep(i);
        setShowCheckmark(true);
      }, i * STEP_MS);

      // Then reveal the text a bit later
      const t2 = setTimeout(() => {
        setShowCheckmark(false);
      }, i * STEP_MS + CHECK_FLASH_MS);

      timersRef.current.push(t1, t2);
    });

    // Cleanup on unmount or prop change
    return clearTimers;
  }, [isVisiblePhase]);

  return (
    <div className=" rounded-lg  p-2 overflow-hidden mt-[-25px]">
      {/* Header */}
      <div className="items-center gap-1">
        <h2 className="ml-[18px] mt-[-1px] font-inter font-[400] text-[0.4475rem] max-sm:text-[0.5rem] leading-[1.5] tracking-normal align-middle text-black 3xl:text-[0.8rem]">
          Worked for 30 Sec
        </h2>
      </div>

      {/* Checklist Items */}
      <div className="space-y-1">
        {tasks.map((task, index) => (
          <div
            key={index}
            className={`flex items-center gap-1 transition-all duration-400 ${
              isVisiblePhase&& index <= currentStep ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Checkmark - No Box */}
            <div
              className={`ml-[25px] w-3 h-3 flex items-center justify-center transition-all duration-200 ${
                index === currentStep && showCheckmark ? 'scale-110' : 'scale-100'
              }`}
            >
              <Check
                className={`w-3 h-3 text-green-500 transition-all duration-200 ${
                  isVisiblePhase&& (index < currentStep || index === currentStep)
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-50'
                }`}
              />
            </div>

            {/* Task Text */}
            <span
              className={`font-inter text-[0.4475rem] 3xl:text-[0.9rem] font-[400] max-sm:text-[7px] leading-[1.5] tracking-normal align-middle text-[#71717A] transition-all duration-400  flex-1  ${
                isVisiblePhase&& (index <= currentStep || (index === currentStep && !showCheckmark))
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-1'
              }`}
            >
              {task}
            </span>
          </div>
        ))}
      </div>

      <div className="text-[#A1A1AA] text-[5px] ml-[23px] mt-[4px] 3xl:text-[9px]">12:30pm</div>
    </div>
  );
};

export default AskSamInterface;


// import React, { useEffect, useRef, useState } from 'react';
// import { Check } from 'lucide-react';

// const AskSamInterface = ({ isVisiblePhase = true }) => {
//   const [currentStep, setCurrentStep] = useState(-1);
//   const [showCheckmark, setShowCheckmark] = useState(false);
//   const timersRef = useRef([]);

//   const tasks = [
//     "Analyzing the current layout",
//     "Set Album Banner",
//     "Check Streams Analytics",
//     "Create 'Fan Favorite'",
//     "Add Tracks"
//   ];

//   const clearTimers = () => {
//     timersRef.current.forEach(clearTimeout);
//     timersRef.current = [];
//   };

//   useEffect(() => {
//     clearTimers();
//     if (!isVisiblePhase) {
//       setCurrentStep(-1);
//       setShowCheckmark(false);
//       return;
//     }

//     setCurrentStep(-1);
//     setShowCheckmark(false);

//     const STEP_MS = 1200;
//     const CHECK_FLASH_MS = 200;

//     tasks.forEach((_, i) => {
//       const t1 = setTimeout(() => {
//         setCurrentStep(i);
//         setShowCheckmark(true);
//       }, i * STEP_MS);

//       const t2 = setTimeout(() => {
//         setShowCheckmark(false);
//       }, i * STEP_MS + CHECK_FLASH_MS);

//       timersRef.current.push(t1, t2);
//     });

//     return clearTimers;
//   }, [isVisiblePhase]);

//   return (
//     <div className="p-2 overflow-hidden mt-[-25px]">
//       {/* Header */}
//       <div className="items-center gap-1">
//         <h2 className="ml-[18px] mt-[-1px] font-inter font-semibold text-[0.4475rem] max-sm:text-[0.5rem] leading-[1.5] tracking-normal align-middle text-black">
//           Worked for 30 Sec
//         </h2>
//       </div>

//       {/* Checklist Items */}
//       <div className="space-y-1">
//         {tasks.map((task, index) => (
//           <div
//             key={index}
//             className={`flex items-center gap-1 transition-all duration-400 ${
//               isVisiblePhase && index <= currentStep ? 'opacity-100' : 'opacity-0'
//             }`}
//           >
//             {/* Checkmark */}
//             <div
//               className={`ml-[25px] w-3 h-3 flex items-center justify-center transition-all duration-200 ${
//                 index === currentStep && showCheckmark ? 'scale-110' : 'scale-100'
//               }`}
//             >
//               <Check
//                 className={`w-3 h-3 text-green-500 transition-all duration-200 ${
//                   isVisiblePhase && (index < currentStep || index === currentStep)
//                     ? 'opacity-100 scale-100'
//                     : 'opacity-0 scale-50'
//                 }`}
//               />
//             </div>

//             {/* Task Text */}
//             <span
//               className={`font-inter text-[0.4475rem] font-[400] max-sm:text-[7px] leading-[1.5] tracking-normal align-middle text-[#71717A] transition-all duration-400 truncate flex-1 3xl:text-[20px] ${
//                 isVisiblePhase && (index <= currentStep || (index === currentStep && !showCheckmark))
//                   ? 'opacity-100 translate-x-0'
//                   : 'opacity-0 translate-x-1'
//               }`}
//             >
//               {task}
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* Timestamp */}
//       <div className="text-[#A1A1AA] text-[5px] ml-[23px] mt-[4px]">12:30pm</div>
//     </div>
//   );
// };

// // Demo wrapper to show the component
// const Demo = () => {
//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg">
//         <div className="flex items-center gap-3 p-4 border-b">
//           <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
//             <span className="text-white text-sm">✨</span>
//           </div>
//           <h1 className="font-semibold text-lg">Ask Sam</h1>
//         </div>
        
//         <AskSamInterface isVisiblePhase={true} />
        
//         <div className="p-4 border-t bg-gray-50">
//           <div className="flex gap-2 justify-end">
//             <button className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded">
//               Cancel
//             </button>
//             <button className="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded">
//               Approve
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Demo;