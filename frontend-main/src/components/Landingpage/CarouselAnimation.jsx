// import { useState, useEffect } from 'react';

// export default function CurvedCarousel() {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Sample images - replace these URLs with your actual images
//   const originalImages = [
//     "/assets/AboutUs/2 image-01.svg",
//     "/assets/AboutUs/3 image-01.svg", 
//     "/assets/AboutUs/4 image-01.svg",
//     "/assets/AboutUs/5 image-01.svg",
//     "/assets/AboutUs/6 image-01.svg"
//   ];

//    const images = [...originalImages, ...originalImages];

//   // Auto-scroll effect
//     useEffect(() => {
//       const interval = setInterval(() => {
//         setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
//       }, 3000); // Change slide every 3 seconds

//       return () => clearInterval(interval);
//     }, [images.length]);

//   const styles = {
//     body: {
//       width: '100vw',
//       height: '100vh',
//       display: 'grid',
//       padding: '60px 0',
//       gridTemplate: '1fr min-content min-content 1fr / 1fr',
//       alignItems: 'center',
//       justifyItems: 'center',
//       // background: 'white',
//       margin: 0,
//       fontFamily: 'Arial, sans-serif',

//     },
//     // header: {
//     //   fontSize: '42px',
//     //   fontWeight: 'bold',
//     //   textAlign: 'center',
//     //   color: '#333'
//     // },
//     section: {
//       width: '100vw',
//       overflow: 'hidden',
//       position: 'relative',
//       '--v-offset': '60px',
//       '--curve-height': '120px'

//     },
//     sectionBefore: {
//       content: '""',
//       display: 'block',
//       background: 'white',
//       width: 'calc(100vw + 2 * var(--v-offset))',
//       height: 'var(--curve-height)',
//       position: 'absolute',
//       borderRadius: '50%',
//       left: 'calc(-1 * var(--v-offset))',
//       right: 'calc(-1 * var(--v-offset))',
//       top: 'calc(-0.6 * var(--curve-height))',
//       zIndex: 10
//     },
//     sectionAfter: {
//       content: '""',
//       display: 'block',
//       background: 'white',
//       width: 'calc(100vw + 2 * var(--v-offset))',
//       height: 'var(--curve-height)',
//       position: 'absolute',
//       borderRadius: '50%',
//       left: 'calc(-1 * var(--v-offset))',
//       right: 'calc(-1 * var(--v-offset))',
//       bottom: 'calc(-0.6 * var(--curve-height))',
//       zIndex: 10
//     },
//     wrapper: {
//   display: 'flex',
//   width: `${images.length * 324}px`, // 300px image + 24px gap
//   transform: `translateX(${currentIndex * 324}px)`, // ← removed the minus
//   transition: 'transform 0.5s ease-in-out',
//   gap: '24px'
// },

//     img: {
//       width: '320px',
//       height: '450px',
//       objectFit: 'cover',
//       borderRadius: '8px',
//       flexShrink: 0
//     },
//     container: {
//       width: '100vw',
//       overflow: 'hidden'
//     }
//   };

//   return (
//     <div  className='' style={styles.body}>
//       {/* <header style={styles.header}>
//         <h1>CSS Only Curved Carousel</h1>
//       </header> */}

//       <section className='mt-[300px] ' style={styles.section}>
//         {/* Top curve */}
//         <div style={styles.sectionBefore}></div>

//         {/* Bottom curve */}
//         <div style={styles.sectionAfter}></div>

//         <div style={styles.container}>
//           <div style={styles.wrapper}>
//             {images.map((src, index) => (
//               <img 
//                 key={index}
//                 src={src} 
//                 alt={`Carousel image ${index + 1}`}
//                 style={styles.img}
//               />
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }




// import { useState } from 'react';

// export default function CurvedCarousel() {
//   // Sample images - replace with your actual images
//   const originalImages = [
//     "/assets/AboutUs/2 image-01.svg",
//     "/assets/AboutUs/3 image-01.svg", 
//     "/assets/AboutUs/4 image-01.svg",
//     "/assets/AboutUs/5 image-01.svg",
//     "/assets/AboutUs/6 image-01.svg"
//   ];

//   // Duplicate images to create seamless loop
//   const images = [...originalImages, ...originalImages];

//   const styles = {
//     body: {
//       width: '100vw',
//       height: '100vh',
//       display: 'grid',
//       padding: '60px 0',
//       gridTemplate: '1fr min-content min-content 1fr / 1fr',
//       alignItems: 'center',
//       justifyItems: 'center',
//       background: 'white',
//       margin: 0,
//       fontFamily: 'Arial, sans-serif',
//     },
//     header: {
//       fontSize: '42px',
//       fontWeight: 'bold',
//       textAlign: 'center',
//       color: '#333',
//     },
//     section: {
//       width: '100vw',
//       overflow: 'hidden',
//       position: 'relative',
//       '--v-offset': '60px',
//       '--curve-height': '120px',
//     },
//     sectionBefore: {
//       content: '""',
//       display: 'block',
//       background: 'white',
//       width: 'calc(100vw + 2 * var(--v-offset))',
//       height: 'var(--curve-height)',
//       position: 'absolute',
//       borderRadius: '50%',
//       left: 'calc(-1 * var(--v-offset))',
//       top: 'calc(-0.6 * var(--curve-height))',
//       zIndex: 10,
//     },
//     sectionAfter: {
//       content: '""',
//       display: 'block',
//       background: 'white',
//       width: 'calc(100vw + 2 * var(--v-offset))',
//       height: 'var(--curve-height)',
//       position: 'absolute',
//       borderRadius: '50%',
//       left: 'calc(-1 * var(--v-offset))',
//       bottom: 'calc(-0.6 * var(--curve-height))',
//       zIndex: 10,
//     },
//     container: {
//       width: '100vw',
//       overflow: 'hidden',
//     },
//     wrapper: {
//       display: 'flex',
//       gap: '24px',
//       animation: 'scroll 20s linear infinite',
//     },
//     img: {
//       width: '320px',
//       height: '450px',
//       objectFit: 'cover',
//       borderRadius: '8px',
//       flexShrink: 0,
//     },
//     // Keyframes defined in JS
//     '@keyframes scroll': {
//       '0%': { transform: 'translateX(0)' },
//       '100%': { transform: `translateX(-${(320 + 24) * originalImages.length}px)` }, // one full set
//     },
//   };

//   return (
//     <div style={styles.body}>
//       <header style={styles.header}>
//         <h1>Continuous Curved Carousel</h1>
//       </header>

//       <section style={styles.section}>
//         <div style={styles.sectionBefore}></div>
//         <div style={styles.sectionAfter}></div>

//         <div style={styles.container}>
//           <div className="scroll-wrapper" style={styles.wrapper}>
//             {images.map((src, index) => (
//               <img
//                 key={index}
//                 src={src}
//                 alt={`Carousel image ${index + 1}`}
//                 style={styles.img}
//               />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Add keyframes inside a <style> tag */}
//       <style>
//         {`
//           @keyframes scroll {
//             0% { transform: translateX(0); }
//             100% { transform: translateX(-${(320 + 24) * originalImages.length}px); }
//           }
//         `}
//       </style>
//     </div>
//   );
// }


// import { div } from 'framer-motion/client';
// import React, { useState, useEffect } from 'react';
// import CarousalAnimationMobile from './CarousalAnimationMobile'
// const InwardTiltCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Sample dashboard/business cards data
//   const carouselCards = [
//     {
//       id: 1,
//       title: "Personalize your social address",
//       subtitle: "to reflect your true identity!",
//       color: "from-purple-400 to-pink-400",
//       icon: "👤",
//       imageSrc: "/assets/AboutUs/2 image-01.svg" // Replace with your actual image path
//     },
//     {
//       id: 2,
//       title: "Analytics Dashboard",
//       subtitle: "Track your performance",
//       color: "from-blue-400 to-cyan-400",
//       icon: "📊",
//       imageSrc: "/assets/AboutUs/3 image-01.svg" // Replace with your actual image path
//     },
//     {
//       id: 3,
//       title: "Keep your audience engaged",
//       subtitle: "by sending notifications",
//       color: "from-green-400 to-teal-400",
//       icon: "🔔",
//       imageSrc: "/assets/AboutUs/4 image-01.svg" // Replace with your actual image path
//     },
//     {
//       id: 4,
//       title: "WhatsApp Integration",
//       subtitle: "Bring WhatsApp into your workflow",
//       color: "from-emerald-400 to-green-500",
//       icon: "💬",
//       imageSrc: "/assets/AboutUs/5 image-01.svg" // Replace with your actual image path
//     },
//     {
//       id: 5,
//       title: "Introducing Sam",
//       subtitle: "Your AI-Powered Social Presence Agent",
//       color: "from-indigo-400 to-purple-500",
//       icon: "🤖",
//       imageSrc: "/assets/AboutUs/6 image-01.svg" // Replace with your actual image path
//     }
//   ];

//   // Auto-rotate carousel (left to right with instant teleport)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselCards.length);
//     }, 3000); // 3 seconds per transition

//     return () => clearInterval(interval);
//   }, []);

//   // Get card for specific position
//   const getCardAtPosition = (position) => {
//     const index = (currentIndex + position) % carouselCards.length;
//     return carouselCards[index];
//   };

//   // Flipped depth curve - center card deepest, extreme cards most forward
//   const positions = [
//     { x: '10%', z: 0, rotateY: 25, scale: 1, opacity: 1 },           // Far left - most forward
//     { x: '30%', z: -50, rotateY: 12, scale: 0.95, opacity: 0.9 },   // Left - moderately back
//     { x: '50%', z: -100, rotateY: 0, scale: 0.9, opacity: 1 },      // Center - deepest (most inward)
//     { x: '70%', z: -50, rotateY: -12, scale: 0.95, opacity: 0.9 },  // Right - moderately back
//     { x: '90%', z: 0, rotateY: -25, scale: 1, opacity: 1 }          // Far right - most forward
//   ];

//   const CarouselCard = ({ card, position, index }) => {
//     const pos = positions[position];

//     return (
//       <div
//         className="absolute top-1/2 rounded-2xl shadow-2xl backdrop-blur-sm bg-white bg-opacity-95 transition-all duration-1000 ease-in-out transform -translate-y-1/2 overflow-hidden h-[350px] w-[280px] 2xl:w-[400px] 2xl:h-[590px]"
//         style={{

//           left: pos.x,
//           transform: `translateY(-50%) translateX(-50%) translateZ(${pos.z}px) rotateY(${pos.rotateY}deg) scale(${pos.scale})`,
//           zIndex: Math.round(pos.z * -1), // Z-index based on depth (deeper = higher z-index for proper layering)
//           opacity: pos.opacity
//         }}
//       >
//         {/* Full SVG Image Container */}
//         <div className="w-full h-full flex items-center justify-center">
//           {card.imageSrc ? (
//             <img 
//               src={card.imageSrc} 
//               alt={`Card ${card.id}`}
//               className="w-[100%] h-[100%] object-contain"
//               onError={(e) => {
//                 // Fallback to placeholder if image fails to load
//                 e.target.style.display = 'none';
//                 e.target.nextSibling.style.display = 'flex';
//               }}
//             />
//           ) : null}
//           {/* Placeholder - shows when no image or image fails to load */}
//           <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center text-gray-400" style={{display: card.imageSrc ? 'none' : 'flex'}}>
//             <div className="text-6xl mb-4">🖼️</div>
//             <span className="text-sm">SVG Placeholder</span>
//             <span className="text-xs mt-1">Card {card.id}</span>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <dev>
//         <div className="max-sm:hidden relative w-full h-screen overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">

//       {/* 3D Perspective Container for Cards */}
//       <div 
//         className="absolute inset-0"
//         style={{
//           perspective: '1200px', // Increased perspective for better depth
//           perspectiveOrigin: 'center center'
//         }}
//       >
//         {/* Render 5 cards in their positions */}
//         {[0, 1, 2, 3, 4].map((position) => {
//           const card = getCardAtPosition(position);
//           return (
//             <CarouselCard
//               key={`${card.id}-${position}`}
//               card={card}
//               position={position}
//               index={currentIndex}
//             />
//           );
//         })}
//       </div>

//       {/* Stationary Model in Center - Positioned Lower */}
//       {/* Your SVG Model Image */}
// {/* <div className="w-52 h-72 2xl:h-[400px] relative flex items-center justify-center"> */}
//   <img 
//     src="/assets/AboutUs/model2-01 (1).svg" 
//     alt="Model" 
//     className="w-full  object-contain absolute top-[800px] left-[650px] 2xl:top-[600px] 2xl:left-[900px]  2xl:w-52 h-72 2xl:h-[400px]"
//   />
// {/* </div> */}



//     </div>

//      <div className='sm:hidden'>
//          <CarousalAnimationMobile/>
//      </div>
//    </dev>

//   );
// };

// export default InwardTiltCarousel;



import { div } from 'framer-motion/client';
import React, { useState, useEffect } from 'react';
import CarousalAnimationMobile from './CarousalAnimationMobile'

const InwardTiltCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sample dashboard/business cards data
  const carouselCards = [
    {
      id: 1,
      title: "Personalize your social address",
      subtitle: "to reflect your true identity!",
      color: "from-purple-400 to-pink-400",
      icon: "👤",
      imageSrc: "/assets/AboutUs/2 image-01.svg"
    },
    {
      id: 2,
      title: "Analytics Dashboard",
      subtitle: "Track your performance",
      color: "from-blue-400 to-cyan-400",
      icon: "📊",
      imageSrc: "/assets/AboutUs/3 image-01.svg"
    },
    {
      id: 3,
      title: "Keep your audience engaged",
      subtitle: "by sending notifications",
      color: "from-green-400 to-teal-400",
      icon: "🔔",
      imageSrc: "/assets/AboutUs/4 image-01.svg"
    },
    {
      id: 4,
      title: "WhatsApp Integration",
      subtitle: "Bring WhatsApp into your workflow",
      color: "from-emerald-400 to-green-500",
      icon: "💬",
      imageSrc: "/assets/AboutUs/5 image-01.svg"
    },
    {
      id: 5,
      title: "Introducing Sam",
      subtitle: "Your AI-Powered Social Presence Agent",
      color: "from-indigo-400 to-purple-500",
      icon: "🤖",
      imageSrc: "/assets/AboutUs/6 image-01.svg"
    }
  ];

  // Auto-rotate carousel (left to right with instant teleport)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselCards.length);
    }, 3000); // 3 seconds per transition

    return () => clearInterval(interval);
  }, []);

  // Get card for specific position
  // const getCardAtPosition = (position) => {
  //   const index = (currentIndex + position) % carouselCards.length;
  //   return carouselCards[index];
  // };

  const getCardAtPosition = (position) => {
  const index = ((currentIndex + position) % carouselCards.length + carouselCards.length) % carouselCards.length;
  return carouselCards[index];
};


  // Flipped depth curve - center card deepest, extreme cards most forward
  const positions = [
    { x: '10%', z: 0, rotateY: 25, scale: 1, opacity: 1 },           // Far left - most forward
    { x: '30%', z: -50, rotateY: 12, scale: 0.95, opacity: 0.9 },   // Left - moderately back
    { x: '50%', z: -100, rotateY: 0, scale: 0.9, opacity: 1 },      // Center - deepest (most inward)
    { x: '70%', z: -50, rotateY: -12, scale: 0.95, opacity: 0.9 },  // Right - moderately back
    { x: '90%', z: 0, rotateY: -25, scale: 1, opacity: 1 }          // Far right - most forward
  ];

  const CarouselCard = ({ card, position, index }) => {
    const pos = positions[position];

    return (
      <div
        className="absolute top-1/2 rounded-2xl shadow-2xl backdrop-blur-sm bg-white bg-opacity-95 transition-all duration-1000 ease-in-out transform -translate-y-1/2 overflow-hidden h-[350px] w-[280px] 2xl:w-[400px] 2xl:h-[590px]"
        style={{
          left: pos.x,
          transform: `translateY(-50%) translateX(-50%) translateZ(${pos.z}px) rotateY(${pos.rotateY}deg) scale(${pos.scale})`,
          zIndex: 1000 + Math.round(pos.z * -1),

          opacity: pos.opacity
        }}
      >
        {/* Full SVG Image Container */}
        <div className="w-full h-full flex items-center justify-center">
          {card.imageSrc ? (
            // <img
            //   src={card.imageSrc}
            //   alt={`Card ${card.id}`}
            //   className="w-[100%] h-[100%] object-contain"
            //   onError={(e) => {
            //     e.target.style.display = 'none';
            //     e.target.nextSibling.style.display = 'flex';
            //   }}

              

            // />

            <img
  src={card.imageSrc}
  alt={`Card ${card.id}`}
  className="w-[100%] h-[100%] object-contain"
  onError={(e) => { e.currentTarget.src = "/fallback.png"; }}
/>

          ) : null}
          {/* Placeholder - shows when no image or image fails to load */}
          <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center text-gray-400" style={{ display: card.imageSrc ? 'none' : 'flex' }}>
            <div className="text-6xl mb-4">🖼️</div>
            <span className="text-sm">SVG Placeholder</span>
            <span className="text-xs mt-1">Card {card.id}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="max-sm:hidden relative w-full h-screen overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">

        {/* 3D Perspective Container for Cards */}
        <div
          className="absolute inset-0"
          style={{
            perspective: '1200px',
            perspectiveOrigin: 'center center'
          }}
        >
          {/* Render 5 cards in their positions */}
          {[0, 1, 2, 3, 4].map((position) => {
            const card = getCardAtPosition(position);
            return (
              <CarouselCard
                key={`${card.id}-${position}`}
                card={card}
                position={position}
                index={currentIndex}
              />
            );
          })}
        </div>

        {/* Fixed Model Image with Responsive Positioning */}
        {/* <div className="absolute bottom-0 right-1/4 2xl:bottom-[100px] 2xl:right-[1250px] transform translate-x-1/2">
          <img 
            src="/assets/AboutUs/model2-01 (1).svg" 
            alt="Model" 
            className="w-48 h-[400px] md:w-52 md:h-72 2xl:w-64 2xl:h-96 object-contain "
          />
        </div> */}
        <div className="absolute bottom-12 right-1/4 transform translate-x-1/2
  sm:left-1/2 sm:right-auto sm:translate-x-[-50%]
">
          <img
            src="/assets/AboutUs/model2-01 (1).svg"
            alt="Model"
            className="w-48 h-[400px] md:w-52 md:h-72 2xl:w-64 2xl:h-96 3xl:h-[600px] 3xl:w-[350px] object-contain"
          />
        </div>

      </div>

      <div className='sm:hidden'>
        <CarousalAnimationMobile />
      </div>
    </div>
  );
};

export default InwardTiltCarousel;