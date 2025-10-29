// import React, { useState, useEffect, useRef } from 'react';
// import { Instagram, ChevronLeft, ChevronRight } from 'lucide-react';

// const CreatorTestimonials = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [cardsToShow, setCardsToShow] = useState(5);
//   const containerRef = useRef(null);

//   const creators = [
//     { name: "Creator A", type: "Fashion Blogger", image: null, gradient: "bg-gray-200" },
//     { name: "Creator B", type: "Tech Influencer", image: null, gradient: "bg-gray-200" },
//     { name: "Creator C", type: "Food Vlogger", image: null, gradient: "bg-gray-200" },
//     {
//       name: "Creator D", type: "Lifestyle Guru",
//       image: "https://images.unsplash.com/photo-1494790108755-2616b612b1e5?w=280&h=280&fit=crop&crop=face",
//       gradient: "bg-gray-200"
//     },
//     {
//       name: "Creator E", type: "Travel Creator",
//       image: null, gradient: "bg-gradient-to-br from-purple-400 to-purple-600"
//     }
//   ];

//   // Determine cards to show based on screen width
//   useEffect(() => {
//     const updateCardsToShow = () => {
//       const width = window.innerWidth;
//       if (width >= 1400) setCardsToShow(5);
//       else if (width >= 1024) setCardsToShow(4);
//       else if (width >= 768) setCardsToShow(3);
//       else if (width >= 640) setCardsToShow(2);
//       else setCardsToShow(1);
//       setCurrentIndex(0); // Reset to first
//     };

//     updateCardsToShow();
//     window.addEventListener('resize', updateCardsToShow);
//     return () => window.removeEventListener('resize', updateCardsToShow);
//   }, []);

//   const nextSlide = () => {
//     const maxIndex = creators.length - cardsToShow;
//     setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     const maxIndex = creators.length - cardsToShow;
//     setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
//   };

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   useEffect(() => {
//     if (cardsToShow >= creators.length) return;
//     const interval = setInterval(nextSlide, 4000);
//     return () => clearInterval(interval);
//   }, [cardsToShow]);

//   const isCarousel = cardsToShow < creators.length;
//   const maxIndex = Math.max(0, creators.length - cardsToShow);

//   return (
//     <div className={`bg-white ${isCarousel ? 'py-8 px-4' : 'px-16 py-20'}`}>
//       {/* Heading */}
//       <div className={`text-center ${isCarousel ? 'mb-8' : 'mb-20'}`}>
//         <h2 className={`font-bold text-gray-900 ${cardsToShow === 1 ? 'text-2xl' : cardsToShow <= 3 ? 'text-3xl' : 'text-4xl'}`}>
//           Trusted by <span className="bg-hero-purple-radial bg-clip-text text-transparent">1000+ Creators</span>
//         </h2>
//       </div>

//       {/* Carousel */}
//       <div className="relative max-w-7xl mx-auto">
//         <div className="overflow-hidden" ref={containerRef}>
//           <div
//   className="flex transition-transform duration-500 ease-in-out gap-6 xl:gap-8"
//   style={{
//     width: `${(creators.length / cardsToShow) * 100}%`,
//     transform: `translateX(-${(100 / creators.length) * currentIndex}%)`
//   }}
// >

//             {creators.map((creator, index) => (
//               <div
//                 key={index}
//                 className="px-2"
//                 style={{ width: `${100 / creators.length}%`, flexShrink: 0 }}
//               >
//                 <CreatorCard
//                   creator={creator}
//                   isCarousel={isCarousel}
//                   cardsToShow={cardsToShow}
//                 />
//               </div>
//             ))}
//           </div>
//         </div>

        
//         {isCarousel && maxIndex > 0 && (
//           <>
//             <button
//               onClick={prevSlide}
//               className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg"
//             >
//               <ChevronLeft className="w-6 h-6" />
//             </button>
//             <button
//               onClick={nextSlide}
//               className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg"
//             >
//               <ChevronRight className="w-6 h-6" />
//             </button>
//           </>
//         )}

        
//         {isCarousel && maxIndex > 0 && (
//           <div className="flex justify-center mt-6 space-x-2">
//             {Array.from({ length: maxIndex + 1 }).map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => goToSlide(index)}
//                 className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-purple-500' : 'bg-gray-300'}`}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//       {/* Carousel Container */}


//     </div>
//   );
// };

// // Card Component
// const CreatorCard = ({ creator, isCarousel, cardsToShow }) => {
//   const getCardSize = () => {
//     if (!isCarousel) return { width: '280px', height: '280px' };
//     switch (cardsToShow) {
//       case 1: return { width: '320px', height: '320px' };
//       case 2: return { width: '280px', height: '280px' };
//       case 3: return { width: '260px', height: '260px' };
//       case 4: return { width: '240px', height: '240px' };
//       default: return { width: '280px', height: '280px' };
//     }
//   };

//   const { width, height } = getCardSize();

//   return (
//     <div
//       className={`${creator.gradient} rounded-xl relative overflow-hidden mx-auto`}
//       style={{
//         width,
//         height,
//         padding: '10px 11px'
//       }}
//     >
//       {creator.image && (
//         <div className="absolute inset-0">
//           <img
//             src={creator.image}
//             alt={creator.name}
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//         </div>
//       )}
//       <div className="relative z-10 h-full flex flex-col justify-between">
//         <div className="flex justify-end">
//           <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
//             <Instagram className="w-5 h-5 text-white" />
//           </div>
//         </div>
//         <div className="text-white">
//           <h3 className={`font-semibold mb-1 ${cardsToShow === 1 ? 'text-xl' : 'text-lg'}`}>
//             {creator.name}
//           </h3>
//           <p className={`opacity-90 ${cardsToShow === 1 ? 'text-base' : 'text-sm'}`}>
//             {creator.type}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreatorTestimonials;


// import React, { useState, useEffect } from 'react';
// import { Instagram, ChevronLeft, ChevronRight } from 'lucide-react';

// const CreatorTestimonials = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [cardsToShow, setCardsToShow] = useState(5);

//   const creators = [
//     { name: "Creator A", type: "Fashion Blogger", image: null, gradient: "bg-gray-200" },
//     { name: "Creator B", type: "Tech Influencer", image: null, gradient: "bg-gray-200" },
//     { name: "Creator C", type: "Food Vlogger", image: null, gradient: "bg-gray-200" },
//     {
//       name: "Creator D", type: "Lifestyle Guru",
//       image: "https://images.unsplash.com/photo-1494790108755-2616b612b1e5?w=280&h=280&fit=crop&crop=face",
//       gradient: "bg-gray-200"
//     },
//     {
//       name: "Creator E", type: "Travel Creator",
//       image: null, gradient: "bg-gradient-to-br from-purple-400 to-purple-600"
//     }
//   ];

//   // Determine cards to show based on screen width
//   useEffect(() => {
//     const updateCardsToShow = () => {
//       const width = window.innerWidth;
//       if (width >= 1400) setCardsToShow(5);
//       else if (width >= 1024) setCardsToShow(4);
//       else if (width >= 768) setCardsToShow(3);
//       else if (width >= 640) setCardsToShow(2);
//       else setCardsToShow(1);
//       setCurrentIndex(0); // Reset to first
//     };

//     updateCardsToShow();
//     window.addEventListener('resize', updateCardsToShow);
//     return () => window.removeEventListener('resize', updateCardsToShow);
//   }, []);

//   const nextSlide = () => {
//     const maxIndex = creators.length - cardsToShow;
//     setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     const maxIndex = creators.length - cardsToShow;
//     setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
//   };

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   useEffect(() => {
//     if (cardsToShow >= creators.length) return;
//     const interval = setInterval(nextSlide, 4000);
//     return () => clearInterval(interval);
//   }, [cardsToShow]);

//   const isCarousel = cardsToShow < creators.length;
//   const maxIndex = Math.max(0, creators.length - cardsToShow);

//   return (
//     <div className={`bg-white ${isCarousel ? 'py-8 px-4' : 'px-16 py-20'}`}>
//       {/* Heading */}
//       <div className={`text-center ${isCarousel ? 'mb-8' : 'mb-20'}`}>
//         <h2 className={`font-bold text-gray-900 ${cardsToShow === 1 ? 'text-2xl' : cardsToShow <= 3 ? 'text-3xl' : 'text-4xl'}`}>
//           Trusted by <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">1000+ Creators</span>
//         </h2>
//       </div>

//       {/* Carousel */}
//       <div className="relative max-w-7xl mx-auto">
//         <div className="overflow-hidden">
//           <div
//             className="flex transition-transform duration-500 ease-in-out gap-6 xl:gap-8"
//             style={{
//               width: `${(creators.length / cardsToShow) * 100}%`,
//               transform: `translateX(-${(100 / creators.length) * currentIndex}%)`
//             }}
//           >
//             {creators.map((creator, index) => (
//               <div
//                 key={index}
//                 className="px-2"
//                 style={{ width: `${100 / creators.length}%`, flexShrink: 0 }}
//               >
//                 <CreatorCard
//                   creator={creator}
//                   isCarousel={isCarousel}
//                   cardsToShow={cardsToShow}
//                 />
//               </div>
//             ))}
//           </div>
//         </div>

//         {isCarousel && maxIndex > 0 && (
//           <>
//             <button
//               onClick={prevSlide}
//               className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg"
//             >
//               <ChevronLeft className="w-6 h-6" />
//             </button>
//             <button
//               onClick={nextSlide}
//               className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg"
//             >
//               <ChevronRight className="w-6 h-6" />
//             </button>
//           </>
//         )}

//         {isCarousel && maxIndex > 0 && (
//           <div className="flex justify-center mt-6 space-x-2">
//             {Array.from({ length: maxIndex + 1 }).map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => goToSlide(index)}
//                 className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-purple-500' : 'bg-gray-300'}`}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Card Component
// const CreatorCard = ({ creator, isCarousel, cardsToShow }) => {
//   const getCardSize = () => {
//     if (!isCarousel) return { width: '280px', height: '280px' };
//     switch (cardsToShow) {
//       case 1: return { width: '280px', height: '320px' }; // Mobile - largest single card
//       case 2: return { width: '240px', height: '280px' }; // Small tablet - medium size
//       case 3: return { width: '200px', height: '240px' }; // Tablet - smaller
//       case 4: return { width: '180px', height: '220px' }; // Desktop - small
//       default: return { width: '160px', height: '200px' }; // Large desktop - smallest
//     }
//   };

//   const { width, height } = getCardSize();

//   return (
//     <div
//       className={`${creator.gradient} rounded-xl relative overflow-hidden mx-auto`}
//       style={{
//         width,
//         height,
//         padding: '10px 11px'
//       }}
//     >
//       {creator.image && (
//         <div className="absolute inset-0">
//           <img
//             src={creator.image}
//             alt={creator.name}
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//         </div>
//       )}
//       <div className="relative z-10 h-full flex flex-col justify-between">
//         <div className="flex justify-end">
//           <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
//             <Instagram className="w-5 h-5 text-white" />
//           </div>
//         </div>
//         <div className="text-white">
//           <h3 className={`font-semibold mb-1 ${cardsToShow === 1 ? 'text-xl' : cardsToShow <= 3 ? 'text-lg' : 'text-base'}`}>
//             {creator.name}
//           </h3>
//           <p className={`opacity-90 ${cardsToShow === 1 ? 'text-base' : cardsToShow <= 3 ? 'text-sm' : 'text-xs'}`}>
//             {creator.type}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreatorTestimonials;


// import React, { useState, useEffect } from 'react';
// import { Instagram, ChevronLeft, ChevronRight } from 'lucide-react';

// const CreatorTestimonials = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [cardSize, setCardSize] = useState({ width: '280px', height: '320px' });

//   const creators = [
//     { name: "Creator A", type: "Fashion Blogger", image: null, gradient: "bg-gray-200" },
//     { name: "Creator B", type: "Tech Influencer", image: null, gradient: "bg-gray-200" },
//     { name: "Creator C", type: "Food Vlogger", image: null, gradient: "bg-gray-200" },
//     {
//       name: "Creator D", type: "Lifestyle Guru",
//       image: "https://images.unsplash.com/photo-1494790108755-2616b612b1e5?w=280&h=280&fit=crop&crop=face",
//       gradient: "bg-gray-200"
//     },
//     {
//       name: "Creator E", type: "Travel Creator",
//       image: null, gradient: "bg-gradient-to-br from-purple-400 to-purple-600"
//     }
//   ];

//   // Update card size based on screen width
//   useEffect(() => {
//     const updateCardSize = () => {
//       const width = window.innerWidth;
//       if (width >= 1024) {
//         setCardSize({ width: '280px', height: '320px' });
//       } else if (width >= 768) {
//         setCardSize({ width: '240px', height: '280px' });
//       } else if (width >= 640) {
//         setCardSize({ width: '220px', height: '260px' });
//       } else {
//         setCardSize({ width: '200px', height: '240px' });
//       }
//     };

//     updateCardSize();
//     window.addEventListener('resize', updateCardSize);
//     return () => window.removeEventListener('resize', updateCardSize);
//   }, []);

//   const nextSlide = () => {
//     setCurrentIndex((prev) => (prev >= creators.length - 1 ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prev) => (prev <= 0 ? creators.length - 1 : prev - 1));
//   };

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   // Auto-play carousel
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="bg-white py-8 px-4">
//       {/* Heading */}
//       <div className="text-center mb-8">
//         <h2 className="font-bold text-gray-900 text-2xl md:text-3xl lg:text-4xl font-Causten">
//           Trusted by <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">1000+ Creators</span>
//         </h2>
//       </div>

//       {/* Single Card Carousel with Arrows */}
//       <div className="relative flex items-center justify-center max-w-4xl mx-auto">
//         {/* Left Arrow */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-0 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg transition-all hover:shadow-xl"
//         >
//           <ChevronLeft className="w-6 h-6" />
//         </button>

//         {/* Single Card Container */}
//         <div className="flex justify-center items-center px-16">
//           <CreatorCard creator={creators[currentIndex]} cardSize={cardSize} />
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={nextSlide}
//           className="absolute right-0 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg transition-all hover:shadow-xl"
//         >
//           <ChevronRight className="w-6 h-6" />
//         </button>
//       </div>

//       {/* Dots Indicator */}
//       <div className="flex justify-center mt-6 space-x-2">
//         {creators.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => goToSlide(index)}
//             className={`w-3 h-3 rounded-full transition-colors ${
//               index === currentIndex ? 'bg-purple-500' : 'bg-gray-300'
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// // Card Component
// const CreatorCard = ({ creator, cardSize }) => {
//   const getFontSizes = () => {
//     const width = parseInt(cardSize.width);
//     if (width >= 260) {
//       return { name: 'text-xl', type: 'text-base' };
//     } else if (width >= 220) {
//       return { name: 'text-lg', type: 'text-sm' };
//     } else {
//       return { name: 'text-base', type: 'text-xs' };
//     }
//   };

//   const { name: nameSize, type: typeSize } = getFontSizes();

//   return (
//     <div
//       className={`${creator.gradient} rounded-xl relative overflow-hidden mx-auto`}
//       style={{
//         width: cardSize.width,
//         height: cardSize.height,
//         padding: '10px 11px'
//       }}
//     >
//       {creator.image && (
//         <div className="absolute inset-0">
//           <img
//             src={creator.image}
//             alt={creator.name}
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//         </div>
//       )}
//       <div className="relative z-10 h-full flex flex-col justify-between">
//         <div className="flex justify-end">
//           <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
//             <Instagram className="w-5 h-5 text-white" />
//           </div>
//         </div>
//         <div className="text-white">
//           <h3 className={`font-semibold mb-1 ${nameSize}`}>
//             {creator.name}
//           </h3>
//           <p className={`opacity-90 ${typeSize}`}>
//             {creator.type}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreatorTestimonials; 


// import React, { useState, useEffect } from "react";
// import { Instagram, ChevronLeft, ChevronRight } from "lucide-react";

// const CreatorTestimonials = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [cardSize, setCardSize] = useState({ width: "280px", height: "320px" });
//   const [cardsPerView, setCardsPerView] = useState(1);

//   const creators = [
//     { name: "Creator A", type: "Fashion Blogger", image: null, gradient: "bg-gray-200" },
//     { name: "Creator B", type: "Tech Influencer", image: null, gradient: "bg-gray-200" },
//     { name: "Creator C", type: "Food Vlogger", image: null, gradient: "bg-gray-200" },
//     {
//       name: "Creator D",
//       type: "Lifestyle Guru",
//       image: "https://images.unsplash.com/photo-1494790108755-2616b612b1e5?w=280&h=280&fit=crop&crop=face",
//       gradient: "bg-gray-200",
//     },
//     {
//       name: "Creator E",
//       type: "Travel Creator",
//       image: null,
//       gradient: "bg-gradient-to-br from-purple-400 to-purple-600",
//     },
//   ];

//   // Update card size and cards per view
//   useEffect(() => {
//     const updateLayout = () => {
//       const width = window.innerWidth;
//       if (width >= 1280) {
//         setCardSize({ width: "280px", height: "320px" });
//         setCardsPerView(3); // XL screens → 3 cards
//       } else if (width >= 1024) {
//         setCardSize({ width: "260px", height: "300px" });
//         setCardsPerView(2); // Large → 2 cards
//       } else if (width >= 640) {
//         setCardSize({ width: "220px", height: "260px" });
//         setCardsPerView(1); // Small → 1 card
//       } else {
//         setCardSize({ width: "200px", height: "240px" });
//         setCardsPerView(1);
//       }
//     };

//     updateLayout();
//     window.addEventListener("resize", updateLayout);
//     return () => window.removeEventListener("resize", updateLayout);
//   }, []);

//   const nextSlide = () => {
//     setCurrentIndex((prev) =>
//       prev + cardsPerView >= creators.length ? 0 : prev + cardsPerView
//     );
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prev) =>
//       prev - cardsPerView < 0 ? creators.length - cardsPerView : prev - cardsPerView
//     );
//   };

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   // Auto-play carousel
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 4000);
//     return () => clearInterval(interval);
//   }, [cardsPerView]);

//   return (
//     <div className="bg-white py-8 px-4">
//       {/* Heading */}
//       <div className="text-center mb-8">
//         <h2 className="font-bold text-gray-900 text-2xl md:text-3xl lg:text-4xl font-Causten">
//           Trusted by{" "}
//           <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//             1000+ Creators
//           </span>
//         </h2>
//       </div>

//       {/* Carousel */}
//       <div className="relative flex items-center justify-center max-w-6xl mx-auto">
//         {/* Left Arrow */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-0 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg transition-all hover:shadow-xl"
//         >
//           <ChevronLeft className="w-6 h-6" />
//         </button>

//         {/* Cards */}
//         <div className="flex justify-center items-center gap-6 px-12 overflow-hidden">
//           {creators
//             .slice(currentIndex, currentIndex + cardsPerView)
//             .map((creator, index) => (
//               <CreatorCard key={index} creator={creator} cardSize={cardSize} />
//             ))}
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={nextSlide}
//           className="absolute right-0 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg transition-all hover:shadow-xl"
//         >
//           <ChevronRight className="w-6 h-6" />
//         </button>
//       </div>

//       {/* Dots Indicator */}
//       <div className="flex justify-center mt-6 space-x-2">
//         {Array.from({ length: Math.ceil(creators.length / cardsPerView) }).map(
//           (_, index) => (
//             <button
//               key={index}
//               onClick={() => goToSlide(index * cardsPerView)}
//               className={`w-3 h-3 rounded-full transition-colors ${
//                 index === Math.floor(currentIndex / cardsPerView)
//                   ? "bg-purple-500"
//                   : "bg-gray-300"
//               }`}
//             />
//           )
//         )}
//       </div>
//     </div>
//   );
// };

// // Card Component
// const CreatorCard = ({ creator, cardSize }) => {
//   const getFontSizes = () => {
//     const width = parseInt(cardSize.width);
//     if (width >= 260) {
//       return { name: "text-xl", type: "text-base" };
//     } else if (width >= 220) {
//       return { name: "text-lg", type: "text-sm" };
//     } else {
//       return { name: "text-base", type: "text-xs" };
//     }
//   };

//   const { name: nameSize, type: typeSize } = getFontSizes();

//   return (
//     <div
//       className={`${creator.gradient} rounded-xl relative overflow-hidden mx-auto`}
//       style={{
//         width: cardSize.width,
//         height: cardSize.height,
//         padding: "10px 11px",
//       }}
//     >
//       {creator.image && (
//         <div className="absolute inset-0">
//           <img
//             src={creator.image}
//             alt={creator.name}
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//         </div>
//       )}
//       <div className="relative z-10 h-full flex flex-col justify-between">
//         <div className="flex justify-end">
//           <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
//             <Instagram className="w-5 h-5 text-white" />
//           </div>
//         </div>
//         <div className="text-white">
//           <h3 className={`font-semibold mb-1 ${nameSize}`}>{creator.name}</h3>
//           <p className={`opacity-90 ${typeSize}`}>{creator.type}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreatorTestimonials;


// import React, { useState, useEffect } from "react";
// import { Instagram, ChevronLeft, ChevronRight } from "lucide-react";

// const CreatorTestimonials = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [cardsPerView, setCardsPerView] = useState(1);

//   const creators = [
//     { name: "Creator A", type: "Fashion Blogger", image: null, gradient: "bg-gray-200" },
//     { name: "Creator B", type: "Tech Influencer", image: null, gradient: "bg-gray-200" },
//     { name: "Creator C", type: "Food Vlogger", image: null, gradient: "bg-gray-200" },
//     {
//       name: "Creator D",
//       type: "Lifestyle Guru",
//       image: "https://images.unsplash.com/photo-1494790108755-2616b612b1e5?w=280&h=280&fit=crop&crop=face",
//       gradient: "bg-gray-200",
//     },
//     {
//       name: "Creator E",
//       type: "Travel Creator",
//       image: null,
//       gradient: "bg-gradient-to-br from-purple-400 to-purple-600",
//     },
//   ];

//   // Decide how many cards fit per screen width
//   useEffect(() => {
//     const updateLayout = () => {
//       const width = window.innerWidth;
//       if (width >= 1280) {
//         setCardsPerView(4); // XL → 4 cards
//       } else if (width >= 1024) {
//         setCardsPerView(3); // LG → 3 cards
//       } else if (width >= 768) {
//         setCardsPerView(2); // MD → 2 cards
//       } else {
//         setCardsPerView(1); // SM → 1 card
//       }
//     };

//     updateLayout();
//     window.addEventListener("resize", updateLayout);
//     return () => window.removeEventListener("resize", updateLayout);
//   }, []);

//   const nextSlide = () => {
//     setCurrentIndex((prev) =>
//       prev + cardsPerView >= creators.length ? 0 : prev + cardsPerView
//     );
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prev) =>
//       prev - cardsPerView < 0 ? creators.length - cardsPerView : prev - cardsPerView
//     );
//   };

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   // Auto-play
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 4000);
//     return () => clearInterval(interval);
//   }, [cardsPerView]);

//   return (
//     <div className="bg-white py-8 px-4">
//       {/* Heading */}
//       <div className="text-center mb-8">
//         <h2 className="font-bold text-gray-900 text-2xl md:text-3xl lg:text-4xl font-Causten">
//           Trusted by{" "}
//           <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//             1000+ Creators
//           </span>
//         </h2>
//       </div>

//       {/* Carousel */}
//       <div className="relative flex items-center justify-center max-w-7xl mx-auto">
//         {/* Left Arrow */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-0 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg transition-all hover:shadow-xl"
//         >
//           <ChevronLeft className="w-6 h-6" />
//         </button>

//         {/* Cards Wrapper */}
//         <div className="flex justify-center items-center gap-6 px-12 w-full overflow-hidden">
//           {creators
//             .slice(currentIndex, currentIndex + cardsPerView)
//             .map((creator, index) => (
//               <div key={index} className={`flex-1`}>
//                 <CreatorCard creator={creator} />
//               </div>
//             ))}
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={nextSlide}
//           className="absolute right-0 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-700 hover:bg-white shadow-lg transition-all hover:shadow-xl"
//         >
//           <ChevronRight className="w-6 h-6" />
//         </button>
//       </div>

//       {/* Dots */}
//       <div className="flex justify-center mt-6 space-x-2">
//         {Array.from({ length: Math.ceil(creators.length / cardsPerView) }).map(
//           (_, index) => (
//             <button
//               key={index}
//               onClick={() => goToSlide(index * cardsPerView)}
//               className={`w-3 h-3 rounded-full transition-colors ${
//                 index === Math.floor(currentIndex / cardsPerView)
//                   ? "bg-purple-500"
//                   : "bg-gray-300"
//               }`}
//             />
//           )
//         )}
//       </div>
//     </div>
//   );
// };

// // Card component auto-expands width
// const CreatorCard = ({ creator }) => (
//   <div className={`${creator.gradient} rounded-xl relative overflow-hidden h-[300px]`}>
//     {creator.image && (
//       <div className="absolute inset-0">
//         <img
//           src={creator.image}
//           alt={creator.name}
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//       </div>
//     )}
//     <div className="relative z-10 h-full flex flex-col justify-between p-4">
//       <div className="flex justify-end">
//         <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
//           <Instagram className="w-5 h-5 text-white" />
//         </div>
//       </div>
//       <div className="text-white">
//         <h3 className="font-semibold mb-1 text-lg">{creator.name}</h3>
//         <p className="opacity-90 text-sm">{creator.type}</p>
//       </div>
//     </div>
//   </div>
// );

// export default CreatorTestimonials;

// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, Instagram, Twitter, Youtube, Music } from 'lucide-react';

// const CreatorCarousel = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [cardsPerView, setCardsPerView] = useState(5);
//   const [isLargeScreen, setIsLargeScreen] = useState(false);

//   // Generate random creator data
//   const generateRandomCreators = () => {
//     const firstNames = ["Alex", "Sarah", "Mike", "Emma", "James", "Lisa", "David", "Maya", "Chris", "Zoe", "Ryan", "Aria", "Jake", "Luna", "Kai", "Nora", "Leo", "Ivy", "Sam", "Mia"];
//     const lastNames = ["Rivera", "Chen", "Johnson", "Davis", "Wilson", "Park", "Smith", "Garcia", "Brown", "Lee", "Martinez", "Taylor", "Anderson", "Jackson", "White", "Harris", "Clark", "Lewis", "Young", "Hall"];
//     const creatorTypes = ["Content Creator", "Digital Artist", "YouTuber", "Influencer", "Music Creator", "Fashion Creator", "Gaming Streamer", "Lifestyle Blogger", "Tech Reviewer", "Food Creator", "Travel Vlogger", "Fitness Influencer"];
//     const socialIcons = ["instagram", "twitter", "youtube", "music"];
//     const gradients = [
//       background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #EF4965 100%);

//       "bg-gradient-to-b from-gray-200 via-purple-300 to-purple-600"
//       "bg-gradient-to-b from-gray-100 to-rose-400"
//       "from-pink-400 via-purple-500 to-purple-600",
//       "from-purple-400 via-pink-500 to-pink-600", 
//       "from-pink-500 via-purple-400 to-indigo-500",
//       "from-purple-500 via-pink-400 to-rose-500",
//       "from-pink-600 via-purple-500 to-purple-700",
//       "from-purple-400 via-pink-600 to-red-400",
//       "from-rose-400 via-purple-500 to-pink-600",
//       "from-purple-600 via-pink-500 to-rose-600",
//       "from-pink-500 via-purple-600 to-indigo-600",
//       "from-purple-300 via-pink-400 to-purple-600"
//     ];

//     const creators = [];
//     for (let i = 0; i < 12; i++) {
//       const randomFirstName = firstNames[Math.floor(Math.random() * firstNames.length)];
//       const randomLastName = lastNames[Math.floor(Math.random() * lastNames.length)];
//       const randomType = creatorTypes[Math.floor(Math.random() * creatorTypes.length)];
//       const randomSocial = socialIcons[Math.floor(Math.random() * socialIcons.length)];
//       const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
      
//       // Generate random follower count
//       const randomNum = Math.random();
//       let followers;
//       if (randomNum < 0.3) {
//         followers = Math.floor(Math.random() * 999) + 1 + "K";
//       } else if (randomNum < 0.7) {
//         followers = (Math.random() * 99 + 1).toFixed(1) + "M";
//       } else {
//         followers = Math.floor(Math.random() * 99) + 1 + "M";
//       }

