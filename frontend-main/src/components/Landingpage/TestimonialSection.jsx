// import React, { useState } from 'react';
// import { motion } from 'framer-motion';

// const images = [
//   'src/assets/TestimonialSection/Rectangle 33.png',
//   'src/assets/TestimonialSection/Rectangle 34.png',
//   'src/assets/TestimonialSection/Rectangle 35.png',
// ];

// const TestimonialSection = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const handlePrev = () => {
//     setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   const handleNext = () => {
//     setCurrentIndex((prev) => (prev + 1) % images.length);
//   };

//   const getImageStyle = (index) => {
//     if (index === currentIndex) {
//       return 'z-30 scale-100 translate-x-0 rotate-0';
//     } else if (index === (currentIndex - 1 + images.length) % images.length) {
//       return 'z-20 -translate-x-10 rotate-[-4deg]';
//     } else if (index === (currentIndex + 1) % images.length) {
//       return 'z-10 translate-x-10 rotate-[4deg]';
//     }
//     return 'hidden';
//   };

//   return (
//     <section className="py-28 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         {/* Animated Heading */}
//         <motion.div
//           className="text-center mb-20"
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6, ease: 'easeOut' }}
//         >
//           <h2 className="text-4xl sm:text-5xl font-extrabold">
//             Trusted by 1000+{' '}
//             <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               Companies
//             </span>
//           </h2>
//         </motion.div>

//         {/* Animated Carousel + Text */}
//         <div className="flex flex-col lg:flex-row items-center justify-center gap-20 xl:gap-28">

//           {/* Image Carousel with Animation */}
//           <motion.div
//             className="relative w-[450px] h-[450px] flex items-center justify-center"
//             initial={{ opacity: 0, x: -60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: 'easeOut' }}
//           >
//             {images.map((img, index) => (
//               <img
//                 key={index}
//                 src={img}
//                 alt={`Customer ${index + 1}`}
//                 className={`absolute w-[350px] h-[350px] object-cover rounded-3xl border-4 border-white shadow-xl transition-all duration-500 ease-in-out ${getImageStyle(index)}`}
//               />
//             ))}
//           </motion.div>

//           {/* Text Content with Animation */}
//           <motion.div
//             className="text-center lg:text-left max-w-xl"
//             initial={{ opacity: 0, x: 60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: 'easeOut' }}
//           >
//             <h3 className="text-3xl sm:text-4xl font-semibold mb-3">Sarah</h3>
//             <p className="text-lg sm:text-xl text-gray-500 mb-6">Business Owner</p>
//             <p className="text-2xl sm:text-3xl font-bold text-gray-800 leading-snug mb-6">
//               "SocialAddress helped me create a <br /> professional online presence in minutes!"
//             </p>

//             {/* Arrows */}
//             <div className="flex gap-4 justify-center lg:justify-start">
//               <button
//                 onClick={handlePrev}
//                 className="w-12 h-12 text-xl flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-md"
//               >
//                 ←
//               </button>
//               <button
//                 onClick={handleNext}
//                 className="w-12 h-12 text-xl flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-md"
//               >
//                 →
//               </button>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialSection;












// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';

// const images = [
//   'src/assets/TestimonialSection/Rectangle 33.png',
//   'src/assets/TestimonialSection/Rectangle 34.png',
//   'src/assets/TestimonialSection/Rectangle 35.png',
// ];

// const TestimonialSection = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Auto-advance images every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   // Auto-advance images every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   const handlePrev = () => {
//     setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   const handleNext = () => {
//     setCurrentIndex((prev) => (prev + 1) % images.length);
//   };

//   const getImageStyle = (index) => {
//     if (index === currentIndex) {
//       return 'z-30 scale-100 translate-x-0 rotate-0';
//     } else if (index === (currentIndex - 1 + images.length) % images.length) {
//       return 'z-20 -translate-x-10 rotate-[-4deg]';
//     } else if (index === (currentIndex + 1) % images.length) {
//       return 'z-10 translate-x-10 rotate-[4deg]';
//     }
//     return 'hidden';
//   };

