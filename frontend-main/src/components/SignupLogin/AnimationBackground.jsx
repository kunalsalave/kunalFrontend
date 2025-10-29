// import React from "react";

// const AnimatedBackground = ({ children }) => {
//   return (
//     <div className="relative w-full h-screen overflow-hidden bg-[#161616] flex items-center justify-center">
//       {/* Animated gradient blobs */}
//       <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
//       <div className="absolute top-[30%] left-[50%] w-[400px] h-[400px] bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
//       <div className="absolute top-[60%] left-[20%] w-[400px] h-[400px] bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

//       {/* Content goes here */}
//       <div className="relative p-10 bg-white/20 backdrop-blur-xl rounded-2xl text-white shadow-xl">
//         {children}
//       </div>
//     </div>
//   );
// };

// export default AnimatedBackground;


// import React from "react";

// export default function LoginWithBentoAnimation() {
//   return (
//     <div className="relative flex items-center justify-center min-h-screen bg-gray-50 overflow-hidden">
//       {/* Animated Blobs */}
//       <div className="absolute top-10 left-10 w-72 h-72 bg-brand-blue/30 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
//       <div className="absolute top-20 right-10 w-72 h-72 bg-brand-purple/30 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
//       <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-brand-pink/30 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>

//       {/* Login Card */}
//       <div className="relative z-10 bg-white rounded-2xl shadow-card w-full max-w-md p-8">
//         <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
//           Login
//         </h2>
//         <form className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Email
//             </label>
//             <input
//               type="email"
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
//               placeholder="you@example.com"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
//               placeholder="••••••••"
//             />
//           </div>
//           <button
//             type="submit"
//             className="w-full py-2 px-4 bg-brand-blue text-white font-semibold rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none"
//           >
//             Sign In
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


// import { motion } from "framer-motion";

// const FloatingCard = ({ children, color, delay }) => {
//   // Randomize ranges for each card (so every card floats differently)
//   const xRange = Math.floor(Math.random() * 40) + 20; // 20–60px
//   const yRange = Math.floor(Math.random() * 40) + 20; // 20–60px
//   const rotRange = Math.floor(Math.random() * 10) + 5; // 5–15 deg

//   return (
//     <motion.div
//       className="w-24 h-24 rounded-2xl flex justify-center items-center text-2xl text-white shadow-lg"
//       style={{ backgroundColor: color }}
//       animate={{
//         x: [0, xRange, -xRange, 0],
//         y: [0, -yRange, yRange, 0],
//         rotate: [0, rotRange, -rotRange, 0],
//       }}
//       transition={{
//         duration: 8,
//         repeat: Infinity,
//         delay,
//         ease: "easeInOut",
//       }}
//     >
//       {children}
//     </motion.div>
//   );
// };

// export default function FloatingIcons() {
//   return (
//     <div className="flex gap-6 flex-wrap justify-center h-screen items-center bg-white">
//       <FloatingCard color="#1DA1F2" delay={0}>🐦</FloatingCard>
//       <FloatingCard color="#FF0000" delay={1}>▶️</FloatingCard>
//       <FloatingCard color="#EA4C89" delay={2}>🏀</FloatingCard>
//       <FloatingCard color="#333" delay={3}>🐙</FloatingCard>
//       <FloatingCard color="#FF9900" delay={4}>✍️</FloatingCard>
//       <FloatingCard color="#FFD600" delay={5}>☕</FloatingCard>
//     </div>
//   );
// }


// import { motion } from "framer-motion";

// const FloatingCard = ({ src, size = 100, delay }) => {
//   // Randomize path for each card
//   const xRange = Math.floor(Math.random() * 60) - 30; // -30 to +30
//   const yRange = Math.floor(Math.random() * 60) - 30;
//   const rotRange = Math.floor(Math.random() * 12) - 6;

//   return (
//     <motion.img
//       src={src}
//       alt=""
//       className="rounded-2xl shadow-lg"
//       style={{ width: size, height: size }}
//       animate={{
//         x: [0, xRange, -xRange, 0],
//         y: [0, -yRange, yRange, 0],
//         rotate: [0, rotRange, -rotRange, 0],
//       }}
//       transition={{
//         duration: 8,
//         repeat: Infinity,
//         delay,
//         ease: "easeInOut",
//       }}
//     />
//   );
// };

