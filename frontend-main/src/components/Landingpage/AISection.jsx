// import React from 'react';

// const AISection = () => {
//   return (
//     <section className="py-20 bg-black text-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         {/* Rotating & Enlarging Image on Hover */}
//         <div className="flex items-center justify-center mb-10">
//           <div className="w-40 h-40 transition-transform duration-700 hover:rotate-90 hover:scale-125">
//             <img
//               src="src/assets/AISection/gemini.png"
//               alt="AI Symbol"
//               className="w-full h-full object-contain"
//             />
//           </div>
//         </div>

//         {/* Text */}
//         <div className="text-center mb-12">
//           <h3 className="text-3xl sm:text-4xl font-bold mb-5">Powered by AI</h3>
//           <p className="text-base sm:text-lg text-white mx-auto leading-relaxed text-center">
//   The most powerful creator tools in the game are now integrated with AI features. <br />
//   Get custom insights to activate your audience.
// </p>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default AISection;





import React from 'react';

const AISection = () => {
  return (
    <section className="py-12 sm:py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive Image - smaller on mobile, no hover effects on touch devices */}
        <div className="flex items-center justify-center mb-8 sm:mb-10">
          <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 transition-transform duration-700 hover:rotate-90 hover:scale-125 sm:hover:rotate-90 sm:hover:scale-125">
            <img
              src="/assets/AISection/gemini.png"
              alt="AI Symbol"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Responsive Text */}
        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-5 px-2">
            Powered by AI
          </h3>
          <p className="text-sm sm:text-base lg:text-lg text-white mx-auto leading-relaxed text-center px-4 sm:px-6 max-w-2xl">
            The most powerful creator tools in the game are now integrated with AI features.{' '}
            <span className="block sm:inline">Get custom insights to activate your audience.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AISection;