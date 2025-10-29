// import React, { useState, useRef, useEffect } from 'react';
// import { motion } from 'framer-motion';

// const AboutTeam = () => {
//   const scrollContainerRef = useRef(null);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);
//   const [cardsPerView, setCardsPerView] = useState(3);

//   // Update cards per view based on screen size
//   useEffect(() => {
//     const updateCardsPerView = () => {
//       const width = window.innerWidth;
//       if (width < 640) {
//         setCardsPerView(1); // Mobile: 1 card
//       } else if (width < 1024) {
//         setCardsPerView(2); // Tablet: 2 cards
//       } else {
//         setCardsPerView(3); // Desktop: 3 cards
//       }
//     };

//     updateCardsPerView();
//     window.addEventListener('resize', updateCardsPerView);
//     return () => window.removeEventListener('resize', updateCardsPerView);
//   }, []);

//   // Update scroll button states
//   const updateScrollButtons = () => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       setCanScrollLeft(container.scrollLeft > 10);
//       setCanScrollRight(
//         container.scrollLeft < container.scrollWidth - container.clientWidth - 10
//       );
//     }
//   };

//   const handleScroll = (direction) => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
//       const gap = 24; // 6 * 4px (gap-6)
//       const scrollAmount = (cardWidth + gap) * cardsPerView;
      
//       const newScrollLeft = direction === 'left'
//         ? container.scrollLeft - scrollAmount
//         : container.scrollLeft + scrollAmount;

//       container.scrollTo({
//         left: newScrollLeft,
//         behavior: 'smooth',
//       });

//       setTimeout(updateScrollButtons, 300);
//     }
//   };

//   const teamMembers = [
//     {
//       id: 1,
//       name: "Sarah Johnson",
//       position: "Business Owner",
//       image: "/assets/AboutUs/manager.png",
//       testimonial: "SocialAddress helped me create a professional online presence in minutes!",
//     },
//     {
//       id: 2,
//       name: "Emily Davis",
//       position: "Marketing Director",
//       image: "/assets/AboutUs/Women.png",
//       testimonial: "The platform transformed how we connect with our customers online.",
//     },
//     {
//       id: 3,
//       name: "Michael Chen",
//       position: "Frontend Lead",
//       image: "/assets/AboutUs/Frontend_lead.png",
//       testimonial: "Incredible user experience and seamless integration capabilities.",
//     },
//     {
//       id: 4,
//       name: "Jessica Smith",
//       position: "Product Manager",
//       image: "/assets/AboutUs/manager.png",
//       testimonial: "Our team productivity increased significantly with this solution.",
//     },
//     {
//       id: 5,
//       name: "David Wilson",
//       position: "Tech Lead",
//       image: "/assets/AboutUs/Frontend_lead.png",
//       testimonial: "Clean, intuitive interface that our entire team loves using.",
//     },
//   ];

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 50, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: 'spring',
//         stiffness: 100,
//         damping: 12,
//       },
//     },
//   };

//   const textVariants = {
//     hidden: { x: -20, opacity: 0 },
//     visible: {
//       x: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.6,
//         ease: 'easeOut',
//       },
//     },
//   };

//   return (
//     <section className="py-16 lg:py-20 bg-purple-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
//           {/* Left Text Section */}
//           <motion.div
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//             variants={textVariants}
//             className="w-full lg:w-80 lg:flex-shrink-0"
//           >
//             <div className="flex flex-col gap-6">
//               <h2
//                 className="text-gray-900 leading-tight text-3xl sm:text-4xl lg:text-5xl xl:text-6xl"
//                 style={{
//                   fontFamily: 'Causten, sans-serif',
//                   fontWeight: 600,
//                   lineHeight: '120%',
//                 }}
//               >
//                 Meet Our Team
//               </h2>
//               <p
//                 className="text-gray-600 text-base sm:text-lg lg:text-xl"
//                 style={{
//                   fontFamily: 'Causten, sans-serif',
//                   fontWeight: 400,
//                   lineHeight: '150%',
//                 }}
//               >
//                 Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et
//                 velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora
//                 torquent per conubia nostra, per inceptos himenaeos.
//               </p>
//             </div>
//           </motion.div>

//           {/* Right Cards Section */}
//           <div className="flex-1 relative">
//             <div className="overflow-hidden">
//               <motion.div
//                 ref={scrollContainerRef}
//                 className="flex gap-6 overflow-x-auto scrollbar-hide pb-16"
//                 style={{ 
//                   scrollbarWidth: 'none', 
//                   msOverflowStyle: 'none',
//                 }}
//                 variants={containerVariants}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.1 }}
//                 onScroll={updateScrollButtons}
//               >
//                 {teamMembers.map((member) => (
//                   <motion.div
//                     key={member.id}
//                     variants={itemVariants}
//                     className="team-card flex-shrink-0 bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 w-72 sm:w-80 lg:w-72"
//                     whileHover={{
//                       y: -8,
//                       scale: 1.02,
//                       transition: { duration: 0.3 },
//                     }}
//                   >
//                     <div className="relative overflow-hidden">
//                       <div className="w-full h-64 sm:h-72 lg:h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
//                         <div className="w-24 h-24 bg-hero-purple-radial bg-clip-text text-transparent rounded-full flex items-center justify-center text-white text-2xl font-bold">
//                           {member.name.split(' ').map(n => n[0]).join('')}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="p-6">
//                       <div className="text-center">
//                         <p className="text-sm text-gray-600 leading-relaxed italic text-left mb-[15px]">
//                           "{member.testimonial}"
//                         </p>
//                         <h3 className="text-xl font-bold text-gray-900 mb-1 text-left">{member.name}</h3>
//                         <p className="text-sm text-purple-500 font-medium mb-4 text-left">{member.position}</p>
                        
                        
                        
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </div>

//             {/* Navigation Buttons */}
//             <div className="flex justify-center lg:justify-start gap-3 mt-4">
//               <button
//                 onClick={() => handleScroll('left')}
//                 disabled={!canScrollLeft}
//                 className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all duration-300 ${
//                   canScrollLeft
//                     ? 'bg-hero-purple-radial  hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
//                     : 'bg-gray-200 text-gray-400 cursor-not-allowed'
//                 }`}
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                 </svg>
//               </button>
//               <button
//                 onClick={() => handleScroll('right')}
//                 disabled={!canScrollRight}
//                 className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all duration-300 ${
//                   canScrollRight
//                     ? 'bg-hero-purple-radial hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
//                     : 'bg-gray-200 text-gray-400 cursor-not-allowed'
//                 }`}
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>

//             {/* Dots Indicator */}
//             {/* <div className="flex justify-center lg:justify-start gap-2 mt-4">
//               {Array.from({ length: Math.ceil(teamMembers.length / cardsPerView) }).map((_, index) => (
//                 <button
//                   key={index}
//                   className="w-2 h-2 rounded-full transition-colors duration-300 bg-gray-300 hover:bg-purple-500"
//                   onClick={() => {
//                     const container = scrollContainerRef.current;
//                     if (container) {
//                       const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
//                       const gap = 24;
//                       const scrollAmount = (cardWidth + gap) * cardsPerView * index;
//                       container.scrollTo({ left: scrollAmount, behavior: 'smooth' });
//                       setTimeout(updateScrollButtons, 300);
//                     }
//                   }}
//                 />
//               ))}
//             </div> */}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutTeam;



// import React from "react";

// const AboutTeam = () => {
//   const team = [
//     {
//       name: "Alex Rivera",
//       role: "Co-Founder & CEO",
//       image: "/assets/Team_Members/Alex.jpg",
//     },
//     {
//       name: "Samantha Lee",
//       role: "Head of Creator Partnerships",
//       image: "/assets/Team_Members/Samantha.jpg",
//     },
//     {
//       name: "David Chen",
//       role: "Lead Engineer",
//       image: "/assets/Team_Members/David.jpg",
//     },
//   ];

//   return (
//     <section className="py-16 lg:py-20 bg-purple-50 overflow-x-hidden">
//       <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
//         <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
//           Meet Our Team
//         </h2>
//         <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-16">
//           {team.map((member, index) => (
//             <div
//               key={index}
//               className="team-card flex-none w-72 sm:w-80 lg:w-72 bg-white rounded-2xl shadow-md p-6"
//             >
//               <img
//                 src={member.image}
//                 alt={member.name}
//                 className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
//               />
//               <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
//               <p className="text-purple-600">{member.role}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutTeam;


// import React, { useState, useRef, useEffect } from 'react';
// import { motion } from 'framer-motion';

// const AboutTeam = () => {
//   const scrollContainerRef = useRef(null);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);
//   const [cardsPerView, setCardsPerView] = useState(3);

//   // Update cards per view based on screen size
//   useEffect(() => {
//     const updateCardsPerView = () => {
//       const width = window.innerWidth;
//       if (width < 640) {
//         setCardsPerView(1); // Mobile: 1 card
//       } else if (width < 1024) {
//         setCardsPerView(2); // Tablet: 2 cards
//       } else {
//         setCardsPerView(3); // Desktop: 3 cards
//       }
//     };

//     updateCardsPerView();
//     window.addEventListener('resize', updateCardsPerView);
//     return () => window.removeEventListener('resize', updateCardsPerView);
//   }, []);

//   // Update scroll button states
//   const updateScrollButtons = () => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       setCanScrollLeft(container.scrollLeft > 10);
//       setCanScrollRight(
//         container.scrollLeft < container.scrollWidth - container.clientWidth - 10
//       );
//     }
//   };

//   const handleScroll = (direction) => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
//       const gap = window.innerWidth < 640 ? 16 : 24;
//       const scrollAmount = cardWidth + gap;
      
//       const newScrollLeft = direction === 'left'
//         ? container.scrollLeft - scrollAmount
//         : container.scrollLeft + scrollAmount;

//       container.scrollTo({
//         left: newScrollLeft,
//         behavior: 'smooth',
//       });

//       setTimeout(updateScrollButtons, 300);
//     }
//   };

//   const teamMembers = [
//     {
//       id: 1,
//       name: "Sarah Johnson",
//       position: "Business Owner",
//       image: "/assets/AboutUs/manager.png",
//       testimonial: "SocialAddress helped me create a professional online presence in minutes!",
//     },
//     {
//       id: 2,
//       name: "Emily Davis",
//       position: "Marketing Director",
//       image: "/assets/AboutUs/Women.png",
//       testimonial: "The platform transformed how we connect with our customers online.",
//     },
//     {
//       id: 3,
//       name: "Michael Chen",
//       position: "Frontend Lead",
//       image: "/assets/AboutUs/Frontend_lead.png",
//       testimonial: "Incredible user experience and seamless integration capabilities.",
//     },
//     {
//       id: 4,
//       name: "Jessica Smith",
//       position: "Product Manager",
//       image: "/assets/AboutUs/manager.png",
//       testimonial: "Our team productivity increased significantly with this solution.",
//     },
//     {
//       id: 5,
//       name: "David Wilson",
//       position: "Tech Lead",
//       image: "/assets/AboutUs/Frontend_lead.png",
//       testimonial: "Clean, intuitive interface that our entire team loves using.",
//     },
//   ];

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 50, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: 'spring',
//         stiffness: 100,
//         damping: 12,
//       },
//     },
//   };

//   const textVariants = {
//     hidden: { x: -20, opacity: 0 },
//     visible: {
//       x: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.6,
//         ease: 'easeOut',
//       },
//     },
//   };

//   return (
//     <section className="py-16 lg:py-20 bg-purple-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
//           {/* Left Text Section */}
//           <motion.div
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//             variants={textVariants}
//             className="w-full lg:w-80 lg:flex-shrink-0"
//           >
//             <div className="flex flex-col gap-6">
//               <h2
//                 className="text-gray-900 leading-tight text-3xl sm:text-4xl lg:text-5xl xl:text-6xl"
//                 style={{
//                   fontFamily: 'Causten, sans-serif',
//                   fontWeight: 600,
//                   lineHeight: '120%',
//                 }}
//               >
//                 Meet Our Team
//               </h2>
//               <p
//                 className="text-gray-600 text-base sm:text-lg lg:text-xl"
//                 style={{
//                   fontFamily: 'Causten, sans-serif',
//                   fontWeight: 400,
//                   lineHeight: '150%',
//                 }}
//               >
//                 Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et
//                 velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora
//                 torquent per conubia nostra, per inceptos himenaeos.
//               </p>
//             </div>
//           </motion.div>

