import React from 'react';

const SocialAddressHero = () => {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center p-20">
      {/* Hero Text Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">How to Create your First social Address ?</h1>
        <p className="text-lg mb-6">Follow the steps to get your first Social Address</p>
        
        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
        <button className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-md hover:opacity-90 transition-opacity">
          Start Learning
        </button>
        </div>
      </div>
      
      {/* Feature Image Section - Now with maximum width and height */}
      <div className="w-full px-5 mt-1"> {/* Minimal side margins */}
        <div className="w-full overflow-hidden">
          {/* Maximized height for much larger image display */}
          <div className="w-full flex items-center justify-center">
            <img 
              src="/assets/SocialAddressHero/Man.svg"
              alt="Social Address Features"
              className="w-full"
              style={{ maxHeight: "85vh" }} /* Using larger vh value for bigger height */
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialAddressHero;