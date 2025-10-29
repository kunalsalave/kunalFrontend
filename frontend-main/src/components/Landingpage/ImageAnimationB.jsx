// import React from 'react'
// import PulsatingLogo from "./PulsatingLogo"
// import "./ImageAnimationC.css"
// const ImageAnimationC = () => {
//   return (
//     <div className="relative w-full max-w-md mx-auto">
//       {/* Main Image */}
//       <img
//         src="/assets/Business/girl ai-01 (1).svg"
//         alt="Main Illustration"
//         className="w-full h-auto"
//       />

//       {/* Animated dashed line overlay */}
//       <svg
//         viewBox="0 0 400 400"
//         className="absolute top-20 max-sm:top-[62px] left-0 w-full h-full"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           d="M 20 135 L 20 242 L 280 242"
//           fill="none"
//           stroke="#c169db"
//           strokeWidth="6"
//           strokeDasharray="20 15"
//           strokeDashoffset="0"
//         >
//           <animate
//             attributeName="stroke-dashoffset"
//             from="0"
//             to="-35"
//             dur="1s"
//             repeatCount="indefinite"
//           />
//         </path>
//       </svg>

//       // With custom settings
// <div className='absolute top-[10px]'>
//   <PulsatingLogo 
//   size={100} 
//   maxRadius={200} 
//   waveColor="#ff6b6b"
//   animationDuration={3}
// >
//   <img src="/assets/AISection/SamLogo.svg" alt="Logo" />
// </PulsatingLogo>
// </div>
//       {/* <div className="logo-circle absolute top-[220px] left-[20px] max-sm:left-[2px] max-sm:top-[160px]">
//             <svg className="logo-svg " viewBox="0 0 70 70" aria-label="logo">
//               <image
//                 href="/assets/AISection/SamLogo.svg"
//                 x="0"
//                 y="0"
//                 width="50"
//                 height="50"
//                 preserveAspectRatio="xMidYMid meet"
//               />
//             </svg>
//           </div> */}

//           {/* <div className="logo-circle absolute top-[220px] left-[20px] max-sm:left-[2px] max-sm:top-[160px]">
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
//           </div> */}



//           {/* <div className="logo-circle absolute top-[220px] left-[20px] max-sm:left-[2px] max-sm:top-[160px]">
//   <div className="pulse-container">
//     <svg className="logo-svg" viewBox="0 0 108 108" aria-label="logo">
//       <image
//         href="/assets/AISection/SamLogo.svg"
//         x="0"
//         y="0"
//         width="108"
//         height="108"
//         preserveAspectRatio="xMidYMid meet"
//       />
//     </svg>
//   </div>
// </div> */}

//     </div>
//   )
// }

// export default ImageAnimationC



