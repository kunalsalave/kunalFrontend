// import React from 'react';

// const Card = ({ id, children, svgUrl, animationDelay }) => {
//   return (
//     <div
//       className="w-[250px] h-[170px] m-10 p-5 text-white text-lg absolute shadow-[2px_2px_5px_rgba(128,128,128,0.5)] animate-shuffle rounded-2xl"
//       style={{
//         backgroundImage: `url(${svgUrl})`,
//         backgroundSize: 'cover',
//         animationDelay: `${animationDelay}s`,
//         animationDuration: '2s',
//         animationFillMode: 'forwards',
//         animationIterationCount: '1',
//       }}
//     >
//       {children}
//     </div>
//   );
// };

// const CardShuffle = () => {
//   // Local SVG paths in the public/assets/Cards/ directory
//   const svgs = {
//     card1: '/assets/Connect/6.svg', // Adjust path as needed
//     card2: '/assets/Connect/7.svg',
//     card3: '/assets/Connect/8.svg',
//     card4: '/assets/Connect/9.svg',
//     card5: '/assets/Connect/10.svg',
//   };

//   return (
//     <div className="relative h-64 bg-gray-200 rounded-2xl flex items-center justify-center overflow-hidden">
//       <style jsx>{`
//         @keyframes shuffle {
//           25% { transform: translateX(315px); }
//           50% { transform: translateX(0px); }
//           100% { opacity: 0; }
//         }
//         .animate-shuffle {
//           animation-name: shuffle;
//         }
//       `}</style>
//       <Card id="card1" svgUrl={svgs.card1} animationDelay={0}>
//         This is the last card.
//       </Card>
//       <Card id="card2" svgUrl={svgs.card2} animationDelay={26}>
//         This is card 4.
//       </Card>
//       <Card id="card3" svgUrl={svgs.card3} animationDelay={19}>
//         This is the third card.
//       </Card>
//       <Card id="card4" svgUrl={svgs.card4} animationDelay={12}>
//         This is the second card.
//       </Card>
//       <Card id="card5" svgUrl={svgs.card5} animationDelay={5}>
//         Top of the stack.
//       </Card>
//     </div>
//   );
// };

// export default CardShuffle;


// import React from 'react';

// const Card = ({ id, children, svgUrl, animationDelay }) => {
//   return (
//     <div
//       className="w-[250px] h-[170px] m-10 p-5 text-white text-lg absolute shadow-[2px_2px_5px_rgba(128,128,128,0.5)] animate-shuffle rounded-2xl"
//       style={{
//         backgroundImage: `url(${svgUrl})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         animationDelay: `${animationDelay}s`,
//         animationDuration: '2s',
//         animationFillMode: 'forwards',
//         animationIterationCount: '1',
//       }}
//     >
//       {children}
//     </div>
//   );
// };

// const CardShuffle = () => {
//   // Local SVG paths in the public/assets/Connect/ directory
//   const svgs = {
//     card1: './assets/Connect/6.svg',
//     card2: './assets/Connect/7.svg',
//     card3: './assets/Connect/8.svg',
//     card4: './assets/Connect/9.svg',
//     card5: './assets/Connect/10.svg',
//   };

//   return (
//     <div className="relative h-64 bg-gray-200 rounded-2xl flex items-center justify-center overflow-hidden">
//       <style jsx>{`
//         @keyframes shuffle {
//           25% { transform: translateX(315px); }
//           50% { transform: translateX(0px); }
//           100% { opacity: 0; }
//         }
//         .animate-shuffle {
//           animation-name: shuffle;
//         }
//       `}</style>
      
//       <Card id="card1" svgUrl={svgs.card1} animationDelay={0}>
//         This is the last card.
//       </Card>
//       <Card id="card2" svgUrl={svgs.card2} animationDelay={0.5}>
//         This is card 4.
//       </Card>
//       <Card id="card3" svgUrl={svgs.card3} animationDelay={1}>
//         This is the third card.
//       </Card>
//       <Card id="card4" svgUrl={svgs.card4} animationDelay={1.5}>
//         This is the second card.
//       </Card>
//       <Card id="card5" svgUrl={svgs.card5} animationDelay={2}>
//         Top of the stack.
//       </Card>
//     </div>
//   );
// };

// export default CardShuffle;



// import React from 'react';

// const Card = ({ id, children, svgUrl, animationDelay }) => {
//   // Add error handling for missing images
//   const handleImageError = () => {
//     console.log(`Failed to load image: ${svgUrl}`);
//   };

//   return (
//     <div
//       className="w-[250px] h-[170px] m-10 p-5 text-white text-lg absolute shadow-[2px_2px_5px_rgba(128,128,128,0.5)] animate-shuffle rounded-2xl border-2 border-blue-300"
//       style={{
//         backgroundColor: '#4a90e2', // Fallback color if image doesn't load
//         backgroundImage: `url(${svgUrl})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat',
//         animationDelay: `${animationDelay}s`,
//         animationDuration: '2s',
//         animationFillMode: 'forwards',
//         animationIterationCount: '1',
//       }}
//     >
//       {/* Hidden img element for error detection */}
//       <img 
//         src={svgUrl} 
//         onError={handleImageError}
//         style={{ display: 'none' }}
//         alt=""
//       />
//       <div style={{ position: 'relative', zIndex: 10 }}>
//         {children}
//       </div>
//     </div>
//   );
// };

// const CardShuffle = () => {
//   // Try multiple path variations to test
//   const svgs = {
//     // Try these different path formats:
//     card1: '/assets/Connect/6.svg',
//     card2: '/assets/Connect/7.svg', 
//     card3: '/assets/Connect/8.svg',
//     card4: '/assets/Connect/9.svg',
//     card5: '/assets/Connect/10.svg',
//   };

//   // Alternative paths to try if above doesn't work:
//   const fallbackSvgs = {
//     card1: './assets/Connect/6.svg',
//     card2: './assets/Connect/7.svg',
//     card3: './assets/Connect/8.svg', 
//     card4: './assets/Connect/9.svg',
//     card5: './assets/Connect/10.svg',
//   };

//   // Test URLs - replace with these if your SVGs don't work
//   const testImages = {
//     card1: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iIzMzNzNkYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgMTwvdGV4dD48L3N2Zz4=',
//     card2: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iI2Y1NzNkYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgMjwvdGV4dD48L3N2Zz4=',
//     card3: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iIzEwYjk4MSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgMzwvdGV4dD48L3N2Zz4=',
//     card4: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iI2Y5N2MxNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgNDwvdGV4dD48L3N2Zz4=',
//     card5: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iI2VmNDQ0NCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgNTwvdGV4dD48L3N2Zz4='
//   };

//   // Use testImages temporarily to see if the component works
//   const currentSvgs = testImages; // Change this to 'svgs' when your images work

//   console.log('SVG paths:', currentSvgs); // Check console for debugging

//   return (
//     <div className="relative h-64 bg-gray-200 rounded-2xl flex items-center justify-center overflow-hidden">
//       <style jsx>{`
//         @keyframes shuffle {
//           25% { transform: translateX(315px); }
//           50% { transform: translateX(0px); }
//           100% { opacity: 0; }
//         }
//         .animate-shuffle {
//           animation-name: shuffle;
//         }
//       `}</style>
      
//       <Card id="card1" svgUrl={svgs.card1} animationDelay={0}>
//         This is the last card.
//       </Card>
//       <Card id="card2" svgUrl={svgs.card2} animationDelay={0.5}>
//         This is card 4.
//       </Card>
//       <Card id="card3" svgUrl={svgs.card3} animationDelay={1}>
//         This is the third card.
//       </Card>
//       <Card id="card4" svgUrl={svgs.card4} animationDelay={1.5}>
//         This is the second card.
//       </Card>
//       <Card id="card5" svgUrl={svgs.card5} animationDelay={2}>
//         Top of the stack.
//       </Card>
//     </div>
//   );
// };

// export default CardShuffle;



import React from 'react';

