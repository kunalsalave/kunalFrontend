// // src/pages/About.js
// import React, { useEffect } from 'react';
// import AboutHero from '../components/About/AboutHero';
// import AboutVision from '../components/About/AboutVision';
// import AboutTeam from '../components/About/AboutTeam';
// import AboutJoin from '../components/About/AboutJoin';
// import Footer from '../components/Landingpage/Footer';
// import Navbar from '../components/Navbar'; // Import the Navbar component

// const About = () => {
//   // This useEffect hook will scroll to the top when the component mounts
//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth'
//     });
//   }, []);
  
//   return (
//     <div className="min-h-screen bg-white">
//       {/* Import the reusable Navbar component */}
//       <Navbar />
      
//       {/* Main Content with padding to account for fixed navbar */}
//       <div>
//         <AboutHero />
//         <AboutVision />
//         <AboutTeam />
//         <AboutJoin />
//         <Footer />
//       </div>
//     </div>
//   );
// };

// export default About;





// src/pages/About.js
import React, { useEffect } from 'react';
import AboutHero from '../components/About/AboutHero';
import AboutVision from '../components/About/AboutVision';
import AboutTeam from '../components/About/AboutTeam';
import AboutJoin from '../components/About/AboutJoin';
import Footer from '../components/Landingpage/Footer';
import NavBar from '../components/NavBar';
import CarouselAnimation from '../components/Landingpage/CarouselAnimation'

const About = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);
     
  return (
    <div className="min-h-screen  bg-white">
      {/* Import the reusable Navbar component */}
      <NavBar />
             
      {/* Main Content - REMOVED pt-20 padding */}
      <div>
        <CarouselAnimation/>
        <div className='pb-[1px] '><AboutHero /></div>
        <div className='pb-[1px]'><AboutVision /></div>
        {/* <div className='pb-[1px]'><AboutTeam /></div> */}
        <div className='pb-[1px]'><AboutJoin /></div>
        
        
        
        <Footer />
      </div>
    </div>
  );
};

export default About;