//   return (
//     <section className="py-28 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         {/* Animated Heading with enhanced animations */}
//         <motion.div
//           className="text-center mb-20"
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6, ease: 'easeOut' }}
//         >
//           <motion.h2 
//             className="text-4xl sm:text-5xl font-extrabold"
//             animate={{ 
//               backgroundPosition: ['0%', '100%', '0%'],
//             }}
//             transition={{ 
//               duration: 4,
//               repeat: Infinity,
//               ease: 'linear'
//             }}
//           >
//             Trusted by 1000+{' '}
//             <motion.span 
//               className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-text text-transparent bg-[length:200%_100%]"
//               animate={{ 
//                 backgroundPosition: ['0%', '100%', '0%'],
//               }}
//               transition={{ 
//                 duration: 3,
//                 repeat: Infinity,
//                 ease: 'linear'
//               }}
//             >
//               Companies
//             </motion.span>
//           </motion.h2>
//         </motion.div>

//         {/* Animated Carousel + Text */}
//         <div className="flex flex-col lg:flex-row items-center justify-center gap-20 xl:gap-28">

//           {/* Image Carousel with enhanced animations */}
//           <motion.div
//             className="relative w-[450px] h-[450px] flex items-center justify-center"
//             initial={{ opacity: 0, x: -60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: 'easeOut' }}
//             animate={{ 
//               y: [0, -8, 0],
//               rotate: [0, 1, 0, -1, 0]
//             }}
//             transition={{ 
//               duration: 4,
//               repeat: Infinity,
//               ease: 'easeInOut'
//             }}
//           >
//             {images.map((img, index) => (
//               <motion.img
//                 key={index}
//                 src={img}
//                 alt={`Customer ${index + 1}`}
//                 className={`absolute w-[350px] h-[350px] object-cover rounded-3xl border-4 border-white shadow-xl transition-all duration-500 ease-in-out ${getImageStyle(index)}`}
//                 animate={index === currentIndex ? {
//                   scale: [1, 1.02, 1],
//                   boxShadow: [
//                     '0 10px 25px rgba(0,0,0,0.15)',
//                     '0 15px 35px rgba(139, 92, 246, 0.2)',
//                     '0 10px 25px rgba(0,0,0,0.15)'
//                   ]
//                 } : {}}
//                 transition={{
//                   duration: 2,
//                   repeat: Infinity,
//                   ease: 'easeInOut'
//                 }}
//               />
//             ))}
//           </motion.div>

//           {/* Text Content with enhanced animations */}
//           <motion.div
//             className="text-center lg:text-left max-w-xl"
//             initial={{ opacity: 0, x: 60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: 'easeOut' }}
//           >
//             <motion.h3 
//               className="text-3xl sm:text-4xl font-semibold mb-3"
//               animate={{ 
//                 scale: [1, 1.01, 1],
//               }}
//               transition={{
//                 duration: 3,
//                 repeat: Infinity,
//                 ease: 'easeInOut'
//               }}
//             >
//               Sarah
//             </motion.h3>
//             <motion.p 
//               className="text-lg sm:text-xl text-gray-500 mb-6"
//               animate={{ 
//                 opacity: [0.7, 1, 0.7],
//                 y: [0, -1, 0]
//               }}
//               transition={{
//                 duration: 2.5,
//                 repeat: Infinity,
//                 ease: 'easeInOut'
//               }}
//             >
//               Business Owner
//             </motion.p>
//             <motion.p 
//               className="text-2xl sm:text-3xl font-bold text-gray-800 leading-snug mb-6"
//               animate={{ 
//                 y: [0, -2, 0],
//               }}
//               transition={{
//                 duration: 3.5,
//                 repeat: Infinity,
//                 ease: 'easeInOut'
//               }}
//             >
//               "SocialAddress helped me create a <br /> professional online presence in minutes!"
//             </motion.p>

//             {/* Arrows with enhanced animations */}
//             <div className="flex gap-4 justify-center lg:justify-start">
//               <motion.button
//                 onClick={handlePrev}
//                 className="w-12 h-12 text-xl flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-md"
//                 animate={{
//                   scale: [1, 1.05, 1],
//                 }}
//                 transition={{
//                   duration: 2,
//                   repeat: Infinity,
//                   ease: 'easeInOut'
//                 }}
//               >
//                 ←
//               </motion.button>
//               <motion.button
//                 onClick={handleNext}
//                 className="w-12 h-12 text-xl flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-md"
//                 animate={{
//                   scale: [1, 1.05, 1],
//                 }}
//                 transition={{
//                   duration: 2,
//                   repeat: Infinity,
//                   ease: 'easeInOut',
//                   delay: 0.5
//                 }}
//               >
//                 →
//               </motion.button>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialSection;
















