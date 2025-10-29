import React from 'react'
import NavBar from '../components/NavBar'
// import HeroSection from '../components/HeroSection'
import FeaturesSectionNB from '../components/Landingpage/FeaturesSectionNB';
import BusinessSolutionsCard from '../components/Landingpage/BusinessSolutionCard';
import FAQB from '../components/Landingpage/FAQB';
import Footer from '../components/Landingpage/Footer';
import { useNavigate } from "react-router-dom";
// import TrustedBrands from '../components/Landingpage/TrustedBrands';


export default function ForBusiness() {
 const navigate = useNavigate();
  return (
    <div className='font-Causten mt-[65px]'>
      <NavBar/>
     


  <div
      className="font-Causten w-full flex items-center justify-center relative overflow-hidden bg-hero-purple-radial "
      style={{
        height: '728px',
      }}
    >
      {/* Floating Profile Images - Hidden on screens 805px and below */}
      <div className="absolute inset-0 pointer-events-none " >
        {/* Top Left */}
        <img
          src="/assets/AISection/AnimationDP.jpg"
          alt="Profile"
          className="absolute w-12 h-12 rounded-full object-cover border-2 border-white/20"
          style={{ top: '40px', left: '40px' }}
        />


        {/* Mid Top Left */}
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-16 h-16 rounded-full object-cover border-2 border-white/20"
          style={{ top: '80px', left: '130px' }}
        />


        {/* Mid Left */}
        <img
          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-14 h-14 rounded-full object-cover border-2 border-white/20"
          style={{ top: '160px', left: '60px' }}
        />


        {/* Mid Bottom Left */}
        <img
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-20 h-20 rounded-full object-cover border-2 border-white/20"
          style={{ top: '280px', left: '100px' }}
        />


        {/* Bottom Left */}
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-12 h-12 rounded-full object-cover border-2 border-white/20 max-sm:hidden"
          style={{ bottom: '40px', left: '30px' }}
        />


        {/* Top Right */}
        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-14 h-14 rounded-full object-cover border-2 border-white/20"
          style={{ top: '20px', right: '40px' }}
        />


        {/* Top Center Right */}
        <img
          src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-10 h-10 rounded-full object-cover border-2 border-white/20 max-sm:hidden"
          style={{ top: '70px', right: '180px' }}
        />


        {/* Upper Right Middle */}
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-12 h-12 rounded-full object-cover border-2 border-white/20 max-sm:hidden"
          style={{ top: '120px', right: '100px' }}
        />


        {/* Middle Right */}
        <img
          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-16 h-16 rounded-full object-cover border-2 border-white/20"
          style={{ top: '180px', right: '40px' }}
        />


        {/* Bottom Right */}
        <img
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute rounded-full object-cover border-2 border-white/20"
          style={{ top: '280px', right: '100px', width: '72px', height: '72px' }}
        />


        {/* Bottom Rightmost */}
        <img
          src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&crop=face"
          alt="Profile"
          className="absolute w-16 h-16 rounded-full object-cover border-2 border-white/20 max-sm:hidden"
          style={{ bottom: '80px', right: '60px' }}
        />
      </div>


      {/* Main Content */}
      <div
        className="flex flex-col items-center justify-center text-center mx-auto z-10 px-0 font-Causten w-[63.16vw]  max-sm:w-auto max-sm:px-[0px]"
        style={{ gap: '24px' }}

      >
        <h1 className="text-white max-sm:text-3xl md:text-[48px] xl:text-[54px] font-bold  font-Causten leading-tight text-center 2xl:text-7xl">
         
          Your Digital Business Card
          <br/>
          - Supercharged.
        </h1>
   

        <p className="text-white text-lg md:text-xl xl:text-[20px] opacity-95 leading-relaxed font-medium font-Causten  px-[18px] 2xl:w-[54vw] 3xl:w-[48.16vw] xl:w-[40vw] 2xl:text-3xl">
          From small businesses to global brands, SocialAddress delivers a mobile-friendly, conversion-focused online presence.

        </p>
        {/* <button
          className="bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
          style={{ marginTop: '12px' }}
        >
          Try Now
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button> */}
        {/* <button className="bg-black text-white px-[10px] py-4 rounded-[12px] hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 text-lg font-medium group max-sm:px-[7px] max-sm:py-[7px] max-sm:text-[15px] font-Causten" onClick={() => navigate("/signup")}>
            Try Now
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              className="group-hover:translate-x-1 transition-transform duration-300"
            >
              <path
                d="M6 3L11 8L6 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button> */}
          {/* width: 135;
height: 48;
gap: 16px;
angle: 0 deg;
opacity: 1; */}
{/* width: 135;
height: 48;
padding-top: 12px;
padding-right: 24px;
padding-bottom: 12px;
padding-left: 24px;
gap: 8px;
angle: 0 deg;
opacity: 1;
border-radius: 12px; */}

          <button onClick={() => navigate("/signup")} className= 'flex justify-between items-center  bg-black text-white  w-[135px] h-[48px]  3xl:w-[180px] 3xl:h-[68px] text-[16px] 3xl:text-[24px] font-[400] py-[12px] max-sm:py-[5px] px-[24px] max-sm:px-[15px] max-sm:w-[100px] max-sm:h-[30px] max-sm:text-[12px] rounded-[12px] onClick={() => navigate("/signup")}'>
                     Try Now
                     <svg  viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className=' 3xl:h-[24px] 3xl:w-[24px] w-[20px] h-[20px]'>
<path d="M4.66699 10H16.3337M16.3337 10L11.3337 5M16.3337 10L11.3337 15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


          </button>
      </div>
    </div>
   
    {/* -------------------------------------------------------------------------------------------------------------------------------*/}
      <BusinessSolutionsCard/>
      <FeaturesSectionNB/>
      <FAQB/>
      {/* <TrustedBrands/> */}
      <Footer/>
      {/* <TrustedBrands/> */}
    </div>
  )
}




