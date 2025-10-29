
// import React, { useState, useEffect } from "react";

// const AutoCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(1); // start at first real slide
//   const [isAnimating, setIsAnimating] = useState(true);

//   const items = [
//     { id: 1, imagePath: "/assets/AboutUs/2 image-01.svg" },
//     { id: 2, imagePath: "/assets/AboutUs/3 image-01.svg" },
//     { id: 3, imagePath: "/assets/AboutUs/4 image-01.svg" },
//     { id: 4, imagePath: "/assets/AboutUs/5 image-01.svg" },
//     { id: 5, imagePath: "/assets/AboutUs/6 image-01.svg" },
//   ];

//   // Clone slides for infinite effect
//   const slides = [items[items.length - 1], ...items, items[0]];

//   // Auto advance every 3s
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => prev + 1);
//       setIsAnimating(true);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   // Handle seamless looping
//   const handleTransitionEnd = () => {
//     if (currentIndex === slides.length - 1) {
//       setIsAnimating(false);
//       setCurrentIndex(1);
//     } else if (currentIndex === 0) {
//       setIsAnimating(false);
//       setCurrentIndex(items.length);
//     }
//   };

//   useEffect(() => {
//     if (!isAnimating) {
//       const timeout = setTimeout(() => setIsAnimating(true), 50);
//       return () => clearTimeout(timeout);
//     }
//   }, [isAnimating]);

//   return (
//   <div className="w-full h-[500px] overflow-hidden bg-hero-purple-radial flex items-center justify-center mt-[72px] p-[8px] relative">
//     {/* Carousel track */}
//     <div
//       className="flex w-full h-full"
//       style={{
//         transform: `translateX(-${currentIndex * 100}%)`,
//         transition: isAnimating ? "transform 0.5s ease-in-out" : "none",
//       }}
//       onTransitionEnd={handleTransitionEnd}
//     >
//       {slides.map((item, index) => (
//         <div
//           key={index}
//           className="w-full h-full flex-shrink-0 flex items-center justify-center"
//         >
//           <img
//             src={item.imagePath}
//             alt={`slide-${index}`}
//             className="max-w-full max-h-full object-contain"
//           />
//         </div>
//       ))}
//     </div>

//     {/* Overlay image (on top of slides) */}
//     {/* <img
//       src="/assets/AboutUs/model2-01 (1).svg"
//       className="absolute top-[180px] left-1/2 -translate-x-1/2 h-[300px] w-[300px]"
//       alt=""
//     /> */}
//   </div>
// );

// };

// export default AutoCarousel;



import React, { useState, useEffect } from "react";

const AutoCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(1); // start at first real slide
  const [isAnimating, setIsAnimating] = useState(true);

  const items = [
    { id: 1, imagePath: "/assets/AboutUs/2 image-01.svg" },
    { id: 2, imagePath: "/assets/AboutUs/3 image-01.svg" },
    { id: 3, imagePath: "/assets/AboutUs/4 image-01.svg" },
    { id: 4, imagePath: "/assets/AboutUs/5 image-01.svg" },
    { id: 5, imagePath: "/assets/AboutUs/6 image-01.svg" },
  ];

  // Clone slides for infinite effect
  const slides = [items[items.length - 1], ...items, items[0]];

  // Auto advance every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
      setIsAnimating(true);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Handle seamless looping
  const handleTransitionEnd = () => {
    if (currentIndex === slides.length - 1) {
      // jumped past the last clone → reset to first real
      setIsAnimating(false);
      setCurrentIndex(1);
    } else if (currentIndex === 0) {
      // jumped before the first clone → reset to last real
      setIsAnimating(false);
      setCurrentIndex(items.length);
    } else {
      setIsAnimating(true);
    }
  };

  useEffect(() => {
    if (!isAnimating) {
      // wait 1 frame, then re-enable transition
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsAnimating(true));
      });
    }
  }, [isAnimating]);

  return (
    <div className="w-full h-[500px] overflow-hidden bg-hero-purple-radial flex items-center justify-center mt-[72px] p-[8px] relative">
      {/* Carousel track */}
      <div
        className="flex w-full h-full"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          transition: isAnimating ? "transform 0.5s ease-in-out" : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {slides.map((item, index) => (
          <div
            key={index}
            className="w-full h-full flex-shrink-0 flex items-center justify-center"
          >
            <img
              src={item.imagePath}
              alt={`slide-${index}`}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        ))}
      </div>

      {/* Overlay image (optional) */}
      {/* <img
        src="/assets/AboutUs/model2-01 (1).svg"
        className="absolute top-[180px] left-1/2 -translate-x-1/2 h-[300px] w-[300px]"
        alt=""
      /> */}
    </div>
  );
};

export default AutoCarousel;