//           {/* Right Cards Section */}
//           <div className="flex-1 relative w-full overflow-hidden">
//             <div className="w-full">
//               <motion.div
//                 ref={scrollContainerRef}
//                 className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-16"
//                 style={{ 
//                   scrollbarWidth: 'none', 
//                   msOverflowStyle: 'none',
//                 }}
//                 variants={containerVariants}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.1 }}
//                 onScroll={updateScrollButtons}
//               >
//                 {teamMembers.map((member) => (
//                   <motion.div
//                     key={member.id}
//                     variants={itemVariants}
//                     className="team-card flex-shrink-0 bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 w-[calc(100vw-8rem)] sm:w-80 lg:w-72"
//                     whileHover={{
//                       y: -8,
//                       scale: 1.02,
//                       transition: { duration: 0.3 },
//                     }}
//                   >
//                     <div className="relative overflow-hidden">
//                       <div className="w-full h-64 sm:h-72 lg:h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
//                         <div className="w-24 h-24 bg-hero-purple-radial bg-clip-text text-transparent rounded-full flex items-center justify-center text-white text-2xl font-bold">
//                           {member.name.split(' ').map(n => n[0]).join('')}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="p-6">
//                       <div className="text-center">
//                         <p className="text-sm text-gray-600 leading-relaxed italic text-left mb-[15px]">
//                           "{member.testimonial}"
//                         </p>
//                         <h3 className="text-xl font-bold text-gray-900 mb-1 text-left">{member.name}</h3>
//                         <p className="text-sm text-purple-500 font-medium mb-4 text-left">{member.position}</p>
                        
                        
                        
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </div>

//             {/* Navigation Buttons */}
//             <div className="flex justify-center lg:justify-start gap-3 mt-4">
//               <button
//                 onClick={() => handleScroll('left')}
//                 disabled={!canScrollLeft}
//                 className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all duration-300 ${
//                   canScrollLeft
//                     ? 'bg-hero-purple-radial  hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
//                     : 'bg-gray-200 text-gray-400 cursor-not-allowed'
//                 }`}
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                 </svg>
//               </button>
//               <button
//                 onClick={() => handleScroll('right')}
//                 disabled={!canScrollRight}
//                 className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all duration-300 ${
//                   canScrollRight
//                     ? 'bg-hero-purple-radial hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
//                     : 'bg-gray-200 text-gray-400 cursor-not-allowed'
//                 }`}
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>

//             {/* Dots Indicator */}
//             {/* <div className="flex justify-center lg:justify-start gap-2 mt-4">
//               {Array.from({ length: Math.ceil(teamMembers.length / cardsPerView) }).map((_, index) => (
//                 <button
//                   key={index}
//                   className="w-2 h-2 rounded-full transition-colors duration-300 bg-gray-300 hover:bg-purple-500"
//                   onClick={() => {
//                     const container = scrollContainerRef.current;
//                     if (container) {
//                       const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
//                       const gap = 24;
//                       const scrollAmount = (cardWidth + gap) * cardsPerView * index;
//                       container.scrollTo({ left: scrollAmount, behavior: 'smooth' });
//                       setTimeout(updateScrollButtons, 300);
//                     }
//                   }}
//                 />
//               ))}
//             </div> */}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutTeam;


// import React, { useState, useRef, useEffect } from 'react';
// import { motion } from 'framer-motion';

// const AboutTeam = () => {
//   const scrollContainerRef = useRef(null);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);
//   const [cardsPerView, setCardsPerView] = useState(3);

//   // Update cards per view based on screen size
//   useEffect(() => {
//     const updateCardsPerView = () => {
//       const width = window.innerWidth;
//       if (width < 640) {
//         setCardsPerView(1); // Mobile: 1 card
//       } else if (width < 1024) {
//         setCardsPerView(2); // Tablet: 2 cards
//       } else {
//         setCardsPerView(3); // Desktop: 3 cards
//       }
//     };

//     updateCardsPerView();
//     window.addEventListener('resize', updateCardsPerView);
//     return () => window.removeEventListener('resize', updateCardsPerView);
//   }, []);

//   // Update scroll button states
//   const updateScrollButtons = () => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       setCanScrollLeft(container.scrollLeft > 10);
//       setCanScrollRight(
//         container.scrollLeft < container.scrollWidth - container.clientWidth - 10
//       );
//     }
//   };

//   const handleScroll = (direction) => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
//       const gap = window.innerWidth < 640 ? 16 : 24;
//       const scrollAmount = cardWidth + gap;
      
//       const newScrollLeft = direction === 'left'
//         ? container.scrollLeft - scrollAmount
//         : container.scrollLeft + scrollAmount;

//       container.scrollTo({
//         left: newScrollLeft,
//         behavior: 'smooth',
//       });

//       setTimeout(updateScrollButtons, 300);
//     }
//   };

//   const teamMembers = [
//     {
//       id: 1,
//       name: "Sarah Johnson",
//       position: "Business Owner",
//       image: "/assets/AboutUs/manager.png",
//       testimonial: "SocialAddress helped me create a professional online presence in minutes!",
//     },
//     {
//       id: 2,
//       name: "Emily Davis",
//       position: "Marketing Director",
//       image: "/assets/AboutUs/Women.png",
//       testimonial: "The platform transformed how we connect with our customers online.",
//     },
//     {
//       id: 3,
//       name: "Michael Chen",
//       position: "Frontend Lead",
//       image: "/assets/AboutUs/Frontend_lead.png",
//       testimonial: "Incredible user experience and seamless integration capabilities.",
//     },
//     {
//       id: 4,
//       name: "Jessica Smith",
//       position: "Product Manager",
//       image: "/assets/AboutUs/manager.png",
//       testimonial: "Our team productivity increased significantly with this solution.",
//     },
//     {
//       id: 5,
//       name: "David Wilson",
//       position: "Tech Lead",
//       image: "/assets/AboutUs/Frontend_lead.png",
//       testimonial: "Clean, intuitive interface that our entire team loves using.",
//     },
//   ];

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 50, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: 'spring',
//         stiffness: 100,
//         damping: 12,
//       },
//     },
//   };

//   const textVariants = {
//     hidden: { x: -20, opacity: 0 },
//     visible: {
//       x: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.6,
//         ease: 'easeOut',
//       },
//     },
//   };

//   return (
//     <section className="py-16 lg:py-20 bg-purple-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
//           {/* Left Text Section */}
//           <motion.div
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//             variants={textVariants}
//             className="w-full lg:w-80 lg:flex-shrink-0"
//           >
//             <div className="flex flex-col gap-6">
//               <h2
//                 className="text-gray-900 leading-tight text-3xl sm:text-4xl lg:text-5xl xl:text-6xl"
//                 style={{
//                   fontFamily: 'Causten, sans-serif',
//                   fontWeight: 600,
//                   lineHeight: '120%',
//                 }}
//               >
//                 Meet Our Team
//               </h2>
//               <p
//                 className="text-gray-600 text-base sm:text-lg lg:text-xl"
//                 style={{
//                   fontFamily: 'Causten, sans-serif',
//                   fontWeight: 400,
//                   lineHeight: '150%',
//                 }}
//               >
//                 Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et
//                 velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora
//                 torquent per conubia nostra, per inceptos himenaeos.
//               </p>
//             </div>
//           </motion.div>

//           {/* Right Cards Section */}
//           <div className="flex-1 relative w-full overflow-hidden">
//             <div className="w-full">
//               <motion.div
//                 ref={scrollContainerRef}
//                 className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-16 px-4 sm:px-0"
//                 style={{ 
//                   scrollbarWidth: 'none', 
//                   msOverflowStyle: 'none',
//                 }}
//                 variants={containerVariants}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.1 }}
//                 onScroll={updateScrollButtons}
//               >
//                 {teamMembers.map((member) => (
//                   <motion.div
//                     key={member.id}
//                     variants={itemVariants}
//                     className="team-card flex-shrink-0 bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 w-[calc(100%-2rem)] max-w-sm mx-auto sm:w-80 sm:mx-0 lg:w-72"
//                     whileHover={{
//                       y: -8,
//                       scale: 1.02,
//                       transition: { duration: 0.3 },
//                     }}
//                   >
//                     <div className="relative overflow-hidden">
//                       <div className="w-full h-64 sm:h-72 lg:h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
//                         <div className="w-24 h-24 bg-hero-purple-radial bg-clip-text text-transparent rounded-full flex items-center justify-center text-white text-2xl font-bold">
//                           {member.name.split(' ').map(n => n[0]).join('')}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="p-6">
//                       <div className="text-center">
//                         <p className="text-sm text-gray-600 leading-relaxed italic text-left mb-[15px]">
//                           "{member.testimonial}"
//                         </p>
//                         <h3 className="text-xl font-bold text-gray-900 mb-1 text-left">{member.name}</h3>
//                         <p className="text-sm text-purple-500 font-medium mb-4 text-left">{member.position}</p>
                        
                        
                        
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </div>

//             {/* Navigation Buttons */}
//             <div className="flex justify-center lg:justify-start gap-3 mt-4">
//               <button
//                 onClick={() => handleScroll('left')}
//                 disabled={!canScrollLeft}
//                 className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all duration-300 ${
//                   canScrollLeft
//                     ? 'bg-hero-purple-radial  hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
//                     : 'bg-gray-200 text-gray-400 cursor-not-allowed'
//                 }`}
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                 </svg>
//               </button>
//               <button
//                 onClick={() => handleScroll('right')}
//                 disabled={!canScrollRight}
//                 className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all duration-300 ${
//                   canScrollRight
//                     ? 'bg-hero-purple-radial hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
//                     : 'bg-gray-200 text-gray-400 cursor-not-allowed'
//                 }`}
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>

//             {/* Dots Indicator */}
//             {/* <div className="flex justify-center lg:justify-start gap-2 mt-4">
//               {Array.from({ length: Math.ceil(teamMembers.length / cardsPerView) }).map((_, index) => (
//                 <button
//                   key={index}
//                   className="w-2 h-2 rounded-full transition-colors duration-300 bg-gray-300 hover:bg-purple-500"
//                   onClick={() => {
//                     const container = scrollContainerRef.current;
//                     if (container) {
//                       const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
//                       const gap = 24;
//                       const scrollAmount = (cardWidth + gap) * cardsPerView * index;
//                       container.scrollTo({ left: scrollAmount, behavior: 'smooth' });
//                       setTimeout(updateScrollButtons, 300);
//                     }
//                   }}
//                 />
//               ))}
//             </div> */}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutTeam;



