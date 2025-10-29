import React from 'react';
import LinkIcon from '/assets/Link.svg'; // Adjust path as needed
import ImageAnimationB from './ImageAnimationB.jsx';
// import './ImageAnimationC.css'
export default function SpaceStyleStoryPage() {
  return (
<div className="h-auto bg-purple-50 mt-[50px] mb-[0px] max-sm:mt-[80px] font-Causten">
      {/* Hero Section */}
      
      {/* Feature Sections */}
      
       <div className="px-8  max-w-7xl 3xl:max-w-none 3xl:px-14 mx-auto space-y-24 max-sm:mb-[-50px] max-sm:pt-[40px] font-Causten ">
        {/* Feature 1 - Content Left, Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center font-Causten">
          <div className="order-1">
           <div className="w-[56px] h-[56px] bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0 ">
                {/* <span className="text-white font-bold text-sm">2</span> */}
                  <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
              </div>
            <div className="flex items-start space-x-4">
              
              <div>
                <h3 className="text-[2.25rem] font-bold text-[rgb(0,0,0)] mb-4 mt-[23px]   font-Causten ">
                  Connect Cards
                </h3>
                <p className="text-gray-600 text-[1.25rem]  leading-relaxed font-Causten ">
                  Put all your contact options in one place, including Call, WhatsApp, Email, and Map Directions, making it effortless for people to reach you with just a tap.

                </p>
              </div>
            </div>
          </div>
          <div className="order-2">
            <div className=" rounded-2xl  flex items-center justify-center">
              <div className="text-gray-400 text-lg   rounded-[12px] ">
                <img src="/assets/Business/_connect card.svg  " className=' max-h-[360px] w-full 3xl:max-h-[450px] 3xl:w-[770px]' alt="" />
              </div>
            </div>
          </div>
        </div>
        {/* Feature 2 - Image Left, Content Right */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] mt-[-200px] items-center ">
          <div className="order-2 lg:order-1 max-h-[360px] max-w-[616px]">
            <img src="/assets/Business/showcase your product and services.svg" className='max-w-full ' alt="" />
          </div>
          
          <div className="order-1 lg:order-2 ">
            <div className="w-[56px] h-[56px] max-sm:  flex items-center justify-center flex-shrink-0 bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600">
                <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
              </div>
            <div className="flex items-start space-x-4">
              
              <div>
                <h3 className="text-2xl font-bold text-[#000000] mt-[23px] mb-4">
                  Showcase Your Products & Services
                </h3>
                <p className="text-gray-600 lg:text-[20px]  leading-relaxed font-Causten">
                   Link to product catalogs, booking pages, lead forms, or special offers—all from one branded page.
                </p>
              </div>
            </div>
          </div>
        </div> */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
          <div className="order-2 lg:order-1">
            <div className=" rounded-2xl  flex items-center justify-center">
              <div className="text-gray-400 text-lg  rounded-[12px] ">
                <img src="/assets/Business/showcase your product and services.svg" className='max-h-[360px]  max-w-full 3xl:max-h-[450px] 3xl:max-w-[770px]' alt="" />
              </div>
              
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="w-[56px] h-[56px] bg-hero-purple-radial
 hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0">
                {/* <span className="text-white font-bold text-sm">3</span> */}
                <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
              </div>
            <div className="flex items-start space-x-4">
              
              <div>
                <h3 className=" font-bold text-[#000000] mb-4 mt-[23px] font-Causten text-[2.25rem]">
                  Showcase Your Products & Services
                </h3>
                <p className="text-gray-600 text-[1.25rem]  leading-relaxed font-Causten ">
                  Display your product catalogs, booking links, lead forms, and exclusive offers in one sleek, branded page that drives action.

                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3 - Content Left, Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
          <div className="order-1">
           <div className="w-[56px] h-[56px] bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0">
                {/* <span className="text-white font-bold text-sm">2</span> */}
                  <img src={LinkIcon} alt="Link Icon" className="w-6 h-6 " />
              </div>
            <div className="flex items-start space-x-4">
              
              <div>
                <h3 className="text-[2.25rem] font-bold text-[#000000] mb-4 mt-[23px]  font-Causten ">
                  AI-Generated Business Templates
                </h3>
                
                <p className="text-gray-600   leading-relaxed font-Causten text-[1.25rem]">
                   Use our intelligent AI to create industry-specific layouts in seconds.
                </p>
              </div>
            </div>
          </div>
          <div className="order-2">
            <div className=" rounded-2xl  flex items-center justify-center">
              <div className="text-gray-400 text-lg  h-auto w-[616px] rounded-[16px]">
                {/* <img src="/assets/Creator/ai creator-01.svg n-01.svg" className='rounded-[18px] w-[400px] h-[400px]' alt="" /> */}
                <ImageAnimationB/>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 4 - Image Left, Content Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
          <div className="order-2 lg:order-1">
            <div className=" rounded-2xl  flex items-center justify-center">
              <div className="text-gray-400 text-lg  rounded-[16px] ">
                <img src="/assets/New/color combination.svg" className='max-h-[360px]  max-w-full 3xl:max-h-[450px] 3xl:max-w-[770px] rounded-[16px]' alt="" />
              </div>
              
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="w-[56px] h-[56px] bg-hero-purple-radial
 hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0">
                {/* <span className="text-white font-bold text-sm">3</span> */}
                <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
              </div>
            <div className="flex items-start space-x-4">
              
              <div>
                <h3 className="text-[2.25rem] font-bold text-[#000000] mb-4 mt-[23px] ">
                  Real-Time Analytics
                </h3>
                <p className="text-gray-600 text-[1.25rem]  leading-relaxed font-Causten ">
                  
Measure clicks, track leads, and understand your audience behaviour with actionable insights. 

                </p>
              </div>
            </div>
          </div>
        </div>
         {/* Feature 5 - Content Left, Image Right */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
          <div className="order-1">
           <div className="w-[56px] h-[56px] bg-hero-purple-radial  text-transparent hover:from-pink-500 hover:to-purple-600 rounded flex items-center justify-center flex-shrink-0">
                
                  <img src={LinkIcon} alt="Link Icon" className="w-6 h-6" />
              </div>
            <div className="flex items-start space-x-4">
                
              <div>
                <h3 className="text-[2.25rem] font-bold text-[#000000] mb-4 mt-[23px]   font-Causten ">
                  Instant Customer Engagement
                </h3>
                <p className="text-gray-600   leading-relaxed font-Causten text-[1.25rem]">
                  Enable quick contact via WhatsApp, email, or direct call links.
                </p>
              </div>
            </div>
          </div>
          <div className="order-2">
            <div className=" rounded-2xl  flex items-center justify-center pb-[40px] ">
              <img src="/assets/Business/Instant customer engagement.svg" className='max-h-[360px] max-w-full 3xl:max-h-[450px] 3xl:max-w-[770px] rounded-[16px]' alt="" />
            </div>
          </div>
        </div>
        
      </div>
     </div>
  );
}


