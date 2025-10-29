import React, { useState, useEffect } from 'react'
import AskSamInterface from './AskSamInterface';
import './FlowDiagram.css';
const FlowDiagramL = () => {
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
      <div className="flex">
        <div className=' absolute  w-[25%] h-[40%]  3xl:w-[25.34%] 3xl:h-[40%] z-10'>
          <img
            src="/assets/AISection/AnimationL1.svg"
            className='w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]'
            alt=""
          />

          <img
                src="/assets/AISection/AnimationDP.jpg"
                className="absolute rounded-full w-[44px] h-[44px] left-1/2 -translate-x-1/2  2.5xl:h-[54px] 2.5xl:w-[54px] 3xl:h-[54px] 3xl:w-[54px] right-[75px] 3xl:right-[120px] top-[18px]"
                alt=""
              />
              <h3 className="absolute text-white top-[35px] w-full text-center  text-[12px]  2.5xl:text-[12px] 2.5xl:top-[50px] 3xl:text-[16px]  3xl:mt-[10px]">bandsama</h3>
              <p className="text-white absolute w-full text-[8px]  top-[85px]  2xl:top-[85px] 2.5xl:text-[11px]  2.5xl:top-[115px] text-center px-2">
                We are the best rockband in miami
              </p>
          <img
            src="/assets/AISection/AnimationSocials.svg"
            className="absolute w-[38.3%]  h-[35%] top-[70px] 2.5xl:top-[90px] left-1/2 -translate-x-1/2"
            alt=""
          />
          {showAnimationPop2 && (
            <>
              <img
                src="/assets/New/SPOTIFY FF (1).svg"
                className="absolute w-[170px] h-[90px] top-[90px] 2xl:top-[85px] 2xl:w-[150px] 2.5xl:w-[190px]  2.5xl:h-[90px] 2.5xl:top-[180px] left-[90px]"
                alt="Animation Pop2"
              />
              <button className="absolute  text-white text-[8px] font-[400] bg-[#9D0AFF] text-center w-[165px] h-[15px] bottom-[27px]  rounded-[8px] 2xl:w-[145px] 2.5xl:w-[180px] 2xl:bottom-[27px] 2.5xl:bottom-[30px] left-[94px]">
                Miami Tour
              </button>
            </>
          )}

        </div>
        <div className='string1 absolute lg:w-[21.35%] lg:top-[14.87%] lg:left-[21.64%]'></div>
        <div className="absolute z-10 bg-white  h-[12%] w-[35%]   2.5xl:h-[17%] 2.5xl:w-[25%] 2.5xl:top-[6%] left-[40%] rounded-[7px] sm:h-[134px] ">
        {/* <div className="absolute z-10 bg-white h-[clamp(200px,30vh,400px)] w-[clamp(300px,35vw,600px)] left-[max(40vw,calc(50vw-300px))] rounded-[7px] sm:h-[134px]"> */}
          <div>
            <div className="flex gap-[10px] mt-[8px] ml-[10px]">
              <img src="/assets/AISection/@Sam.svg" alt="" className="h-[21px] w-[21px] max-sm:h-[14px] max-sm:w-[14px]" />
              <span className="font-inter text-[9.89px] align-middle">Ask Sam</span>
            </div>
            <div className="flex justify-center">
              <div className="w-[200px] h-[0.5px] bg-[#e8e4e3]" role="separator" aria-orientation="horizontal"></div>
            </div>
            <div className="flex flex-col items-center w-[11.4075rem] h-[2.8125rem] mt-[5px] mb-[-7px]">
              <p className="font-inter font-normal text-[10px] 2.5xl:text-[0.6rem] leading-[1.5] m-0 break-words ml-[5px] px-[4px] text-right">
                Sam prepare for my new album release next week. Also, add a Fan Favorites section based on top-<wbr />streamed tracks.
              </p>
            </div>


            <div className="relative flex justify-center w-full mt-[5px]">
              <div className="relative h-[26px] w-[220px] flex items-center text-[#71717A] bg-[#F4F4F5] rounded-[7px] font-inter font-normal text-[0.618rem] leading-[1.5] tracking-normal outline-none 2.5xl:mt-[5px]">
                Ask me to do anything...

                <div className="absolute right-[10px] bottom-[5px]">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.84326 7.1774L8.33988 4.68078M10.8938 3.15713L8.7864 10.0062C8.59754 10.62 8.50304 10.927 8.34015 11.0288C8.19886 11.1171 8.02393 11.1318 7.87005 11.068C7.69262 10.9944 7.54861 10.7068 7.26132 10.1323L5.92652 7.46268C5.88093 7.3715 5.85811 7.3261 5.82766 7.28659C5.80064 7.25153 5.76945 7.21995 5.73439 7.19293C5.69578 7.16317 5.65115 7.14085 5.56403 7.0973L2.88829 5.75943C2.31371 5.47214 2.02639 5.32836 1.95277 5.15092C1.88892 4.99704 1.90348 4.82195 1.99176 4.68066C2.09355 4.51775 2.40057 4.4231 3.01457 4.23418L9.86362 2.12678C10.3463 1.97826 10.5878 1.90405 10.7508 1.96391C10.8928 2.01605 11.0048 2.1279 11.0569 2.26991C11.1167 2.43287 11.0425 2.6742 10.8941 3.15642L10.8938 3.15713Z"
                      stroke="url(#paint0_linear_2919_13800)"
                      strokeWidth="0.927317"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_2919_13800"
                        x1="1.91345"
                        y1="11.1179"
                        x2="11.7422"
                        y2="10.485"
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
      <div className="vertical-wrapper lg:h-[42.7%]  lg:top-[18.1%] lg:left-[45%]">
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
      {/* <div className="flex"> */}
      <div className=" z-10 absolute bg-white w-[55%0-] h-[246px] rounded-[12px] bottom-1 lg:left-[38%] 3xl:w-[40%]  3xl:min-h-[55%] 3xl:left-[451px]  flex justify-center items-center mb-[0%] 2.5xl:bottom-[8%]">

        <div className="ml-[8px] pt-[-8px] p-[15px] mb-[0px]">
          <div className="flex gap-[10px] mt-[-5px] ml-[-5px]">
            <img src="/assets/AISection/@Sam.svg" alt="" className="h-[27px] w-[27px] max-sm:h-[14px] max-sm:w-[14px] " />
            <span className="font-inter font-semibold text-[9.89px] align-middle">Ask Sam</span>
          </div>
          <AskSamInterface isVisiblePhase={isVisiblePhase} />
          <div className="flex justify-end gap-[2px]">
            <button className="ml-auto px-1 py-1 rounded bg-[#605BFF] text-white text-[6px]">Approve</button>
            <button className="px-1 py-1 rounded bg-white text-[6px]">Cancel</button>
          </div>
          <div className="relative flex justify-center items-center  w-[230px]  mt-[5px] mr-[0px] ">

            <div className="h-[26px] w-[230px] flex  items-center text-[#71717A] bg-[#F4F4F5] rounded-[7px] font-inter font-normal text-[0.618rem] leading-[1.5] tracking-normal outline-none">
              Ask me to do anything...
            </div>


            <div className='absolute right-[10px] bottom-[5px]'>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.84326 7.1774L8.33988 4.68078M10.8938 3.15713L8.7864 10.0062C8.59754 10.62 8.50304 10.927 8.34015 11.0288C8.19886 11.1171 8.02393 11.1318 7.87005 11.068C7.69262 10.9944 7.54861 10.7068 7.26132 10.1323L5.92652 7.46268C5.88093 7.3715 5.85811 7.3261 5.82766 7.28659C5.80064 7.25153 5.76945 7.21995 5.73439 7.19293C5.69578 7.16317 5.65115 7.14085 5.56403 7.0973L2.88829 5.75943C2.31371 5.47214 2.02639 5.32836 1.95277 5.15092C1.88892 4.99704 1.90348 4.82195 1.99176 4.68066C2.09355 4.51775 2.40057 4.4231 3.01457 4.23418L9.86362 2.12678C10.3463 1.97826 10.5878 1.90405 10.7508 1.96391C10.8928 2.01605 11.0048 2.1279 11.0569 2.26991C11.1167 2.43287 11.0425 2.6742 10.8941 3.15642L10.8938 3.15713Z" stroke="url(#paint0_linear_2919_13800)" stroke-width="0.927317" stroke-linecap="round" stroke-linejoin="round" />
                <defs>
                  <linearGradient id="paint0_linear_2919_13800" x1="1.91345" y1="11.1179" x2="11.7422" y2="10.485" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#3A6FFD" />
                    <stop offset="1" stop-color="#B16BF3" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className='string2 absolute lg:top-[75.9%] lg:right-[13.48%] lg:w-[21.35%]'></div>
      <div className=' absolute w-[25%] h-[40%] bottom-[0px] right-0 3xl:right-[80px] 3xl:w-[25.34%] 3xl:h-[40%] '>
        <img
          src="/assets/AISection/AnimationL1.svg"
          className='w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]'
          alt=""
        />
       <img
                src="/assets/AISection/AnimationDP.jpg"
                className="absolute rounded-full w-[44px] h-[44px] left-1/2 -translate-x-1/2  2.5xl:h-[54px] 2.5xl:w-[54px] 3xl:h-[54px] 3xl:w-[54px] right-[75px] 3xl:right-[120px] top-[18px]"
                alt=""
              />
              <h3 className="absolute text-white top-[35px] w-full text-center  text-[12px]  2.5xl:text-[12px] 2.5xl:top-[50px] 3xl:text-[16px]  3xl:mt-[10px]">bandsama</h3>
              <p className="text-white absolute w-full text-[8px]  top-[85px]  2xl:top-[85px] 2.5xl:text-[11px]  2.5xl:top-[115px] text-center px-2">
                We are the best rockband in miami
              </p>
          <img
            src="/assets/AISection/AnimationSocials.svg"
            className="absolute w-[38.3%]  h-[35%] top-[70px] 2.5xl:top-[90px] left-1/2 -translate-x-1/2"
            alt=""
          />
        {showBoxFinal && (
          <>
            <img
              src="/assets/AISection/AnimationPop2.svg"
              className="absolute w-[120px] h-[120px] top-[80px] 2xl:w-[100px] 2xl:h-[100px] 2xl:top-[80px] 2xl:left-[120px] 2.5xl:w-[150px] 2.5xl:h-[150px]  2.5xl:top-[150px] left-[100px] 3xl:w-[220px] 3xl:h-[220px]"
              alt="Animation Pop2"
            />
            <button className="absolute text-white text-[8px] font-[400] bg-[#9D0AFF] text-center left-[110px] w-[108px] h-[17px] bottom-[7px] 2xl:w-[90px]  2xl:left-[128px] 2.5xl:w-[130px]  2.5xl:right-[-20px] 2xl:bottom-[13px] 2.5xl:bottom-[5px] rounded-[8px]  ">
              Fan Favourite List
            </button>
          </>
        )}
      </div>
      {/* </div> */}


    </div>
  )
}

export default FlowDiagramL
