import { Link } from 'react-router-dom';
// import HeroSection from '../components/Landingpage/HeroSection';
import { useNavigate } from "react-router-dom";
import PostHeroSection from '../components/Landingpage/PostHeroSection';
import FeaturesSectionN from '../components/Landingpage/FeaturesSectionN';
import TemplatesSection from '../components/Landingpage/TemplatesSection';
import BlogSection from '../components/Landingpage/BlogSection';
import BlogSectionNew from '../components/Landingpage/BlogSectionNew';
import TestimonialSection from '../components/Landingpage/TestimonialSection';
import FAQ from '../components/Landingpage/FAQ';
import CallToAction from '../components/Landingpage/CallToAction';
import Footer from '../components/Landingpage/Footer';
import SocialAddressHero from '../components/Landingpage/SocialAddressHero';
import AISection from '../components/Landingpage/AISection';
import NavBar from '../components/NavBar.jsx';
// import NavBar from '../components/NavBar';
import AnalyticsDashboard from '../components/Landingpage/AnalyticsDashboard';
import AnalyticsDashboarL from '../components/Landingpage/AnalyticsDashboardL';
import BeforeBlogs from '../components/Landingpage/BeforeBlogs';
// import FlowDiagram from './FlowDiagram';
import FlowDiagram from './FlowDiagramExperiment.jsx';
import FlowDiagramL from './FlowDiagramL.jsx';
import New from "./New.jsx"
import FlowDiagramMobile from './FlowDiagramMobile.jsx';
import CustomAnimation from './CustomAnimation.jsx'
import AskSamInterface from './AskSamInterface.jsx';
import AnimatedBackground from '../components/SignupLogin/AnimationBackground.jsx';
// import Random from "./Random.jsx"

import Experiment from "../components/Landingpage/Experiment copy.jsx"
import ImageAnimationC from '../components/Landingpage/ImageAnimationC.jsx';
import CarouselAnimation from '../components/Landingpage/CarouselAnimation.jsx'
import PulsatingLogo from "../components/Landingpage/PulsatingLogo.jsx"
import SamAIanimation from './SamAIanimation.jsx';

const Home = () => {
  const navigate = useNavigate();
  return (

    <div className="">

      <NavBar />
        
       {/* <div className=" w-[47.15vw] h-[73.37vh] flex justify-center items-center "> */}
            
            {/* <h1>FlowDiagramAda</h1> */}
            
          {/* </div> */}
      {/* --------------------------------------------------------------------------------------------------------------------------------------
      {/* Main Content with padding to account for fixed navbar */}
      <div className="pt-0 font-Causten lg:hidden">

        <div className="min-h-screen flex items-center justify-center px-[64px] pt-20 bg-hero-purple-radial pb-[100px]  max-sm:px-[30px] font-Causten ">
          <div className=" flex flex-col 2xl:flex-row justify-center items-center w-full">
            
             
            <div className="flex flex-col gap-[18px] text-left ">

              <div className='flex justify-center items-center w-[260px] h-[80px] max-sm:h-[40px] max-sm:w-[170px] bg-black rounded-lg p-[2px] max-sm:mx-auto max-sm:mt-[23px] max-sm:rounded-[10px]'>
                <h1
                  className="bg-hero-purple-radial max-sm:text-[28px] bg-clip-text text-transparent hover:from-pink-500 hover:to-purple-600 font-Causten  leading-tight max-sm:text-center mb-[15px]  "

                >
                  Meet Sam
                </h1>

              </div>


              <h3
                className="text-white text-[48px]  max-sm:text-center  font-Causten  max-sm:text-[30px]  sm:ml-[5px] max-sm:mt-[-19px]   "
                style={{
                  
                  lineHeight: '120%',
                }}
              >
                Your AI-Powered Social Presence Agent
              </h3>



              
              <p
                className="text-white/90 font-normal text-[1.25rem] max-sm:text-center font-Causten   sm:ml-[5px]"
                style={{
                  // fontSize: '20px',
                  lineHeight: '120%',
                }}
              >
                From layout tweaks to content suggestions, Sam makes your SocialAddress page smarter, faster, and more effective.
              </p>



              
              <div className="flex gap-4  max-xl:justify-center  sm:ml-[5px] max-sm:mt-[18px]">
                <button
                  onClick={() => navigate("/signup")}
                  className="bg-black text-white px-4 py-3 rounded-lg font-Causten font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 whitespace-nowrap w-[120px], h-[48px] max-sm:w-[80px]"

                >
                  <span className="text-[16px] max-sm:text-[12px] font-Causten">Try Now</span>
                  <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.16667 10.6397H15.8333M15.8333 10.6397L10.8333 5.63971M15.8333 10.6397L10.8333 15.6397" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>

                </button>

                <button
                  onClick={() => navigate("/pricing")}
                  className="bg-transparent border border-black text-white px-[10px] py-[4px]  rounded-lg font-Causten font-medium hover:bg-white/10 transition-colors flex items-center justify-center whitespace-nowrap w-[119px] h-[48px] max-sm:w-[80px]"

                >
                  <span className="text-[16px] max-sm:text-[12px] font-Causten">Learn More</span>
                </button>
              </div>
            </div>

           

            {/* <div className="flex items-center justify-center mt-[80px] ml-[40px] max-xl:ml-[-160px] */}
            <div className="flex items-center justify-center mt-[120px]  ml-[40px] max-2xl:ml-[-160px] 
            
  max-sm:hidden max-sm:scale-50 
  max-md:scale-75 
  max-lg:scale-80
  max-xl:scale-100
  max-2xl:scale-110
  min-[2560px]:scale-125">
  <New/>
  
</div>
            <div className='sm:hidden mt-[140px] relative pointer-events-none'>
              <FlowDiagramMobile />
            </div>
            



          </div>


        </div>
      </div>
      {/* <CustomAnimation src="/assets/Customize Folder Final/2.svg"/> */}

      {/* --------------------------------------------------------------------------------------------------------------------------------------       */}

      {/* <h1 className='max-2xl:hidden'>Adarsh  Nema the great</h1> */}

      <div className='py-[10.31vw] px-[4.44vw] w-full h-auto bg-hero-purple-radial max-lg:hidden'>
              {/* <h1>Adarsh</h1> */}

              {/* <div className=' flex  justify-center items-center w-[260px] h-[80px] xl:top-[150px] xl:left-[100px]   max-sm:h-[40px] max-sm:w-[170px] bg-black rounded-lg p-[8px] max-sm:mx-auto max-sm:mt-[23px] max-sm:rounded-[10px] absolute top-[500px] left-[300px] 3xl:left-[350px]  3xl:top-[300px] max-3xl:hidden '>
                <h1
                  className="bg-hero-purple-radial max-sm:text-[28px] bg-clip-text text-transparent hover:from-pink-500 hover:to-purple-600 font-Causten  leading-tight max-sm:text-center mb-[15px] "

                >
                  Meet Sam
                </h1>

                

              </div> */}


              
        <div className="flex gap-[1.66vw] items-center">
          {/* Left side */}


         
          <div className='w-[42.2vw]  flex justify-center items-center'>
            
            <div className='flex flex-col gap-[1.6vh]'>
              <div className=' flex  justify-center items-center w-[260px] h-[80px]    max-sm:h-[40px] max-sm:w-[170px] bg-black rounded-lg p-[8px] max-sm:mx-auto max-sm:mt-[23px] max-sm:rounded-[10px] absolute top-[23%] 2xl:top-[25%] 3xl:top-[30%] 3xl:left-[13.5%]  '>
                <h1
                  className="bg-hero-purple-radial max-sm:text-[28px] bg-clip-text text-transparent hover:from-pink-500 hover:to-purple-600 font-Causten  leading-tight max-sm:text-center mb-[15px] "

                >
                  Meet Sam
                </h1>

                

              </div>
              <h1 className='text-[3.5em] text-white font-Causten font-[600]'>
                Your AI powered Social 
                <span className='block'>Presence Agent</span>
                </h1>
              <p className='font-Causten w-[28.2vw] lg:w-[608px] text-[1.25rem] font-[400] text-white'>From layout tweaks to content suggestions, Sam makes your Social Address page smarter, faster, and more effective.</p>
              <div className='flex gap-[16px]'>
                <button onClick={() => navigate("/signup")} className='flex justify-between items-center  bg-black text-white  w-[135px] h-[48px]  3xl:w-[180px] 3xl:h-[68px] text-[16px] 3xl:text-[24px] font-[400] py-[12px] max-sm:py-[5px] px-[24px] max-sm:px-[15px] max-sm:w-[100px] max-sm:h-[30px] max-sm:text-[12px] rounded-[12px] onClick={() => navigate("/signup")}'>
                  Try Now
                  <svg viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className=' 3xl:h-[24px] 3xl:w-[24px] w-[20px] h-[20px]'>
                    <path d="M4.66699 10H16.3337M16.3337 10L11.3337 5M16.3337 10L11.3337 15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>


                </button>
                <button onClick={() => navigate("/signup")} className='flex justify-between items-center  bg-transparent border border-black text-white  w-[135px] h-[48px] lg:w-[145px] 3xl:w-[220px] 3xl:h-[68px] text-[16px] 3xl:text-[24px] font-[400] py-[12px] max-sm:py-[5px] px-[24px] max-sm:px-[15px] max-sm:w-[100px] max-sm:h-[30px] max-sm:text-[12px] rounded-[12px] onClick={() => navigate("/signup")}'>
                  Learn More
                  


                </button>
              </div>
            </div>
          </div>
          
          {/* Right side */}
          {/* Visible on 1920*1080 screesn as well */}
          {/* <div className=" w-[47.15vw] h-[73.37vh] flex justify-center items-center relative max-3xl:hidden animation-container">
            <FlowDiagram/>
            
            
          </div> */}
          <div className='aspect-[16/9]  w-[47.15vw] h-[73.37vh] flex justify-center items-center relative   max-sm:hidden  '>
            {/* <FlowDiagramL/>  */}
            <SamAIanimation/>
            
            
            
          </div>

          

                              
        </div>



      </div>

      <PostHeroSection />
      <div className='max-sm:mt-[-200px]'>
        <FeaturesSectionN />
      </div>

      
      <div className='2.5xl:hidden'><AnalyticsDashboard /></div>
      
      <div className='max-2.5xl:hidden'><AnalyticsDashboarL/></div>
      <div className='max-sm:pt-[0px]'>
        <BeforeBlogs />
      </div>
      <BlogSection/>
      {/* <div className='pb-'></div> */}
      <FAQ />
      {/* <CallToAction />  */}
      <Footer />
       {/* <div className=" w-[47.15vw] h-[73.37vh] flex justify-center items-center relative max-3xl:hidden animation-container"> */}
            
            {/* <h1>FlowDiagramAda</h1> */}
            
          {/* </div> */}
    </div>
    

  );
};

export default Home;




