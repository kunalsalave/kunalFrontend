// import React, { useState, useEffect, useRef } from 'react';

// const AutoShufflingCards = ({ 
//   cards = [
//     {
//       src: "/assets/PIXShuffle/1.svg",
//       alt: "Card 1",
       
//     },
//     {
//       src: "/assets/PIXShuffle/2.svg",
//       alt: "Card 2"
//     },
//     {
//       src: "/assets/PIXShuffle/3.svg",
//       alt: "Card 3"
//     },
//     {
//       src: "/assets/PIXShuffle/4.svg",
//       alt: "Card 4"
//     },
//     {
//       src: "/assets/PIXShuffle/5.svg",
//       alt: "Card 5"
//     },
    
//   ],
//   width = 360,
//   height = 450,
//   shuffleInterval = 1000,
//   autoShuffle = true
// }) => {
//   const [cardStates, setCardStates] = useState([]);
//   const intervalRef = useRef(null);

//   const randomNumber = (min, max) => {
//     return Math.random() * (max - min) + min;
//   };

//   // Initialize card states
//   useEffect(() => {
//     const initialStates = cards.map((_, index) => ({
//       rotation: randomNumber(-15, 15),
//       zIndex: index,
//       isShuffling: false,
//       isMovingDown: false
//     }));
//     setCardStates(initialStates);
//   }, []);

//   const shuffleCards = () => {
//     setCardStates(prevStates => {
//       if (prevStates.length === 0) return prevStates;
      
//       // Find the top card (highest z-index)
//       let topCardIndex = 0;
//       let maxZIndex = -1;
      
//       prevStates.forEach((state, index) => {
//         if (state.zIndex > maxZIndex) {
//           maxZIndex = state.zIndex;
//           topCardIndex = index;
//         }
//       });

//       // First, set animation states
//       const animatedStates = prevStates.map((state, index) => ({
//         ...state,
//         isShuffling: index === topCardIndex,
//         isMovingDown: index !== topCardIndex
//       }));

//       // After 300ms, update positions and clear animations
//       setTimeout(() => {
//         setCardStates(currentStates => 
//           currentStates.map((state, index) => {
//             const newZIndex = (state.zIndex + 1) % cards.length;
//             const rotationChange = randomNumber(-8, 8);
//             let newRotation = state.rotation + rotationChange;
            
//             // Keep rotations within bounds
//             if (newRotation > 20) newRotation = 20;
//             if (newRotation < -20) newRotation = -20;

//             return {
//               rotation: newRotation,
//               zIndex: newZIndex,
//               isShuffling: false,
//               isMovingDown: false
//             };
//           })
//         );
//       }, 300);

//       return animatedStates;
//     });
//   };

//   // Auto-shuffle effect
//   useEffect(() => {
//     if (!autoShuffle || cardStates.length === 0) return;

//     // Clear any existing interval
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//     }

//     // Start new interval
//     intervalRef.current = setInterval(() => {
//       shuffleCards();
//     }, shuffleInterval);

//     return () => {
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//       }
//     };
//   }, [autoShuffle, shuffleInterval, cardStates.length]);

//   if (cardStates.length === 0) return null;

//   return (
//     <div 
//       className="relative"
//       style={{ width: `${width}px`, height: `${height}px` }}
//     >
//       {cards.map((card, index) => {
//         const state = cardStates[index];
//         if (!state) return null;
        
//         const isTopCard = state.zIndex === Math.max(...cardStates.map(s => s.zIndex));
        
//         let transform = `rotate(${state.rotation}deg)`;
//         if (state.isShuffling) {
//           transform += ' scale(1.05) translateY(-20px)';
//         } else if (state.isMovingDown) {
//           transform += ' scale(0.95) translateY(10px)';
//         }

