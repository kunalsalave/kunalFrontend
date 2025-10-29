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

//   const BlogCard = ({ title, description }) => (
//     <div 
//       className="flex flex-col bg-white rounded-lg shadow-sm flex-shrink-0" 
//       style={{ 
//         width: `${getCardWidth()}px`,
//         height: '440px'
//       }}
//     >
//       <div className="w-full bg-gray-300 rounded-t-lg" style={{ height: '240px' }}></div>
//       <div className="p-6 flex flex-col" style={{ gap: '20px' }}>
//         <h3 className="text-xl font-bold text-gray-900">{title}</h3>
//         <p className="text-gray-600 text-sm leading-relaxed">
//           {description}
//         </p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="w-full min-h-screen bg-pink-50" style={{ height: '834px' }}>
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
//           <div className="absolute top-16 right-16 w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
//             <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
//               <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
//             </div>
//           </div>
          
//           {/* Main heading */}
//           <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Blogs</h1>
          
//           {/* Description text */}
//           <p className="text-black text-center leading-relaxed text-sm sm:text-base max-w-full">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, 
//             ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per 
//             inceptos himenaeos.
//           </p>
//         </div>

//         {/* Carousel Container */}
//         <div className="flex flex-col items-center" style={{ gap: '24px' }}>
//           {/* Cards Container */}
//           <div 
//             className="overflow-hidden"
//             style={{ width: `${getContainerWidth()}px` }}
//           >
//             <div 
//               className="flex transition-transform duration-300 ease-in-out"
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
//             <div className="flex items-center" style={{ gap: '24px' }}>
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
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogPage;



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
//     // In a real app, you would use React Router's navigate
//     // For demo purposes, we'll just log the action
//     console.log('Redirecting to /blog');
//     // window.location.href = '/blog'; // Alternative for direct navigation
//     alert('Would redirect to /blog page');
//   };

//   const BlogCard = ({ title, description }) => (
//     <div 
//       className="flex flex-col bg-white rounded-lg shadow-sm flex-shrink-0" 
//       style={{ 
//         width: `${getCardWidth()}px`,
//         height: '440px'
//       }}
//     >
//       <div className="w-full bg-gray-300 rounded-t-lg" style={{ height: '240px' }}></div>
//       <div className="p-6 flex flex-col" style={{ gap: '20px' }}>
//         <h3 className="text-xl font-bold text-gray-900">{title}</h3>
//         <p className="text-gray-600 text-sm leading-relaxed">
//           {description}
//         </p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="w-full min-h-screen bg-pink-50" style={{ height: '834px' }}>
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
//           <div className="absolute top-16 right-16 w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
//             <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
//               <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
//             </div>
//           </div>
          
//           {/* Main heading */}
//           <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Blogs</h1>
          
//           {/* Description text */}
//           <p className="text-black text-center leading-relaxed text-sm sm:text-base max-w-full">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, 
//             ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per 
//             inceptos himenaeos.
//           </p>
//         </div>

//         {/* Carousel Container */}
//         <div className="flex flex-col items-center" style={{ gap: '24px' }}>
//           {/* Cards Container */}
//           <div 
//             className="overflow-hidden"
//             style={{ width: `${getContainerWidth()}px` }}
//           >
//             <div 
//               className="flex transition-transform duration-300 ease-in-out"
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
//             <div className="flex items-center" style={{ gap: '24px' }}>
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
//             className="bg-hero-purple-radial text-white font-medium transition-colors duration-200 mb-[10pxpx]"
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

// -----------------------------------------------------------------------------------------------------------------------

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

//   const BlogCard = ({ title, description }) => (
//     <div 
//       className="flex flex-col bg-white rounded-lg shadow-sm flex-shrink-0" 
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


// -----------------------------------------------------------------------------------------------------------------------

  import React, { useState, useEffect } from 'react';
  import { ChevronLeft, ChevronRight } from 'lucide-react';

  const BlogPage = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(3);

    const blogCards = [
    {
      title: "Reels, Shorts, and AI: Can Algorithms Predict What Goes Viral Next?",
      description: "Virality is the most overused, underexplained word in the digital age. Every creator, every brand, every business wants it but no one can truly define it.",
      imageLink:"/assets/BlogSection/blog images (1).svg",
      link: "./reels-shorts-ai"
    },
    {
      title: "The Death of the Link-in-Bio: How Digital Identity Is Collapsing Into One Doorway", 
      description: "There’s something funny about the way the internet has trained usEverywhere you go, every profile you see.. there it is, sitting like a stubborn relic: “link in bio.",
      imageLink:"/assets/BlogSection/blog images.svg",
      link: "./death-of-link-in-bio"
    },
    {
      title: "What Is SA Analytics? How to Use It to Grow Your Business",
      description: "Most creators and businesses today are hustling in the dark. They post a reel, share a link, promote an offer.. then sit back and wait, refreshing their phones every five minutes, hoping",
      imageLink:"/assets/BlogSection/blog images (2).svg",
      link: "./sa-analytics-grow-business"
    }
  ];


    useEffect(() => {
      const handleResize = () => {
        const width = window.innerWidth;
        
        if (width >= 1395) {
          setCardsPerView(3);
        } else if (width >= 900) {
          setCardsPerView(2);
        } else {
          setCardsPerView(1);
        }
        
        // Reset to first slide when changing view
        setCurrentSlide(0);
      };

      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

    const maxSlides = Math.max(0, blogCards.length - cardsPerView);

    const nextSlide = () => {
      setCurrentSlide(prev => prev >= maxSlides ? 0 : prev + 1);
    };

    const prevSlide = () => {
      setCurrentSlide(prev => prev <= 0 ? maxSlides : prev - 1);
    };

    const goToSlide = (index) => {
      setCurrentSlide(Math.min(index, maxSlides));
    };

    const getCardWidth = () => {
      if (cardsPerView === 3) return 413.33;
      if (cardsPerView === 2) return 320;
      return 280;
    };

    const getContainerWidth = () => {
      const cardWidth = getCardWidth();
      const gap = 24;
      return (cardWidth * cardsPerView) + (gap * (cardsPerView - 1));
    };

    const handleMoreClick = () => { 
      // Redirect to the blog page
      window.location.href = '/blog';
    };

    // Handle card click to redirect to /learn
    const handleCardClick = () => {
      window.location.href = '/learn';
    };

    

  const BlogCard = ({ title, description,imageLink, link }) => {
    const words = description.split(" ");
    const truncatedDescription =
      words.length > 8 ? words.slice(0, 8).join(" ") + "..." : description;

    const handleCardClick = () => {
      window.location.href = link; // navigates to the blog-specific page
    };

    return (
      <div 
        onClick={handleCardClick}
        className="flex flex-col bg-white rounded-[15px] shadow-sm flex-shrink-0 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-200" 
        style={{ 
          width: `${getCardWidth()}px`,
          height: '550px'
        }}
      >


        <div className='flex flex-col gap-[12px] p-4 h-full'> 
          

<div className="w-full">
  <img
    src={imageLink}
    alt=""
    className="w-full h-auto object-contain rounded-[20px]"
  />
</div>



            <h3 className="text-xl font-Causten font-bold text-gray-900 3xl:text-2xl">{title}</h3>    
        

        </div>
        
      </div>
    );
  };


    return (
      <div className="w-full  bg-purple-50 h-full max-sm:mt-[0px]  font-Causten" >
        <div className="flex flex-col" style={{ 
          paddingTop: '80px',
          paddingRight: '32px', 
          paddingBottom: '80px',
          paddingLeft: '32px',
          gap: '80px'
        }}>
          
          {/* Header section */}
          <div className="flex flex-col items-center text-center w-full max-w-4xl mx-auto px-4" style={{ 
            gap: '24px'
          }}>
            {/* Profile icon positioned at top right */}
          
            
            {/* Main heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xlfont-Causten font-bold text-gray-900 mb-0 text-[3rem] max-sm:mt-[-50px] mt-[-35px] font-Causten ">Blogs</h1>
            
            {/* Description text */}
            
          </div>

          {/* Carousel Container */}
          <div className="flex flex-col items-center font-Causten" style={{ gap: '24px' }}>
            {/* Cards Container */}
            <div 
              className=""
              style={{ width: `${getContainerWidth()}px` }}
            >
              <div 
                className="flex transition-transform duration-300 ease-in-out font-Causten 3xl:text-2xl"
                style={{ 
                  transform: `translateX(-${currentSlide * (getCardWidth() + 24)}px)`,
                  gap: '24px'
                }}
              >
                {/* {blogCards.map((card, index) => (
                  <BlogCard key={index} title={card.title} description={card.description} />
                ))} */}
                {blogCards.map((card, index) => (
    <BlogCard 
      key={index} 
      title={card.title} 
      description={card.description}
      imageLink={card.imageLink}
      link={card.link} 
    />
  ))}

              </div>
            </div>
            
            {/* Navigation Controls - only show if there are slides to navigate */}
            {maxSlides > 0 && (
              <div className="flex items-center font-Causten" style={{ gap: '24px' }}>
                <button 
                  onClick={prevSlide}
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 font-Causten"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-600" />
                </button>
                
                {/* Slide indicators */}
                <div className="flex" style={{ gap: '8px' }}>
                  {Array.from({ length: maxSlides + 1 }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-3 h-3 rounded-full transition-colors duration-200 font-Causten ${
                        currentSlide === index ? 'bg-gray-700' : 'bg-gray-300'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
                {/* hover:shadow-lg transition-shadow duration-200 */}
                <button 
                  onClick={nextSlide}
                  className="p-3 bg-white rounded-full shadow-md  border border-gray-200"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-6 h-6 text-gray-600" />
                </button>
              </div>
            )}

            {/* More Button - positioned below all cards */}
            <button
              onClick={handleMoreClick}
              className="bg-hero-purple-radial text-white font-Causten font-medium transition-colors duration-200 mb-[0px]"
              style={{
                width: '85px',
                height: '48px',
                borderRadius: '12px',
                paddingTop: '12px',
                paddingRight: '24px',
                paddingBottom: '12px',
                paddingLeft: '24px',
                fontSize: '14px',
                marginTop: '24px'
              }}
            >
              More
            </button>
          </div>
        </div>
      </div>
    );
  };

  export default BlogPage;


// ----------------------------------------------------------------------------------------------------------------------------
{/* <div className="p-6 flex flex-col" style={{ gap: '20px' }}> */}
          
          {/* <p className="font-Causten text-[#000000] text-sm leading-relaxed 3xl:text-xl">
            {truncatedDescription}
          </p> */}
        {/* </div> */}
        {/* <div className="w-full  rounded-t-lg p-2" >
                <img src={imageLink} alt="" className='w-full h-[54.5%]'/>
        </div> */}

// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const BlogPage = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [cardsPerView, setCardsPerView] = useState(3);

//   const blogCards = [
//     {
//       title: "Reels, Shorts, and AI: Can Algorithms Predict What Goes Viral Next?",
//       description: "Virality is the most overused, underexplained word in the digital age. Every creator, every brand, every business wants it but no one can truly define it. "
//     },
//     {
//       title: "The Death of the Link-in-Bio: How Digital Identity Is Collapsing Into One Doorway", 
//       description: "There’s something funny about the way the internet has trained usEverywhere you go, every profile you see.. there it is, sitting like a stubborn relic: “link in bio."

//     },
//     {
//       title: "What Is SA Analytics? How to Use It to Grow Your Business",
//       description: "Most creators and businesses today are hustling in the dark. They post a reel, share a link, promote an offer.. then sit back and wait, refreshing their phones every five minutes, hoping "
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
//     const width = window.innerWidth;
//     if (width >= 2560) {
//       return cardsPerView === 3 ? 600 : cardsPerView === 2 ? 480 : 400;
//     } else if (width >= 1920) {
//       return cardsPerView === 3 ? 520 : cardsPerView === 2 ? 420 : 360;
//     } else if (cardsPerView === 3) {
//       return 413.33;
//     } else if (cardsPerView === 2) {
//       return 320;
//     }
//     return 280;
//   };

//   const getCardHeight = () => {
//     const width = window.innerWidth;
//     if (width >= 2560) return '640px';
//     if (width >= 1920) return '560px';
//     return '440px';
//   };

//   const getImageHeight = () => {
//     const width = window.innerWidth;
//     if (width >= 2560) return '360px';
//     if (width >= 1920) return '320px';
//     return '240px';
//   };

//   const getGap = () => {
//     const width = window.innerWidth;
//     if (width >= 2560) return 40;
//     if (width >= 1920) return 32;
//     return 24;
//   };

//   const getContainerWidth = () => {
//     const cardWidth = getCardWidth();
//     const gap = getGap();
//     return (cardWidth * cardsPerView) + (gap * (cardsPerView - 1));
//   };

//   const handleMoreClick = () => { 
//     // Redirect to the blog page
//     window.location.href = '/blog';
//   };

//   // Handle card click to redirect to /learn
//   const handleCardClick1 = () => {
//     window.location.href = '/learn1';
//   };
//   const handleCardClick2 = () => {
//     window.location.href = '/learn2';
//   };
//   const handleCardClick3 = () => {
//     window.location.href = '/learn3';
//   };

//   const BlogCard = ({ title, description }) => (
//     <div 
//       onClick={handleCardClick}
//       className="flex flex-col bg-white rounded-lg shadow-sm flex-shrink-0 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-200" 
//       style={{ 
//         width: `${getCardWidth()}px`,
//         height: getCardHeight()
//       }}
//     >
//       <div className="w-full bg-gray-300 rounded-t-lg" style={{ minHeight: getImageHeight() }}></div>
//       <div className="p-6 2xl:p-8 4k:p-12 flex flex-col" style={{ gap: window.innerWidth >= 2560 ? '32px' : window.innerWidth >= 1920 ? '28px' : '20px' }}>
//         <h3 className="text-xl 2xl:text-2xl 4k:text-4xl font-Causten font-bold text-gray-900">{title}</h3>
//         <p className="font-Causten text-[#000000] text-sm 2xl:text-base 4k:text-2xl leading-relaxed">
//           {description}
//         </p>
//       </div>
//     </div>
//   );

//   const getPadding = () => {
//     const width = window.innerWidth;
//     if (width >= 2560) return { top: '120px', horizontal: '64px', bottom: '120px', gap: '120px' };
//     if (width >= 1920) return { top: '100px', horizontal: '48px', bottom: '100px', gap: '100px' };
//     return { top: '80px', horizontal: '32px', bottom: '80px', gap: '80px' };
//   };

//   const padding = getPadding();

//   return (
//     <div className="w-full bg-purple-50 h-full max-sm:mt-[0px] font-Causten" >
//       <div className="flex flex-col" style={{ 
//         paddingTop: padding.top,
//         paddingRight: padding.horizontal, 
//         paddingBottom: padding.bottom,
//         paddingLeft: padding.horizontal,
//         gap: padding.gap
//       }}>
        
//         {/* Header section */}
//         <div className="flex flex-col items-center text-center w-full max-w-4xl 2xl:max-w-6xl 4k:max-w-8xl mx-auto px-4" style={{ 
//           gap: window.innerWidth >= 2560 ? '40px' : window.innerWidth >= 1920 ? '32px' : '24px'
//         }}>
//           {/* Profile icon positioned at top right */}
        
          
//           {/* Main heading */}
//           <h1 className="text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl 4k:text-8xl font-Causten font-bold text-gray-900 mb-0 max-sm:text-[35px] max-sm:mt-[-50px] mt-[-35px] 2xl:mt-[-45px] 4k:mt-[-60px] font-Causten">Blogs</h1>
          
//           {/* Description text */}
          
//         </div>

//         {/* Carousel Container */}
//         <div className="flex flex-col items-center font-Causten" style={{ gap: window.innerWidth >= 2560 ? '40px' : window.innerWidth >= 1920 ? '32px' : '24px' }}>
//           {/* Cards Container */}
//           <div 
//             className="overflow-hidden"
//             style={{ width: `${getContainerWidth()}px` }}
//           >
//             <div 
//               className="flex transition-transform duration-300 ease-in-out font-Causten"
//               style={{ 
//                 transform: `translateX(-${currentSlide * (getCardWidth() + getGap())}px)`,
//                 gap: `${getGap()}px`
//               }}
//             >
//               {blogCards.map((card, index) => (
//                 <BlogCard key={index} title={card.title} description={card.description} />
//               ))}
//             </div>
//           </div>
          
//           {/* Navigation Controls - only show if there are slides to navigate */}
//           {maxSlides > 0 && (
//             <div className="flex items-center font-Causten" style={{ gap: window.innerWidth >= 2560 ? '40px' : window.innerWidth >= 1920 ? '32px' : '24px' }}>
//               <button 
//                 onClick={prevSlide}
//                 className="p-3 2xl:p-4 4k:p-6 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 font-Causten"
//                 aria-label="Previous slide"
//               >
//                 <ChevronLeft className="w-6 h-6 2xl:w-8 2xl:h-8 4k:w-12 4k:h-12 text-gray-600" />
//               </button>
              
//               {/* Slide indicators */}
//               <div className="flex" style={{ gap: window.innerWidth >= 2560 ? '16px' : window.innerWidth >= 1920 ? '12px' : '8px' }}>
//                 {Array.from({ length: maxSlides + 1 }).map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => goToSlide(index)}
//                     className={`rounded-full transition-colors duration-200 font-Causten ${
//                       currentSlide === index ? 'bg-gray-700' : 'bg-gray-300'
//                     }`}
//                     style={{
//                       width: window.innerWidth >= 2560 ? '20px' : window.innerWidth >= 1920 ? '16px' : '12px',
//                       height: window.innerWidth >= 2560 ? '20px' : window.innerWidth >= 1920 ? '16px' : '12px'
//                     }}
//                     aria-label={`Go to slide ${index + 1}`}
//                   />
//                 ))}
//               </div>
              
//               <button 
//                 onClick={nextSlide}
//                 className="p-3 2xl:p-4 4k:p-6 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200"
//                 aria-label="Next slide"
//               >
//                 <ChevronRight className="w-6 h-6 2xl:w-8 2xl:h-8 4k:w-12 4k:h-12 text-gray-600" />
//               </button>
//             </div>
//           )}

//           {/* More Button - positioned below all cards */}
//           <button
//             onClick={handleMoreClick}
//             className="bg-hero-purple-radial text-white font-Causten font-medium transition-colors duration-200 mb-[0px]"
//             style={{
//               width: window.innerWidth >= 2560 ? '140px' : window.innerWidth >= 1920 ? '110px' : '85px',
//               height: window.innerWidth >= 2560 ? '72px' : window.innerWidth >= 1920 ? '60px' : '48px',
//               borderRadius: window.innerWidth >= 2560 ? '18px' : window.innerWidth >= 1920 ? '15px' : '12px',
//               paddingTop: window.innerWidth >= 2560 ? '18px' : window.innerWidth >= 1920 ? '15px' : '12px',
//               paddingRight: window.innerWidth >= 2560 ? '36px' : window.innerWidth >= 1920 ? '30px' : '24px',
//               paddingBottom: window.innerWidth >= 2560 ? '18px' : window.innerWidth >= 1920 ? '15px' : '12px',
//               paddingLeft: window.innerWidth >= 2560 ? '36px' : window.innerWidth >= 1920 ? '30px' : '24px',
//               fontSize: window.innerWidth >= 2560 ? '20px' : window.innerWidth >= 1920 ? '16px' : '14px',
//               marginTop: window.innerWidth >= 2560 ? '40px' : window.innerWidth >= 1920 ? '32px' : '24px'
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



// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const BlogPage = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [cardsPerView, setCardsPerView] = useState(3);

//   const blogCards = [
//     {
//       title: "Reels, Shorts, and AI: Can Algorithms Predict What Goes Viral Next?",
//       description: "Virality is the most overused, underexplained word in the digital age. Every creator, every brand, every business wants it but no one can truly define it. "
//     },
//     {
//       title: "The Death of the Link-in-Bio: How Digital Identity Is Collapsing Into One Doorway", 
//       description: "There’s something funny about the way the internet has trained usEverywhere you go, every profile you see.. there it is, sitting like a stubborn relic: “link in bio."

//     },
//     {
//       title: "What Is SA Analytics? How to Use It to Grow Your Business",
//       description: "Most creators and businesses today are hustling in the dark. They post a reel, share a link, promote an offer.. then sit back and wait, refreshing their phones every five minutes, hoping "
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
//     const width = window.innerWidth;
//     if (width >= 2560) {
//       return cardsPerView === 3 ? 600 : cardsPerView === 2 ? 480 : 400;
//     } else if (width >= 1920) {
//       return cardsPerView === 3 ? 520 : cardsPerView === 2 ? 420 : 360;
//     } else if (cardsPerView === 3) {
//       return 413.33;
//     } else if (cardsPerView === 2) {
//       return 320;
//     }
//     return 280;
//   };

//   const getCardHeight = () => {
//     const width = window.innerWidth;
//     if (width >= 2560) return '640px';
//     if (width >= 1920) return '560px';
//     return '440px';
//   };

//   const getImageHeight = () => {
//     const width = window.innerWidth;
//     if (width >= 2560) return '360px';
//     if (width >= 1920) return '320px';
//     return '240px';
//   };

//   const getGap = () => {
//     const width = window.innerWidth;
//     if (width >= 2560) return 40;
//     if (width >= 1920) return 32;
//     return 24;
//   };

//   const getContainerWidth = () => {
//     const cardWidth = getCardWidth();
//     const gap = getGap();
//     return (cardWidth * cardsPerView) + (gap * (cardsPerView - 1));
//   };

//   const handleMoreClick = () => { 
//     // Redirect to the blog page
//     window.location.href = '/blog';
//   };

//   // Handle card click to redirect to /learn
//   // const handleCardClick1 = () => {
//   //   window.location.href = '/learn1';
//   // };
//   // const handleCardClick2 = () => {
//   //   window.location.href = '/learn2';
//   // };
//   // const handleCardClick3 = () => {
//   //   window.location.href = '/learn3';
//   // };

// const handleCardClick = () => {
//     window.location.href = '/learn';
//   };


//   const BlogCard = ({ title, description }) => (
//     <div 
//       onClick={handleCardClick}
//       className="flex flex-col bg-white rounded-lg shadow-sm flex-shrink-0 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-200" 
//       style={{ 
//         width: `${getCardWidth()}px`,
//         height: getCardHeight()
//       }}
//     >
//       <div className="w-full bg-gray-300 rounded-t-lg" style={{ minHeight: getImageHeight() }}></div>
//       <div className="p-6 2xl:p-8 4k:p-12 flex flex-col" style={{ gap: window.innerWidth >= 2560 ? '32px' : window.innerWidth >= 1920 ? '28px' : '20px' }}>
//         <h3 className="text-xl 2xl:text-2xl 4k:text-4xl font-Causten font-bold text-gray-900">{title}</h3>
//         <p className="font-Causten text-[#000000] text-sm 2xl:text-base 4k:text-2xl leading-relaxed">
//           {description}
//         </p>
//       </div>
//     </div>
//   );

//   const getPadding = () => {
//     const width = window.innerWidth;
//     if (width >= 2560) return { top: '120px', horizontal: '64px', bottom: '120px', gap: '120px' };
//     if (width >= 1920) return { top: '100px', horizontal: '48px', bottom: '100px', gap: '100px' };
//     return { top: '80px', horizontal: '32px', bottom: '80px', gap: '80px' };
//   };

//   const padding = getPadding();

//   return (
//     <div className="w-full bg-purple-50 h-full max-sm:mt-[0px] font-Causten" >
//       <div className="flex flex-col" style={{ 
//         paddingTop: padding.top,
//         paddingRight: padding.horizontal, 
//         paddingBottom: padding.bottom,
//         paddingLeft: padding.horizontal,
//         gap: padding.gap
//       }}>
        
//         {/* Header section */}
//         <div className="flex flex-col items-center text-center w-full max-w-4xl 2xl:max-w-6xl 4k:max-w-8xl mx-auto px-4" style={{ 
//           gap: window.innerWidth >= 2560 ? '40px' : window.innerWidth >= 1920 ? '32px' : '24px'
//         }}>
//           {/* Profile icon positioned at top right */}
        
          
//           {/* Main heading */}
//           <h1 className="text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl 4k:text-8xl font-Causten font-bold text-gray-900 mb-0 max-sm:text-[35px] max-sm:mt-[-50px] mt-[-35px] 2xl:mt-[-45px] 4k:mt-[-60px] font-Causten">Blogs</h1>
          
//           {/* Description text */}
          
//         </div>

//         {/* Carousel Container */}
//         <div className="flex flex-col items-center font-Causten" style={{ gap: window.innerWidth >= 2560 ? '40px' : window.innerWidth >= 1920 ? '32px' : '24px' }}>
//           {/* Cards Container */}
//           <div 
//             className="overflow-hidden"
//             style={{ width: `${getContainerWidth()}px` }}
//           >
//             <div 
//               className="flex transition-transform duration-300 ease-in-out font-Causten"
//               style={{ 
//                 transform: `translateX(-${currentSlide * (getCardWidth() + getGap())}px)`,
//                 gap: `${getGap()}px`
//               }}
//             >
//               {blogCards.map((card, index) => (
//                 <BlogCard key={index} title={card.title} description={card.description} />
//               ))}
//             </div>
//           </div>
          
//           {/* Navigation Controls - only show if there are slides to navigate */}
//           {maxSlides > 0 && (
//             <div className="flex items-center font-Causten" style={{ gap: window.innerWidth >= 2560 ? '40px' : window.innerWidth >= 1920 ? '32px' : '24px' }}>
//               <button 
//                 onClick={prevSlide}
//                 className="p-3 2xl:p-4 4k:p-6 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 font-Causten"
//                 aria-label="Previous slide"
//               >
//                 <ChevronLeft className="w-6 h-6 2xl:w-8 2xl:h-8 4k:w-12 4k:h-12 text-gray-600" />
//               </button>
              
//               {/* Slide indicators */}
//               <div className="flex" style={{ gap: window.innerWidth >= 2560 ? '16px' : window.innerWidth >= 1920 ? '12px' : '8px' }}>
//                 {Array.from({ length: maxSlides + 1 }).map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => goToSlide(index)}
//                     className={`rounded-full transition-colors duration-200 font-Causten ${
//                       currentSlide === index ? 'bg-gray-700' : 'bg-gray-300'
//                     }`}
//                     style={{
//                       width: window.innerWidth >= 2560 ? '20px' : window.innerWidth >= 1920 ? '16px' : '12px',
//                       height: window.innerWidth >= 2560 ? '20px' : window.innerWidth >= 1920 ? '16px' : '12px'
//                     }}
//                     aria-label={`Go to slide ${index + 1}`}
//                   />
//                 ))}
//               </div>
              
//               <button 
//                 onClick={nextSlide}
//                 className="p-3 2xl:p-4 4k:p-6 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200"
//                 aria-label="Next slide"
//               >
//                 <ChevronRight className="w-6 h-6 2xl:w-8 2xl:h-8 4k:w-12 4k:h-12 text-gray-600" />
//               </button>
//             </div>
//           )}

//           {/* More Button - positioned below all cards */}
//           <button
//             onClick={handleMoreClick}
//             className="bg-hero-purple-radial text-white font-Causten font-medium transition-colors duration-200 mb-[0px]"
//             style={{
//               width: window.innerWidth >= 2560 ? '140px' : window.innerWidth >= 1920 ? '110px' : '85px',
//               height: window.innerWidth >= 2560 ? '72px' : window.innerWidth >= 1920 ? '60px' : '48px',
//               borderRadius: window.innerWidth >= 2560 ? '18px' : window.innerWidth >= 1920 ? '15px' : '12px',
//               paddingTop: window.innerWidth >= 2560 ? '18px' : window.innerWidth >= 1920 ? '15px' : '12px',
//               paddingRight: window.innerWidth >= 2560 ? '36px' : window.innerWidth >= 1920 ? '30px' : '24px',
//               paddingBottom: window.innerWidth >= 2560 ? '18px' : window.innerWidth >= 1920 ? '15px' : '12px',
//               paddingLeft: window.innerWidth >= 2560 ? '36px' : window.innerWidth >= 1920 ? '30px' : '24px',
//               fontSize: window.innerWidth >= 2560 ? '20px' : window.innerWidth >= 1920 ? '16px' : '14px',
//               marginTop: window.innerWidth >= 2560 ? '40px' : window.innerWidth >= 1920 ? '32px' : '24px'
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