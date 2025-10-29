
// ----------------------------------------------------------------------------------------------------------------------
// import React, { useState, useEffect, useRef } from 'react';
// import { motion } from 'framer-motion';
// import LinkIcon from '/assets/Link.svg'; // Adjust path as needed
// // import SecondAnimation from './SecondAnimation.jsx'
// import PersonalizationPage from './PersonalizationPage.jsx';
// import PersonalizationCard from './PersonalizationCard.jsx';
// import AutoShufflingCards from './PIX.jsx';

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


// export default function SpaceStyleStoryPage() {
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [isHovering, setIsHovering] = useState(false);
//   const intervalRef = useRef(null);
  
//   // Array of overlay images (13.svg and 14.svg will appear on mobile screen)
//   const overlayImages = [
//   "/assets/Connect/13.png", // First overlay image
//   "/assets/Connect/14.png"  // Second overlay image
// ];

  
  
//   useEffect(() => {
//   // Always cycle images automatically
//   intervalRef.current = setInterval(() => {
//     setCurrentImageIndex((prevIndex) => (prevIndex + 1) % overlayImages.length);
//   }, 1000); // 1 second interval
  
//   // Cleanup function
//   return () => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//     }
//   };
// }, [overlayImages.length]); // Only depends on overlayImages.length

  
//   const handleMouseEnter = () => {
//     setIsHovering(true);
//   };
  
//   const handleMouseLeave = () => {
//     setIsHovering(false);
//   };
  
//   return (
    
//     <div className="min-h-screen bg-puple-50 ">
//       {/* Hero Section */}

      
//       <div className="px-8 py-10 max-w-7xl mx-auto text-center ">
//         <h1 className="font-Causten font-semibold text-4xl leading-snug tracking-normal text-center">
//           Your Space. Your Style. Your Story.
//         </h1>
//         <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
//           Every feature you need to personalize, analyze, and grow your Social Address-powered by intelligent AI and designed for creators,brands and businesses
//         </p>
//       </div>

//       {/* Feature Sections */}
//       <div className="px-8 py-[32px] max-w-7xl mx-auto space-y-[50px] mt-[-80px] max-sm:mt-[20px] flex flex-col gap-[30px] 2xl:mb-[70px] max-sm:pb-[-40px]">

//         {/* Feature 1 - Image Left, Content Right */}
//         <div className="grid grid-cols-1 lg:grid-cols-2  items-center  py-[0px] max-sm:mt-[-20px]">
//           <div className="order-2 lg:order-1 max-sm:mx-auto max-sm:mt-[60px]">
//             <div className="bg-white rounded-3xl">
//               {/* <img src="/assets/Customize Folder Final/2.svg" alt="" /> */}
//              <PersonalizationCard/>

//             </div>
//           </div>
//           <div className="order-1 lg:order-2 ">
//             <div className="w-[56px] h-[56px] mt-[153px]  flex items-center justify-center flex-shrink-0 bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600">
//               <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
//             </div>
//             <div className="flex items-start space-x-4">
//               <div>
//                 <h3 className="text-2xl font-Causten font-bold text-[#000000]  mb-4 pt-[10px] lg:text-[36px]">
//                   Customize your digital space to reflect your style
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   promote your work, express your brand, and control what your audience sees first.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Feature 2 - Content Left, Image Right */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center mt-[-120px] ">
//           <div className="order-1">
//              <div className="w-[56px] h-[56px] bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0"> 
//               <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
//             </div> 
            
//             <div className="flex items-start space-x-4">
//               <div>
//                 <h3 className="text-2xl font-Causten font-bold text-[#000000] mb-4 mt-[23px]">
//                   Showcase your Portfolios to the Customer for more reach
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                  Upload and showcase photos, videos, GIFs with PIX gallery, design posts with PIXe editor, and maintain live visuals across all social pages.
//                 </p>
//               </div>
//             </div>
//           </div>
//           <div className="order-2">
//             <div className=" rounded-2xl  flex items-center justify-center">
//               <AutoShufflingCards/>
//             </div> 
//           </div>
//         </div>

        
// <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center mt-[-120px] max-sm:pt-[100px]">
//   <div className="order-2 lg:order-1">
//     <div className="bg-white rounded-2xl h-[384px] w-full flex items-center justify-center overflow-hidden cursor-pointer relative">
//       {/* Background image - 12.svg (always visible) */}
//       <img 
//         src="/assets/Connect/12.svg"
//         alt="Mobile background"
//         className="w-full h-full  object-contain rounded-2xl "
//       />
      
//       {/* Overlay images - 13.svg and 14.svg positioned over mobile screen */}
//       {/* <div className="absolute inset-0 flex items-center justify-center ">
//         <div className="relative w-[35%] h-[55%] max-sm:w-[42%] max-sm:h-[35%] "> 
//           <img 
//             src={overlayImages[currentImageIndex]}
//             alt={`Mobile screen content ${currentImageIndex === 0 ? '13' : '14'}`}
//             className="w-full  object-cover transition-opacity duration-300 rounded-lg h-[300px] mt-[8px] bg-transparent  "
//           />
//         </div>
//       </div> */}
//       <div className="absolute inset-0 flex items-center justify-center">
//   {/* <div className="relative w-[35%] h-[55%] max-sm:w-[42%] max-sm:h-[35%]">
//     <img
//       src={overlayImages[currentImageIndex]}
//       alt={`Mobile screen content ${currentImageIndex === 0 ? '13' : '14'}`}
//       className={`w-full object-cover transition-opacity duration-300 rounded-lg mt-[8px] bg-transparent 
//         ${currentImageIndex === 0 
//           ? 'h-[300px]  ' // Classes for image 13
//           : ' my-auto h-[60px] '} // Classes for image 14
//       `}
//     />
//   </div> */}

//   {/* <div className={`relative w-[35%] h-[55%] max-sm:w-[42%] max-sm:h-[35%] 
//     ${currentImageIndex !== 0 ? 'flex items-center justify-center' : ''}`}>
//   <img
//     src={overlayImages[currentImageIndex]}
//     alt={`Mobile screen content ${currentImageIndex === 0 ? '13' : '14'}`}
//     className={`w-full object-cover transition-opacity duration-300 rounded-lg mt-[8px] bg-transparent 
//       ${currentImageIndex === 0 
//         ? 'h-[300px] max-sm:h-[180px]' // Classes for image 13
//         : 'h-[100px] w-auto mt-[100px] max-sm:h-[80px]'} // Classes for image 14
//     `}
//   />
// </div> */}

// <div
//   className={`relative w-[35%] h-[52%] max-sm:w-[42%] max-sm:h-[35%] 
//     ${currentImageIndex !== 0 ? 'flex items-center justify-center' : ''}`}
// >
//   {currentImageIndex === 0 ? (
//     // Image 13
//     <img
//       src={overlayImages[0]} // assuming index 0 is 13.svg
//       alt="Mobile screen content 13"
//       className="h-[300px] max-sm:h-[180px] w-full object-cover transition-opacity duration-300 rounded-lg mt-[4px] bg-transparent"
//     />
//   ) : (
//     // Instead of 14.svg → Show Black Box
//     <div className="w-[240px] h-[140px] bg-transparent border-2 rounded-[16px] mt-[130px]">
//       <div className="flex justify-between p-[10px] ">
//         <img
//           src="/assets/Connect/airdrop.svg"
//           className="w-[40px] h-[40px] "
//           alt=""
//         />
//         <div className="bg-white rounded-[8px] w-[70px] h-[70px]"></div>
//       </div>
//       <div className="flex justify-evenly mt-[10px]">
//         <button className="text-white h-[25px] w-[80px] rounded-[10px] bg-gray-600">
//           Decline
//         </button>
//         <button className="text-white h-[25px] w-[80px] bg-[#48748D] rounded-[10px]">
//           Accept
//         </button>
//       </div>
//     </div>
//   )}
// </div>


// </div>


//     </div>
//   </div>
//   <div className="order-1 lg:order-2">
//     <div className="w-[56px] h-[56px] bg-hero-purple-radial hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0">
//       <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
//     </div>
//     <div className="flex items-start space-x-4">
//       <div>
//         <h3 className="text-2xl font-Causten font-bold text-[#000000] mb-4 mt-[23px]">
//           Connect more people Share your Identity
//         </h3>
//         <p className="text-gray-600 leading-relaxed">
//           Create custom templates instantly from text using SAM AI—ideal for creators, brands, and businesses to build their pages without coding.
//         </p>
//       </div>
//     </div>
//   </div>
// </div>
//       </div>
//     </div>
    
//   );
// }


// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import LinkIcon from '/assets/Link.svg';
// import PersonalizationCard from './PersonalizationCard.jsx';
// import AutoShufflingCards from './PIX.jsx';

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

// export default function SpaceStyleStoryPage() {
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [isHovering, setIsHovering] = useState(false);
//   const [animationState, setAnimationState] = useState('showing13'); // 'showing13', 'airdropAppear', 'buttonClick', 'slideAway'
//   const [isAcceptClicked, setIsAcceptClicked] = useState(false);
//   const intervalRef = useRef(null);
  
//   const overlayImages = [
//     "/assets/Connect/13.png",
//     "/assets/Connect/14.png"
//   ];

//   useEffect(() => {
//     const animationCycle = () => {
//       // Clear any existing interval
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//       }

//       // Start the animation cycle
//       const runCycle = () => {
//         // Phase 1: Show 13.svg for 2 seconds
//         setAnimationState('showing13');
//         setCurrentImageIndex(0);
        
//         setTimeout(() => {
//           // Phase 2: Airdrop appears
//           setAnimationState('airdropAppear');
//           setCurrentImageIndex(1);
//           setIsAcceptClicked(false);
          
//           setTimeout(() => {
//             // Phase 3: Accept button gets clicked
//             setAnimationState('buttonClick');
//             setIsAcceptClicked(true);
            
//             setTimeout(() => {
//               // Phase 4: Component slides away
//               setAnimationState('slideAway');
              
//               setTimeout(() => {
//                 // Cycle back to beginning
//                 runCycle();
//               }, 1000); // Slide away duration
//             }, 1000); // Button click hold duration
//           }, 1500); // Time before button click
//         }, 2000); // Time showing 13.svg
//       };

//       runCycle();
//     };

//     animationCycle();

//     // Cleanup function
//     return () => {
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//       }
//     };
//   }, []);

//   const handleMouseEnter = () => {
//     setIsHovering(true);
//   };
  
//   const handleMouseLeave = () => {
//     setIsHovering(false);
//   };

//   // Animation variants for the airdrop component
//   const airdropVariants = {
//     appear: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         type: "spring",
//         damping: 15,
//         stiffness: 100,
//         duration: 0.8
//       }
//     },
//     slideAway: {
//       opacity: 0,
//       x: 300,
//       scale: 0.8,
//       transition: {
//         duration: 1,
//         ease: "easeInOut"
//       }
//     },
//     initial: {
//       opacity: 0,
//       y: -50,
//       scale: 0.8
//     }
//   };

