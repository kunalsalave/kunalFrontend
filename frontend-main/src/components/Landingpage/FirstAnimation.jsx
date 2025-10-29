// import React, { useState } from 'react';

// const ImageHoverPopup = () => {
//   const [showPopups, setShowPopups] = useState(false);

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
//       <div className="relative">
//         {/* Base Image - Phone with fitness profile */}
//         <div 
//           className="relative cursor-pointer"
//           onMouseEnter={() => setShowPopups(true)}
//           onMouseLeave={() => setShowPopups(false)}
//         >
//           {/* Main Phone Image Container */}
//           <div className="bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-3xl p-6 w-80 shadow-2xl">
//             {/* Status Bar */}
//             <div className="flex justify-between items-center mb-4 text-white text-sm">
//               <div className="flex items-center space-x-2">
//                 <div className="w-4 h-4 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
//                   <span className="text-xs">🔍</span>
//                 </div>
//                 <span>Subscribe</span>
//               </div>
//               <div className="flex space-x-1">
//                 <div className="w-6 h-1 bg-black rounded-full"></div>
//                 <div className="w-1 h-1 bg-black rounded-full"></div>
//               </div>
//               <div className="w-6 h-6 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
//                 <span className="text-xs">✕</span>
//               </div>
//             </div>

//             {/* Profile Section */}
//             <div className="text-center mb-6">
//               <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-3 overflow-hidden">
//                 <div className="w-full h-full bg-gray-400 flex items-center justify-center text-2xl">
//                   👤
//                 </div>
//               </div>
//               <h2 className="text-white font-semibold text-lg">Anushka Rathod</h2>
//               <p className="text-white text-opacity-80 text-sm mb-4">Real, raw, and lifting loud</p>
              
//               {/* Social Icons */}
//               <div className="flex justify-center space-x-4 mb-4">
//                 <span className="text-white">in</span>
//                 <span className="text-white">f</span>
//                 <span className="text-white">@</span>
//                 <span className="text-white">tt</span>
//                 <span className="text-white">📧</span>
//                 <span className="text-white">🔗</span>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex justify-center space-x-2 mb-6">
//                 <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-full text-sm">
//                   Likes
//                 </button>
//                 <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-full text-sm">
//                   Shop
//                 </button>
//                 <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-full text-sm">
//                   Fix
//                 </button>
//               </div>
//             </div>

//             {/* Fitness Journey */}
//             <div className="bg-white bg-opacity-90 rounded-lg p-3 mb-4">
//               <span className="text-gray-800 font-medium">Fitness Journey 💪</span>
//             </div>

//             {/* Main Image */}
//             <div className="bg-black rounded-lg overflow-hidden">
//               <div className="h-48 bg-black flex items-center justify-center">
//                 <div className="text-white text-6xl">🏋️‍♀️</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Popup Elements - Using actual images */}
//         {showPopups && (
//           <>
//             {/* Color Palette Popup - Top Left */}
//             <div className="absolute -top-16 -left-4 z-20 animate-fade-in">
//               <img 
//                 src="/path/to/color-palette-image.png" 
//                 alt="Color Palette"
//                 className="rounded-lg shadow-lg border border-gray-200 cursor-pointer hover:scale-105 transition-transform"
//                 style={{ width: 'auto', height: 'auto' }}
//               />
//             </div>

//             {/* Block Style Popup - Top Right, below Color Palette level */}
//             <div className="absolute -top-4 -right-4 z-20 animate-fade-in">
//               <img 
//                 src="/path/to/block-style-image.png" 
//                 alt="Block Style"
//                 className="rounded-lg shadow-lg border border-gray-200 cursor-pointer hover:scale-105 transition-transform"
//                 style={{ width: 'auto', height: 'auto' }}
//               />
//             </div>

//             {/* Layout Popup - Lower Center of screen */}
//             <div className="absolute top-80 left-1/2 transform -translate-x-1/2 z-20 animate-fade-in">
//               <img 
//                 src="/path/to/layout-image.png" 
//                 alt="Layout"
//                 className="rounded-lg shadow-lg border border-gray-200 cursor-pointer hover:scale-105 transition-transform"
//                 style={{ width: 'auto', height: 'auto' }}
//               />
//             </div>
//           </>
//         )}
//       </div>

//       <style jsx>{`
//         .animate-fade-in {
//           animation: fadeIn 0.3s ease-in-out;
//         }
        
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(-10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ImageHoverPopup;



import React, { useState } from 'react';

const ImageHoverPopup = () => {
  const [showPopups, setShowPopups] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
      <div className="relative">
        {/* Base Image - Phone with fitness profile */}
        <div 
          className="relative cursor-pointer"
          onMouseEnter={() => setShowPopups(true)}
          onMouseLeave={() => setShowPopups(false)}
        >
          {/* Main Phone Image Container */}
          <div className="bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-3xl p-6 w-80 shadow-2xl">
            {/* Status Bar */}
            <div className="flex justify-between items-center mb-4 text-white text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                  <span className="text-xs">🔍</span>
                </div>
                <span>Subscribe</span>
              </div>
              <div className="flex space-x-1">
                <div className="w-6 h-1 bg-black rounded-full"></div>
                <div className="w-1 h-1 bg-black rounded-full"></div>
              </div>
              <div className="w-6 h-6 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                <span className="text-xs">✕</span>
              </div>
            </div>

            {/* Profile Section */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-3 overflow-hidden">
                <div className="w-full h-full bg-gray-400 flex items-center justify-center text-2xl">
                  👤
                </div>
              </div>
              <h2 className="text-white font-semibold text-lg">Anushka Rathod</h2>
              <p className="text-white text-opacity-80 text-sm mb-4">Real, raw, and lifting loud</p>
              
              {/* Social Icons */}
              <div className="flex justify-center space-x-4 mb-4">
                <span className="text-white">in</span>
                <span className="text-white">f</span>
                <span className="text-white">@</span>
                <span className="text-white">tt</span>
                <span className="text-white">📧</span>
                <span className="text-white">🔗</span>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-2 mb-6">
                <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-full text-sm">
                  Likes
                </button>
                <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-full text-sm">
                  Shop
                </button>
                <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-full text-sm">
                  Fix
                </button>
              </div>
            </div>

            {/* Fitness Journey */}
            <div className="bg-white bg-opacity-90 rounded-lg p-3 mb-4">
              <span className="text-gray-800 font-medium">Fitness Journey 💪</span>
            </div>

            {/* Main Image */}
            <div className="bg-black rounded-lg overflow-hidden">
              <div className="h-48 bg-black flex items-center justify-center">
                <div className="text-white text-6xl">🏋️‍♀️</div>
              </div>
            </div>
          </div>
        </div>

        {/* Popup Elements - Corrected positioning */}
        {showPopups && (
          <>
            {/* Color Palette Popup - Top Left */}
            <div className="absolute -top-16 -left-4 bg-white rounded-lg shadow-lg border border-gray-200 p-3 z-20 animate-fade-in">
              <div className="text-xs text-gray-500 mb-2 font-medium">Color Palette</div>
              <div className="flex space-x-2">
                <div className="w-6 h-6 rounded-full bg-purple-400 cursor-pointer hover:scale-110 transition-transform"></div>
                <div className="w-6 h-6 rounded-full bg-blue-400 cursor-pointer hover:scale-110 transition-transform"></div>
                <div className="w-6 h-6 rounded-full bg-indigo-300 cursor-pointer hover:scale-110 transition-transform"></div>
                <div className="w-6 h-6 rounded-full bg-gray-300 cursor-pointer hover:scale-110 transition-transform"></div>
              </div>
            </div>

            {/* Block Style Popup - Top Right, below Color Palette level */}
            <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg border border-gray-200 p-3 z-20 animate-fade-in">
              <div className="text-xs text-gray-500 mb-2 font-medium">Block Style</div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-gray-700 text-white text-xs rounded cursor-pointer hover:bg-gray-600 transition-colors">
                  Square
                </button>
                <button className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded cursor-pointer hover:bg-gray-300 transition-colors">
                  Rounded
                </button>
              </div>
            </div>

            {/* Layout Popup - Lower Center of screen */}
            <div className="absolute top-80 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg border border-gray-200 p-3 z-20 animate-fade-in">
              <div className="text-xs text-gray-500 mb-2 font-medium">Layout</div>
              <div className="flex space-x-2">
                {/* Layout Image 1 - Purple/Red gradient */}
                <div className="w-16 h-12 bg-gradient-to-r from-purple-500 to-red-500 rounded cursor-pointer hover:scale-105 transition-transform flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full opacity-80"></div>
                </div>
                
                {/* Layout Image 2 - Blue/Gray gradient */}
                <div className="w-16 h-12 bg-gradient-to-r from-blue-400 to-gray-500 rounded cursor-pointer hover:scale-105 transition-transform flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full opacity-80"></div>
                </div>
                
                {/* Layout Image 3 - Orange/Pink gradient */}
                <div className="w-16 h-12 bg-gradient-to-r from-orange-400 to-pink-400 rounded cursor-pointer hover:scale-105 transition-transform flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full opacity-80"></div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.3s ease-in-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ImageHoverPopup;