// import React, { useState, useEffect } from 'react';

// // Using placeholder images since we don't have access to your assets
// const images = [
//   'https://images.unsplash.com/photo-1494790108755-2616b332c3d5?w=400&h=400&fit=crop&crop=face',
//   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
//   'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
// ];

// const TestimonialSection = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Single useEffect for auto-advancing (removed duplicate)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   const handlePrev = () => {
//     setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   const handleNext = () => {
//     setCurrentIndex((prev) => (prev + 1) % images.length);
//   };

//   const getImageStyle = (index) => {
//     if (index === currentIndex) {
//       return 'z-30 scale-100 translate-x-0 rotate-0';
//     } else if (index === (currentIndex - 1 + images.length) % images.length) {
//       return 'z-20 -translate-x-10 -rotate-1';
//     } else if (index === (currentIndex + 1) % images.length) {
//       return 'z-10 translate-x-10 rotate-1';
//     }
//     return 'hidden';
//   };

//   return (
//     <section className="py-28 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         {/* Heading */}
//         <div className="text-center mb-20 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
//           <h2 className="text-4xl sm:text-5xl font-extrabold">
//             Trusted by 1000+{' '}
//             <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
//               Companies
//             </span>
//           </h2>
//         </div>

//         {/* Carousel + Text */}
//         <div className="flex flex-col lg:flex-row items-center justify-center gap-20 xl:gap-28">

//           {/* Image Carousel */}
//           <div className="relative w-[450px] h-[450px] flex items-center justify-center opacity-0 animate-[slideInLeft_0.6s_ease-out_0.2s_forwards]">
//             {images.map((img, index) => (
//               <img
//                 key={index}
//                 src={img}
//                 alt={`Customer ${index + 1}`}
//                 className={`absolute w-[350px] h-[350px] object-cover rounded-3xl border-4 border-white shadow-xl transition-all duration-500 ease-in-out ${getImageStyle(index)}`}
//               />
//             ))}
//           </div>

//           {/* Text Content */}
//           <div className="text-center lg:text-left max-w-xl opacity-0 animate-[slideInRight_0.6s_ease-out_0.4s_forwards]">
//             <h3 className="text-3xl sm:text-4xl font-semibold mb-3">
//               Sarah
//             </h3>
//             <p className="text-lg sm:text-xl text-gray-500 mb-6">
//               Business Owner
//             </p>
//             <p className="text-2xl sm:text-3xl font-bold text-gray-800 leading-snug mb-6">
//               "SocialAddress helped me create a <br /> professional online presence in minutes!"
//             </p>

//             {/* Navigation Arrows */}
//             <div className="flex gap-4 justify-center lg:justify-start">
//               <button
//                 onClick={handlePrev}
//                 className="w-12 h-12 text-xl flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-md transition-all duration-200 hover:scale-105"
//               >
//                 ←
//               </button>
//               <button
//                 onClick={handleNext}
//                 className="w-12 h-12 text-xl flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-md transition-all duration-200 hover:scale-105"
//               >
//                 →
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(40px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         @keyframes slideInLeft {
//           from {
//             opacity: 0;
//             transform: translateX(-60px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }
        
//         @keyframes slideInRight {
//           from {
//             opacity: 0;
//             transform: translateX(60px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default TestimonialSection;











// import React, { useState, useEffect } from 'react';

// // Using placeholder images since we don't have access to your assets
// const images = [
//   'https://images.unsplash.com/photo-1494790108755-2616b332c3d5?w=400&h=400&fit=crop&crop=face',
//   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
//   'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
// ];

// const TestimonialSection = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Single useEffect for auto-advancing (removed duplicate)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   const handlePrev = () => {
//     setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   const handleNext = () => {
//     setCurrentIndex((prev) => (prev + 1) % images.length);
//   };

//   const getImageStyle = (index) => {
//     if (index === currentIndex) {
//       return 'z-30 scale-100 translate-x-0 rotate-0';
//     } else if (index === (currentIndex - 1 + images.length) % images.length) {
//       return 'z-20 -translate-x-10 -rotate-1';
//     } else if (index === (currentIndex + 1) % images.length) {
//       return 'z-10 translate-x-10 rotate-1';
//     }
//     return 'hidden';
//   };

//   return (
//     <section className="py-28 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         {/* Heading */}
//         <div className="text-center mb-20 animate-fade-in-up">
//           <h2 className="text-4xl sm:text-5xl font-extrabold">
//             Trusted by 1000+{' '}
//             <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
//               Companies
//             </span>
//           </h2>
//         </div>

//         {/* Carousel + Text */}
//         <div className="flex flex-col lg:flex-row items-center justify-center gap-20 xl:gap-28">

//           {/* Image Carousel */}
//           <div className="relative w-[450px] h-[450px] flex items-center justify-center animate-slide-in-left">
//             {images.map((img, index) => (
//               <img
//                 key={index}
//                 src={img}
//                 alt={`Customer ${index + 1}`}
//                 className={`absolute w-[350px] h-[350px] object-cover rounded-3xl border-4 border-white shadow-xl transition-all duration-500 ease-in-out ${getImageStyle(index)}`}
//               />
//             ))}
//           </div>

//           {/* Text Content */}
//           <div className="text-center lg:text-left max-w-xl animate-slide-in-right">
//             <h3 className="text-3xl sm:text-4xl font-semibold mb-3">
//               Sarah
//             </h3>
//             <p className="text-lg sm:text-xl text-gray-500 mb-6">
//               Business Owner
//             </p>
//             <p className="text-2xl sm:text-3xl font-bold text-gray-800 leading-snug mb-6">
//               "SocialAddress helped me create a <br /> professional online presence in minutes!"
//             </p>

//             {/* Navigation Arrows */}
//             <div className="flex gap-4 justify-center lg:justify-start">
//               <button
//                 onClick={handlePrev}
//                 className="w-12 h-12 text-xl flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-md transition-all duration-200 hover:scale-105"
//               >
//                 ←
//               </button>
//               <button
//                 onClick={handleNext}
//                 className="w-12 h-12 text-xl flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-md transition-all duration-200 hover:scale-105"
//               >
//                 →
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style dangerouslySetInnerHTML={{
//         __html: `
//           @keyframes fadeInUp {
//             from {
//               opacity: 0;
//               transform: translateY(40px);
//             }
//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }
          
//           @keyframes slideInLeft {
//             from {
//               opacity: 0;
//               transform: translateX(-60px);
//             }
//             to {
//               opacity: 1;
//               transform: translateX(0);
//             }
//           }
          
//           @keyframes slideInRight {
//             from {
//               opacity: 0;
//               transform: translateX(60px);
//             }
//             to {
//               opacity: 1;
//               transform: translateX(0);
//             }
//           }
          
//           .animate-fade-in-up {
//             animation: fadeInUp 0.6s ease-out forwards;
//           }
          
//           .animate-slide-in-left {
//             animation: slideInLeft 0.6s ease-out 0.2s forwards;
//             opacity: 0;
//           }
          
//           .animate-slide-in-right {
//             animation: slideInRight 0.6s ease-out 0.4s forwards;
//             opacity: 0;
//           }
//         `
//       }} />
//     </section>
//   );
// };

// export default TestimonialSection;







import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import logos from '../common/Logos';

const TestimonialPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  const testimonials = [
    {
      id: 1,
      name: "Sarah",
      role: "Business Owner",
      image: "/api/placeholder/60/60",
      review: "SocialAddress helped me create a professional online presence in minutes!",
      rating: 5
    },
    {
      id: 2,
      name: "Michael",
      role: "Entrepreneur",
      image: "/api/placeholder/60/60",
      review: "The platform is incredibly user-friendly and has transformed how I connect with clients online.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily",
      role: "Marketing Director",
      image: "/api/placeholder/60/60",
      review: "Outstanding service! My professional profile looks amazing and drives real results.",
      rating: 5
    },
    {
      id: 4,
      name: "David",
      role: "Consultant",
      image: "/api/placeholder/60/60",
      review: "SocialAddress made it so easy to showcase my expertise and attract new opportunities.",
      rating: 5
    },
    {
      id: 5,
      name: "Jessica",
      role: "Freelancer",
      image: "/api/placeholder/60/60",
      review: "Perfect solution for professionals who want to stand out online with minimal effort.",
      rating: 5
    }
  ];

  // Update cards to show based on screen width
  useEffect(() => {
    const updateCardsToShow = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setCardsToShow(1); // Mobile: 1 card
      } else if (width < 1024) {
        setCardsToShow(2); // Tablet: 2 cards
      } else if (width < 1340) {
        setCardsToShow(2); // Small desktop: 2 cards
      } else {
        setCardsToShow(3); // Large desktop: 3 cards
      }
    };

    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => window.removeEventListener('resize', updateCardsToShow);
  }, []);

  // Reset current slide when cards to show changes
  useEffect(() => {
    setCurrentSlide(0);
  }, [cardsToShow]);

  const maxSlides = Math.max(0, testimonials.length - cardsToShow);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % (maxSlides + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides + 1) % (maxSlides + 1));
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className="text-white flex items-center justify-center text-lg sm:text-xl"
        style={{
          width: '20px',
          height: '20px',
          fontSize: '16px'
        }}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="bg-black min-h-screen py-8 sm:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-16">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Trusted by 1000+ <span className="bg-hero-purple-radial bg-clip-text text-transparent">Companies</span>
          </h1>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative mb-12 sm:mb-20">
          <div className="flex justify-center">
            <div className={`grid gap-4 sm:gap-6 lg:gap-14 ${cardsToShow === 1 ? 'grid-cols-1' :
                cardsToShow === 2 ? 'grid-cols-2' :
                  'grid-cols-3'
              } w-full max-w-6xl`}>
              {/* Testimonial Cards */}
              {testimonials.slice(currentSlide, currentSlide + cardsToShow).map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="bg-black rounded-lg p-4 sm:p-6 relative min-h-[280px] sm:min-h-[295px] border border-gray-800"
                >
                  {/* Profile Image - Top Left */}
                  <div
                    className="bg-gray-700 rounded-full flex items-center justify-center overflow-hidden absolute top-4 sm:top-6 left-4 sm:left-6"
                    style={{ width: '60px', height: '60px' }}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg sm:text-xl">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                  </div>

                  {/* Content - Left Aligned */}
                  <div className="ml-0 mt-20 sm:mt-24 text-left">
                    {/* Name and Role */}
                    <h3 className="text-white text-lg sm:text-xl font-bold mb-1">{testimonial.name}</h3>
                    <p className="text-gray-400 text-xs sm:text-sm mb-4">{testimonial.role}</p>

                    {/* Review Text */}
                    <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                      "{testimonial.review}"
                    </p>

                    {/* Star Rating */}
                    <div className="flex gap-1 sm:gap-2">
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows - Below the cards */}
          {maxSlides > 0 && (
            <div className="flex justify-center gap-4 mt-6 sm:mt-8">
              <button
                onClick={prevSlide}
                className="bg-gray-300 hover:bg-gray-400 text-black p-2 sm:p-3 rounded-xl transition-colors"
                disabled={currentSlide === 0}
              >
                <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="bg-gray-300 hover:bg-gray-400 text-black p-2 sm:p-3 rounded-xl transition-colors"
                disabled={currentSlide === maxSlides}
              >
                <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
              </button>
            </div>
          )}

          {/* Slide Indicators */}
          {maxSlides > 0 && (
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: maxSlides + 1 }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${currentSlide === i ? 'bg-white' : 'bg-gray-600'
                    }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Brand Logos Section */}
        {/* <div className="w-full overflow-hidden flex">
  <div className="flex items-center justify-center gap-5 sm:gap-8 lg:gap-12 xl:gap-16 flex-wrap opacity-60 ml-[-800px]">
    {[...logos].map((brand, index) => (
      <div key={index} className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 flex-shrink-0 xl:ml-[100px]">
        {brand.svg}
      </div>
    ))}
  </div>
</div> */}
        <div
          className="w-[1401px] h-[40px] mx-auto flex items-center gap-[39px] opacity-100"
          style={{ width: '1401px', height: '40px', gap: '39px', opacity: 1, transform: 'rotate(0deg)' }}
        >
          {[...logos,...logos].map((brand, index) => (
            <div
              key={index}
              className="flex-shrink-0"
              style={{ width: '140px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {brand.svg}
            </div>
          ))}
        </div>
        {/* <div className="w-full overflow-x-auto"> */}
        {/* <div className="inline-flex items-center gap-[80px] opacity-60 ml-[120px]">
          {[...logos].map((brand, index) => (
            <div
              key={index}
              className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 flex-shrink-0 flex items-center justify-center"
            >
              
              <div className="w-full h-full">
                {brand.svg}
              </div>
            </div>
          ))}
        </div> */}

      </div>
    </div>
  );
};

export default TestimonialPage;