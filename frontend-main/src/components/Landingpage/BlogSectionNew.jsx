// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const BlogCards = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

//   // Blog card data
//   const cards = [
//     {
//       id: 1,
//       title: 'Smart Profile',
//       description: 'A personalized short bio (like SocialAddress in/YourName) that holds all your links, pages, and content in one central place.',
//       icon: 'D',
//       iconColor: 'bg-orange-500',
//       page: '/smart-profile'
//     },
//     {
//       id: 2,
//       title: 'Media & Visual Tools',
//       description: 'Upload and showcase photos, videos, GIFs with PIX gallery, design posts with PIXa editor, and maintain live visuals across all social pages.',
//       icon: '',
//       iconColor: 'bg-gray-300',
//       page: '/media-tools'
//     },
//     {
//       id: 3,
//       title: 'AIPowered Templates',
//       description: 'Create custom templates instantly from text using SAM AI—ideal for creators, brands, and businesses to build their pages without coding.',
//       icon: 'N',
//       iconColor: 'bg-orange-500',
//       page: '/ai-templates'
//     }
//   ];

//   useEffect(() => {
//     const handleResize = () => {
//       setScreenWidth(window.innerWidth);
//     };

//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   const getCardsPerSlide = () => {
//     if (screenWidth >= 768) return 2; // tablet - 2 cards
//     return 1; // mobile - 1 card
//   };

//   const cardsPerSlide = getCardsPerSlide();
//   const totalSlides = Math.ceil(cards.length / cardsPerSlide);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % totalSlides);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
//   };

//   const handleCardClick = (page) => {
//     // In a real app, you would use React Router or Next.js router
//     console.log(`Navigating to: ${page}`);
//     // Example: navigate(page) or router.push(page)
//   };

//   const CardComponent = ({ card }) => (
//     <div 
//       className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-transform hover:scale-105 hover:shadow-xl"
//       style={{ width: '413px', height: '440px' }}
//       onClick={() => handleCardClick(card.page)}
//     >
//       {/* Image placeholder */}
//       <div 
//         className="bg-gray-300 relative"
//         style={{ width: '413px', height: '264px' }}
//       >
//         {card.icon && (
//           <div className={`absolute top-4 right-4 w-12 h-12 ${card.iconColor} rounded-full flex items-center justify-center text-white font-bold text-lg`}>
//             {card.icon}
//           </div>
//         )}
//       </div>
      
//       {/* Content */}
//       <div className="p-6" style={{ height: '176px' }}>
//         <h3 className="text-xl font-bold text-gray-900 mb-3">
//           {card.title}
//         </h3>
//         <p className="text-gray-600 text-sm leading-relaxed">
//           {card.description}
//         </p>
//       </div>
//     </div>
//   );

//   // Desktop view (>= 1024px)
//   if (screenWidth >= 1024) {
//     return (
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         <div className="flex justify-center gap-5">
//           {cards.map((card) => (
//             <CardComponent key={card.id} card={card} />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   // Mobile/Tablet carousel view (< 1024px)
//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8">
//       <div className="relative">
//         {/* Carousel container */}
//         <div className="overflow-hidden">
//           <div 
//             className="flex transition-transform duration-300 ease-in-out gap-5"
//             style={{ 
//               transform: `translateX(-${currentSlide * (cardsPerSlide === 2 ? 50 : 100)}%)`,
//               width: `${(cards.length / cardsPerSlide) * 100}%`
//             }}
//           >
//             {cards.map((card) => (
//               <div 
//                 key={card.id}
//                 className="flex-shrink-0 flex justify-center"
//                 style={{ width: `${100 / cards.length * cardsPerSlide}%` }}
//               >
//                 <CardComponent card={card} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Navigation arrows */}
//         {totalSlides > 1 && (
//           <>
//             <button
//               onClick={prevSlide}
//               className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow z-10"
//               disabled={currentSlide === 0}
//             >
//               <ChevronLeft className={`w-6 h-6 ${currentSlide === 0 ? 'text-gray-300' : 'text-gray-700'}`} />
//             </button>

//             <button
//               onClick={nextSlide}
//               className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow z-10"
//               disabled={currentSlide === totalSlides - 1}
//             >
//               <ChevronRight className={`w-6 h-6 ${currentSlide === totalSlides - 1 ? 'text-gray-300' : 'text-gray-700'}`} />
//             </button>
//           </>
//         )}

//         {/* Dots indicator */}
//         {totalSlides > 1 && (
//           <div className="flex justify-center mt-6 gap-2">
//             {Array.from({ length: totalSlides }).map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentSlide(index)}
//                 className={`w-3 h-3 rounded-full transition-colors ${
//                   index === currentSlide ? 'bg-orange-500' : 'bg-gray-300'
//                 }`}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default BlogCards;



import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BlogCards = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  // Blog card data
  const cards = [
    {
      id: 1,
      title: 'Smart Profile',
      description: 'A personalized short bio (like SocialAddress in/YourName) that holds all your links, pages, and content in one central place.',
      page: '/smart-profile'
    },
    {
      id: 2,
      title: 'Media & Visual Tools',
      description: 'Upload and showcase photos, videos, GIFs with PIX gallery, design posts with PIXa editor, and maintain live visuals across all social pages.',
      page: '/media-tools'
    },
    {
      id: 3,
      title: 'AIPowered Templates',
      description: 'Create custom templates instantly from text using SAM AI—ideal for creators, brands, and businesses to build their pages without coding.',
      page: '/ai-templates'
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getCardsPerSlide = () => {
    if (screenWidth >= 768) return 2; // tablet - 2 cards
    return 1; // mobile - 1 card
  };

  const cardsPerSlide = getCardsPerSlide();
  const totalSlides = Math.ceil(cards.length / cardsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleCardClick = (page) => {
    // In a real app, you would use React Router or Next.js router
    console.log(`Navigating to: ${page}`);
    // Example: navigate(page) or router.push(page)
  };

  const CardComponent = ({ card }) => (
    <div 
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-transform hover:scale-105 hover:shadow-xl"
      style={{ width: '413px', height: '440px' }}
      onClick={() => handleCardClick(card.page)}
    >
      {/* Image placeholder */}
      <div 
        className="bg-gray-300"
        style={{ width: '413px', height: '264px' }}
      >
      </div>
      
      {/* Content */}
      <div className="p-6" style={{ height: '176px' }}>
        <h3 className="text-xl font-bold text-gray-900 mb-3">
          {card.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {card.description}
        </p>
      </div>
    </div>
  );

  // Desktop view (>= 1024px)
  if (screenWidth >= 1024) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center gap-5">
          {cards.map((card) => (
            <CardComponent key={card.id} card={card} />
          ))}
        </div>
      </div>
    );
  }

  // Mobile/Tablet carousel view (< 1024px)
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="relative">
        {/* Carousel container */}
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-300 ease-in-out gap-5"
            style={{ 
              transform: `translateX(-${currentSlide * (cardsPerSlide === 2 ? 50 : 100)}%)`,
              width: `${(cards.length / cardsPerSlide) * 100}%`
            }}
          >
            {cards.map((card) => (
              <div 
                key={card.id}
                className="flex-shrink-0 flex justify-center"
                style={{ width: `${100 / cards.length * cardsPerSlide}%` }}
              >
                <CardComponent card={card} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        {totalSlides > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow z-10"
              disabled={currentSlide === 0}
            >
              <ChevronLeft className={`w-6 h-6 ${currentSlide === 0 ? 'text-gray-300' : 'text-gray-700'}`} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow z-10"
              disabled={currentSlide === totalSlides - 1}
            >
              <ChevronRight className={`w-6 h-6 ${currentSlide === totalSlides - 1 ? 'text-gray-300' : 'text-gray-700'}`} />
            </button>
          </>
        )}

        {/* Dots indicator */}
        {totalSlides > 1 && (
          <div className="flex justify-center mt-6 gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-orange-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCards;