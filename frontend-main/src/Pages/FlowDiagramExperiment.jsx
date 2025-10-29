

// import React from 'react'
// import './FlowDiagram.css';
// const FlowDiagramExperiment = () => {
//   return (
//     <div className='w-full h-full relative'>
//       <div>
//         <div className='flex '>
//            <div></div>


//            <div className='absolute bg-white h-[22.90%] w-[35.93%]'>

//            </div>
//         </div>
//         <div className='flex'>
//           <div></div>
//           <div></div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default FlowDiagramExperiment



import React,{useState,useEffect} from 'react'
import './FlowDiagram.css';
import AskSamInterface from './AskSamInterface';
const FlowDiagramExperiment = () => {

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
    <div className='w-full h-full relative'>
      <div>
        <div className='flex'>
          <div className='absolute w-[111.9px] h-[177px]  3xl:w-[25.34%] 3xl:h-[40%] z-10 adarsh'>
            <img
              src="/assets/AISection/AnimationL1.svg"
              className='w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]

'
              alt=""
            />

            <img
                src="/assets/AISection/AnimationDP.jpg"
                className="absolute rounded-full w-[54px] h-[54px] left-1/2 -translate-x-1/2 3xl:h-[54px] 3xl:w-[54px] right-[75px] 3xl:right-[120px] top-[25px]"
                alt=""
              />
              <h3 className="text-white top-[55px] w-full text-center  text-[12px] 3xl:text-[16px] absolute 3xl:mt-[10px]">bandsama</h3>
              <p className="text-white absolute w-full text-[11px] top-[120px] text-center px-2">
                We are the best rockband in miami
              </p>
              <img
                src="/assets/AISection/AnimationSocials.svg"
                className="absolute w-[38.3%]  h-[35%] top-[100px] left-1/2 -translate-x-1/2"
                alt=""
              />
              {showAnimationPop2 && (
                <>
                  <img
                    src="/assets/New/SPOTIFY FF (1).svg"
                    className="absolute w-[300px] h-[130px] top-[143px] left-[90px] 3xl:top-[200px]  "
                    alt="Animation Pop2"
                  />
                  <button className="absolute text-white text-[8px] font-[400] mt-[4px] bg-[#9D0AFF] text-center w-[190px] h-[20px] 2xl:h-[23px] rounded-[8px] bottom-[50px] left-[95px] 3xl:bottom-[75px] 3xl:w-[285px]">
                    Miami Tour
                  </button>
                </>
              )}

          </div>

          <div className='string1  3xl:w-[21.35%] 3xl:top-[14.87%] 3xl:left-[21.64%]'></div>


          {/* Second Box */}

          {/* White box positioned absolutely within the slate container */}
          {/* <div className='absolute z-10 bg-white h-[21.90%] w-[32.93%] flex flex-col  3xl:top-[24px] 3xl:left-[451px] rounded-lg shadow-lg p-[0.93rem] '> */}
            <div className='box absolute z-10 bg-white h-[21.90%]  3xl:w-[32.93%]  flex flex-col  top-[4.1%] left-[35%] rounded-lg shadow-lg p-[0.93rem] '>
            {/* Add your content here */}

            <div className='w-full h-full'>
              <div className="flex gap-[10px] mt-[8px] ml-[10px]">
                <img src="/assets/AISection/@Sam.svg" alt="" className="h-[21px] w-[21px] 3xl:h-[32px] 3xl:w-[32px] max-sm:h-[14px] max-sm:w-[14px]" />
                <span className="font-inter text-[1rem] align-middle">Ask Sam</span>
              </div>
              <div className="flex justify-center">
                <div className="w-[440px] h-[0.5px] bg-[#e8e4e3]" role="separator" aria-orientation="horizontal"></div>
              </div>
              <div className="flex flex-col    mt-[5px]">
                <p className="font-inter font-normal text-[1rem] leading-[1.5] m-0 break-words w-[95.12%] ml-[0px] text-right">
                  Sam prepare for my new album release next week. Also, add a Fan Favorites section based on top-<wbr />streamed tracks.
                </p>
              </div>
              <div className="flex justify-center items-center mt-[17px] ml-[5px] relative">
                {/* <div className="relative "> */}
                  <input
                    type="text"
                    placeholder="Ask me to do anything..."
                    className="bg-[#F4F4F5] w-[98.59%] h-[40px] pr-6 pl-2 text-[background: var(--colors-base-default-100, #F4F4F5);
] bg-[background: var(--colors-base-default-100, #F4F4F5);
] rounded-[7px] font-inter font-normal text-[0.618rem] leading-[1.5] tracking-normal outline-none"
                  />
                  {/* <div className="absolute inset-y-0 right-1 flex items-center pointer-events-none"> */}

                    <svg width="22" height="22" viewBox="0 0 13 13" className='absolute right-[20px]' fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.59313 7.33203L8.08976 4.83541M10.6437 3.31176L8.53628 10.1608C8.34742 10.7746 8.25292 11.0817 8.09003 11.1834C7.94874 11.2717 7.77381 11.2865 7.61993 11.2226C7.4425 11.149 7.29848 10.8615 7.0112 10.2869L5.6764 7.61731C5.63081 7.52613 5.60799 7.48073 5.57754 7.44122C5.55051 7.40617 5.51933 7.37458 5.48427 7.34756C5.44566 7.3178 5.40102 7.29548 5.31391 7.25193L2.63817 5.91406C2.06359 5.62677 1.77627 5.48299 1.70265 5.30556C1.6388 5.15168 1.65336 4.97658 1.74164 4.83529C1.84343 4.67238 2.15045 4.57773 2.76444 4.38881L9.6135 2.28141C10.0962 2.13289 10.3376 2.05869 10.5007 2.11854C10.6427 2.17068 10.7547 2.28253 10.8068 2.42454C10.8666 2.58751 10.7924 2.82883 10.644 3.31105L10.6437 3.31176Z" stroke="url(#paint0_linear_2933_13790)" stroke-width="0.927317" stroke-linecap="round" stroke-linejoin="round"/>
<defs>
<linearGradient id="paint0_linear_2933_13790" x1="1.66333" y1="11.2725" x2="11.4921" y2="10.6397" gradientUnits="userSpaceOnUse">
<stop stop-color="#3A6FFD"/>
<stop offset="1" stop-color="#B16BF3"/>
</linearGradient>
</defs>
</svg>

                  {/* </div> */}
                {/* </div> */}
              </div>
            </div>
          </div>
        </div>

         <div className="vertical-wrapper 3xl:h-[42.7%]  3xl:top-[18.1%] 3xl:left-[48%]">
          <div className="vertical-dashed" aria-hidden="true" />
          <div className="logo-circle 3xl:top-[5%]">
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

        {/* 2nd Row */}
        <div className='flex'>


          {/* <div className='absolute bg-white w-[244px] h-[246px] rounded-[12px]  3xl:w-[30%] 3xl:left-[451px] 3xl:h-[37%] bottom-[25px] left-[50px]'> */}
                       <div className='absolute bg-white  rounded-[12px]  w-[30%]  h-[35%] bottom-[4.27%] left-[35.3%]'>
                       <div className="ml-[0px] pt-[-8px] p-[15px] mb-[0px]">
                                     <div className="flex gap-[10px] mt-[-5px] ml-[-5px]">
                                       <img src="/assets/AISection/@Sam.svg" alt="" className="h-[21px] w-[21px] 3xl:h-[32px] 3xl:w-[32px] max-sm:h-[14px] max-sm:w-[14px]" />
                                       <span className="font-inter font-semibold text-[9.89px] 3xl:text-[20px] align-middle ">Ask Sam</span>
                                     </div>
                                     <div className='mb-[-30px]'><AskSamInterface isVisiblePhase={isVisiblePhase} /></div>
                                     <div className="flex justify-end gap-[2px] pt-[50px] ">
                                       <button className="ml-auto px-1 py-1 rounded bg-[#605BFF] text-white text-[6px] 3xl:text-[14px]">Approve</button>
                                       <button className="px-1 py-1 rounded bg-white text-[6px] 3xl:text-[14px]">Cancel</button>
                                     </div>
                                     <div className="relative  w-[200px] mt-[5px]  flex justify-center items-center  3xl:w-[360px]">
                                       <input
                                         type="text"
                                         placeholder="Ask me to do anything..."
                                         className="w-[100%] h-[45px] pr-6 pl-3 3xl:pr-0 3xl:pl-3 mr-[30px] flex justify-center items-center text-[#71717A] bg-[#F4F4F5] rounded-[7px] font-inter font-normal text-[0.618rem] leading-[1.5] tracking-normal outline-none 3xl:h-[45px]"
                                       />
                                       
                                       <div className="absolute inset-y-0 right-[38px] flex items-center pointer-events-none">
                                         <svg width="22" height="22" viewBox="0 0 13 13" className='absolute right-[20px]' fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.59313 7.33203L8.08976 4.83541M10.6437 3.31176L8.53628 10.1608C8.34742 10.7746 8.25292 11.0817 8.09003 11.1834C7.94874 11.2717 7.77381 11.2865 7.61993 11.2226C7.4425 11.149 7.29848 10.8615 7.0112 10.2869L5.6764 7.61731C5.63081 7.52613 5.60799 7.48073 5.57754 7.44122C5.55051 7.40617 5.51933 7.37458 5.48427 7.34756C5.44566 7.3178 5.40102 7.29548 5.31391 7.25193L2.63817 5.91406C2.06359 5.62677 1.77627 5.48299 1.70265 5.30556C1.6388 5.15168 1.65336 4.97658 1.74164 4.83529C1.84343 4.67238 2.15045 4.57773 2.76444 4.38881L9.6135 2.28141C10.0962 2.13289 10.3376 2.05869 10.5007 2.11854C10.6427 2.17068 10.7547 2.28253 10.8068 2.42454C10.8666 2.58751 10.7924 2.82883 10.644 3.31105L10.6437 3.31176Z" stroke="url(#paint0_linear_2933_13790)" stroke-width="0.927317" stroke-linecap="round" stroke-linejoin="round"/>
<defs>
<linearGradient id="paint0_linear_2933_13790" x1="1.66333" y1="11.2725" x2="11.4921" y2="10.6397" gradientUnits="userSpaceOnUse">
<stop stop-color="#3A6FFD"/>
<stop offset="1" stop-color="#B16BF3"/>
</linearGradient>
</defs>
</svg>
                                       </div>
                                     </div>
                                   </div>
          </div>
          <div className='string2 absolute 3xl:top-[82.9%] 3xl:right-[13.48%] 3xl:w-[21.35%]'></div>


          <div className='absolute w-[111.9px] h-[177px] bottom-[0px] 3xl:right-[80px] 3xl:w-[25.34%] 3xl:h-[40%]'>
            <img
              src="/assets/AISection/AnimationL1.svg"
              className='w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]'
              alt=""
            />
            <img
                src="/assets/AISection/AnimationDP.jpg"
                className="absolute top-[8%] left-1/2 -translate-x-1/2  w-[54px] h-[54px] 3xl:w-[54px] 3xl:h-[54px] rounded-full"

                alt=""
              />
              <h3 className="text-white top-[55px] w-full text-center  text-[12px] 3xl:text-[16px] absolute 3xl:mt-[10px]">bandsama</h3>
              <p className="text-white absolute w-full text-[11px] top-[120px] text-center px-2">
                We are the best rockband in miami
              </p>
              <img
                src="/assets/AISection/AnimationSocials.svg"
                className="absolute w-[38.3%]  h-[35%] top-[100px] left-1/2 -translate-x-1/2"
                alt=""
              />
              {showBoxFinal && (
                <>
                  <img
                    src="/assets/AISection/AnimationPop2.svg"
                    className="absolute w-[150px] h-[150px] top-[150px] left-[120px] 3xl:w-[220px] 3xl:h-[220px]"
                    alt="Animation Pop2"
                  />
                  <button className="absolute text-white text-[8px] font-[400] bg-[#9D0AFF] text-center w-[190px] h-[20px] 2xl:h-[23px] rounded-[8px] bottom-[40px] right-[-20px]">
                    Fan Favourite List
                  </button>
                </>
              )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlowDiagramExperiment



// import React from 'react'
// import './FlowDiagram.css';

// const FlowDiagramExperiment = () => {
//   return (
//     <div className='w-full h-full absolute inset-0'>
//       {/* White box positioned absolutely within the slate container */}
//       <div className='absolute bg-white h-[100px] w-[200px] top-[20px] left-[20px] rounded-lg shadow-lg border border-gray-200'>
//          {/* Add your content here */}
//          <p className="p-4 text-black">White Box Content</p>
//       </div>
//     </div>
//   )
// }

// export default FlowDiagramExperiment