// export default function FloatingIcons() {
//   return (
//     <div className="flex gap-6 flex-wrap justify-center h-screen items-center bg-white relative">
//       <FloatingCard src="twitter.png" delay={0} />
//       <FloatingCard src="youtube.png" delay={1} />
//       <FloatingCard src="dribbble.png" delay={2} />
//       <FloatingCard src="github.png" delay={3} />
//       <FloatingCard src="substack.png" delay={4} />
//       <FloatingCard src="coffee.png" delay={5} />
//     </div>
//   );
// }


// import React from 'react';

// const FloatingCard = ({ icon, color, size = 80, delay = 0, initialX = 0, initialY = 0 }) => {
//   // Create more organic floating movement
//   const floatAnimation = {
//     x: [initialX, initialX + 20, initialX - 15, initialX + 10, initialX],
//     y: [initialY, initialY - 25, initialY + 15, initialY - 10, initialY],
//     rotate: [0, 3, -2, 1, 0],
//     scale: [1, 1.02, 0.98, 1.01, 1],
//   };

//   return (
//     <div
//       className="absolute rounded-2xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer"
//       style={{
//         width: size,
//         height: size,
//         backgroundColor: color,
//         left: initialX,
//         top: initialY,
//         animation: `float-${delay} 12s ease-in-out infinite`,
//         animationDelay: `${delay * 0.8}s`,
//       }}
//     >
//       <div className="w-full h-full flex items-center justify-center text-white text-2xl">
//         {icon}
//       </div>
      
//       <style jsx>{`
//         @keyframes float-${delay} {
//           0%, 100% {
//             transform: translateX(0px) translateY(0px) rotate(0deg) scale(1);
//           }
//           25% {
//             transform: translateX(${20 + delay * 3}px) translateY(${-25 - delay * 2}px) rotate(${3 + delay}deg) scale(1.02);
//           }
//           50% {
//             transform: translateX(${-15 - delay * 2}px) translateY(${15 + delay * 3}px) rotate(${-2 - delay}deg) scale(0.98);
//           }
//           75% {
//             transform: translateX(${10 + delay * 2}px) translateY(${-10 - delay}px) rotate(${1 + delay * 0.5}deg) scale(1.01);
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default function FloatingBentoCards() {
//   const cards = [
//     // Top row
//     { icon: '🐦', color: '#1DA1F2', x: 120, y: 80, size: 90, delay: 0 },
//     { icon: '▶️', color: '#FF0000', x: 280, y: 60, size: 70, delay: 1 },
    
//     // Middle left
//     { icon: '🎯', color: '#EA4C89', x: 60, y: 200, size: 110, delay: 2 },
    
//     // Middle right cluster
//     { icon: '⚪', color: '#EA4C89', x: 320, y: 180, size: 60, delay: 3 },
//     { icon: '🚫', color: '#EA4C89', x: 350, y: 250, size: 80, delay: 4 },
    
//     // Bottom left
//     { icon: '📚', color: '#FF6B35', x: 40, y: 360, size: 120, delay: 5 },
    
//     // Bottom right
//     { icon: '📱', color: '#000000', x: 280, y: 380, size: 70, delay: 6 },
//     { icon: '☕', color: '#F7DC6F', x: 360, y: 340, size: 65, delay: 7 },
//   ];

//   return (
//     <div className="relative w-full h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
//       {/* Background decoration */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
//       {/* Floating cards container */}
//       <div className="relative w-full h-full flex items-center justify-center">
//         <div className="relative w-[500px] h-[500px]">
//           {cards.map((card, index) => (
//             <FloatingCard
//               key={index}
//               icon={card.icon}
//               color={card.color}
//               size={card.size}
//               delay={card.delay}
//               initialX={card.x}
//               initialY={card.y}
//             />
//           ))}
//         </div>
//       </div>
      
//       {/* Optional: Add some ambient particles */}
//       <div className="absolute inset-0 pointer-events-none">
//         {Array.from({ length: 15 }).map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-2 h-2 bg-blue-200 rounded-full opacity-20"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animation: `float-particle-${i} ${8 + Math.random() * 4}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 5}s`,
//             }}
//           >
//             <style jsx>{`
//               @keyframes float-particle-${i} {
//                 0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.1; }
//                 50% { transform: translateY(${-20 - Math.random() * 20}px) translateX(${10 - Math.random() * 20}px); opacity: 0.3; }
//               }
//             `}</style>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// ----------------------------------------------------------------------------------------------------------------------------------------------------------------------

// import React from 'react';



// const FloatingCard = ({ svgComponent, color, size = 80, delay = 0, initialX = 0, initialY = 0 }) => {
//   return (
//     <div
//       className="absolute rounded-2xl  transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer"
//       style={{
//         width: size,
//         height: size,
//         backgroundColor: color,
//         left: initialX,
//         top: initialY,
//         animation: `float-${delay} 12s ease-in-out infinite`,
//         animationDelay: `${delay * 0.8}s`,
//       }}
//     >
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="w-full h-full flex justify-center items-center text-white">
//           {svgComponent}
//         </div>
//       </div>
      
//       <style jsx>{`
//         @keyframes float-${delay} {
//           0%, 100% {
//             transform: translateX(0px) translateY(0px) rotate(0deg) scale(1);
//           }
//           25% {
//             transform: translateX(${20 + delay * 3}px) translateY(${-25 - delay * 2}px) rotate(${3 + delay}deg) scale(1.02);
//           }
//           50% {
//             transform: translateX(${-15 - delay * 2}px) translateY(${15 + delay * 3}px) rotate(${-2 - delay}deg) scale(0.98);
//           }
//           75% {
//             transform: translateX(${10 + delay * 2}px) translateY(${-10 - delay}px) rotate(${1 + delay * 0.5}deg) scale(1.01);
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default function FloatingBentoCards() {
//   const cards = [
    

//      { svg: <img src="/assets/Bento/Twitter-01 .svg" alt="signup" className="w-[200px] h-[500px] rounded-[15px]" />, color: '', x: 0,   y: 50,   size:150, delay: 0 },
//     { svg: <img src="/assets/Bento/YouTube-01.svg" alt="signup" className="w-[400px] h-[500px]" />, color: '', x: 150, y: 0,   size: 120, delay: 1 },
//     { svg: <img src="/assets/Bento/spotify-01.svg" alt="signup" className="w-[400px] h-[300px]" />, color: '', x: 300,   y: 0, size: 120, delay: 2 },
//     // { svg: <img src="/assets/Bento/Scanner-01.svg" alt="signup" className="w-[400px] h-[300px]" />, color: '', x: 300, y: 0,   size: 120, delay: 2 },

//     // Middle row  
    
//     // { svg: <img src="/assets/Bento/Calendar-01.svg" alt="signup" className="w-[100px] h-[300px]" />, color: '', x: 150, y: 150, size: 120, delay: 4 },
//     { svg: <img src="/assets/Bento/Facebook-01.svg" alt="signup" className="w-[500px] h-[300px]" />, color: '', x: 170, y: 80, size: 280, delay: 5 },

//     // Bottom row
//     { svg: <img src="/assets/Bento/24-01.svg" alt="signup" className="w-[800px] h-[800px]" />, color: '', x: 0,   y: 300, size: 280, delay: 6 },
//     { svg: <img src="/assets/Bento/25-01.svg" alt="signup" className="w-[300px] h-[600px]" />, color: '', x: 300, y: 300, size: 120, delay: 7 },
//     { svg: <img src="/assets/Bento/Calendar-01.svg" alt="signup" className="w-[300px] h-[300px]" />, color: '', x: 310, y: 440, size: 120, delay: 7 },

  
//   ];

//   return (
//     <div className="relative w-full h-screen bg-white  overflow-hidden">
//       {/* Background decoration */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
//       {/* Floating cards container */}
//       <div className="relative w-full h-full flex items-center justify-center">
//         <div className="relative w-[400px] h-[400px] ">
//           {cards.map((card, index) => (
            
//             <FloatingCard
//   key={index}
//   svgComponent={card.svg}
//   // color={card.color}
//   size={card.size}
//   delay={card.delay}
//   initialX={card.x}
//   initialY={card.y}
// />

//           ))}
//         </div>
//       </div>
      

//     </div>
//   );
// }


// ----------------------------------------------------------------------------------------------------------------------------------------------------------------------


import React from 'react';

const FloatingCard = ({ svgComponent, sizeClass, delay = 0, initialX = 0, initialY = 0 }) => {
  return (
    <div
      className={`absolute rounded-2xl transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer ${sizeClass}`}
      style={{
        left: initialX,
        top: initialY,
        animation: `float-${delay} 12s ease-in-out infinite`,
        animationDelay: `${delay * 0.8}s`,
      }}
    >
      <div className="w-full h-full flex items-center justify-center text-white">
        {svgComponent}
      </div>

      <style jsx>{`
        @keyframes float-${delay} {
          0%, 100% {
            transform: translateX(0px) translateY(0px) rotate(0deg) scale(1);
          }
          25% {
            transform: translateX(${20 + delay * 3}px) translateY(${-25 - delay * 2}px) rotate(${3 + delay}deg) scale(1.02);
          }
          50% {
            transform: translateX(${-15 - delay * 2}px) translateY(${15 + delay * 3}px) rotate(${-2 - delay}deg) scale(0.98);
          }
          75% {
            transform: translateX(${10 + delay * 2}px) translateY(${-10 - delay}px) rotate(${1 + delay * 0.5}deg) scale(1.01);
          }
        }
      `}</style>
    </div>
  );
};

export default function FloatingBentoCards() {
  const cards = [
    { 
      svg: <img src="/assets/Bento/Twitter-01 .svg" alt="signup" />, 
      sizeClass: "w-[100px] h-[200px] sm:w-[150px] sm:h-[300px] lg:w-[100px] lg:h-[400px] xl:w-[80px] xl:h-[300px] 3xl:w-[120px] 3xl:h-[340px]  rounded-[15px]", 
      x: 0, y: -100, delay: 0 
    },
    { 
      svg: <img src="/assets/Bento/YouTube-01.svg" alt="signup" />,   
      sizeClass: "w-[150px] h-[200px] sm:w-[250px] sm:h-[350px] lg:w-[100px] lg:h-[100px] xl:w-[100px] xl:h-[100px] 3xl:w-[140px] 3xl:h-[140px]", 
      x: 150, y: 0, delay: 1 
    },
    { 
      svg: <img src="/assets/Bento/spotify-01.svg" alt="signup" />, 
      sizeClass: "w-[120px] h-[150px] sm:w-[250px] sm:h-[200px] lg:w-[100px] lg:h-[100px] xl:w-[100px] xl:h-[100px] 3xl:w-[140px] 3xl:h-[140px]", 
      x: 300, y: 0, delay: 2 
    },
    { 
      svg: <img src="/assets/Bento/Facebook-01.svg" alt="signup" />, 
      sizeClass: "w-[200px] h-[150px] sm:w-[300px] sm:h-[200px] lg:w-[200px] lg:h-[100px] xl:w-[200px] xl:h-[80px] 3xl:w-[240px] 3xl:h-[130px]", 
      x: 170, y: 80, delay: 5 
    },
    { 
      svg: <img src="/assets/Bento/24-01.svg" alt="signup" />, 
      sizeClass: "w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] lg:w-[200px] lg:h-[200px] xl:w-[170px] xl:h-[170px] 3xl:w-[210px] 3xl:h-[210px]", 
      x: 0, y: 250, delay: 6 
    },
    { 
      svg: <img src="/assets/Bento/25-01.svg" alt="signup" />, 
      sizeClass: "w-[120px] h-[240px] sm:w-[200px] sm:h-[400px] lg:w-[100px] lg:h-[100px] xl:w-[100px] xl:h-[100px] 3xl:w-[140px] 3xl:h-[140px]", 
      x: 300, y: 200, delay: 7 
    },
    { 
      svg: <img src="/assets/Bento/Calendar-01.svg" alt="signup" />, 
      sizeClass: "w-[120px] h-[120px] sm:w-[200px] sm:h-[200px] lg:w-[100px] lg:h-[100px] xl:w-[100px] xl:h-[100px] 3xl:w-[140px] 3xl:h-[140px]", 
      x: 310, y: 340, delay: 8 
    },
  ];

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
      {/* Floating cards container */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-[400px] h-[400px]">
          {cards.map((card, index) => (
            <FloatingCard
              key={index}
              svgComponent={card.svg}
              sizeClass={card.sizeClass}
              delay={card.delay}
              initialX={card.x}
              initialY={card.y}
            />
          ))}
        </div>
      </div>
    </div>
  );
}



