// import React, { useEffect, useRef } from 'react';

// const TemplatesSection = () => {
//   const sectionRef = useRef(null);
//   const containerRef = useRef(null);

//   const gradients = [
//     'bg-gradient-to-b from-blue-400 to-blue-600',
//     'bg-gradient-to-b from-pink-400 to-purple-600',
//     'bg-gradient-to-b from-orange-400 to-red-500',
//     'bg-gradient-to-b from-pink-500 to-purple-600',
//     'bg-gradient-to-b from-teal-400 to-blue-500',
//     'bg-gradient-to-b from-blue-400 to-indigo-600',
//     'bg-gradient-to-b from-purple-400 to-indigo-600',
//     'bg-gradient-to-b from-blue-500 to-purple-600',
//     'bg-gradient-to-b from-emerald-400 to-teal-600',
//     'bg-gradient-to-b from-indigo-400 to-blue-600',
//     'bg-gradient-to-b from-green-400 to-teal-600',
//     'bg-gradient-to-b from-yellow-400 to-orange-600',
//     'bg-gradient-to-b from-red-400 to-pink-600',
//     'bg-gradient-to-b from-cyan-400 to-blue-600',
//     'bg-gradient-to-b from-fuchsia-400 to-purple-600',
//     'bg-gradient-to-b from-blue-400 to-blue-600',
//     'bg-gradient-to-b from-pink-400 to-purple-600',
//     'bg-gradient-to-b from-orange-400 to-red-500',
//     'bg-gradient-to-b from-pink-500 to-purple-600',
//     'bg-gradient-to-b from-teal-400 to-blue-500',
//     'bg-gradient-to-b from-blue-400 to-indigo-600',
//     'bg-gradient-to-b from-purple-400 to-indigo-600',
//     'bg-gradient-to-b from-blue-500 to-purple-600',
//     'bg-gradient-to-b from-emerald-400 to-teal-600',
//     'bg-gradient-to-b from-indigo-400 to-blue-600',
//   ];

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting && containerRef.current) {
//           containerRef.current.classList.add('animate-slide');
//           const cards = document.querySelectorAll('.template-card');
//           cards.forEach((card, index) => {
//             setTimeout(() => {
//               card.classList.add('animate-slide-in-left');
//             }, index * 80);
//           });
//         }
//       },
//       { threshold: 0.2 }
//     );

//     if (sectionRef.current) observer.observe(sectionRef.current);

//     return () => {
//       if (sectionRef.current) observer.unobserve(sectionRef.current);
//     };
//   }, []);

//   return (
//     <section ref={sectionRef} className="py-16 bg-gray-50 overflow-hidden">
//       <div className="text-center mb-16">
//         <h2 className="text-3xl font-bold mb-4">Customizable industry specific templates</h2>
//         <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//           Simplify your online presence with a single, customizable page that holds all your important links—easy to share, easy to manage
//         </p>
//         <button className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-md hover:opacity-90 transition-opacity">
//           Explore Templates
//         </button>
//       </div>

//       {/* Pausable animation container */}
//       <div className="relative w-full overflow-hidden pb-12 group">
//         <div
//           ref={containerRef}
//           className="flex space-x-6 py-6 px-6 md:px-12 will-change-transform group-hover:[animation-play-state:paused]"
//           style={{
//             width: 'max-content',
//             paddingLeft: 'calc(50vw - 144px)'
//           }}
//         >
//           {gradients.map((gradient, index) => (
//             <div
//               key={index}
//               className={`template-card ${gradient} flex-shrink-0 rounded-3xl w-48 h-96 opacity-0 transform translate-x-full hover:scale-105 transition-all duration-500 cursor-pointer`}
//               style={{
//                 marginTop: index % 2 === 0 ? '0px' : '40px',
//                 transitionDelay: `${index * 80}ms`,
//                 boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
//               }}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Custom animations */}
//       <style jsx="true">{`
//         @keyframes slideInLeft {
//           from {
//             transform: translateX(100%);
//             opacity: 0;
//           }
//           to {
//             transform: translateX(0);
//             opacity: 1;
//           }
//         }

//         .animate-slide-in-left {
//           animation: slideInLeft 0.8s forwards ease-out;
//         }

//         @keyframes slide {
//           0% {
//             transform: translateX(0);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }

//         .animate-slide {
//           animation: slide 30s linear infinite;
//         }
//       `}</style>
//     </section>
//   );
// };

// export default TemplatesSection;








import React, { useEffect, useRef, useState } from 'react';

const TemplatesSection = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isAnimationPaused, setIsAnimationPaused] = useState(false);

  const gradients = [
    'bg-gradient-to-b from-blue-400 to-blue-600',
    'bg-gradient-to-b from-pink-400 to-purple-600',
    'bg-gradient-to-b from-orange-400 to-red-500',
    'bg-gradient-to-b from-pink-500 to-purple-600',
    'bg-gradient-to-b from-teal-400 to-blue-500',
    'bg-gradient-to-b from-blue-400 to-indigo-600',
    'bg-gradient-to-b from-purple-400 to-indigo-600',
    'bg-gradient-to-b from-blue-500 to-purple-600',
    'bg-gradient-to-b from-emerald-400 to-teal-600',
    'bg-gradient-to-b from-indigo-400 to-blue-600',
    'bg-gradient-to-b from-green-400 to-teal-600',
    'bg-gradient-to-b from-yellow-400 to-orange-600',
    'bg-gradient-to-b from-red-400 to-pink-600',
    'bg-gradient-to-b from-cyan-400 to-blue-600',
    'bg-gradient-to-b from-fuchsia-400 to-purple-600',
  ];

  // Double the array for seamless infinite scroll
  const duplicatedGradients = [...gradients, ...gradients];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && containerRef.current) {
          containerRef.current.classList.add('animate-slide');
          const cards = document.querySelectorAll('.template-card');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('animate-slide-in-left');
            }, index * 50);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const handleTemplateClick = (index) => {
    if (selectedTemplate === index) {
      setSelectedTemplate(null);
      setIsAnimationPaused(false);
    } else {
      setSelectedTemplate(index);
      setIsAnimationPaused(true);
    }
  };

  return (
    <section ref={sectionRef} className="py-8 md:py-16 bg-gray-50 overflow-hidden">
      <div className="text-center mb-8 md:mb-16 px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Customizable industry specific templates</h2>
        <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
          Simplify your online presence with a single, customizable page that holds all your important links—easy to share, easy to manage
        </p>
        <button className="mt-6 md:mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 md:px-8 py-2 md:py-3 rounded-md hover:opacity-90 transition-opacity text-sm md:text-base">
          Explore Templates
        </button>
      </div>

      {/* Continuous animation container */}
      <div className="relative w-full overflow-hidden pb-8 md:pb-12">
        <div
          ref={containerRef}
          className={`flex space-x-4 md:space-x-6 py-6 will-change-transform ${isAnimationPaused ? 'animation-paused' : ''}`}
          style={{
            width: 'max-content',
            paddingLeft: '2rem',
            paddingRight: '2rem'
          }}
        >
          {duplicatedGradients.map((gradient, index) => (
            <div
              key={index}
              className={`template-card ${gradient} flex-shrink-0 rounded-3xl w-48 h-96 opacity-0 transform translate-x-full hover:scale-105 transition-all duration-300 cursor-pointer relative ${
                selectedTemplate === index % gradients.length ? 'ring-4 ring-white ring-opacity-80 scale-105' : ''
              }`}
              style={{
                marginTop: index % 2 === 0 ? '0px' : '40px',
                transitionDelay: `${index * 50}ms`,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
              }}
              onClick={() => handleTemplateClick(index % gradients.length)}
            >
              {selectedTemplate === index % gradients.length && (
                <div className="absolute inset-0 bg-black bg-opacity-30 rounded-2xl md:rounded-3xl flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="w-8 h-8 md:w-12 md:h-12 mx-auto mb-2 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-xs md:text-sm font-medium">Selected</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedTemplate !== null && (
        <div className="text-center px-4">
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 max-w-md mx-auto">
            <h3 className="text-lg md:text-xl font-semibold mb-2">Template Selected!</h3>
            <p className="text-gray-600 text-sm md:text-base mb-4">
              You've selected template #{selectedTemplate + 1}. Ready to customize?
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 md:px-6 py-2 rounded-md hover:opacity-90 transition-opacity text-sm md:text-base">
                Customize Template
              </button>
              <button 
                onClick={() => {
                  setSelectedTemplate(null);
                  setIsAnimationPaused(false);
                }}
                className="bg-gray-200 text-gray-700 px-4 md:px-6 py-2 rounded-md hover:bg-gray-300 transition-colors text-sm md:text-base"
              >
                Clear Selection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom animations */}
      <style jsx="true">{`
        @keyframes slideInLeft {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s forwards ease-out;
        }

        @keyframes slide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-slide {
          animation: slide 25s linear infinite;
        }

        .animation-paused {
          animation-play-state: paused;
        }

        /* Mobile optimizations */
        @media (max-width: 768px) {
          .animate-slide {
            animation: slide 30s linear infinite;
          }
          
          .template-card {
            min-width: 192px; /* w-48 equivalent */
            width: 192px !important;
            height: 384px !important; /* h-96 equivalent */
          }
        }

        /* Ensure smooth scrolling on all devices */
        .template-card {
          -webkit-transform: translateZ(0);
          transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        /* Mobile performance optimizations */
        @media (max-width: 768px) {
          .template-card {
            transform: translate3d(0, 0, 0);
            will-change: transform;
          }
          
          .animate-slide {
            transform: translate3d(0, 0, 0);
            will-change: transform;
          }
        }
      `}</style>
    </section>
  );
};

export default TemplatesSection;