import React from 'react'
import "./ImageAnimationC.css"
import Experiment from "./Experiment copy"
const ImageAnimationB = () => {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Main Image */}
      <img
        src="/assets/Business/girl ai-01 (1).svg"
        alt="Main Illustration"
        className="w-[616px] h-auto rounded-[16px]"
      />

      {/* Animated dashed line overlay */}
      {/* <svg
    viewBox="0 0 100 100"
    className="absolute top-20 max-sm:top-[62px] left-0 w-full h-full"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M 6 32 L 6 59.5 L 72.5 59.5"
        fill="none"
        stroke="#c169db"
        strokeWidth="1.5"
        strokeDasharray="8 3.75"
        strokeDashoffset="0"
        vectorEffect="non-scaling-stroke"
    >
        <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-8.75"
            dur="1s"
            repeatCount="indefinite"
        />
    </path>
</svg>
      <div className='absolute top-[62%] left-[3%] max-sm:top-[140px] max-sm:left-[-20px]'>
        <Experiment 
  size={50}                 // logo size (inner circle where children sit)
  maxRadius={150}            // how far the waves expand
  waveColor="#f43f5e"        // Tailwind rose-500
  animationDuration={4}      // speed of pulsation in seconds
>
  <img src="/assets/AISection/SamLogo.svg" alt="Brand Logo" />
</Experiment>
      </div> */}
      <div className='max-xl:hidden 2xl:hidden'>
        <svg
          viewBox="0 0 100 100"
          className="absolute top-20 max-sm:top-[62px] left-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 5 30 L 5 60.5 L 78.5 60.5"
            fill="none"
            stroke="#c169db"
            strokeWidth="1.5"
            strokeDasharray="8 3.75"
            strokeDashoffset="0"
            vectorEffect="non-scaling-stroke"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-8.75"
              dur="1s"
              repeatCount="indefinite"
            />
          </path>
        </svg>
        <div className='absolute top-[62%]  max-sm:top-[140px] max-sm:left-[-20px]'>
          <Experiment
            size={50}                 // logo size (inner circle where children sit)
            maxRadius={150}            // how far the waves expand
            waveColor="#f43f5e"        // Tailwind rose-500
            animationDuration={4}      // speed of pulsation in seconds
          >
            <img src="/assets/AISection/SamLogo.svg" alt="Brand Logo" />
          </Experiment>
        </div>



      </div>



      <div className='max-2xl:hidden '>
        <svg
          viewBox="0 0 100 100"
          className="absolute top-20 max-sm:top-[62px] left-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 5 30 L 5 60.5 L 73  60.5"
            fill="none"
            stroke="#c169db"
            strokeWidth="1.5"
            strokeDasharray="8 3.75"
            strokeDashoffset="0"
            vectorEffect="non-scaling-stroke"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-8.75"
              dur="1s"
              repeatCount="indefinite"
            />
          </path>
        </svg>
        <div className='absolute top-[62%] left-[1%] max-sm:top-[140px] max-sm:left-[-20px]'>
          <Experiment
            size={50}                 // logo size (inner circle where children sit)
            maxRadius={150}            // how far the waves expand
            waveColor="#f43f5e"        // Tailwind rose-500
            animationDuration={4}      // speed of pulsation in seconds
          >
            <img src="/assets/AISection/SamLogo.svg" alt="Brand Logo" />
          </Experiment>
        </div>



      </div>



      <div className='sm:hidden'>
        <div className='absolute top-[55%] left-[8%]'>
          {/* <svg width="50"  className='h-[1%] '>

          <line x1="25" y1="0" x2="25" y2="1000" class="dashed-line" />
        </svg> */}
        <svg
  width="50"
  viewBox="0 0 50 100"   // defines a scalable coordinate system
  className="h-[1%] w-auto"
>
  <line x1="25" y1="0" x2="25" y2="80" className="dashed-line" />
</svg>
        </div>
        <div className='absolute  top-[77%] left-[16%]'>
          <svg width="300" height="50" viewBox="0 0 50 100" >
          <line x1="0" y1="25" x2="190" y2="25" class="dashed-line" />
        </svg>
        </div>
        <div className='absolute top-[55%] left-[-20px] max-sm:top-[50%] max-sm:left-[-20px]'>
          <Experiment
            size={50}                 // logo size (inner circle where children sit)
            maxRadius={150}            // how far the waves expand
            waveColor="#f43f5e"        // Tailwind rose-500
            animationDuration={4}      // speed of pulsation in seconds
          >
            <img src="/assets/AISection/SamLogo.svg" alt="Brand Logo" />
          </Experiment>
        </div>



      </div>



      <div className='max-md:hidden xl:hidden'>
        <svg
          viewBox="0 0 100 100"
          className="absolute top-20 max-sm:top-[62px] left-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 5 30 L 5 60.5 L 77.5 60.5"
            fill="none"
            stroke="#c169db"
            strokeWidth="1.5"
            strokeDasharray="8 3.75"
            strokeDashoffset="0"
            vectorEffect="non-scaling-stroke"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-8.75"
              dur="1s"
              repeatCount="indefinite"
            />
          </path>
        </svg>
        <div className='absolute top-[60%] left-[-3%] max-sm:top-[140px] max-sm:left-[-15px]'>
          <Experiment
            size={50}                 // logo size (inner circle where children sit)
            maxRadius={150}            // how far the waves expand
            waveColor="#f43f5e"        // Tailwind rose-500
            animationDuration={4}      // speed of pulsation in seconds
          >
            <img src="/assets/AISection/SamLogo.svg" alt="Brand Logo" />
          </Experiment>
        </div>






      </div>





      {/* <div className="logo-circle absolute top-[220px] left-[20px] max-sm:left-[2px] max-sm:top-[160px]">
            <svg className="logo-svg " viewBox="0 0 70 70" aria-label="logo">
              <image
                href="/assets/AISection/SamLogo.svg"
                x="0"
                y="0"
                width="50"
                height="50"
                preserveAspectRatio="xMidYMid meet"
              />
            </svg>
          </div> */}

      {/* <div className="logo-circle absolute top-[220px] left-[20px] max-sm:left-[2px] max-sm:top-[160px]">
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
          </div> */}



      {/* <div className="logo-circle absolute top-[220px] left-[20px] max-sm:left-[2px] max-sm:top-[160px]">
  <div className="pulse-container">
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
</div> */}

    </div>
  )
}

export default ImageAnimationB


