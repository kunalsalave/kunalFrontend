// import React, { useState } from "react";

// function ImageWithPopups({ src, alt }) {
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     <div
//       className="relative inline-block cursor-pointer"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <img src={src} alt={alt} className="w-full rounded-xl" />

//       {isHovered && (
//         <div className="absolute top-0 left-0 right-0 z-10 flex flex-col gap-3 p-5 animate-fadeIn">
//           <div className="bg-white rounded-lg shadow-lg px-4 py-2 text-base transform -translate-y-5 opacity-0 animate-popUp delay-75">
//             <img src="/assets/Customize Folder Final/3.svg" alt="" />
//           </div>
//           <div className="bg-white rounded-lg shadow-lg px-4 py-2 text-base transform -translate-y-5 opacity-0 animate-popUp delay-150">
//             <img src="/assets/Customize Folder Final/4.svg" alt="" />
//           </div>
//           <div className="bg-white rounded-lg shadow-lg px-4 py-2 text-base transform -translate-y-5 opacity-0 animate-popUp delay-200">
//             <img src="/assets/Customize Folder Final/5.svg" alt="" />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ImageWithPopups;


// import React, { useState } from 'react';

// const ImageHover = () => {
//   const [isPopupVisible, setIsPopupVisible] = useState(false);

//   return (
//     <div className="relative inline-block"
//          onMouseEnter={() => setIsPopupVisible(true)}
//          onMouseLeave={() => setIsPopupVisible(false)}>
//       <img src="your-image-url.jpg" alt="Fitness Journey" className="w-96 h-auto block" />
//       {isPopupVisible && (
//         <div className="absolute top-2 left-2 bg-white/90 p-2 rounded-lg shadow-md flex gap-2">
//           <div className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:scale-110 transition-transform">
//             <img src="color-palette.svg" alt="Color Palette" className="w-12 h-12 object-cover" />
//           </div>
//           <div className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:scale-110 transition-transform">
//             <img src="block-style.svg" alt="Block Style" className="w-12 h-12 object-cover" />
//           </div>
//           <div className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:scale-110 transition-transform">
//             <img src="layout.svg" alt="Layout" className="w-12 h-12 object-cover" />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ImageHover;




import React, { useState } from 'react';

const ImageHover = () => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  return (
    <div className="relative inline-block"
         onMouseEnter={() => setIsPopupVisible(true)}
         onMouseLeave={() => setIsPopupVisible(false)}>
      <img src="/your-image-url.jpg" alt="Fitness Journey" className="w-96 h-auto block" />
      {isPopupVisible && (
        <div className="absolute top-2 left-2 bg-white/90 p-2 rounded-lg shadow-md flex gap-2">
          <div className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:scale-110 transition-transform">
            <img src="/assets/Customize Folder Final/2.svg" alt="Color Palette" className="w-12 h-12 object-cover" />
          </div>
          <div className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:scale-110 transition-transform">
            <img src="/assets/Customize Folder Final/3.svg" alt="Block Style" className="w-12 h-12 object-cover" />
          </div>
          <div className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:scale-110 transition-transform">
            <img src="/assets/Customize Folder Final/4.svg" alt="Layout" className="w-12 h-12 object-cover" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageHover;