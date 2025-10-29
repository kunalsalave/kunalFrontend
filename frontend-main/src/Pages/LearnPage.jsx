import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// import Footer from '../components/Landingpage/Footer';
import { motion } from 'framer-motion';
import NavBar from '../components/NavBar';

const LearnPage = () => {
  // State for animation triggers
  const [isHovered, setIsHovered] = useState(null);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  // Add scroll reveal animation effect
  useEffect(() => {
    const scrollElements = document.querySelectorAll('.scroll-reveal');
    
    const elementInView = (el, scrollOffset = 100) => {
      const elementTop = el.getBoundingClientRect().top;
      return elementTop <= window.innerHeight - scrollOffset;
    };
    
    const displayScrollElement = element => {
      element.classList.add('scrolled');
    };
    
    const hideScrollElement = element => {
      element.classList.remove('scrolled');
    };
    
    const handleScrollAnimation = () => {
      scrollElements.forEach(el => {
        if (elementInView(el, 100)) {
          displayScrollElement(el);
        } else {
          hideScrollElement(el);
        }
      });
    };
    
    window.addEventListener('scroll', handleScrollAnimation);
    handleScrollAnimation();
    
    return () => window.removeEventListener('scroll', handleScrollAnimation);
  }, []);

  // Animation variants
  const cardVariants = {
    hover: {
      y: -10,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-purple-50">
      {/* Import and use Navbar component instead of inline nav */}
      <NavBar />

      {/* Main Content */}
      <main className="flex-grow pt- pb-16 ">
        {/* Hero Section with enhanced animation */}
        <section className="bg-hero-purple-radial py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="md:w-1/2 mb-8 md:mb-0 pr-0 md:pr-8"
              >
                <motion.h1 
                  className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-white"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
                  }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: '200% auto' }}
                >
                  Increase your social media engagement, Tips 2024
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-white mb-6"
                >
                  Learn how to boost your online presence and connect with your audience effectively
                </motion.p>
                <motion.div 
                  className="flex items-center group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 transform transition-transform duration-300 group-hover:scale-110 border-2 border-transparent group-hover:border-purple-400">
                    <img src="/assets/default-image.jpg" alt="profile" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Jessi Singh</p>
                    <p className="text-sm text-white">Social media manager</p>
                  </div>
                  {/* <p className="ml-6 text-sm text-gray-500">06 November, 2024</p> */}
                </motion.div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ scale: 1.03 }}
                className="md:w-1/2"
              >
                <div className="bg-orange-100 rounded-2xl relative overflow-hidden transform transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                  <motion.div 
                    className="bg-orange-400 w-full h-48 rounded-full absolute -bottom-12 left-0"
                    animate={{ 
                      y: [0, 5, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                  ></motion.div>
                  <div className="relative p-8">
                    <motion.img 
                      src="/assets/image.png" 
                      alt="Person looking at phone with notifications" 
                      className="mx-auto"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Content Section with scroll reveal and enhanced animations */}
        <section className="max-w-4xl mx-auto px-6 md:px-12 py-12">
          <motion.div 
            className="prose max-w-none scroll-reveal opacity-0 transition-all duration-1000 transform translate-y-10"
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="bg-white p-8  mb-8  ">
              {/* <motion.p 
                className="mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              > */}
                <p>As a creator, the places to post and share content are virtually endless between podcasts, social channels, video platforms, storefronts, and more. You have the content covered, but you need the right tools to centralize, evangelize, and monetize your online presence.</p>
                
              {/* </motion.p> */}
              
              <motion.p 
                className="mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                To engage and grow followers across an expanding network of platforms, you need a simple way for your fans to find all of your top content from across the internet in one place.
              </motion.p>
              
              <motion.p 
                className="mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                There are two tools that get your content in front of fans and bring your brand to life— a Link in Bio page and a customized .bio domain.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                <p className="font-bold mb-2">Beacons</p>
                <p className="mb-4">takes a traditional Link in Bio page one step further by offering custom domains. With .bio in the domain, there's no mistaking who your link is for. You can showcase your brand with one concise link that's instantly recognizable to followers and potential partners. Plus, you can easily build your creator store, score brand deals, own and grow your audience with a .bio domain that's unique to you.</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
              >
                <p className="font-bold mb-4">Building your .bio landing page will allow you to:</p>
                <ul className="mb-4 space-y-3">
                  {[
                    "Increase engagement: Centralize and highlight your monetizable content in one hub. Drive clicks, connections, and own your audience.",
                    "Be memorable: Own a domain that is clear, concise, and easy to remember. Land more sponsorship deals with a professional brand.",
                    "Boost visibility: Build your Link in Bio on an SEO-friendly domain, increasing your organic reach and getting many more views on your content."
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      className="transition-all duration-300 hover:text-purple-600 hover:translate-x-2 flex items-start"
                      whileHover={{ scale: 1.01 }}
                    >
                      <motion.span
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + (index * 0.1) }}
                        viewport={{ once: true }}
                        className="inline-block mr-2 text-purple-500"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </motion.span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Featured Blogs Section with enhanced card hover effects */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 bg-gray-50">
          <motion.h2 
            className="text-3xl font-bold text-center mb-12 relative pb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Featured blogs
            <motion.span 
              className="absolute bottom-0 left-1/2 h-1 bg-purple-500 rounded-full"
              style={{ width: '6rem', x: '-50%' }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            ></motion.span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: "/assets/BlogSection/image (1).png",
                title: "Personalize your social address to reflect your true identity!",
                desc: "Showcase all your important links.",
                id: 1
              },
              {
                image: "/assets/BlogSection/image (3).png",
                title: "Personalize your social address to reflect your true identity!",
                desc: "Showcase all your important links.",
                id: 2
              },
              {
                image: "/assets/BlogSection/image (2).png",
                title: "Personalize your social address to reflect your true identity!",
                desc: "Showcase all your important links.",
                id: 3
              }
            ].map((blog, index) => (
              <motion.div 
                key={index}
                variants={cardVariants}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover="hover"
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setIsHovered(index)}
                onMouseLeave={() => setIsHovered(null)}
                className="bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 group cursor-pointer"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 relative z-10">
                  <motion.h3 
                    className="font-bold text-xl mb-3 group-hover:text-purple-600 transition-colors duration-300"
                    animate={isHovered === index ? { x: [0, 5, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {blog.title}
                  </motion.h3>
                  <p className="text-gray-600 mb-4">{blog.desc}</p>
                  <Link 
                    to={`/blog/${blog.id}`} 
                    className="text-purple-600 font-medium group-hover:text-purple-800 transition-colors duration-300 inline-flex items-center"
                  >
                    Read more
                    <motion.svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="h-4 w-4 ml-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                      animate={isHovered === index ? { x: [0, 5, 0] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </motion.svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* See More Blogs Button */}
          <div className="text-center mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/Blog" className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-md shadow-lg hover:shadow-xl transition-all duration-300 group">
                See more blogs
                <motion.svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 ml-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </motion.svg>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      {/* <Footer /> */}
      
      {/* Add custom CSS for scroll reveal animation */}
      <style jsx>{`
        .scroll-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: all 1s ease;
        }
        
        .scrolled {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

export default LearnPage;


// Strapi connected
// -----------------------------------------------------------------------------------------------------------------------------------
// import React, { useEffect, useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import Footer from '../components/Landingpage/Footer';
// import { motion } from 'framer-motion';
// import NavBar from '../components/NavBar';

// const LearnPage = () => {
//   // Get blog data from navigation state
//   const location = useLocation();
//   const blog = location.state?.blog;

//   // State for animation triggers
//   const [isHovered, setIsHovered] = useState(null);

//   // Scroll to top on page load
//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth'
//     });
//   }, []);

//   // Add scroll reveal animation effect
//   useEffect(() => {
//     const scrollElements = document.querySelectorAll('.scroll-reveal');
    
//     const elementInView = (el, scrollOffset = 100) => {
//       const elementTop = el.getBoundingClientRect().top;
//       return elementTop <= window.innerHeight - scrollOffset;
//     };
    
//     const displayScrollElement = element => {
//       element.classList.add('scrolled');
//     };
    
//     const hideScrollElement = element => {
//       element.classList.remove('scrolled');
//     };
    
//     const handleScrollAnimation = () => {
//       scrollElements.forEach(el => {
//         if (elementInView(el, 100)) {
//           displayScrollElement(el);
//         } else {
//           hideScrollElement(el);
//         }
//       });
//     };
    
//     window.addEventListener('scroll', handleScrollAnimation);
//     handleScrollAnimation();
    
//     return () => window.removeEventListener('scroll', handleScrollAnimation);
//   }, []);

//   // Animation variants
//   const cardVariants = {
//     hover: {
//       y: -10,
//       boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
//       transition: { type: "spring", stiffness: 400, damping: 10 }
//     }
//   };

//   // Show unavailable message if no blog data
//   if (!blog) {
//     return (
//       <div className="min-h-screen flex flex-col bg-purple-50">
//         <NavBar />
//         <main className="flex-grow flex items-center justify-center">
//           <div className="text-center">
//             <h1 className="text-3xl font-bold text-gray-800 mb-4">Blog is currently unavailable</h1>
//             <p className="text-gray-600 mb-6">The blog you're looking for cannot be displayed at the moment.</p>
//             <Link 
//               to="/Blog" 
//               className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-md hover:shadow-lg transition-all duration-300"
//             >
//               Back to Blogs
//             </Link>
//           </div>
//         </main>
//         <Footer />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-purple-50">
//       {/* Import and use Navbar component instead of inline nav */}
//       <NavBar />

//       {/* Main Content */}
//       <main className="flex-grow pt-[20px] pb-16 ">
//         {/* Hero Section with enhanced animation - Now Dynamic */}
//         <section className="bg-hero-purple-radial py-16 overflow-hidden">
//           <div className="max-w-7xl mx-auto px-6 md:px-12">
//             <div className="flex flex-col md:flex-row items-center">
//               <motion.div 
//                 initial={{ opacity: 0, x: -50 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="md:w-1/2 mb-8 md:mb-0 pr-0 md:pr-8"
//               >
//                 {/* Dynamic Blog Category */}
//                 {blog.category && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5 }}
//                     className="mb-4"
//                   >
//                     <span className="inline-block bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
//                       {blog.category}
//                     </span>
//                   </motion.div>
//                 )}

//                 {/* Dynamic Blog Title */}
//                 <motion.h1 
//                   className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-white"
//                   animate={{ 
//                     backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
//                   }}
//                   transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
//                   style={{ backgroundSize: '200% auto' }}
//                 >
//                   {blog.title}
//                 </motion.h1>

//                 {/* Dynamic Blog Description */}
//                 <motion.p 
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 0.3, duration: 0.8 }}
//                   className="text-white mb-6"
//                 >
//                   {blog.description}
//                 </motion.p>

//                 <motion.div 
//                   className="flex items-center group cursor-pointer"
//                   whileHover={{ scale: 1.02 }}
//                   transition={{ type: "spring", stiffness: 400, damping: 10 }}
//                 >
//                   <div className="w-12 h-12 rounded-full overflow-hidden mr-4 transform transition-transform duration-300 group-hover:scale-110 border-2 border-transparent group-hover:border-purple-400">
//                     <img src="/assets/default-image.jpg" alt="profile" className="w-full h-full object-cover" />
//                   </div>
//                   <div>
//                     <p className="font-medium text-white">Jessi Singh</p>
//                     <p className="text-sm text-white">Social media manager</p>
//                   </div>
//                 </motion.div>
//               </motion.div>

//               <motion.div 
//                 initial={{ opacity: 0, x: 50 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.8, delay: 0.2 }}
//                 whileHover={{ scale: 1.03 }}
//                 className="md:w-1/2"
//               >
//                 <div className="bg-orange-100 rounded-2xl relative overflow-hidden transform transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
//                   <motion.div 
//                     className="bg-orange-400 w-full h-48 rounded-full absolute -bottom-12 left-0"
//                     animate={{ 
//                       y: [0, 5, 0],
//                     }}
//                     transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
//                   ></motion.div>
//                   <div className="relative p-8">
//                     {/* Dynamic Blog Image */}
//                     <motion.img 
//                       src={blog.image} 
//                       alt={blog.title}
//                       className="mx-auto max-h-64 w-auto object-contain"
//                       animate={{ y: [0, -8, 0] }}
//                       transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
//                     />
//                   </div>
//                 </div>
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* Content Section with scroll reveal and enhanced animations */}
//         <section className="max-w-4xl mx-auto px-6 md:px-12 py-12">
//           <motion.div 
//             className="prose max-w-none scroll-reveal opacity-0 transition-all duration-1000 transform translate-y-10"
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//           >
//             <div className="bg-white p-8  mb-8  ">
//                 <p>As a creator, the places to post and share content are virtually endless between podcasts, social channels, video platforms, storefronts, and more. You have the content covered, but you need the right tools to centralize, evangelize, and monetize your online presence.</p>
              
//               <motion.p 
//                 className="mb-4"
//                 initial={{ opacity: 0 }}
//                 whileInView={{ opacity: 1 }}
//                 transition={{ delay: 0.2 }}
//                 viewport={{ once: true }}
//               >
//                 To engage and grow followers across an expanding network of platforms, you need a simple way for your fans to find all of your top content from across the internet in one place.
//               </motion.p>
              
//               <motion.p 
//                 className="mb-4"
//                 initial={{ opacity: 0 }}
//                 whileInView={{ opacity: 1 }}
//                 transition={{ delay: 0.3 }}
//                 viewport={{ once: true }}
//               >
//                 There are two tools that get your content in front of fans and bring your brand to life— a Link in Bio page and a customized .bio domain.
//               </motion.p>
              
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 whileInView={{ opacity: 1 }}
//                 transition={{ delay: 0.4 }}
//                 viewport={{ once: true }}
//               >
//                 <p className="font-bold mb-2">Beacons</p>
//                 <p className="mb-4">takes a traditional Link in Bio page one step further by offering custom domains. With .bio in the domain, there's no mistaking who your link is for. You can showcase your brand with one concise link that's instantly recognizable to followers and potential partners. Plus, you can easily build your creator store, score brand deals, own and grow your audience with a .bio domain that's unique to you.</p>
//               </motion.div>
              
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 whileInView={{ opacity: 1 }}
//                 transition={{ delay: 0.5 }}
//                 viewport={{ once: true }}
//               >
//                 <p className="font-bold mb-4">Building your .bio landing page will allow you to:</p>
//                 <ul className="mb-4 space-y-3">
//                   {[
//                     "Increase engagement: Centralize and highlight your monetizable content in one hub. Drive clicks, connections, and own your audience.",
//                     "Be memorable: Own a domain that is clear, concise, and easy to remember. Land more sponsorship deals with a professional brand.",
//                     "Boost visibility: Build your Link in Bio on an SEO-friendly domain, increasing your organic reach and getting many more views on your content."
//                   ].map((item, index) => (
//                     <motion.li 
//                       key={index}
//                       className="transition-all duration-300 hover:text-purple-600 hover:translate-x-2 flex items-start"
//                       whileHover={{ scale: 1.01 }}
//                     >
//                       <motion.span
//                         initial={{ opacity: 0, scale: 0 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         transition={{ delay: 0.6 + (index * 0.1) }}
//                         viewport={{ once: true }}
//                         className="inline-block mr-2 text-purple-500"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                           <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                         </svg>
//                       </motion.span>
//                       {item}
//                     </motion.li>
//                   ))}
//                 </ul>
//               </motion.div>
//             </div>
//           </motion.div>
//         </section>

//         {/* Featured Blogs Section with enhanced card hover effects */}
//         <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 bg-gray-50">
//           <motion.h2 
//             className="text-3xl font-bold text-center mb-12 relative pb-4"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             viewport={{ once: true }}
//           >
//             Featured blogs
//             <motion.span 
//               className="absolute bottom-0 left-1/2 h-1 bg-purple-500 rounded-full"
//               style={{ width: '6rem', x: '-50%' }}
//               initial={{ scaleX: 0 }}
//               whileInView={{ scaleX: 1 }}
//               transition={{ duration: 0.5, delay: 0.3 }}
//               viewport={{ once: true }}
//             ></motion.span>
//           </motion.h2>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {[
//               {
//                 image: "/assets/BlogSection/image (1).png",
//                 title: "Personalize your social address to reflect your true identity!",
//                 desc: "Showcase all your important links.",
//                 id: 1
//               },
//               {
//                 image: "/assets/BlogSection/image (3).png",
//                 title: "Personalize your social address to reflect your true identity!",
//                 desc: "Showcase all your important links.",
//                 id: 2
//               },
//               {
//                 image: "/assets/BlogSection/image (2).png",
//                 title: "Personalize your social address to reflect your true identity!",
//                 desc: "Showcase all your important links.",
//                 id: 3
//               }
//             ].map((blogItem, index) => (
//               <motion.div 
//                 key={index}
//                 variants={cardVariants}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover="hover"
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 onMouseEnter={() => setIsHovered(index)}
//                 onMouseLeave={() => setIsHovered(null)}
//                 className="bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 group cursor-pointer"
//               >
//                 <div className="h-48 overflow-hidden relative">
//                   <img 
//                     src={blogItem.image} 
//                     alt={blogItem.title} 
//                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                 </div>
//                 <div className="p-6 relative z-10">
//                   <motion.h3 
//                     className="font-bold text-xl mb-3 group-hover:text-purple-600 transition-colors duration-300"
//                     animate={isHovered === index ? { x: [0, 5, 0] } : {}}
//                     transition={{ duration: 0.5 }}
//                   >
//                     {blogItem.title}
//                   </motion.h3>
//                   <p className="text-gray-600 mb-4">{blogItem.desc}</p>
//                   <Link 
//                     to={`/blog/${blogItem.id}`} 
//                     className="text-purple-600 font-medium group-hover:text-purple-800 transition-colors duration-300 inline-flex items-center"
//                   >
//                     Read more
//                     <motion.svg 
//                       xmlns="http://www.w3.org/2000/svg" 
//                       className="h-4 w-4 ml-1" 
//                       fill="none" 
//                       viewBox="0 0 24 24" 
//                       stroke="currentColor"
//                       animate={isHovered === index ? { x: [0, 5, 0] } : {}}
//                       transition={{ duration: 0.5 }}
//                     >
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                     </motion.svg>
//                   </Link>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
          
//           {/* See More Blogs Button */}
//           <div className="text-center mt-12">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: 0.3 }}
//               viewport={{ once: true }}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <Link to="/Blog" className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-md shadow-lg hover:shadow-xl transition-all duration-300 group">
//                 See more blogs
//                 <motion.svg 
//                   xmlns="http://www.w3.org/2000/svg" 
//                   className="h-5 w-5 ml-2" 
//                   fill="none" 
//                   viewBox="0 0 24 24" 
//                   stroke="currentColor"
//                   animate={{ x: [0, 5, 0] }}
//                   transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                 </motion.svg>
//               </Link>
//             </motion.div>
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <Footer />
      
//       {/* Add custom CSS for scroll reveal animation */}
//       <style jsx>{`
//         .scroll-reveal {
//           opacity: 0;
//           transform: translateY(20px);
//           transition: all 1s ease;
//         }
        
//         .scrolled {
//           opacity: 1;
//           transform: translateY(0);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default LearnPage;


// -----------------------------------------------------------------------------------------------------------------------------------