//       creators.push({
//         name: `${randomFirstName} ${randomLastName}`,
//         type: randomType,
//         followers: followers,
//         socialIcon: randomSocial,
//         gradient: randomGradient
//       });
//     }
//     return creators;
//   };

//   const creators = generateRandomCreators();

//   useEffect(() => {
//     const handleResize = () => {
//       const width = window.innerWidth;
      
//       if (width >= 1200) {
//         setCardsPerView(5);
//         setIsLargeScreen(true);
//       } else if (width >= 900) {
//         setCardsPerView(3);
//         setIsLargeScreen(true);
//       } else if (width >= 600) {
//         setCardsPerView(2);
//         setIsLargeScreen(false);
//       } else {
//         setCardsPerView(1);
//         setIsLargeScreen(false);
//       }
      
//       setCurrentSlide(0);
//     };

//     handleResize();
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   const maxSlides = Math.max(0, creators.length - cardsPerView);

//   const nextSlide = () => {
//     setCurrentSlide(prev => prev >= maxSlides ? 0 : prev + 1);
//   };

//   const prevSlide = () => {
//     setCurrentSlide(prev => prev <= 0 ? maxSlides : prev - 1);
//   };

//   const goToSlide = (index) => {
//     setCurrentSlide(Math.min(index, maxSlides));
//   };

//   const getCardWidth = () => {
//     return 280; // Fixed width for all screen sizes
//   };

//   const getContainerWidth = () => {
//     if (isLargeScreen) {
//       return window.innerWidth - 64; // Full width minus padding
//     }
//     const cardWidth = getCardWidth();
//     const gap = 16;
//     return (cardWidth * cardsPerView) + (gap * (cardsPerView - 1));
//   };

//   const getSocialIcon = (iconType) => {
//     switch(iconType) {
//       case 'instagram':
//         return <Instagram className="w-6 h-6 text-white" />;
//       case 'twitter':
//         return <Twitter className="w-6 h-6 text-white" />;
//       case 'youtube':
//         return <Youtube className="w-6 h-6 text-white" />;
//       case 'music':
//         return <Music className="w-6 h-6 text-white" />;
//       default:
//         return <Instagram className="w-6 h-6 text-white" />;
//     }
//   };

//   const CreatorCard = ({ creator }) => (
//     <div 
//       className="font-Causten relative overflow-hidden flex-shrink-0 cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
//       style={{ 
//         width: '280px',
//         height: '280px',
//         borderRadius: '12px',
//         paddingTop: '10px',
//         // paddingRight: '11px',
//         paddingBottom: '10px',
//         // paddingLeft: '11px',
//         gap: '10px'
//       }}
//     >
//       {/* Gradient Background */}
//       <div className={`w-full h-full bg-gradient-to-br ${creator.gradient} relative rounded-lg`}>
        
//         {/* Creator Info - Bottom Left */}
//         <div className="absolute bottom-4 left-4 text-white">
//           <h3 className="text-lg font-bold mb-1">{creator.name}</h3>
//           <p className="text-sm opacity-90">{creator.type}</p>
//         </div>
        
//         {/* Social Icon and Followers - Bottom Right */}
//         <div className="absolute bottom-4 right-4 text-white flex flex-col items-end gap-1">
//           {getSocialIcon(creator.socialIcon)}
//           <span className="text-sm font-medium">{creator.followers}</span>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="w-full bg-purple-50 h-auto font-Causten mb-[0px] ">
//       <div className="flex flex-col" style={{ 
//         paddingTop: '80px',
//         paddingRight: '32px', 
//         paddingBottom: '80px',
//         paddingLeft: '32px',
//         gap: '80px'
//       }}>
        
//         {/* Header section */}
//         <div className="flex flex-col items-center text-center w-full max-w-4xl mx-auto px-4" style={{ 
//           gap: '24px'
//         }}>
//           <h1 className="font-Causten text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-0 max-sm:text-[35px] max-sm:mt-[-50px] mt-[-35px] 2xl:text-6xl">
//             Trusted by 1000+ <span className="text-pink-500">Creators</span>
//           </h1>
//         </div>

//         {/* Carousel Container */}
//         <div className="relative">
//           {/* Navigation Arrows for Large Screens */}
//           {isLargeScreen && maxSlides > 0 && (
//             <>
//               <button 
//                 onClick={prevSlide}
//                 className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-200"
//                 aria-label="Previous slide"
//               >
//                 <ChevronLeft className="w-6 h-6 text-gray-600" />
//               </button>
              
//               <button 
//                 onClick={nextSlide}
//                 className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-200"
//                 aria-label="Next slide"
//               >
//                 <ChevronRight className="w-6 h-6 text-gray-600" />
//               </button>
//             </>
//           )}

//           {/* Cards Container */}
//           <div 
//             className="overflow-hidden"
//             style={{ 
//               width: '100%' // Full width for all screens
//             }}
//           >
//             <div 
//               className="font-Causten flex transition-transform duration-300 ease-in-out"
//               style={{ 
//                 transform: `translateX(-${currentSlide * (280 + 16)}px)`, // Fixed card width
//                 gap: '16px',
//                 paddingLeft: isLargeScreen ? '60px' : '0',
//                 paddingRight: isLargeScreen ? '60px' : '0'
//               }}
//             >
//               {creators.map((creator, index) => (
//                 <CreatorCard key={index} creator={creator} />
//               ))}
//             </div>
//           </div>
          
//           {/* Navigation Controls for Small Screens */}
//           {!isLargeScreen && maxSlides > 0 && (
//             <div className="flex items-center justify-center mt-8" style={{ gap: '24px' }}>
//               <button 
//                 onClick={prevSlide}
//                 className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200"
//                 aria-label="Previous slide"
//               >
//                 <ChevronLeft className="w-6 h-6 text-gray-600" />
//               </button>
              
//               {/* Slide indicators */}
//               <div className="flex" style={{ gap: '8px' }}>
//                 {Array.from({ length: maxSlides + 1 }).map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => goToSlide(index)}
//                     className={`w-3 h-3 rounded-full transition-colors duration-200 ${
//                       currentSlide === index ? 'bg-purple-600' : 'bg-gray-300'
//                     }`}
//                     aria-label={`Go to slide ${index + 1}`}
//                   />
//                 ))}
//               </div>
              
//               <button 
//                 onClick={nextSlide}
//                 className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200"
//                 aria-label="Next slide"
//               >
//                 <ChevronRight className="w-6 h-6 text-gray-600" />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreatorCarousel;



import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Instagram, Twitter, Youtube, Music } from 'lucide-react';

const CreatorCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(5);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  // Gradient variable
  const gradient = "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #EF4965 100%)";

  // Generate random creator data
  const generateRandomCreators = () => {
    const firstNames = ["Alex", "Sarah", "Mike", "Emma", "James", "Lisa", "David", "Maya", "Chris", "Zoe", "Ryan", "Aria", "Jake", "Luna", "Kai", "Nora", "Leo", "Ivy", "Sam", "Mia"];
    const lastNames = ["Rivera", "Chen", "Johnson", "Davis", "Wilson", "Park", "Smith", "Garcia", "Brown", "Lee", "Martinez", "Taylor", "Anderson", "Jackson", "White", "Harris", "Clark", "Lewis", "Young", "Hall"];
    const creatorTypes = ["Content Creator", "Digital Artist", "YouTuber", "Influencer", "Music Creator", "Fashion Creator", "Gaming Streamer", "Lifestyle Blogger", "Tech Reviewer", "Food Creator", "Travel Vlogger", "Fitness Influencer"];
    const socialIcons = ["instagram", "twitter", "youtube", "music"];

    const creators = [];
    for (let i = 0; i < 12; i++) {
      const randomFirstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const randomLastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const randomType = creatorTypes[Math.floor(Math.random() * creatorTypes.length)];
      const randomSocial = socialIcons[Math.floor(Math.random() * socialIcons.length)];
      
      // Generate random follower count
      const randomNum = Math.random();
      let followers;
      if (randomNum < 0.3) {
        followers = Math.floor(Math.random() * 999) + 1 + "K";
      } else if (randomNum < 0.7) {
        followers = (Math.random() * 99 + 1).toFixed(1) + "M";
      } else {
        followers = Math.floor(Math.random() * 99) + 1 + "M";
      }

      creators.push({
        name: `${randomFirstName} ${randomLastName}`,
        type: randomType,
        followers: followers,
        socialIcon: randomSocial
      });
    }
    return creators;
  };

  const creators = generateRandomCreators();

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      
      if (width >= 1200) {
        setCardsPerView(5);
        setIsLargeScreen(true);
      } else if (width >= 900) {
        setCardsPerView(3);
        setIsLargeScreen(true);
      } else if (width >= 600) {
        setCardsPerView(2);
        setIsLargeScreen(false);
      } else {
        setCardsPerView(1);
        setIsLargeScreen(false);
      }
      
      setCurrentSlide(0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxSlides = Math.max(0, creators.length - cardsPerView);

  const nextSlide = () => {
    setCurrentSlide(prev => prev >= maxSlides ? 0 : prev + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => prev <= 0 ? maxSlides : prev - 1);
  };

  const goToSlide = (index) => {
    setCurrentSlide(Math.min(index, maxSlides));
  };

  const getSocialIcon = (iconType) => {
    switch(iconType) {
      case 'instagram':
        return <Instagram className="w-6 h-6 text-white" />;
      case 'twitter':
        return <Twitter className="w-6 h-6 text-white" />;
      case 'youtube':
        return <Youtube className="w-6 h-6 text-white" />;
      case 'music':
        return <Music className="w-6 h-6 text-white" />;
      default:
        return <Instagram className="w-6 h-6 text-white" />;
    }
  };

  const CreatorCard = ({ creator }) => (
    <div 
      className="font-Causten relative overflow-hidden flex-shrink-0 cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
      style={{ 
        width: '280px',
        height: '280px',
        borderRadius: '12px',
        paddingTop: '10px',
        paddingBottom: '10px',
        gap: '10px'
      }}
    >
      {/* Gradient Background */}
      <div 
        className="w-full h-full relative rounded-lg"
        style={{ background: gradient }}
      >
        {/* Creator Info - Bottom Left */}
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-lg font-bold mb-1">{creator.name}</h3>
          <p className="text-sm opacity-90">{creator.type}</p>
        </div>
        
        {/* Social Icon and Followers - Bottom Right */}
        <div className="absolute bottom-4 right-12  text-white flex flex-col items-end gap-1 ">
          {getSocialIcon(creator.socialIcon)}
          <span className="text-sm font-medium">{creator.followers}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-purple-50 h-auto font-Causten mb-[0px] ">
      <div className="flex flex-col" style={{ 
        paddingTop: '80px',
        paddingRight: '32px', 
        paddingBottom: '80px',
        paddingLeft: '32px',
        gap: '80px'
      }}>
        
        {/* Header section */}
        <div className="flex flex-col items-center text-center w-full max-w-4xl mx-auto px-4" style={{ gap: '24px' }}>
          <h1 className="font-Causten text-[3rem]  font-bold text-gray-900 mb-0  max-sm:mt-[-50px] mt-[-35px] ">
            Trusted by 1000+ <span className="text-pink-500">Creators</span>
          </h1>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {isLargeScreen && maxSlides > 0 && (
            <>
              <button 
                onClick={prevSlide}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-200"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              
              <button 
                onClick={nextSlide}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-200"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6 text-gray-600" />
              </button>
            </>
          )}

          {/* Cards Container */}
          <div className="overflow-hidden" style={{ width: '100%' }}>
            <div 
              className="font-Causten flex transition-transform duration-300 ease-in-out"
              style={{ 
                transform: `translateX(-${currentSlide * (280 + 16)}px)`,
                gap: '16px',
                paddingLeft: isLargeScreen ? '60px' : '0',
                paddingRight: isLargeScreen ? '60px' : '0'
              }}
            >
              {creators.map((creator, index) => (
                <CreatorCard key={index} creator={creator} />
              ))}
            </div>
          </div>
          
          {/* Navigation Controls for Small Screens */}
          {!isLargeScreen && maxSlides > 0 && (
            <div className="flex items-center justify-center mt-8" style={{ gap: '24px' }}>
              <button 
                onClick={prevSlide}
                className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              
              {/* Slide indicators */}
              <div className="flex max-sm:gap-[4px] gap-[8px]" >
                {Array.from({ length: maxSlides + 1 }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                      currentSlide === index ? 'bg-purple-600' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              
              <button 
                onClick={nextSlide}
                className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatorCarousel;