import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const AboutTeam = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [cardsPerView, setCardsPerView] = useState(3);

  // Update cards per view based on screen size
  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardsPerView(1); // Mobile: 1 card
      } else if (width < 1024) {
        setCardsPerView(2); // Tablet: 2 cards
      } else {
        setCardsPerView(3); // Desktop: 3 cards
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  // Update scroll button states
  const updateScrollButtons = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 10);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  const handleScroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const isMobile = window.innerWidth < 640;
      
      if (isMobile) {
        // On mobile, center each card
        const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
        const containerWidth = container.clientWidth;
        const gap = 16;
        
        // Calculate how many cards we can scroll through
        const totalCards = teamMembers.length;
        const currentScrollLeft = container.scrollLeft;
        const cardWithGap = cardWidth + gap;
        
        // Find current card index
        const currentCardIndex = Math.round(currentScrollLeft / cardWithGap);
        
        // Calculate new card index
        const newCardIndex = direction === 'left' 
          ? Math.max(0, currentCardIndex - 1)
          : Math.min(totalCards - 1, currentCardIndex + 1);
        
        // Calculate scroll position to center the card
        const newScrollLeft = newCardIndex * cardWithGap - (containerWidth - cardWidth) / 2;
        
        container.scrollTo({
          left: Math.max(0, newScrollLeft),
          behavior: 'smooth',
        });
      } else {
        // On larger screens, normal scrolling
        const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
        const gap = 24;
        const scrollAmount = cardWidth + gap;
        
        const newScrollLeft = direction === 'left'
          ? container.scrollLeft - scrollAmount
          : container.scrollLeft + scrollAmount;

        container.scrollTo({
          left: newScrollLeft,
          behavior: 'smooth',
        });
      }
      
      setTimeout(updateScrollButtons, 300);
    }
  };

  const teamMembers = [
    {
      id: 1,
      name: "xyz",
      position: "Marketing Strategist",
      image: "/assets/AboutUs/manager.png",
      testimonial: "I’ve never felt like just an employee here. Every idea I share is heard, and that makes me feel like I’m building something that matters."

    },
    {
      id: 2,
      name: "xyz",
      position: "Product Developer",
      image: "/assets/AboutUs/Women.png",
      testimonial: "The best part about working here is freedom. There’s no one breathing down your neck. You’re trusted to do your job, and that pushes me to give my best every single day.",
    },
    {
      id: 3,
      name: "xyz",
      position: "Operation Manager",
      image: "/assets/AboutUs/Frontend_lead.png",
      testimonial: "We’re honest with each other—even when it’s hard. That transparency builds so much trust, and honestly, it makes this place feel more like a family than just a workplace.",
    },
    {
      id: 4,
      name: "xyz",
      position: "Customer Support Executive",
      image: "/assets/AboutUs/manager.png",
      testimonial: "Our work always starts with one question: how will this help our customers? That obsession keeps me motivated because I can see the real difference my work makes in people’s lives.",
    },
    {
      id: 5,
      name: "David Wilson",
      position: "Tech Lead",
      image: "/assets/AboutUs/Frontend_lead.png",
      testimonial: "Clean, intuitive interface that our entire team loves using.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const textVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-16 lg:py-20 bg-purple-50 font-Causten">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start font-Causten">
          {/* Left Text Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={textVariants}
            className="w-full lg:w-80 lg:flex-shrink-0"
          >
            <div className="flex flex-col gap-6 font-Causten">
              <h2
                className="text-gray-900 leading-tight text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 3xl:text-6xl font-Causten max-sm:text-center  "
                // style={{
                //   fontFamily: 'Causten, sans-serif',
                //   fontWeight: 600,
                //   lineHeight: '120%',
                // }}
              >
                Meet Our Team
              </h2>
              <p
                className="text-gray-600 text-base sm:text-lg lg:text-xl font-Causten max-sm:text-lg"
                // style={{
                //   fontFamily: 'Causten, sans-serif',
                //   fontWeight: 400,
                //   lineHeight: '150%',
                // }}
              >
                At SocialAddress, we believe culture is built by people, not policies. Here’s what our team genuinely feels about working here:

              </p>
            </div>
          </motion.div>

          {/* Right Cards Section */}
          <div className="flex-1 relative w-full overflow-hidden font-Causten">
            <div className="w-full font-Causten">
              <motion.div
                ref={scrollContainerRef}
                className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-16 px-4 sm:px-0 font-Causten"
                style={{ 
                  scrollbarWidth: 'none', 
                  msOverflowStyle: 'none',
                }}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                onScroll={updateScrollButtons}
              >
                {teamMembers.map((member) => (
                  <motion.div
                    key={member.id}
                    variants={itemVariants}
                    className="team-card flex-shrink-0 bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 w-[280px] sm:w-80 lg:w-72 font-Causten"
                    whileHover={{
                      y: -8,
                      scale: 1.02,
                      transition: { duration: 0.3 },
                    }}
                  >
                    <div className="relative overflow-hidden font-Causten">
                      <div className="w-full h-64 sm:h-72 lg:h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center font-Causten">
                        <div className="w-24 h-24 bg-hero-purple-radial bg-clip-text text-transparent rounded-full flex items-center justify-center text-white text-2xl font-bold font-Causten">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 font-Causten">
                      <div className="text-center font-Causten">
                        <p className="text-sm text-gray-600 leading-relaxed italic text-left mb-[15px] font-Causten 3xl:text-2xl">
                          "{member.testimonial}"
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 mb-1 text-left font-Causten 3xl:text-xl">{member.name}</h3>
                        <p className="text-sm text-purple-500 font-medium mb-4 text-left font-Causten 3xl:text-2xl">{member.position}</p>
                        
                        
                        
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center lg:justify-start gap-3 mt-4 font-Causten">
              <button
                onClick={() => handleScroll('left')}
                disabled={!canScrollLeft}
                className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all duration-300 ${
                  canScrollLeft
                    ? 'bg-hero-purple-radial  hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => handleScroll('right')}
                disabled={!canScrollRight}
                className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all duration-300 font-Causten ${
                  canScrollRight
                    ? 'bg-hero-purple-radial hover:bg-purple-700 text-white shadow-lg hover:shadow-xl font-Causten'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed font-Causten'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Dots Indicator */}
            {/* <div className="flex justify-center lg:justify-start gap-2 mt-4">
              {Array.from({ length: Math.ceil(teamMembers.length / cardsPerView) }).map((_, index) => (
                <button
                  key={index}
                  className="w-2 h-2 rounded-full transition-colors duration-300 bg-gray-300 hover:bg-purple-500"
                  onClick={() => {
                    const container = scrollContainerRef.current;
                    if (container) {
                      const cardWidth = container.querySelector('.team-card')?.offsetWidth || 280;
                      const gap = 24;
                      const scrollAmount = (cardWidth + gap) * cardsPerView * index;
                      container.scrollTo({ left: scrollAmount, behavior: 'smooth' });
                      setTimeout(updateScrollButtons, 300);
                    }
                  }}
                />
              ))}
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;