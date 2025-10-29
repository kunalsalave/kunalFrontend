// import { img } from 'framer-motion/client';
// import React from 'react';

// const VerticalCarousel = () => {
//   // Placeholder SVG components - replace these with your actual SVG content
//   const Card1SVG = () => (
//     // <svg viewBox="0 0 280 180" className="w-full h-full">
//     //   {/* Chart bars */}
//     //   <rect x="60" y="120" width="20" height="30" rx="2" fill="rgba(255,255,255,0.8)"/>
//     //   <rect x="90" y="100" width="20" height="50" rx="2" fill="rgba(255,255,255,0.8)"/>
//     //   <rect x="120" y="80" width="20" height="70" rx="2" fill="rgba(255,255,255,0.8)"/>
//     //   <rect x="150" y="90" width="20" height="60" rx="2" fill="rgba(255,255,255,0.8)"/>
//     //   <rect x="180" y="70" width="20" height="80" rx="2" fill="rgba(255,255,255,0.8)"/>
//     //   <rect x="210" y="110" width="20" height="40" rx="2" fill="rgba(255,255,255,0.8)"/>
//     //   <text x="140" y="40" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="16" fontWeight="600">Analytics Dashboard</text>
//     // </svg>

//     <img src="/assets/Login/4.svg" alt="" />
//   );

//   const Card2SVG = () => (
//     <img src="/assets/Login/5.svg" alt="" />
//   );

//   const Card3SVG = () => (
//     // <svg viewBox="0 0 280 180" className="w-full h-full">
//     //   {/* Team collaboration card */}
//     //   <rect x="60" y="100" width="160" height="40" rx="20" fill="rgba(255,255,255,0.2)"/>
//     //   <circle cx="85" cy="120" r="12" fill="rgba(255,255,255,0.8)"/>
//     //   <circle cx="115" cy="120" r="12" fill="rgba(255,255,255,0.7)"/>
//     //   <circle cx="145" cy="120" r="12" fill="rgba(255,255,255,0.6)"/>
//     //   <text x="165" y="125" fill="rgba(255,255,255,0.8)" fontSize="10">+2</text>
//     //   <path d="M190 110 L200 120 L190 130" stroke="rgba(255,255,255,0.8)" strokeWidth="2" fill="none"/>
//     //   <text x="140" y="40" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="16" fontWeight="600">Team Collaboration</text>
//     // </svg>

//     <img src="/assets/Login/3.svg" alt="" />
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-300 via-purple-500 to-purple-800 flex justify-center items-center overflow-hidden">
//       {/* <div className="w-80 h-[600px] relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl"> */}
//       <div className="w-80 h-[600px] relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-300 via-purple-500 to-purple-800 shadow-2xl">

//         <div className="flex flex-col animate-scroll gap-8">
//           {/* First set of cards */}
//           <div className="w-70 mx-auto">
//             <Card1SVG />
//           </div>
//           <div className="w-70 mx-auto">
//             <Card2SVG />
//           </div>
//           <div className="w-70 mx-auto">
//             <Card3SVG />
//           </div>
          
//           {/* Duplicate set for seamless loop */}
//           <div className="w-70 mx-auto">
//             <Card1SVG />
//           </div>
//           <div className="w-70 mx-auto">
//             <Card2SVG />
//           </div>
//           <div className="w-70 mx-auto">
//             <Card3SVG />
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes scroll {
//           0% {
//             transform: translateY(0);
//           }
//           100% {
//             transform: translateY(-50%);
//           }
//         }
        
//         .animate-scroll {
//           animation: scroll 12s linear infinite;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default VerticalCarousel;


// import React from "react";

// // Inline SVGs
// const Card1SVG = () => (
//   <img src="/assets/Login/4.svg" alt="" />
// );

// const Card2SVG = () => (
//   // <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
//   //   <rect x="20" y="20" width="160" height="160" fill="#6BCB77" />
//   // </svg>
//   <img src="/assets/Login/5.svg" alt="" />
// );

// const Card3SVG = () => (
//   // <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
//   //   <polygon points="100,20 180,180 20,180" fill="#4D96FF" />
//   // </svg>

//   <img src="/assets/Login/3.svg" alt="" />
// );

// const VerticalCarousel = () => {
//   const cards = [Card1SVG, Card2SVG, Card3SVG];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-300 via-purple-500 to-purple-800 flex justify-center items-center overflow-visible">
//       <div className="w-80 relative rounded-3xl bg-white shadow-2xl overflow-visible">
//         <div className="flex flex-col animate-vertical-scroll">
//           {cards.concat(cards).map((Card, index) => (
//             <div key={index} className="w-70 mx-auto my-4">
//               <Card />
//             </div>
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes verticalScroll {
//           0% {
//             transform: translateY(0);
//           }
//           100% {
//             transform: translateY(-50%);
//           }
//         }

//         .animate-vertical-scroll {
//           animation: verticalScroll 12s linear infinite;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default VerticalCarousel;



import React from "react";

// Inline SVGs
const Card1SVG = () => (
  // <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  //   <circle cx="100" cy="100" r="80" fill="#FF6B6B" />
  // </svg>
  <img src="/assets/Login/4.svg" alt="" />
);

const Card2SVG = () => (
  <img src="/assets/Login/5.svg" alt="" />
);

const Card3SVG = () => (
  // <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  //   <polygon points="100,20 180,180 20,180" fill="#4D96FF" />
  // </svg>
  <img src="/assets/Login/3.svg" alt="" />
);

const VerticalCarousel = () => {
  const cards = [Card1SVG, Card2SVG, Card3SVG];

  return (
    <div
      className="min-h-screen h-[450px] flex justify-center items-center overflow-visible"
      style={{
        backgroundImage: "url('/assets/Login/2.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-80 relative rounded-3xl bg-transparent  overflow-visible">
        <div className="flex flex-col animate-vertical-scroll">
          {cards.concat(cards).map((Card, index) => (
            <div key={index} className="w-70 mx-auto my-4">
              <Card />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes verticalScroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }

        .animate-vertical-scroll {
          animation: verticalScroll 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default VerticalCarousel;
