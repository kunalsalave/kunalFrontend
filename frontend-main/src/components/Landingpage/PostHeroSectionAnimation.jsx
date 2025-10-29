import React from 'react'

const PostHeroSectionAnimation = () => {
  return (
    <div>
      <style jsx>{`
        /* Complete scrollbar hiding for all browsers */
        ::-webkit-scrollbar {
          display: none;
          width: 0px;
          height: 0px;
          background: transparent;
        }
        ::-webkit-scrollbar-track {
          display: none;
        }
        ::-webkit-scrollbar-thumb {
          display: none;
        }
        ::-webkit-scrollbar-corner {
          display: none;
        }

        * {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        html, body {
          overflow-x: hidden;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        html::-webkit-scrollbar,
        body::-webkit-scrollbar {
          display: none;
        }

        /* Firefox specific */
        html {
          scrollbar-width: none;
        }

        /* IE and Edge */
        html {
          -ms-overflow-style: none;
        }
           @keyframes float-up-down {
    0% { 
      transform: translateY(0px) rotate(0deg) scale(1);
      filter: brightness(1);
    }
    50% { 
      transform: translateY(-15px) rotate(2deg) scale(1.05);
      filter: brightness(1.2);
    }
    100% { 
      transform: translateY(0px) rotate(0deg) scale(1);
      filter: brightness(1);
    }
  }

  @keyframes float-up-down-left {
    0% { 
      transform: translateY(0px) rotate(0deg) scale(1);
      filter: brightness(1) hue-rotate(0deg);
    }
    50% { 
      transform: translateY(-20px) rotate(-3deg) scale(1.08);
      filter: brightness(1.3) hue-rotate(15deg);
    }
    100% { 
      transform: translateY(0px) rotate(0deg) scale(1);
      filter: brightness(1) hue-rotate(0deg);
    }
  }

  @keyframes float-up-down-delayed {
    0% { 
      transform: translateY(0px) rotate(0deg) scale(1);
      filter: brightness(1) saturate(1);
    }
    50% { 
      transform: translateY(-18px) rotate(4deg) scale(1.06);
      filter: brightness(1.25) saturate(1.3);
    }
    100% { 
      transform: translateY(0px) rotate(0deg) scale(1);
      filter: brightness(1) saturate(1);
    }
  }

  @keyframes pulse-up-down {
    0%, 100% { 
      opacity: 0.4; 
      transform: translateY(0px) scale(1); 
      box-shadow: 0 0 10px rgba(255,255,255,0.3);
    }
    50% { 
      opacity: 0.9; 
      transform: translateY(-12px) scale(1.3); 
      box-shadow: 0 0 25px rgba(255,255,255,0.7);
    }
  }

  @keyframes bounce-up-down {
    0% { 
      transform: translateY(0px) scale(1); 
      filter: brightness(1);
    }
    25% { 
      transform: translateY(-8px) scale(1.1); 
      filter: brightness(1.3);
    }
    50% { 
      transform: translateY(-16px) scale(1.2); 
      filter: brightness(1.5);
    }
    75% { 
      transform: translateY(-8px) scale(1.1); 
      filter: brightness(1.3);
    }
    100% { 
      transform: translateY(0px) scale(1); 
      filter: brightness(1);
    }
  }

  .animate-float-right {
    animation: float-up-down 2.5s ease-in-out infinite;
    animation-delay: 0s;
  }

  .animate-float-left {
    animation: float-up-down-left 3s ease-in-out infinite;
    animation-delay: 0.5s;
  }

  .animate-float-left-delayed {
    animation: float-up-down-delayed 3.5s ease-in-out infinite;
    animation-delay: 1s;
  }

  .animate-pulse-slow {
    animation: pulse-up-down 2s ease-in-out infinite;
    animation-delay: 0s;
  }

  .animate-bounce-slow {
    animation: bounce-up-down 2.5s ease-in-out infinite;
    animation-delay: 0.3s;
  }

  /* Hover effects for extra interactivity */
  .animate-float-right:hover {
    animation-duration: 1.5s;
    transform: scale(1.15);
    transition: all 0.3s ease;
  }

  .animate-float-left:hover, .animate-float-left-delayed:hover {
    animation-duration: 2s;
    transform: scale(1.15);
    transition: all 0.3s ease;
  }
      `}</style>

      <div className='relative flex justify-center items-center max-sm:mt-[-10px] max-sm:mb-[50px]'>
        <img src="/assets/FeaturesSection/TiltedMobile.png" className=' max-w-[567px] max-h-[595px] xl:w-[480px] xl:h-[550px]  max-sm:w-[290px] max-sm:h-[400px] max-2xl:w-[565px] max-2xl:h-[597px]   ' alt="" />
        <div className='absolute bg-white  flex items-center gap-[10px] p-[8px] rounded-[14px] w-[167px] h-[50px] top-[110px] left-[10px] max-sm:w-[140px] max-sm:h-[32px] animate-float-left'>
          <img src="/assets/Icons/InstagramLogo.png" className='max-sm:h-[20px]' alt="" />
          <span className='text-[1rem]'>Instagram</span>

        </div>
        <div className='absolute flex flex-col gap-[10px] w-[200px] h-[280px] p-[12px] max-sm:w-[120px] max-sm:h-[200px] bg-white rounded-[14px] top-[230px] left-[10px] animate-float-left'>
            <img src="/assets/Creator/RI1.svg" className='' alt="209px" />
            <span className='text-[16px] font-[600] font-Causten'>Puma Scoot</span>
            <button className='bg-black text-white w-[75px] h-[32px]   max-sm:h-[20px]  rounded-[14px] text-[12px] font-[400] font-Causten px-[12px] max-sm:px-[5px] max-sm:w-[60px] '>Buy Now</button>
        </div>
        <div className='absolute bg-white  flex items-center gap-[8px] p-[8px] rounded-[14px] w-[167px] h-[50px] max-sm:w-[100px] max-sm:h-[35px] left-[280px] top-[170px] max-sm:left-[150px] max-sm:top-[125px]  animate-float-right'>
          <img src="/assets/Icons/TwitchLogo.png" className='h-[52px] w-[52px] max-sm:h-[26px]' alt="" />
          <span className='text-[1rem]'>Twitch</span>

        </div>
        <div className='absolute bg-white  flex items-center gap-[10px] p-[8px] rounded-[14px] w-[167px] h-[50px]  left-[370px] top-[280px] max-sm:left-[205px] max-sm:top-[240px] max-sm:w-[140px] max-sm:h-[32px]  animate-float-right'>
          <img src="/assets/Icons/YoutubeLogo.png" className='h-[30px] w-[42px]  max-sm:h-[23px] max-sm:w-[25px]' alt="" />
          <span className='text-[1rem]'>Youtube</span>

        </div>
        
      </div>

    </div>
  )
}

