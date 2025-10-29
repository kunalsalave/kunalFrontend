import React, { useState } from 'react';
import PostHeroSectionAnimation from './PostHeroSectionAnimation';
import { useNavigate } from 'react-router-dom';

export default function SocialAddressLanding() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
   const handleGetStarted = () => {
    navigate('/signup', { state: { username: username } });
  };
  return (
    <div className="h-auto 2xl:h-[900px] bg-purple-50 flex items-center justify-center p-4 font-Causten ">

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

      <div className="max-w-6xl w-full mt-[40px] font-Causten ">
        {/* Desktop: Side by side, Mobile: Stacked */}
        <div className="flex flex-col lg:flex-row items-center  justify-between lg:space-x-16 lg:space-y-0">

          {/* Phone Mockup - Top on mobile, Left on desktop */}
          {/* <div className="flex-1 max-w-md flex justify-center  lg:justify-start  h-auto max-sm:pb-[-80px]">
            <div className="  top-[0px] left-[-10px]  ">
              
              <PostHeroSectionAnimation/>
            </div>
          </div>
       */}


 {/* scale-100 
    xl:scale-105 
    2xl:scale-110 
    min-[2560px]:scale-125 
    min-[3440px]:scale-135 */}

       <div className="flex-1 max-w-md flex justify-center lg:justify-start h-auto max-sm:pb-[-80px]">
  <div className="top-[0px] left-[-10px]">
    <PostHeroSectionAnimation/>
  </div>
</div>

          {/* Content - Bottom on mobile, Right on desktop */}
          <div className="flex-1 max-w-lg text-center lg:text-left mt-[-10px]">
            <div className="space-y-6 lg:space-y-8">
              {/* Heading */}
              <div>
                <h1 className="font-Causten text-[3rem] font-[600] mt-[20px]  leading-tight">
                  What's your Social Address?{' '}
                  <span className="bg-hero-purple-radial bg-clip-text text-transparent hover:from-pink-500 hover:to-purple-600">Get Now.</span>
                </h1>
              </div>

              {/* Subheading */}
              <div>
                <p className='font-Causten font-normal max-sm:text-left max-sm:mt-[-11px] text-[1.25rem] leading-6 tracking-normal text-[ #11181C ] '>
                  {/* Create a dynamic, mobile-friendly page that keeps your audience engaged and connected */}
                  Build a sleek, mobile-ready page that keeps your audience engaged and connected
                </p>
              </div>

              {/* Input and Button */}
              <div className="flex flex-col sm:flex-row gap-4 items-center">
  <input
    type="text"
    placeholder="socialaddress.ai/yourname"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
    style={{
      boxShadow: '0px 1px 2px 0px #0000000D',
      paddingLeft: "10px"
    }}
    className="flex
               px-4 lg:px-6 2xl:px-6 2xl:my-3
               h-[48px] max-sm:w-[300px] 2xl:h-[52px]
               border-2 border-gray-200
               rounded-xl
               text-black placeholder-[#11181C]
               focus:border-purple-400 focus:outline-none
               text-base 3xl:text-2xl"
  />
  <button 
    onClick={handleGetStarted} 
    className="bg-gradient-to-r from-pink-400 to-purple-500
               hover:from-pink-500 hover:to-purple-600
               text-white px-6
               h-[48px] 2xl:h-[50px]
               rounded-xl font-semibold text-base
               transition-colors duration-200 shadow-lg whitespace-nowrap
               lg:w-[129px] 2xl:w-[188px]
               flex justify-center items-center
               lg:rounded-[12px]
               lg:gap-2 3xl:text-2xl">
    Get Started
  </button>
</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



// import React, { useState } from 'react';

// // Mock component for demonstration
// const PostHeroSectionAnimation = () => (
//   <div className="w-64 h-96 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl shadow-xl animate-float-right flex items-center justify-center">
//     <div className="text-white text-center p-4">
//       <div className="w-12 h-12 bg-white rounded-full mb-4 mx-auto opacity-80"></div>
//       <p className="text-sm">Phone Mockup Animation</p>
//     </div>
//   </div>
// );

// export default function SocialAddressLanding() {
//   const [username, setUsername] = useState('');
  
//   const handleGetStarted = () => {
//     console.log('Navigate to signup');
//     // In your actual app, you would use navigate("/signup")
//   };

//   return (
//     <div className="h-auto 2xl:h-[900px] bg-purple-50 flex items-center justify-center p-4 font-sans">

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
//            @keyframes float-up-down {
//     0% { 
//       transform: translateY(0px) rotate(0deg) scale(1);
//       filter: brightness(1);
//     }
//     50% { 
//       transform: translateY(-15px) rotate(2deg) scale(1.05);
//       filter: brightness(1.2);
//     }
//     100% { 
//       transform: translateY(0px) rotate(0deg) scale(1);
//       filter: brightness(1);
//     }
//   }

//   @keyframes float-up-down-left {
//     0% { 
//       transform: translateY(0px) rotate(0deg) scale(1);
//       filter: brightness(1) hue-rotate(0deg);
//     }
//     50% { 
//       transform: translateY(-20px) rotate(-3deg) scale(1.08);
//       filter: brightness(1.3) hue-rotate(15deg);
//     }
//     100% { 
//       transform: translateY(0px) rotate(0deg) scale(1);
//       filter: brightness(1) hue-rotate(0deg);
//     }
//   }

//   @keyframes float-up-down-delayed {
//     0% { 
//       transform: translateY(0px) rotate(0deg) scale(1);
//       filter: brightness(1) saturate(1);
//     }
//     50% { 
//       transform: translateY(-18px) rotate(4deg) scale(1.06);
//       filter: brightness(1.25) saturate(1.3);
//     }
//     100% { 
//       transform: translateY(0px) rotate(0deg) scale(1);
//       filter: brightness(1) saturate(1);
//     }
//   }

//   @keyframes pulse-up-down {
//     0%, 100% { 
//       opacity: 0.4; 
//       transform: translateY(0px) scale(1); 
//       box-shadow: 0 0 10px rgba(255,255,255,0.3);
//     }
//     50% { 
//       opacity: 0.9; 
//       transform: translateY(-12px) scale(1.3); 
//       box-shadow: 0 0 25px rgba(255,255,255,0.7);
//     }
//   }

//   @keyframes bounce-up-down {
//     0% { 
//       transform: translateY(0px) scale(1); 
//       filter: brightness(1);
//     }
//     25% { 
//       transform: translateY(-8px) scale(1.1); 
//       filter: brightness(1.3);
//     }
//     50% { 
//       transform: translateY(-16px) scale(1.2); 
//       filter: brightness(1.5);
//     }
//     75% { 
//       transform: translateY(-8px) scale(1.1); 
//       filter: brightness(1.3);
//     }
//     100% { 
//       transform: translateY(0px) scale(1); 
//       filter: brightness(1);
//     }
//   }

//   .animate-float-right {
//     animation: float-up-down 2.5s ease-in-out infinite;
//     animation-delay: 0s;
//   }

//   .animate-float-left {
//     animation: float-up-down-left 3s ease-in-out infinite;
//     animation-delay: 0.5s;
//   }

//   .animate-float-left-delayed {
//     animation: float-up-down-delayed 3.5s ease-in-out infinite;
//     animation-delay: 1s;
//   }

//   .animate-pulse-slow {
//     animation: pulse-up-down 2s ease-in-out infinite;
//     animation-delay: 0s;
//   }

//   .animate-bounce-slow {
//     animation: bounce-up-down 2.5s ease-in-out infinite;
//     animation-delay: 0.3s;
//   }

//   /* Hover effects for extra interactivity */
//   .animate-float-right:hover {
//     animation-duration: 1.5s;
//     transform: scale(1.15);
//     transition: all 0.3s ease;
//   }

//   .animate-float-left:hover, .animate-float-left-delayed:hover {
//     animation-duration: 2s;
//     transform: scale(1.15);
//     transition: all 0.3s ease;
//   }

//   .bg-hero-purple-radial {
//     background: radial-gradient(circle, #a855f7 0%, #ec4899 100%);
//   }
//       `}</style>

//       <div className="max-w-6xl w-full mt-[40px] font-sans">
//         {/* Desktop: Side by side, Mobile: Stacked */}
//         <div className="flex flex-col lg:flex-row items-center justify-between 
//                         gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-16 
//                         lg:space-y-0">

//           {/* Phone Mockup - Top on mobile, Left on desktop */}
//           <div className="flex-1 max-w-md flex justify-center lg:justify-start h-auto max-sm:pb-[-80px]">
//             <div className="top-[0px] left-[-10px]">
//               <PostHeroSectionAnimation/>
//             </div>
//           </div>

//           {/* Content - Bottom on mobile, Right on desktop */}
//           <div className="flex-1 max-w-lg text-center lg:text-left mt-[-10px]">
//             <div className="space-y-6 lg:space-y-8">
//               {/* Heading */}
//               <div>
//                 <h1 className="text-3xl sm:text-4xl lg:text-5xl 3xl:text-7xl font-sans mt-[20px] leading-tight">
//                   What's your Social Address?{' '}
//                   <span className="bg-hero-purple-radial bg-clip-text text-transparent hover:from-pink-500 hover:to-purple-600">Get Now.</span>
//                 </h1>
//               </div>

//               {/* Subheading */}
//               <div>
//                 <p className='font-sans font-normal max-sm:text-left max-sm:mt-[-11px] text-lg sm:text-xl leading-6 tracking-normal text-[#11181C] 3xl:text-4xl'>
//                   Build a sleek, mobile-ready page that keeps your audience engaged and connected
//                 </p>
//               </div>

//               {/* Input and Button */}
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <input
//                   type="text"
//                   placeholder="socialaddress.ai/yourname"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   style={{
//                     boxShadow: '0px 1px 2px 0px #0000000D',
//                     paddingLeft: "10px"
//                   }}
//                   className="flex-1
//                              px-4 lg:px-6 2xl:px-6 2xl:my-3
//                              h-[48px] 2xl:h-[52px]
//                              border-2 border-gray-200
//                              rounded-xl
//                              text-black placeholder-[#11181C]
//                              focus:border-purple-400 focus:outline-none
//                              text-base leading-[48px] 3xl:text-2xl"
//                 />

//                 <button onClick={handleGetStarted} className="bg-gradient-to-r from-pink-400 to-purple-500 
//                          hover:from-pink-500 hover:to-purple-600 
//                          text-white px-6 py-3 
//                          rounded-xl font-semibold text-base 
//                          transition-colors duration-200 shadow-lg whitespace-nowrap
                          
//                          lg:w-[129px] lg:h-[48px] 2xl:w-[188px] 2xl:h-[52px] 
//                          flex justify-center items-center
//                          lg:rounded-[12px] 
//                          lg:gap-2 3xl:text-2xl">
//                   Get Started
//                 </button>

//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }