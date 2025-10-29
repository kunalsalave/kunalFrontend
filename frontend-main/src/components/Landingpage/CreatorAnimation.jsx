// import React, { useState, useEffect } from 'react';

// const ImageOverlayAnimations = () => {
//   // Photos to rotate in the right panel photo area
//   const photos = [
//     'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&h=200&fit=crop&crop=face',
//     'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face', 
//     'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
//     'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
//     'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face'
//   ];

//   // Logos to rotate in the left panel
//   const logos = [
//     { symbol: 'A', gradient: 'from-blue-500 to-purple-600' },
//     { symbol: 'B', gradient: 'from-green-500 to-blue-500' },
//     { symbol: 'M', gradient: 'from-purple-500 to-pink-500' },
//     { symbol: 'X', gradient: 'from-orange-500 to-red-500' }
//   ];

//   const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
//   const [currentLogoIndex, setCurrentLogoIndex] = useState(0);

//   // Rotate photos every 2.5 seconds
//   useEffect(() => {
//     const photoTimer = setInterval(() => {
//       setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
//     }, 2500);
//     return () => clearInterval(photoTimer);
//   }, [photos.length]);

//   // Rotate logos every 3 seconds  
//   useEffect(() => {
//     const logoTimer = setInterval(() => {
//       setCurrentLogoIndex((prev) => (prev + 1) % logos.length);
//     }, 3000);
//     return () => clearInterval(logoTimer);
//   }, [logos.length]);

//   return (
//     <div className="relative w-full max-w-4xl mx-auto">
//       {/* Your original image as background */}
//       <div className="relative">
//         <img 
//           src="/assets/Creator/one link.svg" 
//           alt="Original Interface"
//           className="w-full h-auto rounded-2xl"
//         />
        
//         {/* Overlay container positioned absolutely over the image */}
//         <div className="absolute inset-0 pointer-events-none">
          
//           {/* Left Logo Animation Overlay */}
//           <div className="absolute top-[8%] left-[4%] w-[42%] h-[42%] flex items-center justify-center">
//             <div className="relative w-24 h-24">
//               {logos.map((logo, index) => (
//                 <div
//                   key={index}
//                   className={`absolute inset-0 w-24 h-24 bg-gradient-to-br ${logo.gradient} rounded-full flex items-center justify-center text-white text-2xl font-bold transition-all duration-500 ${
//                     index === currentLogoIndex 
//                       ? 'opacity-90 scale-100 rotate-0' 
//                       : 'opacity-0 scale-75 rotate-180'
//                   }`}
//                 >
//                   {logo.symbol}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Photo Animation Overlay */}
//           <div className="absolute top-[20%] right-[12%] w-[32%] h-[25%] flex items-center justify-center">
//             <div className="relative w-32 h-32">
//               {photos.map((photo, index) => (
//                 <div
//                   key={index}
//                   className={`absolute inset-0 transition-all duration-700 ease-in-out ${
//                     index === currentPhotoIndex 
//                       ? 'opacity-100 scale-100 translate-y-0' 
//                       : 'opacity-0 scale-90 translate-y-4'
//                   }`}
//                 >
//                   <img
//                     src={photo}
//                     alt={`Profile ${index + 1}`}
//                     className="w-32 h-32 rounded-2xl object-cover shadow-lg border-2 border-white/50"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Animation indicators (optional) */}
          
//         </div>
//       </div>

//       {/* Instructions for customization */}
      
//     </div>
//   );
// };

// export default ImageOverlayAnimations;

// -----------------------------------------------------------------------------------------------------------------------

// import React, { useState, useEffect } from 'react';

// const ImageOverlayAnimations = () => {
//   // Photos to rotate in the right panel photo area
//   const photos = [
//     '/assets/forCreator/3.svg',
//     '/assets/forCreator/4.svg',
//     '/assets/forCreator/5.svg',
//     '/assets/forCreator/6.svg',
    
//   ];

//   // Logos to rotate in the left panel
//   const logos = [
//     '/assets/forCreator/7.svg',
//     '/assets/forCreator/8.svg'
//   ];

//   const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
//   const [currentLogoIndex, setCurrentLogoIndex] = useState(0);

//   // Rotate photos every 2.5 seconds
//   useEffect(() => {
//     const photoTimer = setInterval(() => {
//       setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
//     }, 2500);
//     return () => clearInterval(photoTimer);
//   }, [photos.length]);

//   // Rotate logos every 3 seconds  
//   useEffect(() => {
//     const logoTimer = setInterval(() => {
//       setCurrentLogoIndex((prev) => (prev + 1) % logos.length);
//     }, 3000);
//     return () => clearInterval(logoTimer);
//   }, [logos.length]);

//   return (
//     <div className="relative w-full max-w-4xl  mx-auto">
//       <div className="relative">
//         <img 
//           src="/assets/Creator/Image (3).svg" 
//           alt="Original Interface"
//           className="w-full h-auto rounded-2xl"
//         />
        
//         <div className="absolute inset-0 pointer-events-none">
//           {/* Left Logo Animation Overlay */}
//            <div className="absolute top-[3%] left-[3%] w-[42%] h-[42%] max-sm:top-[-2%] max-sm:left-[-2%]  flex items-center justify-center">
//             <div className="relative w-[85px] h-[85px] max-sm:w-[35px] max-sm:h-[35px]">
//               {logos.map((logo, index) => (
//                 <div
//                   key={index}
//                   className={`absolute inset-0 w-[70px] h-[70px]  flex items-center justify-center transition-all duration-500 ${
//                     index === currentLogoIndex 
//                       ? 'opacity-90 scale-100 rotate-0' 
//                       : 'opacity-0 scale-75 rotate-180'
//                   }`}
//                 >
//                   <img
//                     src={logo}
//                     alt={`Logo ${index + 1}`}
//                     className="w-24 h-24  rounded-full object-contain"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div> 

//           <div className="absolute top-[3.5%] left-[3.5%] w-[42%] h-[42%] max-sm:top-[-2.5%] max-sm:left-[-2%] flex items-center justify-center">
//   <div className="relative w-[85px] h-[85px] max-sm:w-[35px] max-sm:h-[35px]">
//     {logos.map((logo, index) => (
//       <div
//         key={index}
//         className={`absolute inset-0 w-[85px] h-[85px] flex items-center justify-center transition-all duration-500
//           ${index === currentLogoIndex  
//             ? 'opacity-90 scale-100 rotate-0' 
//             : 'opacity-0 scale-75 rotate-180'}
//           ${index === 0 ? '-translate-x-1' : ''}  // 👈 shift first logo left
//         `}
//       >
//         <img
//           src={logo}
//           alt={`Logo ${index + 1}`}
//           className="w-24 h-24 rounded-full object-contain"
//         />
//       </div>
//     ))}
//   </div>
// </div> 




//           {/* Right Photo Animation Overlay */}
//           <div className="absolute top-[10%] right-[8%] w-[32%] h-[25%] max-sm:top-[3%] flex items-center justify-center">
//             <div className="relative w-[100px] h-[70px] max-sm:w-[80px] max-sm:h-[40px]">
//               {photos.map((photo, index) => (
//                 <div
//                   key={index}
//                   className={`absolute inset-0 transition-all duration-700 ease-in-out ${
//                     index === currentPhotoIndex 
//                       ? 'opacity-100 scale-100 translate-y-0' 
//                       : 'opacity-0 scale-90 translate-y-4'
//                   }`}
//                 >
//                   <img
//                     src={photo}
//                     alt={`Profile ${index + 1}`}
//                     className="w-32 h-32 rounded-2xl    "
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//   );
// };

// export default ImageOverlayAnimations;

import React, { useState, useEffect } from 'react';