//   // Button animation variants
//   const buttonVariants = {
//     normal: {
//       scale: 1,
//       backgroundColor: "#48748D",
//       transition: { duration: 0.2 }
//     },
//     clicked: {
//       scale: 0.95,
//       backgroundColor: "#2D4A5C",
//       transition: { duration: 0.2 }
//     }
//   };
  
//   return (
//     <div className="min-h-screen bg-puple-50 ">
//       {/* Hero Section */}
//       <div className="px-8 py-10 max-w-7xl mx-auto text-center ">
//         <h1 className="font-Causten font-semibold text-4xl leading-snug tracking-normal text-center">
//           Your Space. Your Style. Your Story.
//         </h1>
//         <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
//           Every feature you need to personalize, analyze, and grow your Social Address-powered by intelligent AI and designed for creators,brands and businesses
//         </p>
//       </div>

//       {/* Feature Sections */}
//       <div className="px-8 py-[32px] max-w-7xl mx-auto space-y-[50px] mt-[-80px] max-sm:mt-[20px] flex flex-col gap-[30px] 2xl:mb-[70px] max-sm:pb-[-40px]">

//         {/* Feature 1 - Image Left, Content Right */}
//         <div className="grid grid-cols-1 lg:grid-cols-2  items-center  py-[0px] max-sm:mt-[-20px]">
//           <div className="order-2 lg:order-1 max-sm:mx-auto max-sm:mt-[60px]">
//             <div className="bg-white rounded-3xl">
//              <PersonalizationCard/>
//             </div>
//           </div>
//           <div className="order-1 lg:order-2 ">
//             <div className="w-[56px] h-[56px] mt-[153px]  flex items-center justify-center flex-shrink-0 bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600">
//               <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
//             </div>
//             <div className="flex items-start space-x-4">
//               <div>
//                 <h3 className="text-2xl font-Causten font-bold text-[#000000]  mb-4 pt-[10px] lg:text-[36px]">
//                   Customize your digital space to reflect your style
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   promote your work, express your brand, and control what your audience sees first.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Feature 2 - Content Left, Image Right */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center mt-[-120px] ">
//           <div className="order-1">
//              <div className="w-[56px] h-[56px] bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0"> 
//               <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
//             </div> 
            
//             <div className="flex items-start space-x-4">
//               <div>
//                 <h3 className="text-2xl font-Causten font-bold text-[#000000] mb-4 mt-[23px]">
//                   Showcase your Portfolios to the Customer for more reach
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                  Upload and showcase photos, videos, GIFs with PIX gallery, design posts with PIXe editor, and maintain live visuals across all social pages.
//                 </p>
//               </div>
//             </div>
//           </div>
//           <div className="order-2">
//             <div className=" rounded-2xl  flex items-center justify-center">
//               <AutoShufflingCards/>
//             </div> 
//           </div>
//         </div>

//         {/* Feature 3 - Animated Connect Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center mt-[-120px] max-sm:pt-[100px]">
//           <div className="order-2 lg:order-1">
//             <div className="bg-white rounded-2xl h-[384px] w-full flex items-center justify-center overflow-hidden cursor-pointer relative">
//               {/* Background image - 12.svg (always visible) */}
//               <img 
//                 src="/assets/Connect/12.svg"
//                 alt="Mobile background"
//                 className="w-full h-full object-contain rounded-2xl"
//               />
              
//               {/* Overlay content */}
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="relative w-[35%] h-[52%] max-sm:w-[42%] max-sm:h-[35%] flex items-center justify-center">
//                   <AnimatePresence mode="wait">
//                     {animationState === 'showing13' && (
//                       <motion.img
//                         key="image13"
//                         src={overlayImages[0]}
//                         alt="Mobile screen content 13"
//                         className="h-[300px] max-sm:h-[180px] w-full object-cover rounded-lg mt-[4px] bg-transparent"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         transition={{ duration: 0.5 }}
//                       />
//                     )}
                    
//                     {(animationState === 'airdropAppear' || animationState === 'buttonClick' || animationState === 'slideAway') && (
//                       <motion.div
//                         key="airdrop"
//                         className="w-[240px] h-[140px] bg-transparent border-2 rounded-[16px] mt-[130px]"
//                         variants={airdropVariants}
//                         initial="initial"
//                         animate={animationState === 'slideAway' ? 'slideAway' : 'appear'}
//                       >
//                         <div className="flex justify-between p-[10px]">
//                           <motion.img
//                             src="/assets/Connect/airdrop.svg"
//                             className="w-[40px] h-[40px]"
//                             alt="Airdrop icon"
//                             animate={{ 
//                               rotate: animationState === 'airdropAppear' ? [0, 10, -10, 0] : 0 
//                             }}
//                             transition={{ 
//                               duration: 0.5, 
//                               repeat: animationState === 'airdropAppear' ? 2 : 0 
//                             }}
//                           />
//                           <div className="bg-white rounded-[8px] w-[70px] h-[70px] shadow-sm"></div>
//                         </div>
//                         <div className="flex justify-evenly mt-[10px]">
//                           <motion.button 
//                             className="text-white h-[25px] w-[80px] rounded-[10px] bg-gray-600 text-sm font-medium"
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                           >
//                             Decline
//                           </motion.button>
//                           <motion.button 
//                             className="text-white h-[25px] w-[80px] rounded-[10px] text-sm font-medium"
//                             variants={buttonVariants}
//                             animate={isAcceptClicked ? 'clicked' : 'normal'}
//                             whileHover={!isAcceptClicked ? { scale: 1.05 } : {}}
//                           >
//                             Accept
//                           </motion.button>
//                         </div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="order-1 lg:order-2">
//             <div className="w-[56px] h-[56px] bg-hero-purple-radial hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0">
//               <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
//             </div>
//             <div className="flex items-start space-x-4">
//               <div>
//                 <h3 className="text-2xl font-Causten font-bold text-[#000000] mb-4 mt-[23px]">
//                   Connect more people Share your Identity
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   Create custom templates instantly from text using SAM AI—ideal for creators, brands, and businesses to build their pages without coding.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LinkIcon from '/assets/Link.svg';
import PersonalizationCard from './PersonalizationCard.jsx';
import AutoShufflingCards from './PIX.jsx';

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

