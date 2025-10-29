


// import React, { useState, useEffect, useRef } from 'react';

// const HeroSection = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const [isWhiteVisible, setIsWhiteVisible] = useState(false);
//   const whiteSectionRef = useRef(null);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => setIsWhiteVisible(entry.isIntersecting),
//       { threshold: 0.3 }
//     );

//     if (whiteSectionRef.current) {
//       observer.observe(whiteSectionRef.current);
//     }

//     return () => {
//       if (whiteSectionRef.current) {
//         observer.unobserve(whiteSectionRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div className="text-black font-sans w-full overflow-x-hidden">
//       {/* Gradient Background Section - Only includes top section through gradient card */}
//       <div className="w-full">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
//             {/* Left Title */}
//             <div className={`flex-1 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
//               <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
//                 What's your <span className="text-gray-800">SocialAddress</span>
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">? Get now</span>
//               </h1>
//             </div>

//             {/* CTA Input */}
//             <div className={`flex-1 mt-4 md:mt-0 ml-0 md:ml-6 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
//               <p className="text-lg mb-4 break-words">
//                 Create a dynamic, mobile-friendly page that keeps your audience engaged and connected.
//               </p>
//               <div className="flex flex-col sm:flex-row items-stretch gap-2 max-w-xl">
//                 <input
//                   type="text"
//                   placeholder="Socialaddress/yourname"
//                   className="flex-grow px-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none transition w-full text-sm"
//                 />
//                 <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white px-4 py-3 rounded-full transition duration-300 transform hover:scale-105 shadow-md whitespace-nowrap text-sm">
//                   Claim your social address
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Gradient Card + iPhone */}
//         <div className={`mx-4 sm:mx-auto max-w-full md:max-w-[90%] mt-24 py-32 md:py-52 px-6 md:px-10 rounded-3xl shadow-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden transition-all duration-1000 delay-500 mb-16 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
//           <div className="text-white max-w-2xl z-10 relative top-0 md:top-10">
//             <h2 className="text-4xl font-bold mb-6 animate-pulse">One Address for All Your Links.</h2>
//             <p className="text-sm leading-relaxed">
//               Simplify your online presence with a single, customizable page that holds all your important links—easy to share, easy to manage.
//             </p>
//           </div>

//           <div             
//             className={`absolute right-2 sm:right-4 -top-20 md:-top-40 h-[calc(100%+160px)] md:h-[calc(100%+320px)] w-[280px] sm:w-[300px] md:w-[600px] lg:w-[700px] transition-all duration-1000 ease-out z-20 ${               
//               isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'             
//             }`}           
//           >             
//             {/* iPhone - Fixed position with subtle breathing effect */}
//             <img    
//               src="src/assets/HeroSection/iPhone_Mockup_2 1.svg"    
//               alt="Phone"    
//               className="w-full h-full transform rotate-[-8deg] origin-bottom filter brightness-110 animate-phone-breath"  
//             />  
            
//             {/* Floating Icons - All come out together and go back together */}
//             <img    
//               src="src/assets/HeroSection/YouTube.svg"    
//               alt="YouTube"    
//               className="absolute w-12 h-12 sm:w-16 sm:h-16 md:w-44 md:h-44 lg:w-56 lg:h-56 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '120px',
//                 '--target-y': '80px',
//                 '--rotation': '-15deg'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Twitch.svg"    
//               alt="Twitch"    
//               className="absolute w-12 h-12 sm:w-16 sm:h-16 md:w-44 md:h-44 lg:w-56 lg:h-56 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '-100px',
//                 '--target-y': '-120px',
//                 '--rotation': '15deg',
//                 animationDelay: '0.2s'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Instagram.svg"    
//               alt="Instagram"    
//               className="absolute w-14 h-14 sm:w-18 sm:h-18 md:w-52 md:h-52 lg:w-64 lg:h-64 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '150px',
//                 '--target-y': '-100px',
//                 '--rotation': '-10deg',
//                 animationDelay: '0.4s'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Braclite.svg"    
//               alt="Braclite"    
//               className="absolute w-16 h-16 sm:w-20 sm:h-20 md:w-56 md:h-56 lg:w-68 lg:h-68 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '-140px',
//                 '--target-y': '80px',
//                 '--rotation': '10deg',
//                 animationDelay: '0.6s'
//               }}
//             />           
//           </div>

//         </div>
//       </div>

//       {/* White Section with Black Text - Moved higher */}
//       <div
//         ref={whiteSectionRef}
//         className="bg-white py-16 px-6 max-w-6xl mx-auto text-center transition-all duration-1000 delay-700"
//       >
//         <p
//           className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black transition-all duration-1000 break-words hyphens-auto ${
//             isWhiteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//           }`}
//         >
//           Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad
//         </p>
//         <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
//           <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white px-6 py-3 rounded-full transition duration-300 transform hover:scale-105 shadow-md text-base">
//             Get Started
//           </button>
//           <button className="border-2 border-purple-500 px-10 py-3 rounded-lg hover:bg-purple-100 transition duration-300 transform hover:scale-105 text-purple-700 shadow-md text-base">
//             Learn more
//           </button>
//         </div>
//       </div>

//       {/* Custom animations */}
//       <style jsx>{`
//         /* Subtle phone breathing animation */
//         @keyframes phone-breath {
//           0%, 100% {
//             transform: rotate(-8deg) scale(1);
//             filter: brightness(110%) drop-shadow(0 10px 30px rgba(0,0,0,0.15));
//           }
//           50% {
//             transform: rotate(-8deg) scale(1.02);
//             filter: brightness(115%) drop-shadow(0 15px 40px rgba(0,0,0,0.2));
//           }
//         }

//         /* Glowing text animation */
//         @keyframes glow {
//           0%, 100% {
//             text-shadow: 0 0 20px rgba(255,255,255,0.3);
//           }
//           50% {
//             text-shadow: 0 0 30px rgba(255,255,255,0.6), 0 0 40px rgba(255,255,255,0.4);
//           }
//         }

//         /* Synchronized animation for all icons - WOW effect */
//         @keyframes all-icons-sync {
//           0% { 
//             transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//             opacity: 0;
//             filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//           }
//           15% { 
//             transform: translate(-50%, -50%) scale(1.3) rotate(0deg); 
//             opacity: 1;
//             filter: brightness(130%) drop-shadow(0 0 20px rgba(255,255,255,0.8));
//           }
//           30% { 
//             transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1) rotate(var(--rotation)); 
//             opacity: 1;
//             filter: brightness(120%) drop-shadow(0 0 15px rgba(255,255,255,0.6));
//           }
//           70% { 
//             transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1.1) rotate(var(--rotation)); 
//             opacity: 1;
//             filter: brightness(125%) drop-shadow(0 0 25px rgba(255,255,255,0.7));
//           }
//           85% { 
//             transform: translate(-50%, -50%) scale(1.2) rotate(0deg); 
//             opacity: 1;
//             filter: brightness(130%) drop-shadow(0 0 20px rgba(255,255,255,0.8));
//           }
//           100% { 
//             transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//             opacity: 0;
//             filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//           }
//         }

//         .animate-phone-breath {
//           animation: phone-breath 6s ease-in-out infinite;
//         }

//         .animate-glow {
//           animation: glow 3s ease-in-out infinite;
//         }

//         .animate-all-icons-sync {
//           animation: all-icons-sync 8s ease-in-out infinite;
//         }

//         /* Enhanced hover effects */
//         .animate-all-icons-sync:hover {
//           animation-play-state: paused !important;
//           filter: brightness(140%) drop-shadow(0 0 30px rgba(255,255,255,1)) !important;
//           z-index: 50;
//         }

//         /* Mobile specific adjustments */
//         @media (max-width: 768px) {
//           @keyframes all-icons-sync {
//             0% { 
//               transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//               opacity: 0;
//               filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//             }
//             15% { 
//               transform: translate(-50%, -50%) scale(1.2) rotate(0deg); 
//               opacity: 1;
//               filter: brightness(130%) drop-shadow(0 0 15px rgba(255,255,255,0.8));
//             }
//             30% { 
//               transform: translate(calc(-50% + calc(var(--target-x) * 0.5)), calc(-50% + calc(var(--target-y) * 0.5))) scale(0.9) rotate(var(--rotation)); 
//               opacity: 1;
//               filter: brightness(120%) drop-shadow(0 0 10px rgba(255,255,255,0.6));
//             }
//             70% { 
//               transform: translate(calc(-50% + calc(var(--target-x) * 0.5)), calc(-50% + calc(var(--target-y) * 0.5))) scale(1) rotate(var(--rotation)); 
//               opacity: 1;
//               filter: brightness(125%) drop-shadow(0 0 20px rgba(255,255,255,0.7));
//             }
//             85% { 
//               transform: translate(-50%, -50%) scale(1.1) rotate(0deg); 
//               opacity: 1;
//               filter: brightness(130%) drop-shadow(0 0 15px rgba(255,255,255,0.8));
//             }
//             100% { 
//               transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//               opacity: 0;
//               filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//             }
//           }

//           /* Adjust CSS custom properties for mobile */
//           .animate-all-icons-sync {
//             --target-x: 60px;
//             --target-y: 40px;
//           }
          
//           .animate-all-icons-sync:nth-child(3) { /* Twitch */
//             --target-x: -50px;
//             --target-y: -60px;
//           }
          
//           .animate-all-icons-sync:nth-child(4) { /* Instagram */
//             --target-x: 75px;
//             --target-y: -50px;
//           }
          
//           .animate-all-icons-sync:nth-child(5) { /* Braclite */
//             --target-x: -70px;
//             --target-y: 40px;
//           }
//         }

//         /* Ultra-smooth performance optimizations */
//         .animate-all-icons-sync,
//         .animate-phone-breath,
//         .animate-glow {
//           will-change: transform, opacity, filter;
//           backface-visibility: hidden;
//           transform-style: preserve-3d;
//         }

//         /* Extra glow effects for wow factor */
//         .animate-all-icons-sync::before {
//           content: '';
//           position: absolute;
//           top: -20%;
//           left: -20%;
//           right: -20%;
//           bottom: -20%;
//           background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
//           border-radius: 50%;
//           opacity: 0;
//           animation: pulse-glow 8s ease-in-out infinite;
//           pointer-events: none;
//         }

//         @keyframes pulse-glow {
//           30%, 70% {
//             opacity: 1;
//             transform: scale(1.2);
//           }
//           0%, 15%, 85%, 100% {
//             opacity: 0;
//             transform: scale(0.8);
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default HeroSection;








// import React, { useState, useEffect, useRef } from 'react';

// const HeroSection = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const [isWhiteVisible, setIsWhiteVisible] = useState(false);
//   const whiteSectionRef = useRef(null);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => setIsWhiteVisible(entry.isIntersecting),
//       { threshold: 0.3 }
//     );

//     if (whiteSectionRef.current) {
//       observer.observe(whiteSectionRef.current);
//     }

//     return () => {
//       if (whiteSectionRef.current) {
//         observer.unobserve(whiteSectionRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div className="text-black font-sans w-full overflow-x-hidden">
//       {/* Gradient Background Section - Only includes top section through gradient card */}
//       <div className="w-full">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
//             {/* Left Title */}
//             <div className={`flex-1 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
//               <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
//                 What's your <span className="text-gray-800">SocialAddress</span>
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">? Get now</span>
//               </h1>
//             </div>

//             {/* CTA Input */}
//             <div className={`flex-1 mt-4 md:mt-0 ml-0 md:ml-6 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
//               <p className="text-lg mb-4 break-words">
//                 Create a dynamic, mobile-friendly page that keeps your audience engaged and connected.
//               </p>
//               <div className="flex flex-col sm:flex-row items-stretch gap-2 max-w-xl">
//                 <input
//                   type="text"
//                   placeholder="Socialaddress/yourname"
//                   className="flex-grow px-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none transition w-full text-sm"
//                 />
//                 <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white px-4 py-3 rounded-full transition duration-300 transform hover:scale-105 shadow-md whitespace-nowrap text-sm">
//                   Claim your social address
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Gradient Card + iPhone */}
//         <div className={`mx-4 sm:mx-auto max-w-full md:max-w-[90%] mt-24 py-32 md:py-52 px-6 md:px-10 rounded-3xl shadow-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden transition-all duration-1000 delay-500 mb-16 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
//           <div className="text-white max-w-2xl z-10 relative top-0 md:top-10">
//             <h2 className="text-4xl font-bold mb-6 animate-pulse">One Address for All Your Links.</h2>
//             <p className="text-sm leading-relaxed">
//               Simplify your online presence with a single, customizable page that holds all your important links—easy to share, easy to manage.
//             </p>
//           </div>

//           <div             
//             className={`absolute right-2 sm:right-4 -top-20 md:-top-40 h-[calc(100%+160px)] md:h-[calc(100%+320px)] w-[280px] sm:w-[300px] md:w-[600px] lg:w-[700px] transition-all duration-1000 ease-out z-20 ${               
//               isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'             
//             }`}           
//           >             
//             {/* iPhone - Fixed position with subtle breathing effect */}
//             <img    
//               src="src/assets/HeroSection/iPhone_Mockup_2 1.svg"    
//               alt="Phone"    
//               className="w-full h-full transform rotate-[-8deg] origin-bottom filter brightness-110 animate-phone-breath"  
//             />  
            
//             {/* Floating Icons - All come out together and go back together */}
//             <img    
//               src="src/assets/HeroSection/YouTube.svg"    
//               alt="YouTube"    
//               className="absolute w-20 h-20 sm:w-24 sm:h-24 md:w-44 md:h-44 lg:w-56 lg:h-56 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '120px',
//                 '--target-y': '80px',
//                 '--rotation': '-15deg'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Twitch.svg"    
//               alt="Twitch"    
//               className="absolute w-20 h-20 sm:w-24 sm:h-24 md:w-44 md:h-44 lg:w-56 lg:h-56 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '-100px',
//                 '--target-y': '-120px',
//                 '--rotation': '15deg',
//                 animationDelay: '0.2s'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Instagram.svg"    
//               alt="Instagram"    
//               className="absolute w-22 h-22 sm:w-26 sm:h-26 md:w-52 md:h-52 lg:w-64 lg:h-64 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '150px',
//                 '--target-y': '-100px',
//                 '--rotation': '-10deg',
//                 animationDelay: '0.4s'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Braclite.svg"    
//               alt="Braclite"    
//               className="absolute w-24 h-24 sm:w-28 sm:h-28 md:w-56 md:h-56 lg:w-68 lg:h-68 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '-140px',
//                 '--target-y': '80px',
//                 '--rotation': '10deg',
//                 animationDelay: '0.6s'
//               }}
//             />           
//           </div>

//         </div>
//       </div>

//       {/* White Section with Black Text - Moved higher */}
//       <div
//         ref={whiteSectionRef}
//         className="bg-white py-16 px-6 max-w-6xl mx-auto text-center transition-all duration-1000 delay-700"
//       >
//         <p
//           className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black transition-all duration-1000 break-words hyphens-auto ${
//             isWhiteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//           }`}
//         >
//           Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad
//         </p>
//         <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
//           <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white px-6 py-3 rounded-full transition duration-300 transform hover:scale-105 shadow-md text-base">
//             Get Started
//           </button>
//           <button className="border-2 border-purple-500 px-10 py-3 rounded-lg hover:bg-purple-100 transition duration-300 transform hover:scale-105 text-purple-700 shadow-md text-base">
//             Learn more
//           </button>
//         </div>
//       </div>

//       {/* Custom animations */}
//       <style jsx>{`
//         /* Subtle phone breathing animation */
//         @keyframes phone-breath {
//           0%, 100% {
//             transform: rotate(-8deg) scale(1);
//             filter: brightness(110%) drop-shadow(0 10px 30px rgba(0,0,0,0.15));
//           }
//           50% {
//             transform: rotate(-8deg) scale(1.02);
//             filter: brightness(115%) drop-shadow(0 15px 40px rgba(0,0,0,0.2));
//           }
//         }

//         /* Glowing text animation */
//         @keyframes glow {
//           0%, 100% {
//             text-shadow: 0 0 20px rgba(255,255,255,0.3);
//           }
//           50% {
//             text-shadow: 0 0 30px rgba(255,255,255,0.6), 0 0 40px rgba(255,255,255,0.4);
//           }
//         }

//         /* Synchronized animation for all icons - WOW effect */
//         @keyframes all-icons-sync {
//           0% { 
//             transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//             opacity: 0;
//             filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//           }
//           15% { 
//             transform: translate(-50%, -50%) scale(1.3) rotate(0deg); 
//             opacity: 1;
//             filter: brightness(130%) drop-shadow(0 0 20px rgba(255,255,255,0.8));
//           }
//           30% { 
//             transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1) rotate(var(--rotation)); 
//             opacity: 1;
//             filter: brightness(120%) drop-shadow(0 0 15px rgba(255,255,255,0.6));
//           }
//           70% { 
//             transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1.1) rotate(var(--rotation)); 
//             opacity: 1;
//             filter: brightness(125%) drop-shadow(0 0 25px rgba(255,255,255,0.7));
//           }
//           85% { 
//             transform: translate(-50%, -50%) scale(1.2) rotate(0deg); 
//             opacity: 1;
//             filter: brightness(130%) drop-shadow(0 0 20px rgba(255,255,255,0.8));
//           }
//           100% { 
//             transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//             opacity: 0;
//             filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//           }
//         }

//         .animate-phone-breath {
//           animation: phone-breath 6s ease-in-out infinite;
//         }

//         .animate-glow {
//           animation: glow 3s ease-in-out infinite;
//         }

//         .animate-all-icons-sync {
//           animation: all-icons-sync 8s ease-in-out infinite;
//         }

//         /* Enhanced hover effects */
//         .animate-all-icons-sync:hover {
//           animation-play-state: paused !important;
//           filter: brightness(140%) drop-shadow(0 0 30px rgba(255,255,255,1)) !important;
//           z-index: 50;
//         }

//         /* Mobile specific adjustments with larger target positions */
//         @media (max-width: 768px) {
//           @keyframes all-icons-sync {
//             0% { 
//               transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//               opacity: 0;
//               filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//             }
//             15% { 
//               transform: translate(-50%, -50%) scale(1.2) rotate(0deg); 
//               opacity: 1;
//               filter: brightness(130%) drop-shadow(0 0 15px rgba(255,255,255,0.8));
//             }
//             30% { 
//               transform: translate(calc(-50% + calc(var(--target-x) * 0.7)), calc(-50% + calc(var(--target-y) * 0.7))) scale(0.9) rotate(var(--rotation)); 
//               opacity: 1;
//               filter: brightness(120%) drop-shadow(0 0 10px rgba(255,255,255,0.6));
//             }
//             70% { 
//               transform: translate(calc(-50% + calc(var(--target-x) * 0.7)), calc(-50% + calc(var(--target-y) * 0.7))) scale(1) rotate(var(--rotation)); 
//               opacity: 1;
//               filter: brightness(125%) drop-shadow(0 0 20px rgba(255,255,255,0.7));
//             }
//             85% { 
//               transform: translate(-50%, -50%) scale(1.1) rotate(0deg); 
//               opacity: 1;
//               filter: brightness(130%) drop-shadow(0 0 15px rgba(255,255,255,0.8));
//             }
//             100% { 
//               transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//               opacity: 0;
//               filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//             }
//           }

//           /* Adjust CSS custom properties for mobile with larger positions */
//           .animate-all-icons-sync {
//             --target-x: 84px;
//             --target-y: 56px;
//           }
          
//           .animate-all-icons-sync:nth-child(3) { /* Twitch */
//             --target-x: -70px;
//             --target-y: -84px;
//           }
          
//           .animate-all-icons-sync:nth-child(4) { /* Instagram */
//             --target-x: 105px;
//             --target-y: -70px;
//           }
          
//           .animate-all-icons-sync:nth-child(5) { /* Braclite */
//             --target-x: -98px;
//             --target-y: 56px;
//           }
//         }

//         /* Ultra-smooth performance optimizations */
//         .animate-all-icons-sync,
//         .animate-phone-breath,
//         .animate-glow {
//           will-change: transform, opacity, filter;
//           backface-visibility: hidden;
//           transform-style: preserve-3d;
//         }

//         /* Extra glow effects for wow factor */
//         .animate-all-icons-sync::before {
//           content: '';
//           position: absolute;
//           top: -20%;
//           left: -20%;
//           right: -20%;
//           bottom: -20%;
//           background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
//           border-radius: 50%;
//           opacity: 0;
//           animation: pulse-glow 8s ease-in-out infinite;
//           pointer-events: none;
//         }

//         @keyframes pulse-glow {
//           30%, 70% {
//             opacity: 1;
//             transform: scale(1.2);
//           }
//           0%, 15%, 85%, 100% {
//             opacity: 0;
//             transform: scale(0.8);
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default HeroSection;










// import React, { useState, useEffect, useRef } from 'react';

// const HeroSection = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const [isWhiteVisible, setIsWhiteVisible] = useState(false);
//   const whiteSectionRef = useRef(null);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => setIsWhiteVisible(entry.isIntersecting),
//       { threshold: 0.3 }
//     );

//     if (whiteSectionRef.current) {
//       observer.observe(whiteSectionRef.current);
//     }

//     return () => {
//       if (whiteSectionRef.current) {
//         observer.unobserve(whiteSectionRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div className="text-black font-sans w-full overflow-x-hidden">
//       {/* Gradient Background Section - Only includes top section through gradient card */}
//       <div className="w-full">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
//             {/* Left Title */}
//             <div className={`flex-1 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
//               <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
//                 What's your <span className="text-gray-800">SocialAddress</span>
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">? Get now</span>
//               </h1>
//             </div>

//             {/* CTA Input */}
//             <div className={`flex-1 mt-4 md:mt-0 ml-0 md:ml-6 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
//               <p className="text-lg mb-4 break-words">
//                 Create a dynamic, mobile-friendly page that keeps your audience engaged and connected.
//               </p>
//               <div className="flex flex-col sm:flex-row items-stretch gap-2 max-w-xl">
//                 <input
//                   type="text"
//                   placeholder="Socialaddress/yourname"
//                   className="flex-grow px-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none transition w-full text-sm"
//                 />
//                 <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white px-4 py-3 rounded-full transition duration-300 transform hover:scale-105 shadow-md whitespace-nowrap text-sm">
//                   Claim your social address
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Gradient Card + iPhone */}
//         <div className={`mx-4 sm:mx-auto max-w-full md:max-w-[90%] mt-24 py-32 md:py-52 px-6 md:px-10 rounded-3xl shadow-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden transition-all duration-1000 delay-500 mb-16 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
//           <div className="text-white max-w-2xl z-10 relative top-0 md:top-10">
//             <h2 className="text-4xl font-bold mb-6 animate-pulse">One Address for All Your Links.</h2>
//             <p className="text-sm leading-relaxed">
//               Simplify your online presence with a single, customizable page that holds all your important links—easy to share, easy to manage.
//             </p>
//           </div>

//           <div             
//             className={`absolute right-2 sm:right-4 -top-20 md:-top-40 h-[calc(100%+160px)] md:h-[calc(100%+320px)] w-[280px] sm:w-[300px] md:w-[600px] lg:w-[700px] transition-all duration-1000 ease-out z-20 ${               
//               isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'             
//             }`}           
//           >             
//             {/* iPhone - Fixed position with subtle breathing effect */}
//             <img    
//               src="src/assets/HeroSection/iPhone_Mockup_2 1.svg"    
//               alt="Phone"    
//               className="w-full h-full transform rotate-[-8deg] origin-bottom filter brightness-110 animate-phone-breath"  
//             />  
            
//             {/* Floating Icons - All come out together and go back together */}
//             <img    
//               src="src/assets/HeroSection/YouTube.svg"    
//               alt="YouTube"    
//               className="absolute w-20 h-20 sm:w-24 sm:h-24 md:w-44 md:h-44 lg:w-56 lg:h-56 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '120px',
//                 '--target-y': '80px',
//                 '--rotation': '-15deg'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Twitch.svg"    
//               alt="Twitch"    
//               className="absolute w-20 h-20 sm:w-24 sm:h-24 md:w-44 md:h-44 lg:w-56 lg:h-56 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '-100px',
//                 '--target-y': '-120px',
//                 '--rotation': '15deg',
//                 animationDelay: '0.2s'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Instagram.svg"    
//               alt="Instagram"    
//               className="absolute w-22 h-22 sm:w-26 sm:h-26 md:w-52 md:h-52 lg:w-64 lg:h-64 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '150px',
//                 '--target-y': '-100px',
//                 '--rotation': '-10deg',
//                 animationDelay: '0.4s'
//               }}
//             /> 
            
//             <img    
//               src="src/assets/HeroSection/Braclite.svg"    
//               alt="Braclite"    
//               className="absolute w-24 h-24 sm:w-28 sm:h-28 md:w-56 md:h-56 lg:w-68 lg:h-68 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
//               style={{ 
//                 top: '45%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 '--target-x': '-140px',
//                 '--target-y': '80px',
//                 '--rotation': '10deg',
//                 animationDelay: '0.6s'
//               }}
//             />           
//           </div>

//         </div>
//       </div>

//       {/* White Section with Black Text - Moved higher */}
//       <div
//         ref={whiteSectionRef}
//         className="bg-white py-16 px-6 max-w-6xl mx-auto text-center transition-all duration-1000 delay-700"
//       >
//         <p
//           className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black transition-all duration-1000 break-words hyphens-auto ${
//             isWhiteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//           }`}
//         >
//           Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad
//         </p>
//         <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
//           <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white px-6 py-3 rounded-full transition duration-300 transform hover:scale-105 shadow-md text-base">
//             Get Started
//           </button>
//           <button className="border-2 border-purple-500 px-10 py-3 rounded-lg hover:bg-purple-100 transition duration-300 transform hover:scale-105 text-purple-700 shadow-md text-base">
//             Learn more
//           </button>
//         </div>
//       </div>

//       {/* Custom animations */}
//       <style jsx>{`
//         /* Subtle phone breathing animation */
//         @keyframes phone-breath {
//           0%, 100% {
//             transform: rotate(-8deg) scale(1);
//             filter: brightness(110%) drop-shadow(0 10px 30px rgba(0,0,0,0.15));
//           }
//           50% {
//             transform: rotate(-8deg) scale(1.02);
//             filter: brightness(115%) drop-shadow(0 15px 40px rgba(0,0,0,0.2));
//           }
//         }

//         /* Glowing text animation */
//         @keyframes glow {
//           0%, 100% {
//             text-shadow: 0 0 20px rgba(255,255,255,0.3);
//           }
//           50% {
//             text-shadow: 0 0 30px rgba(255,255,255,0.6), 0 0 40px rgba(255,255,255,0.4);
//           }
//         }

//         /* Synchronized animation for all icons - WOW effect */
//         @keyframes all-icons-sync {
//           0% { 
//             transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//             opacity: 0;
//             filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//           }
//           15% { 
//             transform: translate(-50%, -50%) scale(1.3) rotate(0deg); 
//             opacity: 1;
//             filter: brightness(130%) drop-shadow(0 0 20px rgba(255,255,255,0.8));
//           }
//           30% { 
//             transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1) rotate(var(--rotation)); 
//             opacity: 1;
//             filter: brightness(120%) drop-shadow(0 0 15px rgba(255,255,255,0.6));
//           }
//           70% { 
//             transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1.1) rotate(var(--rotation)); 
//             opacity: 1;
//             filter: brightness(125%) drop-shadow(0 0 25px rgba(255,255,255,0.7));
//           }
//           85% { 
//             transform: translate(-50%, -50%) scale(1.2) rotate(0deg); 
//             opacity: 1;
//             filter: brightness(130%) drop-shadow(0 0 20px rgba(255,255,255,0.8));
//           }
//           100% { 
//             transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//             opacity: 0;
//             filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//           }
//         }

//         .animate-phone-breath {
//           animation: phone-breath 6s ease-in-out infinite;
//         }

//         .animate-glow {
//           animation: glow 3s ease-in-out infinite;
//         }

//         .animate-all-icons-sync {
//           animation: all-icons-sync 8s ease-in-out infinite;
//         }

//         /* Enhanced hover effects */
//         .animate-all-icons-sync:hover {
//           animation-play-state: paused !important;
//           filter: brightness(140%) drop-shadow(0 0 30px rgba(255,255,255,1)) !important;
//           z-index: 50;
//         }

//         /* Mobile specific adjustments - keeping icons within bounds */
//         @media (max-width: 768px) {
//           @keyframes all-icons-sync {
//             0% { 
//               transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//               opacity: 0;
//               filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//             }
//             15% { 
//               transform: translate(-50%, -50%) scale(1.2) rotate(0deg); 
//               opacity: 1;
//               filter: brightness(130%) drop-shadow(0 0 15px rgba(255,255,255,0.8));
//             }
//             30% { 
//               transform: translate(calc(-50% + calc(var(--target-x) * 0.4)), calc(-50% + calc(var(--target-y) * 0.4))) scale(0.9) rotate(var(--rotation)); 
//               opacity: 1;
//               filter: brightness(120%) drop-shadow(0 0 10px rgba(255,255,255,0.6));
//             }
//             70% { 
//               transform: translate(calc(-50% + calc(var(--target-x) * 0.4)), calc(-50% + calc(var(--target-y) * 0.4))) scale(1) rotate(var(--rotation)); 
//               opacity: 1;
//               filter: brightness(125%) drop-shadow(0 0 20px rgba(255,255,255,0.7));
//             }
//             85% { 
//               transform: translate(-50%, -50%) scale(1.1) rotate(0deg); 
//               opacity: 1;
//               filter: brightness(130%) drop-shadow(0 0 15px rgba(255,255,255,0.8));
//             }
//             100% { 
//               transform: translate(-50%, -50%) scale(0) rotate(0deg); 
//               opacity: 0;
//               filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
//             }
//           }

//           /* Adjust CSS custom properties for mobile - reduced positions to keep within bounds */
//           .animate-all-icons-sync {
//             --target-x: 50px;
//             --target-y: 35px;
//           }
          
//           .animate-all-icons-sync:nth-child(3) { /* Twitch */
//             --target-x: -45px;
//             --target-y: -50px;
//           }
          
//           .animate-all-icons-sync:nth-child(4) { /* Instagram */
//             --target-x: 55px;
//             --target-y: -45px;
//           }
          
//           .animate-all-icons-sync:nth-child(5) { /* Braclite */
//             --target-x: -50px;
//             --target-y: 35px;
//           }
//         }

//         /* Ultra-smooth performance optimizations */
//         .animate-all-icons-sync,
//         .animate-phone-breath,
//         .animate-glow {
//           will-change: transform, opacity, filter;
//           backface-visibility: hidden;
//           transform-style: preserve-3d;
//         }

//         /* Extra glow effects for wow factor */
//         .animate-all-icons-sync::before {
//           content: '';
//           position: absolute;
//           top: -20%;
//           left: -20%;
//           right: -20%;
//           bottom: -20%;
//           background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
//           border-radius: 50%;
//           opacity: 0;
//           animation: pulse-glow 8s ease-in-out infinite;
//           pointer-events: none;
//         }

//         @keyframes pulse-glow {
//           30%, 70% {
//             opacity: 1;
//             transform: scale(1.2);
//           }
//           0%, 15%, 85%, 100% {
//             opacity: 0;
//             transform: scale(0.8);
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default HeroSection;
















import React, { useState, useEffect, useRef } from 'react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isWhiteVisible, setIsWhiteVisible] = useState(false);
  const whiteSectionRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsWhiteVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (whiteSectionRef.current) {
      observer.observe(whiteSectionRef.current);
    }

    return () => {
      if (whiteSectionRef.current) {
        observer.unobserve(whiteSectionRef.current);
      }
    };
  }, []);

  return (
    <div className="text-black font-sans w-full overflow-x-hidden">
      {/* Gradient Background Section - Only includes top section through gradient card */}
      <div className="w-full">
        <div className="container mx-auto px-4">
          {/* Centered Content */}
          <div className="text-center max-w-6xl mx-auto">
            {/* Title - Perfectly Centered */}
            <div className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-20'}`}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                What's your <span className="text-gray-800">SocialAddress</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">? Get now</span>
              </h1>
            </div>

            {/* CTA Input - Perfectly Centered */}
            <div className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <p className="text-lg mb-6 max-w-2xl mx-auto">
                Create a dynamic, mobile-friendly page that keeps your audience engaged and connected.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="Socialaddress/yourname"
                  className="flex-grow px-6 py-4 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none transition w-full sm:max-w-md text-base"
                />
                <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white px-6 py-4 rounded-full transition duration-300 transform hover:scale-105 shadow-md whitespace-nowrap text-base font-medium">
                  Claim your social address
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Gradient Card + iPhone */}
        <div className={`mx-4 sm:mx-auto max-w-full md:max-w-[90%] mt-24 py-32 md:py-52 px-6 md:px-10 rounded-3xl shadow-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden transition-all duration-1000 delay-500 mb-16 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="text-white max-w-2xl z-10 relative top-0 md:top-10">
            <h2 className="text-4xl font-bold mb-6 animate-pulse">One Address for All Your Links.</h2>
            <p className="text-sm leading-relaxed">
              Simplify your online presence with a single, customizable page that holds all your important links—easy to share, easy to manage.
            </p>
          </div>

          <div             
            className={`absolute right-2 sm:right-4 -top-20 md:-top-40 h-[calc(100%+160px)] md:h-[calc(100%+320px)] w-[280px] sm:w-[300px] md:w-[600px] lg:w-[700px] transition-all duration-1000 ease-out z-20 ${               
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'             
            }`}           
          >             
            {/* iPhone - Fixed position with subtle breathing effect */}
            <img    
              src="/assets/HeroSection/iPhone_Mockup_2 1.svg"    
              alt="Phone"    
              className="w-full h-full transform rotate-[-8deg] origin-bottom filter brightness-110 animate-phone-breath"  
            />  
            
            {/* Floating Icons - All come out together and go back together */}
            <img    
              src="/assets/HeroSection/Youtube.svg"    
              alt="YouTube"    
              className="absolute w-20 h-20 sm:w-24 sm:h-24 md:w-44 md:h-44 lg:w-56 lg:h-56 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
              style={{ 
                top: '45%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                '--target-x': '120px',
                '--target-y': '80px',
                '--rotation': '-15deg'
              }}
            /> 
            
            <img    
              src="/assets/HeroSection/Twitch.svg"    
              alt="Twitch"    
              className="absolute w-20 h-20 sm:w-24 sm:h-24 md:w-44 md:h-44 lg:w-56 lg:h-56 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
              style={{ 
                top: '45%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                '--target-x': '-100px',
                '--target-y': '-120px',
                '--rotation': '15deg',
                animationDelay: '0.2s'
              }}
            /> 
            
            <img    
              src="/assets/HeroSection/Instagram.svg"    
              alt="Instagram"    
              className="absolute w-22 h-22 sm:w-26 sm:h-26 md:w-52 md:h-52 lg:w-64 lg:h-64 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
              style={{ 
                top: '45%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                '--target-x': '150px',
                '--target-y': '-100px',
                '--rotation': '-10deg',
                animationDelay: '0.4s'
              }}
            /> 
            
            <img    
              src="/assets/HeroSection/Braclite.svg"    
              alt="Braclite"    
              className="absolute w-24 h-24 sm:w-28 sm:h-28 md:w-56 md:h-56 lg:w-68 lg:h-68 animate-all-icons-sync filter brightness-110 hover:scale-125 transition-transform duration-300"  
              style={{ 
                top: '45%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                '--target-x': '-140px',
                '--target-y': '80px',
                '--rotation': '10deg',
                animationDelay: '0.6s'
              }}
            />           
          </div>

        </div>
      </div>

      {/* White Section with Black Text - Moved higher */}
      <div
        ref={whiteSectionRef}
        className="bg-white py-16 px-6 max-w-6xl mx-auto text-center transition-all duration-1000 delay-700"
      >
        <p
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black transition-all duration-1000 break-words hyphens-auto ${
            isWhiteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad
        </p>
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
          <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white px-6 py-3 rounded-full transition duration-300 transform hover:scale-105 shadow-md text-base">
            Get Started
          </button>
          <button className="border-2 border-purple-500 px-10 py-3 rounded-lg hover:bg-purple-100 transition duration-300 transform hover:scale-105 text-purple-700 shadow-md text-base">
            Learn more
          </button>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        /* Subtle phone breathing animation */
        @keyframes phone-breath {
          0%, 100% {
            transform: rotate(-8deg) scale(1);
            filter: brightness(110%) drop-shadow(0 10px 30px rgba(0,0,0,0.15));
          }
          50% {
            transform: rotate(-8deg) scale(1.02);
            filter: brightness(115%) drop-shadow(0 15px 40px rgba(0,0,0,0.2));
          }
        }

        /* Glowing text animation */
        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 20px rgba(255,255,255,0.3);
          }
          50% {
            text-shadow: 0 0 30px rgba(255,255,255,0.6), 0 0 40px rgba(255,255,255,0.4);
          }
        }

        /* Synchronized animation for all icons - WOW effect */
        @keyframes all-icons-sync {
          0% { 
            transform: translate(-50%, -50%) scale(0) rotate(0deg); 
            opacity: 0;
            filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
          }
          15% { 
            transform: translate(-50%, -50%) scale(1.3) rotate(0deg); 
            opacity: 1;
            filter: brightness(130%) drop-shadow(0 0 20px rgba(255,255,255,0.8));
          }
          30% { 
            transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1) rotate(var(--rotation)); 
            opacity: 1;
            filter: brightness(120%) drop-shadow(0 0 15px rgba(255,255,255,0.6));
          }
          70% { 
            transform: translate(calc(-50% + var(--target-x)), calc(-50% + var(--target-y))) scale(1.1) rotate(var(--rotation)); 
            opacity: 1;
            filter: brightness(125%) drop-shadow(0 0 25px rgba(255,255,255,0.7));
          }
          85% { 
            transform: translate(-50%, -50%) scale(1.2) rotate(0deg); 
            opacity: 1;
            filter: brightness(130%) drop-shadow(0 0 20px rgba(255,255,255,0.8));
          }
          100% { 
            transform: translate(-50%, -50%) scale(0) rotate(0deg); 
            opacity: 0;
            filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
          }
        }

        .animate-phone-breath {
          animation: phone-breath 6s ease-in-out infinite;
        }

        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }

        .animate-all-icons-sync {
          animation: all-icons-sync 8s ease-in-out infinite;
        }

        /* Enhanced hover effects */
        .animate-all-icons-sync:hover {
          animation-play-state: paused !important;
          filter: brightness(140%) drop-shadow(0 0 30px rgba(255,255,255,1)) !important;
          z-index: 50;
        }

        /* Mobile specific adjustments - keeping icons within bounds */
        @media (max-width: 768px) {
          @keyframes all-icons-sync {
            0% { 
              transform: translate(-50%, -50%) scale(0) rotate(0deg); 
              opacity: 0;
              filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
            }
            15% { 
              transform: translate(-50%, -50%) scale(1.2) rotate(0deg); 
              opacity: 1;
              filter: brightness(130%) drop-shadow(0 0 15px rgba(255,255,255,0.8));
            }
            30% { 
              transform: translate(calc(-50% + calc(var(--target-x) * 0.4)), calc(-50% + calc(var(--target-y) * 0.4))) scale(0.9) rotate(var(--rotation)); 
              opacity: 1;
              filter: brightness(120%) drop-shadow(0 0 10px rgba(255,255,255,0.6));
            }
            70% { 
              transform: translate(calc(-50% + calc(var(--target-x) * 0.4)), calc(-50% + calc(var(--target-y) * 0.4))) scale(1) rotate(var(--rotation)); 
              opacity: 1;
              filter: brightness(125%) drop-shadow(0 0 20px rgba(255,255,255,0.7));
            }
            85% { 
              transform: translate(-50%, -50%) scale(1.1) rotate(0deg); 
              opacity: 1;
              filter: brightness(130%) drop-shadow(0 0 15px rgba(255,255,255,0.8));
            }
            100% { 
              transform: translate(-50%, -50%) scale(0) rotate(0deg); 
              opacity: 0;
              filter: brightness(110%) drop-shadow(0 0 0px rgba(255,255,255,0));
            }
          }

          /* Adjust CSS custom properties for mobile - reduced positions to keep within bounds */
          .animate-all-icons-sync {
            --target-x: 50px;
            --target-y: 35px;
          }
          
          .animate-all-icons-sync:nth-child(3) { /* Twitch */
            --target-x: -45px;
            --target-y: -50px;
          }
          
          .animate-all-icons-sync:nth-child(4) { /* Instagram */
            --target-x: 55px;
            --target-y: -45px;
          }
          
          .animate-all-icons-sync:nth-child(5) { /* Braclite */
            --target-x: -50px;
            --target-y: 35px;
          }
        }

        /* Ultra-smooth performance optimizations */
        .animate-all-icons-sync,
        .animate-phone-breath,
        .animate-glow {
          will-change: transform, opacity, filter;
          backface-visibility: hidden;
          transform-style: preserve-3d;
        }

        /* Extra glow effects for wow factor */
        .animate-all-icons-sync::before {
          content: '';
          position: absolute;
          top: -20%;
          left: -20%;
          right: -20%;
          bottom: -20%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          border-radius: 50%;
          opacity: 0;
          animation: pulse-glow 8s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes pulse-glow {
          30%, 70% {
            opacity: 1;
            transform: scale(1.2);
          }
          0%, 15%, 85%, 100% {
            opacity: 0;
            transform: scale(0.8);
          }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;