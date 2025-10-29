import React from 'react';

const BusinessSolutionsCard = () => {
  const businessTypes = [
    "Tution & Coaching Centers",
    "Street Food & Local Food Brands",
    "Freelancers & Service Providers",
    "Retail Shops & Boutiques",
    "Fitness Trainers & Gyms",
    "Event Planners & Vendors"
  ];

  return (
    <div className="w-full  mx-auto my-[-40px]  bg-white min-h-[389px] ">
      <div className="flex items-center justify-center h-full  px-4 sm:px-8 lg:px-16 py-12 lg:py-20">
        <div className="w-full  flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-[5.5vw]">
          {/* Left Content */}


          {/* <div className="  xl:text-left w-[42.7%] ">
            <h1 className="text-black mb-4 lg:mb-6 text-3xl sm:text-4xl lg:text-5xl xl:text-[56px] font-semibold font-Causten leading-[120%] 3xl:text-7xl"
                
            >
              Solutions Tailored for{' '}
              <span className="block bg-hero-purple-radial bg-clip-text text-transparent">Your Business</span>
            </h1>
            <p className="text-gray-600 w-[616px] 3xl:w-[816px] text-base sm:text-lg lg:text-xl leading-[120%] mb-6 xl:mb-0 font-Causten 3xl:text-3xl"
               
            >
              Every feature you need to personalize, analyze, and grow your Social Address—powered by intelligent AI and designed for creators, brands, and businesses.
            </p>
          </div> */}
<div className="text-left w-full xl:w-[42.7%]">
  <h1 className="text-black mb-4 lg:mb-6 text-[3.5rem] font-semibold font-Causten leading-[120%] ">
    Solutions Tailored for{" "}
    <span className="block bg-hero-purple-radial bg-clip-text text-transparent">
      Your Business
    </span>
  </h1>
  <p className="text-gray-600 w-full sm:w-[616px] 3xl:w-[816px] text-base sm:text-lg lg:text-xl leading-[120%] mb-6 xl:mb-0 font-Causten 3xl:text-3xl">
    Every feature you need to personalize, analyze, and grow your Social
    Address—powered by intelligent AI and designed for creators, brands,
    and businesses.
  </p>
</div>

          
          

          {/* <div className="w-full xl:w-[616px] xl:h-[229px] flex justify-center xl:justify-start"> */}
          <div className="w-full 3xl:w-[816px]  xl:h-[229px] flex justify-center xl:justify-start">
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 gap-x-6 xl:gap-x-[23px] w-full max-w-lg lg:max-w-none font-Causten ">
    {businessTypes.map((type, index) => (
      <div key={index} className="flex items-center gap-3 text-left font-Causten ">

     
        <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 font-Causten ">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M10 3L4.5 8.5L2 6"
              stroke="#ec4899"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="text-gray-700 text-sm xl:text-[20px] 3xl:text-[1.5rem] lg:text-base leading-6 whitespace-nowrap font-Causten  "
              
        >
          {type}
        </span>
      </div>
    ))}
  </div>
</div>

        </div>
      </div>
    </div>
  );
};

export default BusinessSolutionsCard;