export default PostHeroSectionAnimation


// import React from 'react'

// const PostHeroSectionAnimation = () => {
//   return (
//     <div>
//       <style jsx>{`
//         /* Complete scrollbar hiding for all browsers */
//         ::-webkit-scrollbar {
//           display: none;
//           width: 0px;
//           height: 0px;
//           background: transparent;
//         }
//         ::-webkit-scrollbar-track {
//           display: none;
//         }
//         ::-webkit-scrollbar-thumb {
//           display: none;
//         }
//         ::-webkit-scrollbar-corner {
//           display: none;
//         }
//         * {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//         html, body {
//           overflow-x: hidden;
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }
//         html::-webkit-scrollbar,
//         body::-webkit-scrollbar {
//           display: none;
//         }
//         /* Firefox specific */
//         html {
//           scrollbar-width: none;
//         }
//         /* IE and Edge */
//         html {
//           -ms-overflow-style: none;
//         }

//         @keyframes float-up-down {
//           0% {
//             transform: translateY(0px) rotate(0deg) scale(1);
//             filter: brightness(1);
//           }
//           50% {
//             transform: translateY(-15px) rotate(2deg) scale(1.05);
//             filter: brightness(1.2);
//           }
//           100% {
//             transform: translateY(0px) rotate(0deg) scale(1);
//             filter: brightness(1);
//           }
//         }

//         @keyframes float-up-down-left {
//           0% {
//             transform: translateY(0px) rotate(0deg) scale(1);
//             filter: brightness(1) hue-rotate(0deg);
//           }
//           50% {
//             transform: translateY(-20px) rotate(-3deg) scale(1.08);
//             filter: brightness(1.3) hue-rotate(15deg);
//           }
//           100% {
//             transform: translateY(0px) rotate(0deg) scale(1);
//             filter: brightness(1) hue-rotate(0deg);
//           }
//         }

//         @keyframes float-up-down-delayed {
//           0% {
//             transform: translateY(0px) rotate(0deg) scale(1);
//             filter: brightness(1) saturate(1);
//           }
//           50% {
//             transform: translateY(-18px) rotate(4deg) scale(1.06);
//             filter: brightness(1.25) saturate(1.3);
//           }
//           100% {
//             transform: translateY(0px) rotate(0deg) scale(1);
//             filter: brightness(1) saturate(1);
//           }
//         }

//         @keyframes pulse-up-down {
//           0%, 100% {
//             opacity: 0.4;
//             transform: translateY(0px) scale(1);
//             box-shadow: 0 0 10px rgba(255,255,255,0.3);
//           }
//           50% {
//             opacity: 0.9;
//             transform: translateY(-12px) scale(1.3);
//             box-shadow: 0 0 25px rgba(255,255,255,0.7);
//           }
//         }

//         @keyframes bounce-up-down {
//           0% {
//             transform: translateY(0px) scale(1);
//             filter: brightness(1);
//           }
//           25% {
//             transform: translateY(-8px) scale(1.1);
//             filter: brightness(1.3);
//           }
//           50% {
//             transform: translateY(-16px) scale(1.2);
//             filter: brightness(1.5);
//           }
//           75% {
//             transform: translateY(-8px) scale(1.1);
//             filter: brightness(1.3);
//           }
//           100% {
//             transform: translateY(0px) scale(1);
//             filter: brightness(1);
//           }
//         }

//         .animate-float-right {
//           animation: float-up-down 2.5s ease-in-out infinite;
//           animation-delay: 0s;
//         }

//         .animate-float-left {
//           animation: float-up-down-left 3s ease-in-out infinite;
//           animation-delay: 0.5s;
//         }

//         .animate-float-left-delayed {
//           animation: float-up-down-delayed 3.5s ease-in-out infinite;
//           animation-delay: 1s;
//         }

//         .animate-pulse-slow {
//           animation: pulse-up-down 2s ease-in-out infinite;
//           animation-delay: 0s;
//         }

//         .animate-bounce-slow {
//           animation: bounce-up-down 2.5s ease-in-out infinite;
//           animation-delay: 0.3s;
//         }

//         /* Hover effects for extra interactivity */
//         .animate-float-right:hover {
//           animation-duration: 1.5s;
//           transform: scale(1.15);
//           transition: all 0.3s ease;
//         }

//         .animate-float-left:hover, 
//         .animate-float-left-delayed:hover {
//           animation-duration: 2s;
//           transform: scale(1.15);
//           transition: all 0.3s ease;
//         }

//         /* Responsive scaling container */
//         .hero-animation-container {
//           /* Base scale for mobile */
//           transform: scale(1);
//           transform-origin: center;
//           transition: transform 0.3s ease;
//         }

//         /* Tablet and small desktop */
//         @media (min-width: 768px) and (max-width: 1439px) {
//           .hero-animation-container {
//             transform: scale(1.1);
//           }
//         }

//         /* Large desktop (1440px - 1919px) */
//         @media (min-width: 1440px) and (max-width: 1919px) {
//           .hero-animation-container {
//             transform: scale(1.3);
//           }
//         }

//         /* Ultra-wide and 2K screens (1920px - 2559px) */
//         @media (min-width: 1920px) and (max-width: 2559px) {
//           .hero-animation-container {
//             transform: scale(1.5);
//           }
//         }

//         /* 4K and ultra-large monitors (2560px+) */
//         @media (min-width: 2560px) {
//           .hero-animation-container {
//             transform: scale(1.8);
//           }
//         }

//         /* Ensure container doesn't overflow */
//         .hero-wrapper {
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           width: 100%;
//           overflow: hidden;
//         }
//       `}</style>

//       <div className='hero-wrapper'>
//         <div className='hero-animation-container relative flex justify-center items-center max-sm:mt-[-10px] max-sm:mb-[50px]'>
//           {/* Main phone mockup image */}
//           <img 
//             src="/assets/FeaturesSection/TiltedMobile.png" 
//             // className='max-w-[567px] max-h-[597px] max-sm:w-[290px] max-sm:h-[400px]' 
//             // className='h-auto w-full'

//            className='w-full h-auto max-w-none 
//            scale-75 sm:scale-90 md:scale-100 
//            lg:scale-110 xl:scale-125 2xl:scale-150
//            transform-gpu'
//             alt="Mobile mockup" 
//           />
          
//           {/* Instagram floating element */}
//           <div className='absolute bg-white flex items-center gap-[10px] p-[8px] rounded-[14px] w-[167px] h-[50px] top-[110px] left-[10px] max-sm:w-[140px] max-sm:h-[32px] animate-float-left shadow-lg'>
//             <img 
//               src="/assets/Icons/InstagramLogo.png" 
//               className='max-sm:h-[20px] h-[30px]' 
//               alt="Instagram logo" 
//             />
//             <span className='text-[1rem] font-medium'>Instagram</span>
//           </div>

//           {/* Product card floating element */}
//           <div className='absolute flex flex-col gap-[10px] w-[200px] h-[280px] p-[12px] max-sm:w-[120px] max-sm:h-[200px] bg-white rounded-[14px] top-[230px] left-[10px] animate-float-left shadow-lg'>
//             <img 
//               src="/assets/Creator/RI1.svg" 
//               className='rounded-lg' 
//               alt="Puma Scoot product" 
//             />
//             <span className='text-[16px] font-[600] font-Causten'>Puma Scoot</span>
//             <button className='bg-black text-white w-[75px] h-[32px] max-sm:h-[20px] rounded-[14px] text-[12px] font-[400] font-Causten px-[12px] max-sm:px-[5px] max-sm:w-[60px] hover:bg-gray-800 transition-colors'>
//               Buy Now
//             </button>
//           </div>

//           {/* Twitch floating element */}
//           <div className='absolute bg-white flex items-center gap-[8px] p-[8px] rounded-[14px] w-[167px] h-[50px] max-sm:w-[100px] max-sm:h-[35px] left-[280px] top-[170px] max-sm:left-[150px] max-sm:top-[125px] animate-float-right shadow-lg'>
//             <img 
//               src="/assets/Icons/TwitchLogo.png" 
//               className='h-[34px] w-[34px] max-sm:h-[20px] max-sm:w-[20px]' 
//               alt="Twitch logo" 
//             />
//             <span className='text-[1rem] font-medium'>Twitch</span>
//           </div>

//           {/* YouTube floating element */}
//           <div className='absolute bg-white flex items-center gap-[10px] p-[8px] rounded-[14px] w-[167px] h-[50px] left-[370px] top-[280px] max-sm:left-[205px] max-sm:top-[240px] max-sm:w-[140px] max-sm:h-[32px] animate-float-right shadow-lg'>
//             <img 
//               src="/assets/Icons/YoutubeLogo.png" 
//               className='h-[30px] w-[42px] max-sm:h-[23px] max-sm:w-[25px]' 
//               alt="YouTube logo" 
//             />
//             <span className='text-[1rem] font-medium'>Youtube</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default PostHeroSectionAnimation