// import React, { useState, useEffect } from 'react';
// import './FlowDiagram.css';
// import PulsatingImages from './PulsatingImage.jsx'; // Corrected import path
// import AskSamInterface from './AskSamInterface.jsx';
// import FlowDiagramMobile from './FlowDiagramMobile';



// const FlowDiagram = () => {
//   const [showBox4, setShowBox4] = useState(false);
//   const [showBox1, setShowBox1] = useState(false);
//   const [showAnimationPop2, setShowAnimationPop2] = useState(false);
//   const [isVisiblePhase, setIsVisiblePhase] = useState(false); // New state for isVisiblePhase

//   // Handle isVisiblePhase updates from PulsatingImages
//   const handleTriggerCallback = (value) => {
//     console.log('FlowDiagram: Received isVisiblePhase:', value);
//     setIsVisiblePhase(value);
//   };

//   console.log("Parent isVisiblePhase:", isVisiblePhase);


  
// useEffect(() => {
//   let timer;

//   const runCycle = () => {
//     console.log("VISIBLE", new Date().toLocaleTimeString());
//     setShowAnimationPop2(true);
//     setIsVisiblePhase(true)
//     timer = setTimeout(() => {
//       console.log("HIDDEN", new Date().toLocaleTimeString());
//       setShowAnimationPop2(false);
//       setIsVisiblePhase(false)

//       timer = setTimeout(runCycle, 2000);
//     }, 9000);
//   };

//   runCycle();
//   return () => clearTimeout(timer);
// }, []);



//  const [showBoxFinal, setShowBoxFinal] = useState(false);

//   useEffect(() => {
//     let timer;

//     // Step 1: wait 6s, then show first time
//     timer = setTimeout(() => {
//       setShowBoxFinal(true);

//       // Step 2: after 3s, hide and start repeating cycle
//       timer = setTimeout(() => {
//         setShowBoxFinal(false);

//         // Step 3: recursive cycle (3s true, 8s false)
//         const runCycle = () => {
//           setShowBoxFinal(true);

//           timer = setTimeout(() => {
//             setShowBoxFinal(false);

//             timer = setTimeout(runCycle, 8000); // 8s hidden
//           }, 3000); // 3s visible
//         };

//         // start the cycle after the first hide
//         timer = setTimeout(runCycle, 8000); // wait 8s before first repeat
//       }, 3000); // first visible 3s
//     }, 6000); // initial wait 6s

//     return () => clearTimeout(timer);
//   }, []);

// return (
//     <div>
//       <div className="cont1 max-sm:hidden">
//         <div className="cont11">
//           <div className="box1 w-[200px] h-[306px] ml-[80px] mt-[-30px]">
//             {/* <PulsatingImages
//               imageUrl="/assets/AISection/AnimationPop1.png"
//               width="102px"
//               height="40px"
//               top="95px"
//               buttonText="Miami Tour"
//               buttonMargin="0px"
//               onTriggerCallback={handleTriggerCallback} // Pass callback
//             /> */}

//             <div className="mt-[0px]">
//             <div className="relative">
//               <img
//                 src="/assets/AISection/AnimationL1.svg"
//                 className="w-[500px] h-[306px] rounded-[9.85px] object-cover"
//                 alt="Animation"
//               />
              
//               <img
//                 src="/assets/AISection/AnimationDP.jpg"
//                 className="absolute rounded-full w-[54px] h-[54px] right-[75px] top-[25px]"
//                 alt=""
//               />
//               <h3 className="text-white top-[55px] right-[70px] text-[12px] absolute">Bandsama</h3>
//               <p className="text-white absolute top-[105px] right-[20px] text-[10px] text-center">
//                 We are the best rockband in miami
//               </p>
//               <img
//                 src="/assets/AISection/AnimationSocials.svg"
//                 className="absolute w-[84px] h-[60px] top-[100px] right-[50px]"
//                 alt=""
//               />
//               {showAnimationPop2 && (
//                 <>
//                   <img
//                     src="/assets/AISection/AnimationPop1.png"
//                     className="absolute w-[250px] h-[100px] top-[143px] left-[90px]"
//                     alt="Animation Pop2"
//                   />
//                   <button className="absolute text-white text-[8px] font-[400] bg-[#9D0AFF] text-center w-[190px] h-[20px] rounded-[8px] bottom-[40px] left-[90px]">
//                     Miami Tour
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//           </div>
//           <div className="string1"></div>

//           <div className="box2 sm:h-[134px]">
//             <div>
//               <div className="flex gap-[10px] mt-[8px] ml-[10px]">
//                 <img src="/assets/AISection/@Sam.svg" alt="" className="h-[21px] w-[21px] max-sm:h-[14px] max-sm:w-[14px]" />
//                 <span className="font-inter text-[9.89px] align-middle">Ask Sam</span>
//               </div>
//               <div className="flex justify-center">
//                 <div className="w-[200px] h-[0.5px] bg-[#e8e4e3]" role="separator" aria-orientation="horizontal"></div>
//               </div>
//               <div className="flex flex-col items-center w-[13.4075rem] h-[2.8125rem] mt-[5px]">
//                 <p className="font-inter font-normal text-[10px] leading-[1.5] m-0 break-words ml-[5px] px-2 text-left">
//                   Sam prepare for my new album release next week. Also, add a Fan Favorites section based on top-<wbr />streamed tracks.
//                 </p>
//               </div>
//               <div className="flex flex-col mt-[17px] ml-[5px]">
//                 <div className="relative w-[200px]">
//                   <input
//                     type="text"
//                     placeholder="Ask me to do anything..."
//                     className="w-full h-[26px] pr-6 pl-2 text-[#71717A] bg-[#F4F4F5] rounded-[7px] font-inter font-normal text-[0.618rem] leading-[1.5] tracking-normal outline-none"
//                   />
//                   <div className="absolute inset-y-0 right-1 flex items-center pointer-events-none">
//                     <svg className="w-[11px] h-[11px]" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
//                       <path
//                         d="M4.84326 6.1774L7.33988 3.68078M9.8938 2.15713L7.7864 9.00619C7.59754 9.61998 7.50304 9.92703 7.34015 10.0288C7.19886 10.1171 7.02393 10.1318 6.87005 10.068C6.69262 9.99437 6.54861 9.70685 6.26132 9.13227L4.92652 6.46268C4.88093 6.3715 4.85811 6.3261 4.82766 6.28659C4.80064 6.25153 4.76945 6.21995 4.73439 6.19293C4.69578 6.16317 4.65115 6.14085 4.56403 6.0973L1.88829 4.75943C1.31371 4.47214 1.02639 4.32836 0.952769 4.15092C0.888919 3.99704 0.903481 3.82195 0.99176 3.68066C1.09355 3.51775 1.40057 3.4231 2.01457 3.23418L8.86362 1.12678C9.34632 0.978256 9.58777 0.904054 9.75081 0.96391C9.89283 1.01605 10.0048 1.1279 10.0569 1.26991C10.1167 1.43287 10.0425 1.6742 9.89411 2.15642L9.8938 2.15713Z"
//                         stroke="url(#paint0_linear_2220_13801)"
//                         strokeWidth="0.927317"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       />
//                       <defs>
//                         <linearGradient
//                           id="paint0_linear_2220_13801"
//                           x1="0.913452"
//                           y1="10.1179"
//                           x2="10.7422"
//                           y2="9.48504"
//                           gradientUnits="userSpaceOnUse"
//                         >
//                           <stop stopColor="#3A6FFD" />
//                           <stop offset="1" stopColor="#B16BF3" />
//                         </linearGradient>
//                       </defs>
//                     </svg>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="vertical-wrapper">
//           <div className="vertical-dashed" aria-hidden="true" />
//           <div className="logo-circle">
//             <svg className="logo-svg" viewBox="0 0 108 108" aria-label="logo">
//               <image
//                 href="/assets/AISection/SamLogo.svg"
//                 x="0"
//                 y="0"
//                 width="108"
//                 height="108"
//                 preserveAspectRatio="xMidYMid meet"
//               />
//             </svg>
//           </div>
//         </div>