const ImageOverlayAnimations = () => {
  // Photos to rotate in the right panel photo area
  const photos = [
    '/assets/forCreator/3.svg',
    '/assets/forCreator/4.svg',
    '/assets/forCreator/5.svg',
    '/assets/forCreator/6.svg',
  ];

  // Logos to rotate in the left panel
  // const logos = [
  //   '/assets/forCreator/7.svg',
  //   '/assets/forCreator/8.svg'
  // ];
// const logos = [
//   { src: '/assets/forCreator/7.svg', top: 'top-[3.5%]', left: 'left-[2%]',  },
//   { src: '/assets/forCreator/8.svg', top: 'top-[2%]', left: 'left-[3%]' },
// ];

// const logos = [
//   { 
//     src: '/assets/forCreator/7.svg', 
//     top: 'top-[3.5%] max-sm:top-[1%]', 
//     left: 'left-[2%] max-sm:left-[1%]' 
//   },
//   { 
//     src: '/assets/forCreator/8.svg', 
//     top: 'top-[2%] max-sm:top-[5%]', 
//     left: 'left-[3%] max-sm:left-[2%]' 
//   },
// ];


const logos = [
  { 
    src: '/assets/forCreator/7.svg', 
    top: 'top-[3.5%] max-sm:top-[-3%]', 
    left: 'left-[2%] max-sm:left-[-6%]',
    size: 'w-[85px] h-[85px] max-sm:w-[50px] max-sm:h-[50px]'
  },
  { 
    src: '/assets/forCreator/8.svg', 
    top: 'top-[2%] max-sm:top-[-4.5%]', 
    left: 'left-[3%] max-sm:left-[-5%]',
    size: 'w-[70px] h-[70px] max-sm:w-[50px] max-sm:h-[50px]'
  },
];


  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [currentLogoIndex, setCurrentLogoIndex] = useState(0);

  // Rotate photos every 2.5 seconds
  useEffect(() => {
    const photoTimer = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
    }, 2500);
    return () => clearInterval(photoTimer);
  }, [photos.length]);

  // Rotate logos every 3 seconds  
  useEffect(() => {
    const logoTimer = setInterval(() => {
      setCurrentLogoIndex((prev) => (prev + 1) % logos.length);
    }, 3000);
    return () => clearInterval(logoTimer);
  }, [logos.length]);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="relative">
        <img 
          src="/assets/Creator/Image (3).svg" 
          alt="Original Interface"
          className="w-full h-auto rounded-2xl"
        />
        
        <div className="absolute inset-0 pointer-events-none">
          {/* Left Logo Animation Overlay - SINGLE INSTANCE */}
          {/* <div className="absolute top-[3.5%] left-[3.5%] w-[42%] h-[42%] max-sm:top-[-2.5%] max-sm:left-[-2%] flex items-center justify-center">
            <div className="relative w-[85px] h-[85px] max-sm:w-[35px] max-sm:h-[35px]">
              {logos.map((logo, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 w-[85px] h-[85px] flex items-center justify-center transition-all duration-500
                    ${index === currentLogoIndex  
                      ? 'opacity-90 scale-100 rotate-0' 
                      : 'opacity-0 scale-75 rotate-180'}
                    ${index === 0 ? '-translate-x-1' : ''}
                  `}
                >
                  <img
                    src={logo}
                    alt={`Logo ${index + 1}`}
                    className="w-24 h-24  object-contain"
                  />
                </div>
              ))}
            </div>
          </div> */}


          {/* Logos Animation Overlay */}
{logos.map((logo, index) => (
  <div
    key={index}
    className={`absolute ${logo.top} ${logo.left} w-[42%] h-[42%] 
      max-sm:top-[-2.5%] max-sm:left-[-2%] flex items-center justify-center`}
  >
    <div className="relative w-[85px] h-[85px] max-sm:w-[35px] max-sm:h-[35px]">
      <div
        className={`absolute inset-0 w-[85px] h-[85px] flex items-center justify-center transition-all duration-500
          ${index === currentLogoIndex  
            ? 'opacity-90 scale-100 rotate-0' 
            : 'opacity-0 scale-75 rotate-180'}
        `}
      >
        <img
          src={logo.src}
          alt={`Logo ${index + 1}`}
          className="w-full h-full object-contain max-sm:w-[35px] max-sm:h-[35px]"
        />
      </div>
    </div>
  </div>
))}



{/* {logos.map((logo, index) => (
  <div
    key={index}
    className={`absolute ${logo.top} ${logo.left} flex items-center justify-center`}
  >
    <div className={`relative ${logo.size}`}>
      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-500
          ${index === currentLogoIndex  
            ? 'opacity-90 scale-100 rotate-0' 
            : 'opacity-0 scale-75 rotate-180'}
        `}
      >
        <img
          src={logo.src}
          alt={`Logo ${index + 1}`}
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  </div>
))} */}

          {/* Right Photo Animation Overlay */}
          <div className="absolute top-[8.5%] right-[8%] w-[32%] h-[25%] max-sm:top-[3%] flex items-center justify-center ">
            <div className="relative w-[100px] h-[70px] max-sm:w-[70px] max-sm:h-[30px]">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    index === currentPhotoIndex 
                      ? 'opacity-100 scale-100 translate-y-0' 
                      : 'opacity-0 scale-90 translate-y-[20%]'
                  }`}
                >
                  <img
                    src={photo}
                    alt={`Profile ${index + 1}`}
                    className="w-32 h-32 rounded-2xl"
                  />
                </div>

              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageOverlayAnimations;

// ---------------------------------------------------------------------------------------------------------------------------

// import React, { useState, useEffect } from 'react';

// const ImageOverlayAnimations = () => {
//   // Photos to rotate in the right panel photo area
//   const photos = [
//     '/assets/forCreator/3.svg',
//     '/assets/forCreator/4.svg',
//     '/assets/forCreator/5.svg',
//     '/assets/forCreator/6.svg',
//   ];

//   // Logos to rotate in the left panel
//   const logos = [
//     '/assets/forCreator/7.svg',
//     '/assets/forCreator/8.svg'
//   ];

//   const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
//   const [currentLogoIndex, setCurrentLogoIndex] = useState(0);

//   // Rotate photos every 2.5 seconds
//   useEffect(() => {
//     const photoTimer = setInterval(() => {
//       setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
//     }, 2500);
//     return () => clearInterval(photoTimer);
//   }, [photos.length]);

//   // Rotate logos every 3 seconds  
//   useEffect(() => {
//     const logoTimer = setInterval(() => {
//       setCurrentLogoIndex((prev) => (prev + 1) % logos.length);
//     }, 3000);
//     return () => clearInterval(logoTimer);
//   }, [logos.length]);

//   return (
//     <div className="relative w-full max-w-4xl mx-auto">
//       <div className="relative">
//         <img 
//           src="/assets/forCreator/2.svg" 
//           alt="Original Interface"
//           className="w-full h-auto rounded-2xl"
//         />
        
//         <div className="absolute inset-0 pointer-events-none">
//           {/* Left Logo Animation Overlay */}
//           <div className="absolute top-[3%] left-[3%] w-[30%] h-[30%] sm:w-[42%] sm:h-[42%] flex items-center justify-center">
//             <div className="relative w-16 h-16 sm:w-[85px] sm:h-[85px]">
//               {logos.map((logo, index) => (
//                 <div
//                   key={index}
//                   className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
//                     index === currentLogoIndex 
//                       ? 'opacity-90 scale-100 rotate-0' 
//                       : 'opacity-0 scale-75 rotate-180'
//                   }`}
//                 >
//                   <img
//                     src={logo}
//                     alt={`Logo ${index + 1}`}
//                     className="w-16 h-16 sm:w-24 sm:h-24 rounded-full object-contain"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Photo Animation Overlay */}
//           <div className="absolute top-[8%] right-[5%] w-[28%] h-[22%] sm:top-[18%] sm:right-[20%] sm:w-[32%] sm:h-[25%] flex items-center justify-center">
//             <div className="relative w-20 h-16 sm:w-[100px] sm:h-[70px]">
//               {photos.map((photo, index) => (
//                 <div
//                   key={index}
//                   className={`absolute inset-0 transition-all duration-700 ease-in-out ${
//                     index === currentPhotoIndex 
//                       ? 'opacity-100 scale-100 translate-y-0' 
//                       : 'opacity-0 scale-90 translate-y-4'
//                   }`}
//                 >
//                   <img
//                     src={photo}
//                     alt={`Profile ${index + 1}`}
//                     className="w-20 h-20 sm:w-32 sm:h-32 rounded-2xl object-contain"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ImageOverlayAnimations;


// import React, { useState, useEffect } from 'react';

// const ImageOverlayAnimations = () => {
//   const photos = [
//     '/assets/forCreator/3.svg',
//     '/assets/forCreator/4.svg',
//     '/assets/forCreator/5.svg',
//     '/assets/forCreator/6.svg',
//   ];

//   const logos = [
//     '/assets/forCreator/7.svg',
//     '/assets/forCreator/8.svg',
//   ];

//   const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
//   const [currentLogoIndex, setCurrentLogoIndex] = useState(0);

//   // Rotate photos every 2.5 seconds
//   useEffect(() => {
//     const photoTimer = setInterval(() => {
//       setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
//     }, 2500);
//     return () => clearInterval(photoTimer);
//   }, [photos.length]);

//   // Rotate logos every 3 seconds
//   useEffect(() => {
//     const logoTimer = setInterval(() => {
//       setCurrentLogoIndex((prev) => (prev + 1) % logos.length);
//     }, 3000);
//     return () => clearInterval(logoTimer);
//   }, [logos.length]);

//   return (
//     <div className="relative w-full max-w-4xl mx-auto px-4 sm:px-6">
//       <div className="relative w-full aspect-[4/3] sm:aspect-[16/9]">
//         <img
//           src="/assets/forCreator/2.svg"
//           alt="Original Interface"
//           className="w-full h-full object-cover rounded-2xl"
//           onError={() => console.error("Failed to load base image")}
//         />
        
//         <div className="absolute inset-0 pointer-events-none">
//           {/* Left Logo Animation Overlay */}
//           <div className="absolute top-[5%] left-[5%] w-[30%] h-[30%] sm:top-[3%] sm:left-[3%] sm:w-[42%] sm:h-[42%] flex items-center justify-center">
//             <div className="relative w-[60px] h-[60px] sm:w-[85px] sm:h-[85px]">
//               {logos.map((logo, index) => (
//                 <div
//                   key={index}
//                   className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
//                     index === currentLogoIndex
//                       ? 'opacity-90 scale-100 rotate-0'
//                       : 'opacity-0 scale-75 rotate-180'
//                   }`}
//                 >
//                   <img
//                     src={logo}
//                     alt={`Logo ${index + 1}`}
//                     className="w-16 h-16 sm:w-24 sm:h-24 rounded-full object-contain"
//                     onError={() => console.error(`Failed to load logo ${logo}`)}
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Photo Animation Overlay */}
//           <div className="absolute top-[15%] right-[5%] w-[40%] h-[30%] sm:top-[10%] sm:right-[8%] sm:w-[32%] sm:h-[25%] flex items-center justify-center">
//             <div className="relative w-[80px] h-[60px] sm:w-[100px] sm:h-[70px]">
//               {photos.map((photo, index) => (
//                 <div
//                   key={index}
//                   className={`absolute inset-0 transition-all duration-700 ease-in-out ${
//                     index === currentPhotoIndex
//                       ? 'opacity-100 scale-100 translate-y-0'
//                       : 'opacity-0 scale-90 translate-y-4'
//                   }`}
//                 >
//                   <img
//                     src={photo}
//                     alt={`Profile ${index + 1}`}
//                     className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover"
//                     onError={() => console.error(`Failed to load photo ${photo}`)}
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ImageOverlayAnimations;