//         return (
//           <div
//             key={index}
//             className="absolute w-full h-full flex justify-center items-center rounded-xl bg-transparent border-4"
//             style={{
//               transform: transform,
//               zIndex: state.zIndex,
//               boxShadow: isTopCard 
//                 ? '0 15px 25px rgba(0, 0, 0, 0.2), 0 5px 10px rgba(0, 0, 0, 0.1), 0 0 20px rgba(59, 130, 246, 0.3)'
//                 : '0 15px 25px rgba(0, 0, 0, 0.2), 0 5px 10px rgba(0, 0, 0, 0.1)',
//               borderColor: isTopCard ? 'rgba(59, 130, 246, 0.1)' : 'white',
//               transition: state.isShuffling || state.isMovingDown 
//                 ? 'all 0.3s ease' 
//                 : 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
//               touchAction: 'none',
//               transformOrigin: 'center center'
//             }}
//           >
//             <img
//               src={card.src}
//               alt={card.alt}
//               className="w-[360px] h-[350px] object-cover rounded-lg select-none bg-white"
//               draggable={false}
//             />
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default AutoShufflingCards;




import React, { useState, useEffect, useRef } from 'react';

const AutoShufflingCards = () => {
  const images = [
    { src: "/assets/PIXShuffle/1.svg", alt: "Image 1" },
    { src: "/assets/PIXShuffle/2.svg", alt: "Image 2" },
    { src: "/assets/PIXShuffle/3.svg", alt: "Image 3" },
    { src: "/assets/PIXShuffle/4.svg", alt: "Image 4" },
    { src: "/assets/PIXShuffle/5.svg", alt: "Image 5" },
  ];

  const [states, setStates] = useState([]);
  const intervalRef = useRef(null);

  const randomNumber = (min, max) => Math.random() * (max - min) + min;

  // Initialize states
  useEffect(() => {
    setStates(images.map((_, index) => ({
      rotation: randomNumber(-15, 15),
      zIndex: index,
      isShuffling: false,
      isMovingDown: false
    })));
  }, []);

  const shuffleImages = () => {
    setStates(prev => {
      if (!prev.length) return prev;

      let topIndex = prev.reduce((maxIdx, state, idx) =>
        state.zIndex > prev[maxIdx].zIndex ? idx : maxIdx, 0
      );

      const animated = prev.map((state, idx) => ({
        ...state,
        isShuffling: idx === topIndex,
        isMovingDown: idx !== topIndex
      }));

      setTimeout(() => {
        setStates(curr =>
          curr.map((state) => {
            const newZIndex = (state.zIndex + 1) % images.length;
            const rotationChange = randomNumber(-8, 8);
            let newRotation = state.rotation + rotationChange;

            if (newRotation > 20) newRotation = 20;
            if (newRotation < -20) newRotation = -20;

            return {
              rotation: newRotation,
              zIndex: newZIndex,
              isShuffling: false,
              isMovingDown: false
            };
          })
        );
      }, 300);

      return animated;
    });
  };

  // Auto shuffle
  useEffect(() => {
    if (!states.length) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(shuffleImages, 2000);

    return () => clearInterval(intervalRef.current);
  }, [states.length]);

  if (!states.length) return null;

  return (
    <div className="relative w-[290px] h-[400px] max-sm:w-[220px]  max-sm:h-[300px]">
      {images.map((img, idx) => {
        const s = states[idx];
        if (!s) return null;

        let transform = `rotate(${s.rotation}deg)`;
        if (s.isShuffling) transform += ' scale(1.05) translateY(-20px)';
        else if (s.isMovingDown) transform += ' scale(0.95) translateY(10px)';

        return (
          <img
            key={idx}
            src={img.src}
            alt={img.alt}
            draggable={false}
            className="absolute rounded-3xl p-[8px] object-cover select-none bg-white  w-full h-full"
            style={{
              zIndex: s.zIndex,
              transform,
              // boxShadow: s.zIndex === Math.max(...states.map(st => st.zIndex))
              //   ? '0 15px 25px rgba(0,0,0,0.2), 0 0 20px rgba(59,130,246,0.3)'
              //   : '0 15px 25px rgba(0,0,0,0.2)',
              transition: s.isShuffling || s.isMovingDown
                ? 'all 0.5s ease'
                : 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              transformOrigin: 'center center'
            }}
          />
        );
      })}
    </div>
  );
};

export default AutoShufflingCards;