export default function SpaceStyleStoryPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [animationState, setAnimationState] = useState('showing13'); // 'showing13', 'airdropAppear', 'buttonClick', 'slideAway'
  const [isAcceptClicked, setIsAcceptClicked] = useState(false);
  const intervalRef = useRef(null);
  
  const overlayImages = [
    "/assets/Connect/13.png",
    "/assets/Connect/14.png"
  ];

  useEffect(() => {
    const animationCycle = () => {
      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // Start the animation cycle
      const runCycle = () => {
        // Phase 1: Show 13.svg for 2 seconds
        setAnimationState('showing13');
        setCurrentImageIndex(0);
        
        setTimeout(() => {
          // Phase 2: Airdrop appears
          setAnimationState('airdropAppear');
          setCurrentImageIndex(1);
          setIsAcceptClicked(false);
          
          setTimeout(() => {
            // Phase 3: Accept button gets clicked
            setAnimationState('buttonClick');
            setIsAcceptClicked(true);
            
            setTimeout(() => {
              // Phase 4: Component slides away
              setAnimationState('slideAway');
              
              setTimeout(() => {
                // Cycle back to beginning
                runCycle();
              }, 1000); // Slide away duration
            }, 1000); // Button click hold duration
          }, 1500); // Time before button click
        }, 2000); // Time showing 13.svg
      };

      runCycle();
    };

    animationCycle();

    // Cleanup function
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovering(true);
  };
  
  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  // Animation variants for the airdrop component
  // const airdropVariants = {
  //   appear: {
  //     opacity: 1,
  //     y: 0,
  //     scale: 1,
  //     transition: {
  //       type: "spring",
  //       damping: 15,
  //       stiffness: 100,
  //       duration: 0.8
  //     }
  //   },
  

  //   slideAway: {
  //     opacity: 0,
  //     x: 300,
  //     scale: 0.8,
  //     transition: {
  //       duration: 1,
  //       ease: "easeInOut"
  //     }
  //   },
  //   initial: {
  //     opacity: 0,
  //     y: -50,
  //     scale: 0.8
  //   }
  // };


  // Replace your existing airdropVariants with this:
// const airdropVariants = {
//   appear: {
//     opacity: 1,
//     y: 0,
//     scale: 1,
//     x: 0, // Keep in place
//     transition: {
//       type: "spring",
//       damping: 15,
//       stiffness: 100,
//       duration: 0.8
//     }
//   },

//   slideAway: {
//     opacity: isAcceptClicked ? 1 : 0, // Stay visible if Accept was clicked
//     x: isAcceptClicked ? 0 : 300,     // Don't slide if Accept was clicked
//     scale: isAcceptClicked ? 1 : 0.8, // Keep normal scale if Accept was clicked
//     transition: {
//       duration: 1,
//       ease: "easeInOut"
//     }
//   },
//   initial: {
//     opacity: 0,
//     y: -50,
//     scale: 0.8,
//     x: 0
//   }
// };


const airdropVariants = {
  appear: {
    opacity: 1,
    y: 0,
    scale: 1,
    x: 0,
    transition: {
      type: "spring",
      damping: 15,
      stiffness: 100,
      duration: 0.8
    }
  },
  slideAway: {
    opacity: 0,        // Always fade out
    x: 0,              // Stay in the same horizontal position
    y: 0,              // Stay in the same vertical position
    scale: 0.9,        // Slightly shrink for a nice fade effect
    transition: {
      duration: 0.5,   // Faster fade out
      ease: "easeInOut"
    }
  },
  initial: {
    opacity: 0,
    y: -50,
    scale: 0.8,
    x: 0
  }
};
  // Button animation variants
  const buttonVariants = {
    normal: {
      scale: 1,
      backgroundColor: "#48748D",
      transition: { duration: 0.2 }
    },
    clicked: {
      scale: 0.95,
      backgroundColor: "#2D4A5C",
      // transition: { duration: 0.2 }
    }
  };
  
  return (
    <div className="min-h-screen mt-[20px]  max-sm:mt-[200px] ">
      {/* Hero Section */}
      <div className="px-8 py-[10px] max-w-7xl  3xl:px-14   mx-auto text-center ">
       
        <h1 className="font-Causten font-semibold text-[3rem] leading-snug tracking-normal text-center  ">
          Your Space. Your Style. Your Story.
        </h1>
        <p className="text-[1.25rem] font-[400] text-gray-600 leading-relaxed max-w-4xl mx-auto mt-[24px] font-Causten ">
          Every feature you need to personalize, analyze, and grow your SocialAddress powered by intelligent AI and designed for creators,brands and businesses
        </p>
      </div>

      {/* Feature Sections */}
      {/* <div className="px-[25px] pb-[32px] max-w-7xl mx-auto space-y-[50px] mt-[0px] max-sm:mt-[-10px] flex flex-col gap-[10px] 2xl:mb-[70px]  "> */}
      <div className="px-[25px] pb-[32px] max-w-7xl 3xl:max-w-none 3xl:px-14  mx-auto space-y-[80px] mt-0 max-sm:mt-[-10px] 2xl:mb-[70px]">


        {/* Feature 1 - Image Left, Content Right */}
        {/* <div className="grid grid-cols-1 lg:g rid-cols-2  items-center  py-[0px] max-sm:mt-[-20px] "> */}
        
        
        
        
        
        
         <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 py-[0px]">
          <div className="order-2 lg:order-1 max-sm:mx-auto ">
            
          </div>
          <div className="order-1 lg:order-2 ">
            <div className="w-[56px] h-[56px] mt-[43px]  flex items-center justify-center flex-shrink-0 bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600 rounded-[8px]">
              <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
            </div>
            <div className="flex items-start space-x-4">
              <div>
                <h3 className="text-2xl font-Causten font-bold text-[#000000]  mb-4 pt-[10px] lg:text-[36px] min-[1900px]:text-8xl">
                  Customize your digital space to reflect your style
                </h3>
               

                <p className="text-gray-600 leading-relaxed     text-[1.25rem] font-[400] font-Causten ">
                  Promote your work, express your brand, and control what your audience sees first.
                </p>
              </div>
            </div>
          </div>
        </div> 


        {/* Feature 2 - Content Left, Image Right */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center  ">
          <div className="order-1">
             <div className="w-[56px] h-[56px] bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0"> 
              <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
            </div> 
            
            <div className="flex items-start space-x-4">
              <div>
                <h3 className="text-2xl font-Causten font-bold text-[#000000]  mb-4 pt-[10px] lg:text-[36px]">
                  Showcase your Portfolios to the Customer for more reach
                </h3>
                <p className="text-gray-600 leading-relaxed max-sm:mt-[-20px]  lg:text-[20px]">
                 Upload and showcase photos, videos, GIFs with PIX gallery, design posts with PIXe editor, and maintain live visuals across all social pages.
                </p>
              </div>
            </div>
          </div>
          <div className="order-2">
            <div className=" rounded-2xl  flex items-center justify-center">
              <AutoShufflingCards/>
            </div> 
          </div>
        </div> */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] 3xl:gap-12"> */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center font-Causten"> */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center font-Causten">
  {/* LEFT TEXT - always vertically centered */}
  <div className="order-1 flex flex-col justify-center">
    <div className="w-[56px] h-[56px] bg-hero-purple-radial text-transparent rounded flex items-center justify-center flex-shrink-0"> 
      <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
    </div> 
    
    <div className="flex items-start space-x-4">
      <div>
        {/* <h3 className=" font-Causten text-[2.25rem] font-[600] text-[#000000] mb-4 pt-[10px]  3xl:w-[38vw]"> */}
        <h3 className=" font-bold text-[#000000] mb-4 mt-[23px] font-Causten text-[2.25rem]">
          Showcase your Portfolios to the Customer for more reach
        </h3>
        <p className="text-gray-600 text-[1.25rem] font-[400] leading-relaxed   font-Causten ">
          Upload and showcase photos, videos, GIFs with PIX gallery, design posts with PIXe editor, 
          and maintain live visuals across all social pages.
        </p>
      </div>
    </div>
  </div>

  {/* RIGHT SIDE - card stays natural height */}
  <div className="order-2 flex items-center justify-center">
    <AutoShufflingCards />
  </div>
</div>


        {/* Feature 3 - Animated Connect Section */}
        
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[180px] 3xl:gap-12 items-center mt-[-120px] max-sm:pt-[0px]">
          
            <div className="order-2 lg:order-1 max-sm:mt-[-150px]">
              <div className="bg-white rounded-2xl h-[384px] w-full flex items-center justify-center overflow-hidden cursor-pointer relative rounded-[22px]">
                
                <img 
                  src="/assets/Connect/connect card 1 (8).svg"
                  alt="Mobile background"
                  className="w-full h-full object-contain  "
                />
                
                
                <div className="absolute inset-0 flex items-center justify-center ">
                  <div className="relative w-[35%] h-[52%] max-sm:w-[42%] max-sm:h-[35%] flex items-center justify-center ">
                    <AnimatePresence mode="wait">
                      {animationState === 'showing13' && (
                        <motion.img
                          key="image13"
                          src={overlayImages[0]}
                          alt="Mobile screen content 13"
                          className="h-[300px] max-sm:h-[180px] max-sm:mt-[50px] w-full object-cover rounded-lg mt-[180px] bg-transparent 3xl:w-[200px]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                        />
                      )}
                      
                      {(animationState === 'airdropAppear' || animationState === 'buttonClick' || animationState === 'slideAway') && (
                        <motion.div
                          key="airdrop"
                          className="w-[240px] h-[140px] max-sm:w-[150px] max-sm:h-[100px] bg-transparent border-2 rounded-[16px] mt-[130px] max-sm:mt-[-5px]"
                          variants={airdropVariants}
                          initial="initial"
                          animate={animationState === 'slideAway' ? 'slideAway' : 'appear'}
                        >
                          <div className="flex justify-between p-[10px]">
        
  <motion.img
    src="/assets/Connect/airdrop.svg"
    className="w-[40px] h-[40px]"
    alt="Airdrop icon"
    animate={{ 
      rotate: animationState === 'airdropAppear' ? [0, 10, -10, 0] : 0
    }}
    transition={{ 
      duration: 0.5, 
      repeat: animationState === 'airdropAppear' ? 2 : 0 
    }}
  />
                            <div className="bg-white rounded-[8px] w-[45px] h-[45px] shadow-sm"></div>
                          </div>
                          <div className="flex justify-evenly mt-[10px]">
                            <motion.button 
                              className="text-white h-[25px] w-[80px] max-sm:h-[18px] max-sm:w-[60px] rounded-[10px] bg-gray-600 text-[10px] font-medium"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              Decline
                            </motion.button>
                            <motion.button 
                              className="text-white h-[25px] w-[80px] max-sm:h-[18px] max-sm:w-[60px] rounded-[10px] text-[10px] font-medium"
                              variants={buttonVariants}
                              animate={isAcceptClicked ? 'clicked' : 'normal'}
                              whileHover={!isAcceptClicked ? { scale: 1.05 } : {}}
                            >
                              Accept
                            </motion.button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="w-[56px] h-[56px] bg-hero-purple-radial hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0 ">
                <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
              </div>
              <div className="flex items-start space-x-4">
                <div>
                  {/* <h3 className="text-2xl font-Causten text-[2.25rem] font-[600] text-[#000000]  mb-4 pt-[10px]  3xl:w-[38vw]"> */}
                  <h3 className=" font-bold text-[#000000] mb-4 mt-[23px] font-Causten text-[2.25rem]">
                    Connect more people Share your Identity
                  </h3>
                  <p className="text-gray-600 leading-relaxed  text-[1.25rem] font-[400]  font-Causten ">
                    Create custom templates instantly from text using SAM AI ideal for creators, brands, and businesses to build their pages without coding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}



{/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-[180px] items-center mt-[-120px] max-sm:pt-[100px]">
        
          <div className="order-2 lg:order-1 max-sm:mt-[-150px]">
            <div className="bg-white rounded-2xl h-[384px] w-full flex items-center justify-center overflow-hidden cursor-pointer relative">
              
              <img 
                src="/assets/Connect/12.svg"
                alt="Mobile background"
                className="w-full h-full object-contain rounded-2xl "
              />
              
              
              <div className="absolute inset-0 flex items-center justify-center ">
                <div className="relative w-[35%] h-[52%] max-sm:w-[42%] max-sm:h-[35%] flex items-center justify-center ">
                  <AnimatePresence mode="wait">
                    {animationState === 'showing13' && (
                      <motion.img
                        key="image13"
                        src={overlayImages[0]}
                        alt="Mobile screen content 13"
                        className="h-[300px] max-sm:h-[180px] max-sm:mt-[50px] w-full object-cover rounded-lg mt-[180px] bg-transparent"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                      />
                    )}
                    
                    {(animationState === 'airdropAppear' || animationState === 'buttonClick' || animationState === 'slideAway') && (
                      <motion.div
                        key="airdrop"
                        className="w-[240px] h-[140px] max-sm:w-[150px] max-sm:h-[100px] bg-transparent border-2 rounded-[16px] mt-[130px] max-sm:mt-[-5px]"
                        variants={airdropVariants}
                        initial="initial"
                        animate={animationState === 'slideAway' ? 'slideAway' : 'appear'}
                      >
                        <div className="flex justify-between p-[10px]">
                          <motion.img
                            src="/assets/Connect/airdrop.svg"
                            className="w-[40px] h-[40px]"
                            alt="Airdrop icon"
                            animate={{ 
                              rotate: animationState === 'airdropAppear' ? [0, 10, -10, 0] : 0 
                            }}
                            transition={{ 
                              duration: 0.5, 
                              repeat: animationState === 'airdropAppear' ? 2 : 0 
                            }}
                          />
                          <div className="bg-white rounded-[8px] w-[45px] h-[45px] shadow-sm"></div>
                        </div>
                        <div className="flex justify-evenly mt-[10px]">
                          <motion.button 
                            className="text-white h-[25px] w-[80px] max-sm:h-[18px] max-sm:w-[60px] rounded-[10px] bg-gray-600 text-[10px] font-medium"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Decline
                          </motion.button>
                          <motion.button 
                            className="text-white h-[25px] w-[80px] max-sm:h-[18px] max-sm:w-[60px] rounded-[10px] text-[10px] font-medium"
                            variants={buttonVariants}
                            animate={isAcceptClicked ? 'clicked' : 'normal'}
                            whileHover={!isAcceptClicked ? { scale: 1.05 } : {}}
                          >
                            Accept
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="w-[56px] h-[56px] bg-hero-purple-radial hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0">
              <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
            </div>
            <div className="flex items-start space-x-4">
              <div>
                <h3 className="text-2xl font-Causten font-bold text-[#000000]  mb-4 pt-[10px] lg:text-[36px]">
                  Connect more people Share your Identity
                </h3>
                <p className="text-gray-600 leading-relaxed max-sm:mt-[-20px]  lg:text-[20px]">
                  Create custom templates instantly from text using SAM AI—ideal for creators, brands, and businesses to build their pages without coding.
                </p>
              </div>
            </div>
          </div>
        </div> */}

// ----------------------------------------------------------------------------------------------------------------------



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
//     <section className="py-16 bg-white overflow-x-hidden">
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
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <h2 className="text-3xl font-bold text-center mb-12">Features</h2>

//         <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

//           {/* Blue Card */}
// <motion.div    
//   className="bg-blue-500 text-white py-4 px-4 md:px-6 rounded-lg md:row-span-2 relative overflow-hidden mx-auto w-full max-w-sm md:max-w-none flex flex-col"   
//   initial="offscreen"    
//   whileInView="onscreen"   
//   viewport={{ once: true, amount: 0.1 }}   
//   variants={cardVariants} 
// >   
//   {/* Text content positioned in middle */}   
//   <div className="flex-1 flex flex-col justify-center items-center text-center z-10 relative">     
//     <h3 className="text-lg md:text-xl font-semibold mb-2">       
//       Personalize your social address to reflect your true identity!     
//     </h3>     
//     <p className="text-sm opacity-90">       
//       Showcase all your important links.     
//     </p>   
//   </div>    

//   {/* Image positioned at bottom */}   
//   <div className="flex justify-center items-end mt-auto">     
//     <img       
//       src="/assets/FeaturesSection/BlueCardimage.svg"       
//       alt="Customization interface"       
//       className="rounded-lg w-full max-w-xs"       
//       style={{ marginBottom: '-24px' }}
//     />   
//   </div>    

//   {/* Floating elements - Positioned to touch the BlueCard image */}   
//   <img     
//     src="/assets/FeaturesSection/Blockstyle.png"     
//     alt="Blockstyle"     
//     className="absolute right-1 md:right-20 bottom-10 md:bottom-10 w-24 h-12 md:w-32 md:h-16 z-20 animate-float-right"   
//   />   
  
//   <img     
//     src="/assets/FeaturesSection/Colours.png"     
//     alt="Colorpalate"     
//     className="absolute left-4 md:left-14 bottom-44 md:bottom-40 w-28 h-14 md:w-32 md:h-16 z-20 animate-float-left"   
//   />   
  
//   <img     
//     src="/assets/FeaturesSection/Layout.png"     
//     alt="Layout"     
//     className="absolute left-8 md:left-16 bottom-8 md:bottom-4 w-28 h-14 md:w-32 md:h-16 z-20 animate-float-left-delayed"   
//   />      

//   {/* Decorative floating elements */}   
//   <div className="absolute right-2 md:right-4 bottom-48 md:bottom-56 w-4 h-4 md:w-6 md:h-6 bg-white/20 rounded-full animate-pulse-slow z-15"></div>   
//   <div className="absolute left-16 md:left-24 top-12 md:top-14 w-3 h-3 md:w-4 md:h-4 bg-white/30 rounded-full animate-bounce-slow z-15"></div> 
// </motion.div>


// <motion.div 
//       className="bg-green-500 text-white py-4 px-4 md:px-6 rounded-lg relative overflow-hidden mx-auto w-full max-w-sm md:max-w-none"
//       initial="offscreen"
//       whileInView="onscreen"
//       viewport={{ once: true, amount: 0.1 }}
//       variants={{
//         offscreen: { opacity: 0, x: -80 },
//         onscreen: { 
//           opacity: 1, 
//           x: 0, 
//           transition: { duration: 0.8, ease: 'easeOut' }
//         }
//       }}
//     >
//       <h1 className="text-lg md:text-xl font-semibold mb-2 text-center">
//         Keep your audience engaged by sending notifications
//       </h1>
//       <p className="text-sm opacity-90 text-center">
//         Reach your followers instantly with important updates and announcements.
//       </p>
      
//       <div className="mt-4 flex justify-center items-end h-full">
//         <img 
//           src="/assets/FeaturesSection/iPhone 15 Pro Natural Titanium.svg"
//           alt="Notification interface"
//           className="rounded-lg w-full max-w-xs"
//           style={{ marginBottom: '-6px' }}
//         />
//       </div>

//       {/* NewProductAvailable - Fixed mobile positioning */}
//       <motion.img
//         src="/assets/FeaturesSection/NewProductAvailable.svg"
//         alt="NewProductAvailable"
//         className="absolute right-[60px] top-[140px] md:top-[180px] w-52 h-20 md:w-64 md:h-24 filter brightness-110"
//         initial={{ opacity: 0, x: 100 }}
//         animate={{
//           opacity: 1,
//           x: 0,
//           y: [0, 15, 0] // Continuous up and down movement
//         }}
//         transition={{
//           opacity: { duration: 0.8, delay: 0.5 },
//           x: { duration: 0.8, delay: 0.5 },
//           y: { 
//             duration: 2.5, 
//             repeat: Infinity, 
//             ease: "easeInOut", 
//             delay: 1 
//           }
//         }}
//       />

//       {/* UploadedNewVedio - Continuous Up Movement */}
//       <motion.img
//         src="/assets/FeaturesSection/UploadedNewvedio.svg"
//         alt="UploadedNewVedio"
//         className="absolute left-[-5px] md:left-[60px] bottom-[90px] md:bottom-[50px] w-52 h-20 md:w-64 md:h-24 filter brightness-110"
//         initial={{ opacity: 0, x: -100 }}
//         animate={{
//           opacity: 1,
//           x: 0,
//           y: [0, -15, 0] // Continuous up and down movement (negative values for upward)
//         }}
//         transition={{
//           opacity: { duration: 0.8, delay: 0.5 },
//           x: { duration: 0.8, delay: 0.5 },
//           y: { 
//             duration: 2.5, 
//             repeat: Infinity, 
//             ease: "easeInOut", 
//             delay: 1 
//           }
//         }}
//       />
//     </motion.div>
//           {/* Yellow Card */}
//           <motion.div
//             className="bg-yellow-500 text-white py-4 px-4 md:px-6 rounded-lg mx-auto w-full max-w-sm md:max-w-none"
//             initial="offscreen"
//             whileInView="onscreen"
//             viewport={{ once: true, amount: 0.1 }}
//             variants={{
//               offscreen: { opacity: 0, scale: 0.8 },
//               onscreen: {
//                 opacity: 1,
//                 scale: 1,
//                 transition: { duration: 0.8, ease: 'easeOut' },
//               },
//             }}
//           >
//             <h3 className="text-lg md:text-xl font-semibold mb-2">Analyze your audience</h3>
//             <p className="text-sm opacity-90">Gain valuable insights with comprehensive analytics tools to better understand your visitors.</p>

//             <div className="mt-4 flex justify-center">
//               <img
//                 src="/assets/FeaturesSection/Analytics.png"
//                 alt="Analytics dashboard"
//                 className="rounded-lg w-full max-w-xs"
//               />
//             </div>
//           </motion.div>

//           {/* Orange Card - Increased Width */}
//     <motion.div
//             className="bg-orange-500 text-white py-4 px-4 md:px-6 rounded-lg col-span-1 md:col-span-2 relative overflow-hidden mx-auto w-full max-w-sm md:max-w-none"
//             initial="offscreen"
//             whileInView="onscreen"
//             viewport={{ once: false, amount: 0.1 }}
//             variants={{
//               offscreen: { opacity: 0, y: 100 },
//               onscreen: {
//                 opacity: 1,
//                 y: 0,
//                 transition: { duration: 0.8, ease: 'easeOut' },
//               },
//             }}
//           >
//             <h3 className="text-lg md:text-xl font-semibold mb-2">Take your business online with social address</h3>
//             <p className="text-sm opacity-90">Display your online shop to your customers and audience with a professional, mobile-friendly storefront.</p>

//             <div className="mt-4 flex justify-center relative min-h-[160px] md:min-h-[200px]">
//               {/* iPhone image */}
//               <motion.img
//                 src="/assets/FeaturesSection/OrangeImage.svg"
//                 alt="Online store showcase"
//                 className="rounded-lg w-full max-w-sm md:max-w-lg z-10 relative"
//                 initial={{ scale: 1 }}
//                 whileInView={{ scale: 1 }}
//                 viewport={{ once: false }}
//               />

//               {/* Floating Product Images - Coming from Mobile Center */}
//               {[
//                 { src: "Shoe.svg", finalX: -160, finalY: -140, finalXMd: -320, finalYMd: -200, rotate: -15, delay: 0.5 },
//                 { src: "Tshirt.svg", finalX: 160, finalY: -140, finalXMd: 320, finalYMd: -200, rotate: 15, delay: 1.0 },
//                 { src: "Watch.svg", finalX: -160, finalY: 140, finalXMd: -320, finalYMd: 200, rotate: -10, delay: 1.5 },
//                 { src: "Jacket.svg", finalX: 160, finalY: 140, finalXMd: 320, finalYMd: 200, rotate: 10, delay: 2.0 },
//               ].map((item, index) => {
//                 const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
//                 return (
//                   <motion.img
//                     key={index}
//                     src={`/assets/FeaturesSection/${item.src}`}
//                     alt={`Product ${index + 1}`}
//                     className="absolute w-32 h-32 md:w-48 md:h-48 object-cover border-4 border-white shadow-2xl rounded-xl z-30"
//                     style={{ 
//                       top: '50%',
//                       left: '50%',
//                       translateX: '-50%',
//                       translateY: '-50%'
//                     }}
//                     initial={{ 
//                       scale: 0, 
//                       opacity: 0, 
//                       x: 0, 
//                       y: 0, 
//                       rotate: 0 
//                     }}
//                     animate={{
//                       scale: [0, 0, 1.3, 1, 1, 0.8, 0],
//                       opacity: [0, 0, 1, 1, 1, 1, 0],
//                       x: [
//                         0,  // Start at mobile center
//                         0,  // Stay at center briefly
//                         isMobile ? item.finalX : item.finalXMd,  // Move out
//                         isMobile ? item.finalX : item.finalXMd,  // Stay out
//                         isMobile ? item.finalX : item.finalXMd,  // Stay out longer
//                         0,  // Move back to center
//                         0   // End at center
//                       ],
//                       y: [
//                         0,  // Start at mobile center
//                         0,  // Stay at center briefly
//                         isMobile ? item.finalY : item.finalYMd,  // Move out
//                         isMobile ? item.finalY : item.finalYMd,  // Stay out
//                         isMobile ? item.finalY : item.finalYMd,  // Stay out longer
//                         0,  // Move back to center
//                         0   // End at center
//                       ],
//                       rotate: [0, 0, item.rotate, item.rotate, item.rotate, 0, 0],
//                     }}
//                     transition={{
//                       delay: item.delay,
//                       duration: 6,
//                       times: [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1],
//                       ease: "easeInOut",
//                       repeat: Infinity,
//                       repeatDelay: 3,
//                     }}
//                   />
//                 );
//               })}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturesSection;