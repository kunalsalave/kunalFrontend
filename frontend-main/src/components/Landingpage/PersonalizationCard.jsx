// import React from 'react';
// import { motion } from 'framer-motion';

// const cardVariants = {
//   offscreen: {
//     opacity: 0,
//     y: 80,
//   },
//   onscreen: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: 'easeOut',
//     },
//   },
// };

// const FeaturesSection = () => {
//   return (
//     <section className="py-4 max-sm:mb-[-300px] bg-white overflow-x-hidden max-sm:mt-[-80px] ">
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
//       `}</style>
//       <div className='"w-full h-screen flex justify-center items-center max-sm:pb-[400px] '>
        
//           <div className="relative flex justify-center items-center  max-sm:w-[300px] max-sm:h-[300px] max-sm:pt-[60px]  ">
//             <img src="/assets/Customize Folder Final/1.svg" className='max-sm:w-[250px] w-[616px] h-[498px] mb-[-190px] max-xl:mb-[-100px] max-sm ' />
//             {/* Now these are positioned relative to the 1.svg container */}
//             <img src="/assets/Customize Folder Final/4.svg" className="absolute top-[65px] w-[230px] h-[60px] left-[70px] max-sm:left-[30px] max-sm:top-[-70px] animate-float-left " />
//             <img src="/assets/Customize Folder Final/2.svg" className="absolute top-[110px]  w-[200px] h-[60px] left-[330px] max-sm:left-[150px] max-sm:bottom-[450px] animate-float-right " />
//             <img src="/assets/Customize Folder Final/3.svg" className="absolute top-[250px] w-[280px] h-[85px] left-[100px] max-sm:left-[100px] animate-float-left-delayed " />
//           </div>

        

//       </div>
//     </section>
//   );
// };

// export default FeaturesSection;






// import React, { useState } from 'react';
// import { motion } from 'framer-motion';

// const cardVariants = {
//   offscreen: {
//     opacity: 0,
//     y: 80,
//   },
//   onscreen: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: 'easeOut',
//     },
//   },
// };

// const FeaturesSection = () => {
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     <section className="py-4 max-sm:mb-[-300px] bg-white overflow-x-hidden max-sm:mt-[-80px] ">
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

//         /* Smooth transition for hover effects */
//         .hover-svg {
//           transition: opacity 0.3s ease, transform 0.3s ease;
//         }

//         .main-svg:hover {
//           transform: scale(1.02);
//           transition: all 0.3s ease;
//         }
//       `}</style>
//       <div className="w-full h-screen flex justify-center items-center max-sm:pb-[400px] ">
        
//           <div className="relative flex justify-center items-center max-sm:w-[300px] max-sm:h-[300px] max-sm:pt-[60px]">
//             <img 
//               src="/assets/Customize Folder Final/1.svg" 
//               className='max-sm:w-[250px] w-[616px] h-[498px] mb-[-190px] max-xl:mb-[-100px] main-svg cursor-pointer'
//               onMouseEnter={() => setIsHovered(true)}
//               onMouseLeave={() => setIsHovered(false)}
//             />
            
//             {/* These SVGs only appear on hover */}
//             <img 
//               src="/assets/Customize Folder Final/4.svg" 
//               className={`absolute top-[65px] w-[230px] h-[60px] left-[70px] max-sm:left-[30px] max-sm:top-[-70px] hover-svg ${
//                 isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
//               }`}
//             />
//             <img 
//               src="/assets/Customize Folder Final/2.svg" 
//               className={`absolute top-[110px] w-[200px] h-[60px] left-[330px] max-sm:left-[150px] max-sm:bottom-[450px] hover-svg ${
//                 isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
//               }`}
//             />
//             <img 
//               src="/assets/Customize Folder Final/3.svg" 
//               className={`absolute top-[250px] w-[280px] h-[85px] left-[100px] max-sm:left-[100px] hover-svg ${
//                 isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
//               }`}
//             />
//           </div>

//       </div>
//     </section>
//   );
// };

// export default FeaturesSection;



// import React, { useState } from 'react';
// import { motion } from 'framer-motion';

// const cardVariants = {
//   offscreen: {
//     opacity: 0,
//     y: 80,
//   },
//   onscreen: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: 'easeOut',
//     },
//   },
// };

// const FeaturesSection = () => {
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     // <section className="py-4  bg-white overflow-x-hidden  ">
// <section className=" bg-white overflow-hidden">
//     <style jsx>{`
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

//         /* Smooth transition for hover effects */
//         .hover-svg {
//           transition: opacity 0.3s ease, transform 0.3s ease;
//         }

//         .main-svg:hover {
//           transform: scale(1.02);
//           transition: all 0.3s ease;
//         }
//       `}</style>
//       {/* <div className="w-full h-full flex justify-center items-center max-sm:pb-[0px] mt-[30px] ">
        
//           <div className="relative flex justify-center items-center max-sm:w-[300px] max-sm:h-[300px] max-sm:pt-[0px]">
//             <img 
//               src="/assets/Customize Folder Final/1.svg" 
//               className='max-sm:w-[250px] w-[616px] h-full   main-svg cursor-pointer'
//               onMouseEnter={() => setIsHovered(true)}
//               onMouseLeave={() => setIsHovered(false)}
//             />
            
            
//             <img 
//               src="/assets/Customize Folder Final/4.svg" 
//               className={`absolute top-[65px] w-[230px] h-[60px] left-[70px] max-sm:left-[-40px] max-sm:top-[35px] hover-svg ${
//                 isHovered ? 'scale-110' : 'scale-100'
//               }`}
//             />
//             <img 
//               src="/assets/Customize Folder Final/2.svg" 
//               className={`absolute top-[110px] w-[200px] h-[60px] left-[330px] max-sm:left-[130px] max-sm:bottom-[450px] hover-svg ${
//                 isHovered ? 'scale-110' : 'scale-100'
//               }`}
//             />
//             <img 
//               src="/assets/Customize Folder Final/3.svg" 
//               className={`absolute top-[250px] w-[280px] h-[85px] left-[100px] max-sm:left-[-13px] hover-svg ${
//                 isHovered ? 'scale-110' : 'scale-100'
//               }`}
//             />
//           </div>

//       </div>
//     </section> */}

    
//   <div className="w-full flex justify-center items-center mt-[10px]">
//     <div className="relative flex justify-center items-center 
//                     max-sm:w-[300px] max-sm:h-[500px] 
//                     overflow-hidden">   {/* important */}
      
//       <img 
//         src="/assets/Customize Folder Final/1.svg" 
//         className="max-sm:w-[250px] w-full  main-svg cursor-pointer" 
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//       />

//       {/* Overlay SVGs */}
//       <img 
//         src="/assets/Customize Folder Final/4.svg" 
//         className={`absolute top-[65px] w-[230px] h-[60px] left-[70px] max-sm:left-[-40px] max-sm:top-[35px] hover-svg ${
//           isHovered ? 'scale-110' : 'scale-100'
//         }`}
//       />
//       <img 
//         src="/assets/Customize Folder Final/2.svg" 
//         className={`absolute top-[110px] w-[200px] h-[60px] left-[330px] max-sm:left-[130px] hover-svg ${
//           isHovered ? 'scale-110' : 'scale-100'
//         }`}
//       />
//       <img 
//         src="/assets/Customize Folder Final/3.svg" 
//         className={`absolute top-[250px] w-[280px] h-[85px] left-[100px] max-sm:left-[-13px] hover-svg ${
//           isHovered ? 'scale-110' : 'scale-100'
//         }`}
//       />
//     </div>
//   </div>
// </section>

//   );
// };

// export default FeaturesSection;


import React, { useState } from 'react';
import { motion } from 'framer-motion';

const cardVariants = {
  offscreen: {
    opacity: 0,
    y: 80,
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

const FeaturesSection = () => {
  const [mainHovered, setMainHovered] = useState(false);
  const [svg2Hovered, setSvg2Hovered] = useState(false);
  const [svg3Hovered, setSvg3Hovered] = useState(false);
  const [svg4Hovered, setSvg4Hovered] = useState(false);

  return (
    <section className="  ">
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

        /* Enhanced hover effects with directional animations */
        .hover-svg {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }

        .main-svg:hover {
          transform: scale(1.02);
          transition: all 0.3s ease;
        }

        /* Individual directional animations */
        .svg-2 {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .svg-2:hover {
          transform: translateX(15px) scale(1.08);
          filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.15));
        }

        .svg-3 {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .svg-3:hover {
          transform: translateY(15px) scale(1.08);
          filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.15));
        }

        .svg-4 {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .svg-4:hover {
          transform: translateX(-15px) translateY(-10px) scale(1.08);
          filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.15));
        }
      `}</style>
      
      {/* <div className="w-full flex justify-center items-center mt-[10px]"> */}
        <div className="relative flex justify-center items-center 
                        max-sm:w-[300px] max-sm:h-[500px]  overflow-visible 3xl-w-[299px] 3xl-h-[600px]  
                        ">
          <div className="relative flex justify-center items-center 
                w-full h-[450px] 
                max-sm:w-[320px] max-sm:h-[600px] overflow-visible">

          <img 
            src="/assets/Customize Folder Final/1.svg" 
            className="max-sm:w-[250px] w-full h-[450px] cursor-pointer  3xl:w-[350px] 3xl:h-[600px]" 
            onMouseEnter={() => setMainHovered(true)}
            onMouseLeave={() => setMainHovered(false)}
          />

          {/* SVG 4 - Top left Color (moves left and up) */}
          <img 
            src="/assets/Customize Folder Final/4.svg" 
            className="absolute top-[20px] w-[230px] h-[60px] max-sm:w-[200px] max-sm:h-[45px] 3xl:w-[299px] 3xl:h-[90px]  left-[60px] 
                       max-sm:left-[-45px] max-sm:top-[65px] 
                       hover-svg svg-4 3xl:left-[290px] 3xl:top-[-40px]" 
            onMouseEnter={() => setSvg4Hovered(true)}
            onMouseLeave={() => setSvg4Hovered(false)}
          />
          
          {/* SVG 2 - Top right (moves right) */}
          <img 
            src="/assets/Customize Folder Final/2.svg" 
            className="absolute top-[80px] w-[200px] h-[60px] max-sm:w-[180px] max-sm:h-[45px]  3xl:w-[300px] 3xl:h-[90px] left-[310px] 
                       max-sm:left-[120px] max-sm:top-[150px] 
                       hover-svg svg-2 3xl:left-[650px] 3xl:top-[0px]"
            onMouseEnter={() => setSvg2Hovered(true)}
            onMouseLeave={() => setSvg2Hovered(false)}
          />
          
          {/* SVG 3 -Layout Bottom (moves down) */}
          <img 
            src="/assets/Customize Folder Final/3.svg" 
            className="absolute top-[280px] w-[280px] h-[85px] 3xl:w-[320px] 3xl:h-[130px] right-[150px] 
                       max-sm:left-[5px] max-sm:top-[340px]
                       hover-svg svg-3 3xl:right-[450px] 3xl:top-[250px]"
            onMouseEnter={() => setSvg3Hovered(true)}
            onMouseLeave={() => setSvg3Hovered(false)}
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;