const Card = ({ id, children, svgUrl, animationDelay }) => {
  // Add error handling for missing images
  const handleImageError = () => {
    console.log(`Failed to load image: ${svgUrl}`);
  };

  return (
    <div
      className="w-[200px] h-[140px] p-4 text-white text-sm font-bold absolute shadow-lg rounded-xl flex items-center justify-center text-center"
      style={{
        backgroundColor: '#4a90e2', // Fallback color if image doesn't load
        backgroundImage: `url(${svgUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        animationDelay: `${animationDelay}s`,
        animationDuration: '3s',
        animationFillMode: 'forwards',
        animationIterationCount: 'infinite',
        animationTimingFunction: 'ease-in-out',
        zIndex: 5 - animationDelay, // Higher delay = lower z-index initially
      }}
    //   className="w-[200px] h-[140px] p-4 text-white text-sm font-bold absolute shadow-lg rounded-xl flex items-center justify-center text-center animate-shuffle"
    >
      {/* Hidden img element for error detection */}
      <img 
        src={svgUrl} 
        onError={handleImageError}
        style={{ display: 'none' }}
        alt=""
      />
      <div style={{ 
        position: 'relative', 
        zIndex: 10,
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: '8px',
        borderRadius: '6px'
      }}>
        {children}
      </div>
    </div>
  );
};

const CardShuffle = () => {
  // Try multiple path variations to test
  const svgs = {
    // Try these different path formats:
    card1: '/assets/Connect/6.svg',
    card2: '/assets/Connect/7.svg', 
    card3: '/assets/Connect/8.svg',
    card4: '/assets/Connect/9.svg',
    card5: '/assets/Connect/10.svg',
  };

  // Alternative paths to try if above doesn't work:
  const fallbackSvgs = {
    card1: './assets/Connect/6.svg',
    card2: './assets/Connect/7.svg',
    card3: './assets/Connect/8.svg', 
    card4: './assets/Connect/9.svg',
    card5: './assets/Connect/10.svg',
  };

  // Test URLs - replace with these if your SVGs don't work
  const testImages = {
    card1: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iIzMzNzNkYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgMTwvdGV4dD48L3N2Zz4=',
    card2: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iI2Y1NzNkYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgMjwvdGV4dD48L3N2Zz4=',
    card3: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iIzEwYjk4MSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgMzwvdGV4dD48L3N2Zz4=',
    card4: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iI2Y5N2MxNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgNDwvdGV4dD48L3N2Zz4=',
    card5: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iI2VmNDQ0NCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhcmQgNTwvdGV4dD48L3N2Zz4='
  };

  // Use testImages temporarily to see if the component works
  const currentSvgs = testImages; // Change this to 'svgs' when your images work

  console.log('SVG paths:', currentSvgs); // Check console for debugging

  return (
    <div className="relative h-64 bg-gray-200 rounded-2xl flex items-center justify-center overflow-visible">
      <style jsx>{`
        @keyframes shuffle {
          0% { 
            transform: translateX(0px) translateY(0px);
            opacity: 1;
            z-index: 5;
          }
          25% { 
            transform: translateX(100px) translateY(-20px);
            opacity: 1;
            z-index: 10;
          }
          50% { 
            transform: translateX(0px) translateY(0px);
            opacity: 1;
            z-index: 5;
          }
          100% { 
            transform: translateX(-100px) translateY(20px);
            opacity: 0;
            z-index: 1;
          }
        }
        .animate-shuffle {
          animation-name: shuffle;
        }
      `}</style>
      
      <Card id="card1" svgUrl={currentSvgs.card1} animationDelay={0}>
        This is the last card.
      </Card>
      <Card id="card2" svgUrl={currentSvgs.card2} animationDelay={0.5}>
        This is card 4.
      </Card>
      <Card id="card3" svgUrl={currentSvgs.card3} animationDelay={1}>
        This is the third card.
      </Card>
      <Card id="card4" svgUrl={currentSvgs.card4} animationDelay={1.5}>
        This is the second card.
      </Card>
      <Card id="card5" svgUrl={currentSvgs.card5} animationDelay={2}>
        Top of the stack.
      </Card>
    </div>
  );
};

export default CardShuffle;