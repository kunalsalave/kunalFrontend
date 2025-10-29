// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const BlogPage = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [cardsPerView, setCardsPerView] = useState(3);

//   const blogCards = [
//     {
//       title: "Smart Profile",
//       description: "A personalized, shareable link like SocialAddress.in/YourName) that holds all your links, pages, and content in one central place."
//     },
//     {
//       title: "Media & Visual Tools", 
//       description: "Upload and showcase photos, videos, GIFs with PIX gallery, design posts with Pixie editor, and maintain live visuals across all social pages."
//     },
//     {
//       title: "AIPowered Templates",
//       description: "Create custom templates instantly from text using SAM AI—ideal for creators, brands, and businesses to build their pages without coding."
//     }
//   ];

//   useEffect(() => {
//     const handleResize = () => {
//       const width = window.innerWidth;
      
//       if (width >= 1395) {
//         setCardsPerView(3);
//       } else if (width >= 900) {
//         setCardsPerView(2);
//       } else {
//         setCardsPerView(1);
//       }
      
//       // Reset to first slide when changing view
//       setCurrentSlide(0);
//     };

//     handleResize();
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   const maxSlides = Math.max(0, blogCards.length - cardsPerView);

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
//     if (cardsPerView === 3) return 413.33;
//     if (cardsPerView === 2) return 320;
//     return 280;
//   };

//   const getContainerWidth = () => {
//     const cardWidth = getCardWidth();
//     const gap = 24;
//     return (cardWidth * cardsPerView) + (gap * (cardsPerView - 1));
//   };

//   const handleMoreClick = () => {
//     // Redirect to the blog page
//     window.location.href = '/blog';
//   };

//   // Handle card click to redirect to /learn
//   const handleCardClick = () => {
//     window.location.href = '/learn';
//   };

//   const BlogCard = ({ title, description }) => (
//     <div 
//       onClick={handleCardClick}
//       className="flex flex-col bg-white rounded-lg shadow-sm flex-shrink-0 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-200" 
//       style={{ 
//         width: `${getCardWidth()}px`,
//         height: '440px'
//       }}
//     >
//       <div className="w-full bg-gray-300 rounded-t-lg" style={{ height: '240px' }}></div>
//       <div className="p-6 flex flex-col" style={{ gap: '20px' }}>
//         <h3 className="text-xl font-Causten font-bold text-gray-900">{title}</h3>
//         <p className="text-[#000000] text-sm leading-relaxed">
//           {description}
//         </p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="w-full  bg-purple-50 h-full max-sm:mt-[0px]  font-Causten" >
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
//           {/* Profile icon positioned at top right */}
        
          
//           {/* Main heading */}
//           <h1 className="text-3xl sm:text-4xl lg:text-5xlfont-Causten font-bold text-gray-900 mb-0 max-sm:text-[35px] max-sm:mt-[-50px] mt-[-35px] font-Causten">Blogs</h1>
          
//           {/* Description text */}
          
//         </div>

//         {/* Carousel Container */}
//         <div className="flex flex-col items-center font-Causten" style={{ gap: '24px' }}>
//           {/* Cards Container */}
//           <div 
//             className="overflow-hidden"
//             style={{ width: `${getContainerWidth()}px` }}
//           >
//             <div 
//               className="flex transition-transform duration-300 ease-in-out font-Causten"
//               style={{ 
//                 transform: `translateX(-${currentSlide * (getCardWidth() + 24)}px)`,
//                 gap: '24px'
//               }}
//             >
//               {blogCards.map((card, index) => (
//                 <BlogCard key={index} title={card.title} description={card.description} />
//               ))}
//             </div>
//           </div>
          
//           {/* Navigation Controls - only show if there are slides to navigate */}
//           {maxSlides > 0 && (
//             <div className="flex items-center font-Causten" style={{ gap: '24px' }}>
//               <button 
//                 onClick={prevSlide}
//                 className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 font-Causten"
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
//                     className={`w-3 h-3 rounded-full transition-colors duration-200 font-Causten ${
//                       currentSlide === index ? 'bg-gray-700' : 'bg-gray-300'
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

//           {/* More Button - positioned below all cards */}
//           <button
//             onClick={handleMoreClick}
//             className="bg-hero-purple-radial text-white font-Causten font-medium transition-colors duration-200 mb-[-30px]"
//             style={{
//               width: '85px',
//               height: '48px',
//               borderRadius: '12px',
//               paddingTop: '12px',
//               paddingRight: '24px',
//               paddingBottom: '12px',
//               paddingLeft: '24px',
//               fontSize: '14px',
//               marginTop: '24px'
//             }}
//           >
//             More
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogPage;


// -------------------------------------------------------------------------------------------------------------------------------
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
//       className="relative overflow-hidden flex-shrink-0 cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
//       style={{ 
//         width: '280px',
//         height: '280px',
//         borderRadius: '12px',
//         paddingTop: '10px',
//         paddingRight: '11px',
//         paddingBottom: '10px',
//         paddingLeft: '11px',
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
//     <div className="w-full bg-purple-50 min-h-screen font-Causten">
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
//           <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-0 max-sm:text-[35px] max-sm:mt-[-50px] mt-[-35px]">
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
//               className="flex transition-transform duration-300 ease-in-out"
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


// -------------------------------------------------------------------------------------------------------------------------------


// import React, { useState, useEffect } from 'react';

// const AutoCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isVertical, setIsVertical] = useState(false);

//   // Your 5 images - replace these paths with your actual image paths
//   const items = [
//     { id: 1, title: "Image 1", imagePath: "/path/to/your/image1.svg", color: "bg-pink-500" },
//     { id: 2, title: "Image 2", imagePath: "/path/to/your/image2.svg", color: "bg-yellow-500" },
//     { id: 3, title: "Image 3", imagePath: "/path/to/your/image3.svg", color: "bg-orange-500" },
//     { id: 4, title: "Image 4", imagePath: "/path/to/your/image4.svg", color: "bg-blue-500" },
//     { id: 5, title: "Image 5", imagePath: "/path/to/your/image5.svg", color: "bg-purple-500" }
//   ];

//   // Auto-advance carousel every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [items.length]);

//   // Toggle between horizontal and vertical orientation
//   const toggleOrientation = () => {
//     setIsVertical(!isVertical);
//   };

//   return (
//     <div className="min-h-screen bg-red-600 flex items-center justify-center">
//       <div className="w-full">
//         {/* Orientation Toggle Button */}
//         <div className="text-center mb-6">
//           <button
//             onClick={toggleOrientation}
//             className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-2 rounded-full font-medium transition-all duration-300"
//           >
//             Switch to {isVertical ? 'Horizontal' : 'Vertical'}
//           </button>
//         </div>

//         {/* Carousel Container */}
//         <div className="w-full">
//           {/* Carousel Wrapper */}
//           <div className={`relative overflow-hidden ${isVertical ? 'h-96' : 'h-64'}`}>
//             <div
//               className={`flex transition-transform duration-500 ease-in-out ${
//                 isVertical 
//                   ? 'flex-col h-full' 
//                   : 'flex-row w-full'
//               }`}
//               style={{
//                 transform: isVertical
//                   ? `translateY(-${currentIndex * 100}%)`
//                   : `translateX(-${currentIndex * 100}%)`
//               }}
//             >
//               {items.map((item, index) => (
//                 <div
//                   key={item.id}
//                   className={`${isVertical ? 'w-full h-full' : 'w-full h-full'} flex-shrink-0 ${item.color} flex flex-col items-center justify-center text-white`}
//                 >
//                   {/* Image Container */}
//                   <div className="w-24 h-24 mb-4 flex items-center justify-center">
//                     <img 
//                       src={item.imagePath} 
//                       alt={item.title}
//                       className="w-full h-full object-contain"
//                       onError={(e) => {
//                         // Fallback if image fails to load
//                         e.target.style.display = 'none';
//                         e.target.nextSibling.style.display = 'block';
//                       }}
//                     />
//                     {/* Fallback placeholder */}
//                     <div className="w-full h-full bg-white bg-opacity-20 rounded-lg flex items-center justify-center text-4xl hidden">
//                       {index + 1}
//                     </div>
//                   </div>
                  
//                   {/* Title */}
//                   <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
                  
//                   {/* Slide Number */}
//                   <span className="text-sm opacity-80">
//                     {index + 1} of {items.length}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Indicators */}
//           <div className={`flex justify-center mt-6 ${isVertical ? 'flex-col items-center space-y-2' : 'space-x-2'}`}>
//             {items.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentIndex(index)}
//                 className={`${
//                   isVertical ? 'w-2 h-6' : 'w-6 h-2'
//                 } rounded-full transition-all duration-300 ${
//                   currentIndex === index
//                     ? 'bg-white'
//                     : 'bg-white bg-opacity-40 hover:bg-opacity-60'
//                 }`}
//               />
//             ))}
//           </div>
//         </div>

//         {/* Info Text */}
//         <div className="text-center mt-6 text-white text-opacity-80">
//           <p className="text-sm">
//             Currently in <span className="font-semibold">{isVertical ? 'Vertical' : 'Horizontal'}</span> mode
//           </p>
//           <p className="text-xs mt-1">Auto-advances every 3 seconds</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AutoCarousel;



// import React, { useState, useEffect, useRef } from "react";

// const AutoCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(1); // start at 1 (because of clone)
//   const [isAnimating, setIsAnimating] = useState(true);
//   const [isVertical, setIsVertical] = useState(false);

//   const items = [
//     { id: 1, title: "Image 1", imagePath: "/assets/AboutUs/1 image-01.svg" },
//     { id: 2, title: "Image 2", imagePath: "/assets/AboutUs/2 image-01.svg" },
//     { id: 3, title: "Image 3", imagePath: "/assets/AboutUs/3 image-01.svg" },
//     { id: 4, title: "Image 4", imagePath: "/assets/AboutUs/4 image-01.svg" },
//     { id: 5, title: "Image 5", imagePath: "/assets/AboutUs/5 image-01.svg" },
//   ];

//   // Clone first and last
//   const slides = [
//     items[items.length - 1], // last item clone at start
//     ...items,
//     items[0], // first item clone at end
//   ];

//   // Auto advance
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => prev + 1);
//       setIsAnimating(true);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   // Handle "infinite loop" effect
//   const handleTransitionEnd = () => {
//     if (currentIndex === slides.length - 1) {
//       // reached the clone of first
//       setIsAnimating(false);
//       setCurrentIndex(1); // jump to real first
//     } else if (currentIndex === 0) {
//       // reached the clone of last
//       setIsAnimating(false);
//       setCurrentIndex(items.length); // jump to real last
//     }
//   };

//   useEffect(() => {
//     if (!isAnimating) {
//       // force re-enable animation on next render
//       const timeout = setTimeout(() => setIsAnimating(true), 50);
//       return () => clearTimeout(timeout);
//     }
//   }, [isAnimating]);

//   const toggleOrientation = () => {
//     setIsVertical(!isVertical);
//   };

//   return (
//     <div className="min-h-screen bg-red-600 flex items-center justify-center">
//       <div className="w-full">
//         {/* Orientation Toggle Button */}
//         {/* <div className="text-center mb-6">
//           <button
//             onClick={toggleOrientation}
//             className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-2 rounded-full font-medium transition-all duration-300"
//           >
//             Switch to {isVertical ? "Horizontal" : "Vertical"}
//           </button>
//         </div> */}

//         {/* Carousel */}
//         <div className="relative overflow-hidden h-full">
//           <div
//             className={`flex ${
//               isVertical ? "flex-col h-full" : "flex-row w-full"
//             }`}
//             style={{
//               transform: isVertical
//                 ? `translateY(-${currentIndex * 100}%)`
//                 : `translateX(-${currentIndex * 100}%)`,
//               transition: isAnimating ? "transform 0.5s ease-in-out" : "none",
//             }}
//             onTransitionEnd={handleTransitionEnd}
//           >
//             {slides.map((item, index) => (
//               <div
//                 key={index}
//                 className="w-full h-full  flex flex-col items-center justify-center text-white"
//               >
//                 <img
//                   src={item.imagePath}
//                   alt={item.title}
//                   className="w-[600px] h-[800px] object-contain "
//                 />
//                 {/* <h2 className="text-2xl font-bold mb-2">{item.title}</h2> */}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Indicators (show only real items) */}
//         {/* <div
//           className={`flex justify-center mt-6 ${
//             isVertical ? "flex-col items-center space-y-2" : "space-x-2"
//           }`}
//         >
//           {items.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentIndex(index + 1)} // shift by 1
//               className={`w-6 h-2 rounded-full transition-all duration-300 ${
//                 currentIndex === index + 1 ? "bg-white" : "bg-white/40"
//               }`}
//             />
//           ))}
//         </div> */}
//       </div>
//     </div>
//   );
// };

// export default AutoCarousel;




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



import React from 'react';

const PulsatingLogo = ({ 
  children, 
  size = 120, 
  maxRadius = 300, 
  waveColor = '#6366f1', 
  waveOpacity = 0.4,
  animationDuration = 2,
  className = '' 
}) => {
  return (
    <div 
      className={`pulsating-logo-container ${className}`}
      style={{
        position: 'relative',
        width: maxRadius,
        height: maxRadius,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      {/* Two wave elements */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, transparent 40%, ${waveColor}40 45%, ${waveColor}20 50%, transparent 55%)`,
          borderRadius: '50%',
          pointerEvents: 'none',
          animation: `pulsating-wave ${animationDuration}s ease-out infinite`
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, transparent 40%, ${waveColor}30 45%, ${waveColor}15 50%, transparent 55%)`,
          borderRadius: '50%',
          pointerEvents: 'none',
          animation: `pulsating-wave ${animationDuration}s ease-out infinite`,
          animationDelay: `${animationDuration * 0.5}s`
        }}
      />
      
      {/* Logo container - clean, no background */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: size,
          height: size,
          animation: `pulsating-logo ${animationDuration}s ease-in-out infinite`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {children}
      </div>

      <style jsx>{`
        @keyframes pulsating-logo {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes pulsating-wave {
          0% {
            width: ${size}px;
            height: ${size}px;
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            width: ${maxRadius}px;
            height: ${maxRadius}px;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default PulsatingLogo;