//         <div className="cont12">
//           <div className="box3 ">
//             <div className="ml-[8px] pt-[-8px] p-[15px] mb-[0px]">
//               <div className="flex gap-[10px] mt-[-5px] ml-[-5px]">
//                 <img src="/assets/AISection/@Sam.svg" alt="" className="h-[21px] w-[21px] max-sm:h-[14px] max-sm:w-[14px]" />
//                 <span className="font-inter font-semibold text-[9.89px] align-middle">Ask Sam</span>
//               </div>
//               <AskSamInterface isVisiblePhase={isVisiblePhase} />
//               <div className="flex justify-end gap-[2px]">
//                 <button className="ml-auto px-1 py-1 rounded bg-[#605BFF] text-white text-[6px]">Approve</button>
//                 <button className="px-1 py-1 rounded bg-white text-[6px]">Cancel</button>
//               </div>
//               <div className="relative w-[200px] mt-[5px] mr-[8px]">
//                 <input
//                   type="text"
//                   placeholder="Ask me to do anything..."
//                   className="w-full h-[26px] pr-6 pl-2 text-[#71717A] bg-[#F4F4F5] rounded-[7px] font-inter font-normal text-[0.618rem] leading-[1.5] tracking-normal outline-none"
//                 />
//                 <div className="absolute inset-y-0 right-1 flex items-center pointer-events-none">
//                   <svg className="w-[11px] h-[11px]" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
//                     <path
//                       d="M4.84326 6.1774L7.33988 3.68078M9.8938 2.15713L7.7864 9.00619C7.59754 9.61998 7.50304 9.92703 7.34015 10.0288C7.19886 10.1171 7.02393 10.1318 6.87005 10.068C6.69262 9.99437 6.54861 9.70685 6.26132 9.13227L4.92652 6.46268C4.88093 6.3715 4.85811 6.3261 4.82766 6.28659C4.80064 6.25153 4.76945 6.21995 4.73439 6.19293C4.69578 6.16317 4.65115 6.14085 4.56403 6.0973L1.88829 4.75943C1.31371 4.47214 1.02639 4.32836 0.952769 4.15092C0.888919 3.99704 0.903481 3.82195 0.99176 3.68066C1.09355 3.51775 1.40057 3.4231 2.01457 3.23418L8.86362 1.12678C9.34632 0.978256 9.58777 0.904054 9.75081 0.96391C9.89283 1.01605 10.0048 1.1279 10.0569 1.26991C10.1167 1.43287 10.0425 1.6742 9.89411 2.15642L9.8938 2.15713Z"
//                       stroke="url(#paint0_linear_2220_13801)"
//                       strokeWidth="0.927317"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                     <defs>
//                       <linearGradient
//                         id="paint0_linear_2220_13801"
//                         x1="0.913452"
//                         y1="10.1179"
//                         x2="10.7422"
//                         y2="9.48504"
//                         gradientUnits="userSpaceOnUse"
//                       >
//                         <stop stopColor="#3A6FFD" />
//                         <stop offset="1" stopColor="#B16BF3" />
//                       </linearGradient>
//                     </defs>
//                   </svg>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="string2"></div>
//           <div className="mt-[50px]">
//             <div className="relative">
//               <img
//                 src="/assets/AISection/AnimationL1.svg"
//                 className="w-[200px] h-[306px] rounded-[9.85px] object-cover"
//                 alt="Animation"
//               />
//               <div className="absolute flex justify-between p-[5px] top-[5px] w-full">
//                 <div>{/* First SVG placeholder */}</div>
//                 <div>{/* Second SVG placeholder */}</div>
//               </div>
//               <img
//                 src="/assets/AISection/AnimationDP.jpg"
//                 className="absolute rounded-full w-[54px] h-[54px] right-[75px] top-[25px]"
//                 alt=""
//               />
//               <h3 className="text-white top-[55px] right-[70px] text-[12px] absolute">Bandsama</h3>
//               <p className="text-white absolute top-[105px] right-[20px] text-[10px] text-center">
//                 We are the best rockband in miami
//               </p>
//               <img
//                 src="/assets/AISection/AnimationSocials.svg"
//                 className="absolute w-[84px] h-[60px] top-[100px] right-[50px]"
//                 alt=""
//               />
//               {showBoxFinal && (
//                 <>
//                   <img
//                     src="/assets/AISection/AnimationPop2.svg"
//                     className="absolute w-[150px] h-[150px] top-[140px] left-[90px]"
//                     alt="Animation Pop2"
//                   />
//                   <button className="absolute text-white text-[8px] font-[400] bg-[#9D0AFF] text-center w-[140px] h-[20px] rounded-[8px] bottom-[5px] right-[-40px]">
//                     Fan Favourite List
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FlowDiagram;



import React, { useState, useEffect } from 'react';
import './FlowDiagram.css';
import PulsatingImages from './PulsatingImage.jsx'; // Corrected import path
import AskSamInterface from './AskSamInterface.jsx';
import FlowDiagramMobile from './FlowDiagramMobile';



const FlowDiagram = () => {
  const [showBox4, setShowBox4] = useState(false);
  const [showBox1, setShowBox1] = useState(false);
  const [showAnimationPop2, setShowAnimationPop2] = useState(false);
  const [isVisiblePhase, setIsVisiblePhase] = useState(false); // New state for isVisiblePhase

  // Handle isVisiblePhase updates from PulsatingImages
  const handleTriggerCallback = (value) => {
    console.log('FlowDiagram: Received isVisiblePhase:', value);
    setIsVisiblePhase(value);
  };

  console.log("Parent isVisiblePhase:", isVisiblePhase);


  
useEffect(() => {
  let timer;

  const runCycle = () => {
    console.log("VISIBLE", new Date().toLocaleTimeString());
    setShowAnimationPop2(true);
    setIsVisiblePhase(true)
    timer = setTimeout(() => {
      console.log("HIDDEN", new Date().toLocaleTimeString());
      setShowAnimationPop2(false);
      setIsVisiblePhase(false)

      timer = setTimeout(runCycle, 2000);
    }, 9000);
  };

  runCycle();
  return () => clearTimeout(timer);
}, []);



 const [showBoxFinal, setShowBoxFinal] = useState(false);

  useEffect(() => {
    let timer;

    // Step 1: wait 6s, then show first time
    timer = setTimeout(() => {
      setShowBoxFinal(true);

      // Step 2: after 3s, hide and start repeating cycle
      timer = setTimeout(() => {
        setShowBoxFinal(false);

        // Step 3: recursive cycle (3s true, 8s false)
        const runCycle = () => {
          setShowBoxFinal(true);

          timer = setTimeout(() => {
            setShowBoxFinal(false);

            timer = setTimeout(runCycle, 8000); // 8s hidden
          }, 3000); // 3s visible
        };

        // start the cycle after the first hide
        timer = setTimeout(runCycle, 8000); // wait 8s before first repeat
      }, 3000); // first visible 3s
    }, 6000); // initial wait 6s

    return () => clearTimeout(timer);
  }, []);

return (
    <div>
      <div className="cont1 max-sm:hidden">
        <div className="cont11">
          <div className="box1 w-[200px] h-[306px] ml-[80px] mt-[-30px]">
            {/* <PulsatingImages
              imageUrl="/assets/AISection/AnimationPop1.png"
              width="102px"
              height="40px"
              top="95px"
              buttonText="Miami Tour"
              buttonMargin="0px"
              onTriggerCallback={handleTriggerCallback} // Pass callback
            /> */}

            <div className="mt-[0px]">
            <div className="relative">
              <img
                src="/assets/AISection/AnimationL1.svg"
                className="w-[500px] h-[306px] rounded-[9.85px] object-cover drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]"
                alt="Animation"
              />
              
              <img
                src="/assets/AISection/AnimationDP.jpg"
                className="absolute rounded-full w-[54px] h-[54px] right-[75px] top-[25px]"
                alt=""
              />
              <h3 className="text-white top-[55px] right-[70px] text-[12px] absolute">Bandsama</h3>
              {/* <p className="text-white absolute top-[105px] right-[20px] text-[10px] text-center mx-auto">
                We are the best rockband in miami
              </p> */}
              {/* <p className="text-white absolute top-[105px]  text-[10px] left-1/2 -translate-x-1/2 text-center ">
                We are the best rockband in miami
              </p> */}
              <p className="absolute top-[105px] left-1/2 -translate-x-1/2 text-[10px] text-white text-center whitespace-nowrap">
  We are the best rockband in miami
</p>

              <img
                src="/assets/AISection/AnimationSocials.svg"
                className="absolute w-[84px] h-[60px] top-[100px] right-[50px]"
                alt=""
              />
              {showAnimationPop2 && (
                <>
                  <img
                    src="/assets/New/SPOTIFY FF (1).svg"
                    className="absolute w-[250px] h-[100px] top-[145px] left-[90px]"
                    alt="Animation Pop2"
                  />
                  <button className="absolute text-white text-[8px] font-[400] bg-[#9D0AFF] text-center w-[190px] h-[20px] rounded-[8px] bottom-[40px] left-[90px]">
                    Miami Tour
                  </button>
                </>
              )}
            </div>
          </div>
          </div>
          <div className="string1"></div>

          <div className="box2 sm:h-[134px]">
            <div>
              <div className="flex gap-[10px] mt-[12px] ml-[10px]">
                <img src="/assets/AISection/@Sam.svg" alt="" className="h-[21px] w-[21px] max-sm:h-[14px] max-sm:w-[14px]" />
                <span className="font-inter text-[9.89px] align-middle">Ask Sam</span>
              </div>
              <div className="flex justify-center">
                <div className="w-[200px] h-[0.5px] bg-[#e8e4e3]" role="separator" aria-orientation="horizontal"></div>
              </div>
              <div className="flex flex-col items-center w-[13.4075rem] h-[2.8125rem] mt-[5px]">
                <p className="font-inter font-normal text-[10px] leading-[1.5] m-0 break-words ml-[5px] px-2 text-left">
                  Sam prepare for my new album release next week. Also, add a Fan Favorites section based on top-<wbr />streamed tracks.
                </p>
              </div>
              <div className="flex flex-col mt-[17px] ml-[5px]">
                <div className="relative w-[200px]">
                  <input
                    type="text"
                    placeholder="Ask me to do anything..."
                    className="w-full h-[26px] pr-6 pl-2 text-[#71717A] bg-[#F4F4F5] rounded-[7px] font-inter font-normal text-[0.618rem] leading-[1.5] tracking-normal outline-none"
                  />
                  <div className="absolute inset-y-0 right-1 flex items-center pointer-events-none">
                    <svg className="w-[11px] h-[11px]" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M4.84326 6.1774L7.33988 3.68078M9.8938 2.15713L7.7864 9.00619C7.59754 9.61998 7.50304 9.92703 7.34015 10.0288C7.19886 10.1171 7.02393 10.1318 6.87005 10.068C6.69262 9.99437 6.54861 9.70685 6.26132 9.13227L4.92652 6.46268C4.88093 6.3715 4.85811 6.3261 4.82766 6.28659C4.80064 6.25153 4.76945 6.21995 4.73439 6.19293C4.69578 6.16317 4.65115 6.14085 4.56403 6.0973L1.88829 4.75943C1.31371 4.47214 1.02639 4.32836 0.952769 4.15092C0.888919 3.99704 0.903481 3.82195 0.99176 3.68066C1.09355 3.51775 1.40057 3.4231 2.01457 3.23418L8.86362 1.12678C9.34632 0.978256 9.58777 0.904054 9.75081 0.96391C9.89283 1.01605 10.0048 1.1279 10.0569 1.26991C10.1167 1.43287 10.0425 1.6742 9.89411 2.15642L9.8938 2.15713Z"
                        stroke="url(#paint0_linear_2220_13801)"
                        strokeWidth="0.927317"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <defs>
                        <linearGradient
                          id="paint0_linear_2220_13801"
                          x1="0.913452"
                          y1="10.1179"
                          x2="10.7422"
                          y2="9.48504"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#3A6FFD" />
                          <stop offset="1" stopColor="#B16BF3" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="vertical-wrapper">
          <div className="vertical-dashed" aria-hidden="true" />
          <div className="logo-circle">
            <svg className="logo-svg" viewBox="0 0 108 108" aria-label="logo">
              <image
                href="/assets/AISection/SamLogo.svg"
                x="0"
                y="0"
                width="108"
                height="108"
                preserveAspectRatio="xMidYMid meet"
              />
            </svg>
          </div>
        </div>

        <div className="cont12">
          <div className="box3 ">
            <div className="ml-[8px] pt-[-8px] p-[15px] mb-[0px]">
              <div className="flex gap-[10px] mt-[-5px] ml-[-5px]">
                <img src="/assets/AISection/@Sam.svg" alt="" className="h-[21px] w-[21px] max-sm:h-[14px] max-sm:w-[14px]" />
                <span className="font-inter font-semibold text-[9.89px] align-middle">Ask Sam</span>
              </div>
              <AskSamInterface isVisiblePhase={isVisiblePhase} />
              <div className="flex justify-end gap-[2px]">
                <button className="ml-auto px-1 py-1 rounded bg-[#605BFF] text-white text-[6px]">Approve</button>
                <button className="px-1 py-1 rounded bg-white text-[6px]">Cancel</button>
              </div>
              <div className="relative w-[200px] mt-[5px] mr-[8px]">
                <input
                  type="text"
                  placeholder="Ask me to do anything..."
                  className="w-full h-[26px] pr-6 pl-2 text-[#71717A] bg-[#F4F4F5] rounded-[7px] font-inter font-normal text-[0.618rem] leading-[1.5] tracking-normal outline-none"
                />
                <div className="absolute inset-y-0 right-1 flex items-center pointer-events-none">
                  <svg className="w-[11px] h-[11px]" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M4.84326 6.1774L7.33988 3.68078M9.8938 2.15713L7.7864 9.00619C7.59754 9.61998 7.50304 9.92703 7.34015 10.0288C7.19886 10.1171 7.02393 10.1318 6.87005 10.068C6.69262 9.99437 6.54861 9.70685 6.26132 9.13227L4.92652 6.46268C4.88093 6.3715 4.85811 6.3261 4.82766 6.28659C4.80064 6.25153 4.76945 6.21995 4.73439 6.19293C4.69578 6.16317 4.65115 6.14085 4.56403 6.0973L1.88829 4.75943C1.31371 4.47214 1.02639 4.32836 0.952769 4.15092C0.888919 3.99704 0.903481 3.82195 0.99176 3.68066C1.09355 3.51775 1.40057 3.4231 2.01457 3.23418L8.86362 1.12678C9.34632 0.978256 9.58777 0.904054 9.75081 0.96391C9.89283 1.01605 10.0048 1.1279 10.0569 1.26991C10.1167 1.43287 10.0425 1.6742 9.89411 2.15642L9.8938 2.15713Z"
                      stroke="url(#paint0_linear_2220_13801)"
                      strokeWidth="0.927317"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_2220_13801"
                        x1="0.913452"
                        y1="10.1179"
                        x2="10.7422"
                        y2="9.48504"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#3A6FFD" />
                        <stop offset="1" stopColor="#B16BF3" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="string2"></div>
          <div className="mt-[50px]">
            <div className="relative">
              <img
                src="/assets/AISection/AnimationL1.svg"
                className="w-[200px] h-[306px] rounded-[9.85px] object-cover drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]"
                alt="Animation"
              />
              <div className="absolute flex justify-between p-[5px] top-[5px] w-full">
                <div>{/* First SVG placeholder */}</div>
                <div>{/* Second SVG placeholder */}</div>
              </div>
              <img
                src="/assets/AISection/AnimationDP.jpg"
                className="absolute rounded-full w-[54px] h-[54px] right-[75px] top-[25px]"
                alt=""
              />
              <h3 className="text-white top-[55px] right-[70px] text-[12px] absolute">Bandsama</h3>
              <p className="text-white absolute top-[105px] right-[20px] text-[10px] text-center">
                We are the best rockband in miami
              </p>
              <img
                src="/assets/AISection/AnimationSocials.svg"
                className="absolute w-[84px] h-[60px] top-[100px] right-[50px]"
                alt=""
              />
              {showBoxFinal && (
                <>
                  <img
                    src="/assets/AISection/AnimationPop2.svg"
                    className="absolute w-[150px] h-[150px] top-[140px] left-[90px]"
                    alt="Animation Pop2"
                  />
                  <button className="absolute text-white text-[8px] font-[400] bg-[#9D0AFF] text-center w-[140px] h-[20px] rounded-[8px] bottom-[5px] right-[-40px]">
                    Fan Favourite List
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowDiagram;  