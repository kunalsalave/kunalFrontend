// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------
//ORIGINAL CODE
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import AboutJoin from '../components/About/AboutJoin';
// import Footer from '../components/Landingpage/Footer';
// import FAQP from '../components/Landingpage/FAQP';
// import NavBar from '../components/NavBar'; // Import the Navbar component

// const PricingPage = () => {
//   // const [billingCycle, setBillingCycle] = useState('monthly');
//   const [animate, setAnimate] = useState(false);
//   const [hoveredCard, setHoveredCard] = useState(null);

//   // Scroll to top when component mounts
//   useEffect(() => {
//     window.scrollTo({
//       top: 0,    
//       behavior: 'smooth'
//     });
//   }, []);

//   // Toggle animation effect
//   useEffect(() => {
//     setAnimate(true);
//     const timer = setTimeout(() => setAnimate(false), 1000);
//     return () => clearTimeout(timer);
//   }, [billingCycle]);

//   // Pricing data with monthly and annual rates
//   const pricingPlans = {
//     base: {
//       monthly: 18,
//       annually: 15,  // Monthly equivalent when billed annually
//       annualTotal: 180,
//       features: [
//         "1 social profile",
//         "Basic analytics",
//         "1 user account",
//         "Email support",
//         "Standard templates",
//         "10 posts per month",
//         "Basic scheduling"
//       ]
//     },
//     professional: {
//       monthly: 28,
//       annually: 23,  // Monthly equivalent when billed annually
//       annualTotal: 276,
//       features: [
//         "5 social profiles",
//         "Advanced analytics",
//         "3 user accounts",
//         "Priority email support",
//         "Premium templates",
//         "50 posts per month",
//         "Advanced scheduling"
//       ]
//     },
//     premium: {
//       monthly: 48,
//       annually: 39,  // Monthly equivalent when billed annually
//       annualTotal: 468,
//       features: [
//         "Unlimited social profiles",
//         "Complete analytics suite",
//         "10 user accounts",
//         "24/7 dedicated support",
//         "Custom templates",
//         "Unlimited posts",
//         "AI-powered recommendations"
//       ]
//     }
//   };

//   // Comparison table features
//   const comparisonFeatures = [
//     { name: "Social profiles", base: 1, professional: 5, premium: "Unlimited" },
//     { name: "User accounts", base: 1, professional: 3, premium: 10 },
//     { name: "Posts per month", base: 10, professional: 50, premium: "Unlimited" },
//     { name: "Analytics", base: "Basic", professional: "Advanced", premium: "Complete" },
//     { name: "Templates", base: "Standard", professional: "Premium", premium: "Custom" },
//     { name: "Scheduling", base: "Basic", professional: "Advanced", premium: "AI-Powered" },
//     { name: "Support", base: "Email", professional: "Priority", premium: "24/7 Dedicated" },
//     { name: "API Access", base: false, professional: true, premium: true },
//     { name: "Custom branding", base: false, professional: true, premium: true },
//     { name: "Team collaboration", base: false, professional: true, premium: true },
//   ];

//   return (
//     <div className="min-h-screen bg-purple-50">
//       {/* Sticky Navbar - Fixed at top */}
//       <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
//         <NavBar />
//       </div>
// {/* <div> */}
//         <div


//         className="w-full flex items-center justify-center pt-[80px] bg-hero-purple-radial "
//         style={{
//           height: '528px',
//           // background: 'radial-gradient(45.66% 81.17% at 45.66% 55.86%, #F15A47 13.95%, #EF4965 70.04%)',
//         }}


//       >
//         <div
//           className="flex flex-col items-center justify-center text-center mx-auto"
//           style={{ gap: '18px' }}
//         >
//           <h2 className="text-white text-[32px] md:text-[40px] font-semibold">
//             Find right for your need
//           </h2>
//           <p className="text-white text-base md:text-lg max-w-xl opacity-90 leading-relaxed">
//             Select plan tha best suit your needs all plan include our feature with different level of capability
//           </p>
//         </div>
//       </div>
//       {/* Main content wrapper */}
//       <div className="relative z-10 min-h-screen">
//         {/* Improved background with natural fade gradient - starts from very top */}
//         <div className="absolute inset-0 w-full overflow-hidden">
//           {/* Main gradient background */}
//           <div 
//             className="absolute top-0 left-0 right-0 w-full ]"
//             style={{
//               // background: 'linear-gradient(to right, rgb(230,232,255), rgb(251,219,226))',
//               height: '680px',
//               zIndex: 0,
//             }}
//           />

//           {/* Soft fade-out gradient overlay */}
//           <div 
//             className="absolute top-0 left-0 right-0 w-full bg-purple-50"
//             style={{
//               // background: 'linear-gradient(to bottom, rgba(255,255,255,0) 60%, rgba(255,255,255,1) 100%)',
//               // background:'#FFF6F6',
//               height: '680px',
//               zIndex: 1,
//             }}
//           />

//           {/* Subtle wavy bottom edge created with SVG */}
//           {/* <div className="absolute top-[650px] left-0 right-0 w-full overflow-hidden" style={{ zIndex: 2 }}>
//             <svg 
//               viewBox="0 0 1440 90" 
//               fill="none" 
//               xmlns="http://www.w3.org/2000/svg"
//               preserveAspectRatio="none"
//               style={{ width: '100%', height: '90px' }}
//             >
//               <path 
//                 d="M0,0 C240,60 480,90 720,90 C960,90 1200,60 1440,0 L1440,90 L0,90 Z" 
//                 fill="white"
//               />
//             </svg>
//           </div> */}
//         </div>

//         {/* Main Content with padding to account for fixed navbar */}
//         <div className="relative z-10 pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
//           {/* Pricing Header */}
//           {/* <div className="relative z-10 text-center my-8 sm:my-12 lg:my-16 transform transition-all duration-1000 animate-fadeIn">
//             <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-gray-800 px-2">
//               Find the <span className="text-purple-600">Right</span> Plan For Your Needs
//             </h1>
//             <p className="text-gray-700 max-w-3xl mx-auto text-base sm:text-lg px-4">
//               Select the plan that best suits your requirements. All plans include our core features with different levels of capability.
//             </p>
//           </div> */}

//           {/* Pricing Plans */}
//           <div className="relative z-10 mb-12 sm:mb-16 lg:mb-20 mt-[50px]">
//             <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-[black] px-2">
//               Pricing Plans
//             </h2>
//             <p className="text-center text-gray-700 mb-8 sm:mb-12 max-w-2xl mx-auto px-4 text-sm sm:text-base">
//               Choose the perfect plan for your social media management needs. Save up to 20% with annual billing.
//             </p>


// <div className="flex justify-center mb-12 sm:mb-16 px-4">
//   <div 
//     className="inline-flex border border-purple-200 rounded-[14px] p-1 shadow-lg bg-white backdrop-blur-sm bg-opacity-80"
//     style={{ width: '178px', height: '40px', gap: '8px' }}
//   >
//     <button
//       className={`flex-1 rounded-[10px] text-sm font-medium transition-all duration-500 ${
//         billingCycle === 'monthly'
//           ? 'bg-hero-purple-radial text-white shadow-lg transform scale-105'
//           : 'text-gray-600 hover:text-purple-500'
//       }`}
//       onClick={() => setBillingCycle('monthly')}
//     >
//       Monthly
//     </button>
//     <button
//       className={`flex-1 rounded-[10px] text-sm font-medium transition-all duration-500 ${
//         billingCycle === 'annually'
//           ? 'bg-hero-purple-radial text-white shadow-lg transform scale-105'
//           : 'text-gray-600 hover:text-purple-500'
//       }`}
//       onClick={() => setBillingCycle('annually')}
//     >
//       Annually
//     </button>
//   </div>
// </div>

//             {/* Content section after billing toggle starts here */}
//             <div className="relative z-10">
//               {/* Pricing Cards */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
//                 {/* Lifetime Free  */}
//                 <div 
//                   className={`border border-gray-200 bg-white rounded-2xl p-6 sm:p-8 flex flex-col h-full 
//                     transition-all duration-700 shadow-md
//                     ${hoveredCard === 'base' ? 'transform -translate-y-3 sm:-translate-y-6 shadow-xl border-purple-200' : 'hover:shadow-xl hover:-translate-y-2'} 
//                     ${animate && billingCycle === 'monthly' ? 'animate-pulse' : ''}`
//                   }
//                   onMouseEnter={() => setHoveredCard('base')}
//                   onMouseLeave={() => setHoveredCard(null)}
//                 >
//                   <div className="absolute top-4 sm:top-6 right-4 sm:right-6 bg-purple-100 text-purple-600 rounded-full h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                     Basic
//                   </div>
//                   <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800">Lifetime Free </h3>
//                   <div className="mb-4">
//                     <div className="flex items-end">
//                       <span className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 transition-all duration-500 ${animate ? 'transform scale-110' : ''}`}>
//                         ${billingCycle === 'monthly' ? pricingPlans.base.monthly : pricingPlans.base.annually}
//                       </span>
//                       <span className="text-gray-600 ml-1 mb-1 text-sm sm:text-base font-Causten"> /year</span>
//                     </div>
//                     {billingCycle === 'annually' && (
//                       <p className="text-xs sm:text-sm text-purple-600 font-medium mt-1">
//                         Billed annually (${pricingPlans.base.annualTotal})
//                       </p>
//                     )}
//                   </div>
//                   <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">Perfect for individuals</p>

//                   <div className="space-y-3 sm:space-y-4 flex-grow mb-6 sm:mb-8">
//                     {pricingPlans.base.features.map((feature, i) => (
//                       <div key={i} className="flex items-center transition-all duration-300 hover:transform hover:translate-x-1">
//                         <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                         </svg>
//                         <span className="text-sm sm:text-base">{feature}</span>
//                       </div>
//                     ))}
//                   </div>

//                   <button className="w-full py-3 px-4 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition-all duration-300 mt-auto hover:border-purple-300 hover:text-purple-600 hover:shadow-md text-sm sm:text-base">
//                     Get started
//                   </button>
//                 </div>

//                 {/* Professional Plan */}
//                 <div 
//                   className={`border-2 ${
//                     hoveredCard === 'professional' ? 'border-purple-400' : 'border-purple-200'
//                   } bg-white rounded-2xl p-6 sm:p-8 flex flex-col h-full shadow-lg relative 
//                     transform transition-all duration-700
//                     ${animate ? 'scale-105 sm:scale-110' : hoveredCard === 'professional' ? 'scale-105 -translate-y-3 sm:-translate-y-6' : 'hover:-translate-y-4 hover:scale-105'}`
//                   }
//                   onMouseEnter={() => setHoveredCard('professional')}
//                   onMouseLeave={() => setHoveredCard(null)}
//                 >
//                   <div className="absolute -top-2 sm:-top-3 -right-2 sm:-right-3 bg-hero-purple-radial text-white text-xs font-bold py-1 sm:py-2 px-3 sm:px-4 rounded-full shadow-md transform rotate-6 transition-all duration-300 hover:rotate-12">
//                     POPULAR
//                   </div>
//                   <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800">Professional Plan</h3>
//                   <div className="mb-4">
//                     <div className="flex items-end">
//                       <span className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 transition-all duration-500 ${animate ? 'transform scale-110' : ''}`}>
//                         ${billingCycle === 'monthly' ? pricingPlans.professional.monthly : pricingPlans.professional.annually}
//                       </span>
//                       <span className="text-gray-600 ml-1 mb-1 text-sm sm:text-base font-Causten"> /year</span>
//                     </div>
//                     {billingCycle === 'annually' && (
//                       <p className="text-xs sm:text-sm text-purple-600 font-medium mt-1">
//                         Billed annually (${pricingPlans.professional.annualTotal})
//                       </p>
//                     )}
//                   </div>
//                   <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">Ideal for growing businesses and teams</p>

//                   <div className="space-y-3 sm:space-y-4 flex-grow mb-6 sm:mb-8">
//                     {pricingPlans.professional.features.map((feature, i) => (
//                       <div key={i} className="flex items-center transition-all duration-300 hover:transform hover:translate-x-1">
//                         <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                         </svg>
//                         <span className="text-sm sm:text-base">{feature}</span>
//                       </div>
//                     ))}
//                   </div>

//                   <button className="w-full py-3 px-4 bg-hero-purple-radial rounded-md text-white font-medium hover:opacity-90 transition-all duration-300 mt-auto shadow-md hover:shadow-lg transform hover:scale-105 text-sm sm:text-base">
//                     Get started
//                   </button>
//                 </div>

//                 {/* Pro */}
//                 <div 
//                   className={`border border-gray-200 bg-white rounded-2xl p-6 sm:p-8 flex flex-col h-full sm:col-span-2 lg:col-span-1
//                     transition-all duration-700 shadow-md
//                     ${hoveredCard === 'premium' ? 'transform -translate-y-3 sm:-translate-y-6 shadow-xl border-purple-200' : 'hover:shadow-xl hover:-translate-y-2'} 
//                     ${animate && billingCycle === 'monthly' ? 'animate-pulse' : ''}`
//                   }
//                   onMouseEnter={() => setHoveredCard('premium')}
//                   onMouseLeave={() => setHoveredCard(null)}
//                 >
//                   <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 font-Causten">Pro</h3>
//                   <div className="mb-4">
//                     <div className="flex items-end">
//                       <span className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 transition-all duration-500 ${animate ? 'transform scale-110' : ''}`}>
//                         ${billingCycle === 'monthly' ? pricingPlans.premium.monthly : pricingPlans.premium.annually}
//                       </span>
//                       <span className="text-gray-600 ml-1 mb-1 text-sm sm:text-base font-Causten"> /year</span>
//                     </div>
//                     {billingCycle === 'annually' && (
//                       <p className="text-xs sm:text-sm text-purple-600 font-medium mt-1">
//                         Billed annually (${pricingPlans.premium.annualTotal})
//                       </p>
//                     )}
//                   </div>
//                   <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">For larger organizations with advanced needs</p>

//                   <div className="space-y-3 sm:space-y-4 flex-grow mb-6 sm:mb-8">
//                     {pricingPlans.premium.features.map((feature, i) => (
//                       <div key={i} className="flex items-center transition-all duration-300 hover:transform hover:translate-x-1">
//                         <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                         </svg>
//                         <span className="text-sm sm:text-base">{feature}</span>
//                       </div>
//                     ))}
//                   </div>

//                   <button className="w-full py-3 px-4 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition-all duration-300 mt-auto hover:border-purple-300 hover:text-purple-600 hover:shadow-md text-sm sm:text-base">
//                     Get started
//                   </button>
//                 </div>
//               </div>

//               {/* Free Trial Banner */}
//               <div className="border border-purple-200 rounded-lg bg-[white] p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center shadow-md hover:shadow-xl transition-all duration-500 mb-16 sm:mb-20 lg:mb-24 transform hover:-translate-y-1">
//                 <div className="text-center sm:text-left mb-4 sm:mb-0">
//                   <h3 className="text-xl sm:text-2xl font-bold mb-2 bg-hero-purple-radial bg-clip-text text-transparent">Try 14 days free trial</h3>
//                   <p className="text-gray-700 text-sm sm:text-base">Get started with your social address today - no credit card required</p>
//                 </div>
//                 <button className="w-full sm:w-auto mt-4 sm:mt-0 px-6 sm:px-8 py-3 sm:py-4 bg-hero-purple-radial rounded-md text-white font-medium hover:opacity-90 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 hover:scale-105 text-sm sm:text-base">
//                   Start your free trial
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Plan Comparison */}
//           <div className="relative z-10 mb-16 sm:mb-20 lg:mb-24">
//             <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 text-[black] px-2">
//               Plan Comparison
//             </h2>
//             <p className="text-center text-gray-700 mb-8 sm:mb-12 max-w-2xl mx-auto px-4 text-sm sm:text-base">
//               Compare all features across plans to find the perfect fit for your business.
//             </p>

//             {/* Billing Toggle for Comparison */}
//             {/* <div className="flex justify-center mb-8 sm:mb-12 px-4">
//               <div className="inline-flex border border-purple-200 rounded-full p-1 shadow-lg bg-white backdrop-blur-sm bg-opacity-80 w-full max-w-sm sm:w-auto">
//                 <button
//                   className={`flex-1 sm:px-8 px-4 py-3 sm:py-4 rounded-full text-xs sm:text-sm font-medium transition-all duration-500 ${
//                     billingCycle === 'monthly' 
//                       ? 'bg-hero-purple-radial text-white shadow-lg transform scale-105' 
//                       : 'text-gray-600 hover:text-bg-hero-purple-radial'
//                   }`}
//                   onClick={() => setBillingCycle('monthly')}
//                 >
//                   Monthly
//                 </button>
//                 <button
//                   className={`flex-1 sm:px-8 px-4 py-3 sm:py-4 rounded-full text-xs sm:text-sm font-medium transition-all duration-500 ${
//                     billingCycle === 'annually' 
//                       ? 'bg-hero-purple-radial text-white shadow-lg transform scale-105' 
//                       : 'text-gray-600 hover:text-bg-hero-purple-radial'
//                   }`}
//                   onClick={() => setBillingCycle('annually')}
//                 >
//                   Annually <span className="text-xs font-bold block sm:inline">(Save 20%)</span>
//                 </button>
//               </div>
//             </div> */}

//             <div className="flex justify-center mb-12 sm:mb-16 px-4">
//   <div 
//     className="inline-flex border border-purple-200 rounded-[14px] p-1 shadow-lg bg-white backdrop-blur-sm bg-opacity-80"
//     style={{ width: '178px', height: '40px', gap: '8px' }}
//   >
//     <button
//       className={`flex-1 rounded-[10px] text-sm font-medium transition-all duration-500 ${
//         billingCycle === 'monthly'
//           ? 'bg-hero-purple-radial text-white shadow-lg transform scale-105'
//           : 'text-gray-600 hover:text-purple-500'
//       }`}
//       onClick={() => setBillingCycle('monthly')}
//     >
//       Monthly
//     </button>
//     <button
//       className={`flex-1 rounded-[10px] text-sm font-medium transition-all duration-500 ${
//         billingCycle === 'annually'
//           ? 'bg-hero-purple-radial text-white shadow-lg transform scale-105'
//           : 'text-gray-600 hover:text-purple-500'
//       }`}
//       onClick={() => setBillingCycle('annually')}
//     >
//       Annually
//     </button>
//   </div>
// </div>


//             {/* Mobile-friendly Plan Headers */}
//             <div className="hidden lg:grid grid-cols-4 gap-4 mb-8">
//               <div className="col-span-1"></div>
//               <div className="col-span-1 text-center bg-white p-6 rounded-lg shadow-md transform transition-transform duration-300 hover:-translate-y-1">
//                 <h3 className="font-bold text-lg">Lifetime Free </h3>
//                 <p className="text-sm text-gray-600 mb-2">Perfect for individuals</p>
//                 <div className="font-bold text-xl mb-4">
//                   ${billingCycle === 'monthly' ? pricingPlans.base.monthly : pricingPlans.base.annually}
//                   <span className="text-sm text-gray-600">/mo</span>
//                 </div>
//                 <button 

//                 className="w-full py-2 rounded-md bg-hero-purple-radial text-white text-sm hover:opacity-90 transition-opacity duration-300">
//                   Get started
//                 </button>
//               </div>
//               <div className="col-span-1 text-center bg-white p-6 rounded-lg shadow-lg border-2 border-purple-200 transform transition-transform duration-300 hover:-translate-y-2 relative">
//                 <div 

//                 className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-hero-purple-radial text-white text-xs font-bold py-1 px-3 rounded-full">
//                   POPULAR
//                 </div>
//                 <h3 className="font-bold text-lg">Professional Plan</h3>
//                 <p className="text-sm text-gray-600 mb-2">For growing businesses</p>
//                 <div className="font-bold text-xl mb-4">
//                   ${billingCycle === 'monthly' ? pricingPlans.professional.monthly : pricingPlans.professional.annually}
//                   <span className="text-sm text-gray-600">/mo</span>
//                 </div>
//                 <button 

//                 className="w-full py-2 rounded-md bg-hero-purple-radial text-white text-sm hover:opacity-90 transition-opacity duration-300">
//                   Get started
//                 </button>
//               </div>
//               <div className="col-span-1 text-center bg-white p-6 rounded-lg shadow-md transform transition-transform duration-300 hover:-translate-y-1">
//                 <h3 className="font-bold text-lg">Pro</h3>
//                 <p className="text-sm text-gray-600 mb-2">For large organizations</p>
//                 <div className="font-bold text-xl mb-4">
//                   ${billingCycle === 'monthly' ? pricingPlans.premium.monthly : pricingPlans.premium.annually}
//                   <span className="text-sm text-gray-600">/mo</span>
//                 </div>
//                 <button 

//                 className="w-full py-2  rounded-md bg-hero-purple-radial text-white text-sm hover:opacity-90 transition-opacity duration-300">
//                   Get started
//                 </button>
//               </div>
//             </div>

//             {/* Mobile Plan Headers */}
//             <div className="lg:hidden grid grid-cols-3 gap-2 mb-6 px-2">
//               <div className="text-center bg-white p-3 rounded-lg shadow-md">
//                 <h3 className="font-bold text-sm">Base</h3>
//                 <div className="font-bold text-lg">
//                   ${billingCycle === 'monthly' ? pricingPlans.base.monthly : pricingPlans.base.annually}
//                   <span className="text-xs text-gray-600">/mo</span>
//                 </div>
//               </div>
//               <div className="text-center bg-white p-3 rounded-lg shadow-lg border-2 border-purple-200 relative">

//                 <div 
//                 // style={{
//                 //   background:'radial-gradient(45.66% 81.17% at 45.66% 55.86%, #F15A47 13.95%, #EF4965 70.04%)'
//                 // }}
//                 className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-hero-purple-radial text-white text-xs font-bold py-1 px-2 rounded-full">
//                   POPULAR
//                 </div>
//                 <h3 className="font-bold text-sm">Professional</h3>
//                 <div className="font-bold text-lg">
//                   ${billingCycle === 'monthly' ? pricingPlans.professional.monthly : pricingPlans.professional.annually}
//                   <span className="text-xs text-gray-600">/mo</span>
//                 </div>
//               </div>
//               <div className="text-center bg-white p-3 rounded-lg shadow-md">
//                 <h3 className="font-bold text-sm">Premium</h3>
//                 <div className="font-bold text-lg">
//                   ${billingCycle === 'monthly' ? pricingPlans.premium.monthly : pricingPlans.premium.annually}
//                   <span className="text-xs text-gray-600">/mo</span>
//                 </div>
//               </div>
//             </div>

//             {/* Comparison Table - Desktop */}
//             <div className="hidden lg:block border border-gray-200 rounded-lg overflow-hidden shadow-lg bg-white mb-16 sm:mb-20 lg:mb-24">
//               {comparisonFeatures.map((feature, i) => (
//                 <div 
//                   key={i} 
//                   className={`grid grid-cols-4 gap-4 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-purple-50 transition-colors duration-300`}
//                 >
//                   <div className="col-span-1 p-5 font-medium">{feature.name}</div>
//                   <div className="col-span-1 p-5 flex justify-center items-center text-center">
//                     {typeof feature.base === 'boolean' ? (
//                       feature.base ? (
//                         <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                         </svg>
//                       ) : (
//                         <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//                         </svg>
//                       )
//                     ) : (
//                       feature.base
//                     )}
//                   </div>
//                   <div className="col-span-1 p-5 flex justify-center items-center text-center">
//                     {typeof feature.professional === 'boolean' ? (
//                       feature.professional ? (
//                         <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                         </svg>
//                       ) : (
//                         <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//                         </svg>
//                       )
//                     ) : (
//                       feature.professional
//                     )}
//                   </div>
//                   <div className="col-span-1 p-5 flex justify-center items-center text-center">
//                     {typeof feature.premium === 'boolean' ? (
//                       feature.premium ? (
//                         <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                         </svg>
//                       ) : (
//                         <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//                         </svg>
//                       )
//                     ) : (
//                       feature.premium
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Mobile Comparison Table */}
//             <div className="lg:hidden space-y-4 mb-16 sm:mb-20 lg:mb-24">
//               {comparisonFeatures.map((feature, i) => (
//                 <div key={i} className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
//                   <h4 className="font-medium text-gray-800 mb-3 text-center">{feature.name}</h4>
//                   <div className="grid grid-cols-3 gap-2 text-center">
//                     <div className="p-2 bg-gray-50 rounded">
//                       <div className="text-xs text-gray-600 mb-1">Base</div>
//                       <div className="flex justify-center items-center">
//                         {typeof feature.base === 'boolean' ? (
//                           feature.base ? (
//                             <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                             </svg>
//                           ) : (
//                             <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//                             </svg>
//                           )
//                         ) : (
//                           <span className="text-sm font-medium">{feature.base}</span>
//                         )}
//                       </div>
//                     </div>
//                     <div className="p-2 bg-purple-50 rounded border border-purple-200">
//                       <div className="text-xs bg-hero-purple-radial bg-clip-text text-transparent mb-1 font-medium">Professional</div>
//                       <div className="flex justify-center items-center">
//                         {typeof feature.professional === 'boolean' ? (
//                           feature.professional ? (
//                             <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                             </svg>
//                           ) : (
//                             <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//                             </svg>
//                           )
//                         ) : (
//                           <span className="text-sm font-medium">{feature.professional}</span>
//                         )}
//                       </div>
//                     </div>
//                     <div className="p-2 bg-gray-50 rounded">
//                       <div className="text-xs text-gray-600 mb-1">Premium</div>
//                       <div className="flex justify-center items-center">
//                         {typeof feature.premium === 'boolean' ? (
//                           feature.premium ? (
//                             <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//                             </svg>
//                           ) : (
//                             <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//                             </svg>
//                           )
//                         ) : (
//                           <span className="text-sm font-medium">{feature.premium}</span>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* FAQ Section */}
//             <div className="mb-16 sm:mb-20 lg:mb-24">
//               {/* <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-purple-600 px-2">
//                 Frequently Asked Questions
//               </h2> */}
//               <FAQP />
//             </div>

//             {/* AboutJoin Component */}
//             <AboutJoin />
//           </div>
//         </div>

//         {/* Footer Component */}
//         <Footer />
//       </div>
//     </div>
//   );
// };

// export default PricingPage;

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------




import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AboutJoin from '../components/About/AboutJoin';
import Footer from '../components/Landingpage/Footer';
import FAQP from '../components/Landingpage/FAQP';
import NavBar from '../components/NavBar'; // Import the Navbar component
import { p } from 'framer-motion/client';

const PricingPage = () => {
  const [animate, setAnimate] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const [expandedRow, setExpandedRow] = useState(null);

  const toggleAccordion = (index) => {
    setExpandedRow(expandedRow === index ? null : index);
  };

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  // Toggle animation effect
  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 1000);
    return () => clearTimeout(timer);
  }, []);


  // Pricing data with single pricing
  const pricingPlans = {
    base: {
      price: 950,
      features: [
        "Lifetime valid SocialAddress account",
        "Access to Sam AI (Limited credits/day)",
        "Unlimited Links",
        "1 video embed + social icons",
        "Basic customization options",
        "QR code",
        "Quick Analytics",
        "Essential media storage"

      ]
    },
    professional: {
      price: 28,
      features: [
        "5 social profiles",
        "Advanced analytics",
        "3 user accounts",
        "Priority email support",
        "Premium templates",
        "50 posts per month",
        "Advanced scheduling"
      ]
    },
    premium: {
      price: '7,500',
      features: [
        "Full Access to SocialAddress ",
        "Sam AI Access (x credits/year) ",
        "Unlimited Content Blocks ",
        "Personalized PIX ",
        "Private Groups & Post Scheduler ",
        "Advanced Theme Customization ",
        "Save your Templates ",
        "Subscriber Data Collection",
        "Enhanced Analytics Dashboard ",
        "Smart Connect Cards ",
        " Dynamic QR Code ",
        // "PWA App " 


      ]
    }
  };



  const features1 = [
    {
      explanation: "Our system ensures lightning-fast processing with optimized algorithms."
    },
    {
      explanation: "The design is intuitive and easy to use for all types of users."
    },
    {
      explanation: "All data is encrypted and securely stored to prevent breaches."
    },
    {
      explanation: "You can tailor settings to match your specific workflow."
    }
  ];


  // Comparison table features
  const comparisonFeatures = [
    { name: "AI Tools / Automation", base: '✓(Limited Prompts)', professional: '✓', premium: "Adarsh", description: "" },
    { name: "Unlimited Links", base: '✓', professional: '✓', premium: 10, description: "You have a lot to share, that’s why we don’t put a limit on the number of links you can add to your SocialAddress." },
    { name: "Button & Font Color", base: '✓', professional: '✓', premium: "Unlimited", description: "Customize your button colours and choose the font colour that aligns with your brand." },
    { name: "Font Selection", base: "Limited", professional: "More Options", premium: "Complete", description: "Select Font that is aligns with your style." },
    { name: "Custom Backgrounds", base: "Only Solid", professional: "All Options", premium: "Custom", description: "Select the color of your SocialAddress’s background." },
    { name: "Save Theme", base: "⨉", professional: "✓", premium: "AI-Powered", description: "Save your Themes that match your brands vibe. " },
    { name: "Popup", base: "⨉", professional: "✓", premium: "24/7 Dedicated", description: "Add a popup and showcase your audiance about the latest update." },
    { name: "PIX", base: "⨉", professional: "✓", premium: true, description: "Upload images and Create your own PIX Gallery. " },
    { name: "SA Wall", base: "⨉", professional: "✓", premium: true, description: "" },
    { name: "Social Icons", base: "✓", professional: "✓", premium: true, description: "Make your socials simple to discover. " },
    { name: "Feed", base: "⨉", professional: "✓", premium: true, description: "" },
    { name: "Header Layout", base: "Only Classic", professional: "All options", description: "Make it easier for your visitors to find the content they’re looking for. With SocialAddress, you can group your links under custom headers to keep them organised." },
    { name: "Social Icons Style", base: "✓", professional: "✓", description: "Customize Social Icons Style " },
    { name: "Themes/Templates", base: "Default", professional: "More Options", description: "Selection of themes, fonts and buttons and fully customise the look and feel of your SocialAddress profile." },
    { name: "Layout Control", base: "Only Classic, Image Grid - 5", professional: "All options", description: "Select the layout that fits your style. " },
    { name: "Link", base: "Style - Only Solid, Radius - all options", professional: "All options", description: "Customize links Style that suits your brand." },
    { name: "Integrations - Video/Audio", base: "1 Video", professional: "Unlimited", description: "Integration for a video and audio." },
    { name: "Remove Platform Branding", base: "⨉", professional: "✓", description: "Let your brand shine. We don't mind. Use this feature to hide our logo at the top of your SocialAddress or in your QR code." },
    { name: "Scheduling", base: "⨉", professional: "✓", description: "Schedule date and time of posting an album and hiding an album." },
    { name: "Basic Analytics", base: "✓", professional: "✓", description: "Track total clicks and total SocialAddress views." },
    { name: "Detailed Analytics", base: "⨉", professional: "✓", description: "Collect email addresses and Sms directly from your SocialAddress to build and own your visitor list." },
    { name: "Subscribers", base: "People can subscribe, but button cannot be disabled", professional: "...", description: "People will subscribe and you will get a data in a backend. " },
    { name: "Share", base: "People can share, but button cannot be disabled", professional: "...", description: "People can share your SocialAddress with the Share Button.  " },
    { name: "Subscriber - Sign in google", base: "✓ But can’t see the data", professional: "✓", description: "People will subscribe and you will get a data in a backend. " },
    { name: "Export Analytics", base: "⨉", professional: "✓", description: "Export your analytics data directly in your google sheet. " },
    { name: "Security Groups", base: "⨉", professional: "✓", description: "" },
    { name: "Connect", base: "⨉", professional: "✓", description: "You will get your unique digital card that contains your Address, designation, photo, company's name etc." },
    { name: "Storage", base: "0.5 GB", professional: "2 GB", description: "You will have a storage for your SocialAddress that incldues video and audio.  " },
    { name: "Dynamic QR Code", base: "⨉", professional: "✓", description: "Drive offline traffic online with your unique SocialAddress QR code. Print it on packaging, products, menus, ads and more." },
    // { name: "PWA", base: "⨉", professional: "✓", description: "Link everything you are, anywhere you are, with the SocialAddress App for Android." },
    { name: "Support", base: "✓", professional: "✓", description: "Help is always on hand with our dedicated support team on email, call and messages." },

  ];

  return (
    <div className="min-h-screen bg-purple-50 font-Causten">
      {/* Sticky Navbar - Fixed at top */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <NavBar />
      </div>
      {/* <div> */}
      <div


        className="w-full px-1 flex items-center justify-center pt-[0px] bg-hero-purple-radial font-Causten 2xl:mt-[80px]"
        style={{
          height: '528px',
          // background: 'radial-gradient(45.66% 81.17% at 45.66% 55.86%, #F15A47 13.95%, #EF4965 70.04%)',
        }}


      >
        <div
          className="flex flex-col items-center justify-center text-center mx-auto font-Causten"
          style={{ gap: '18px' }}
        >
          <h2 className="text-white text-[32px] md:text-[40px] xl:text-[56px] font-semibold font-Causten text-center 3xl:text-7xl">
            Find the Right Plan for Your Needs
          </h2>
          <p className="text-white xl:text-[20px] text-base md:text-lg max-w-xl opacity-90 leading-relaxed font-Causten text-center 3xl:text-2xl">
            Select the plan that suits your needs. All plans include our feature with different levels of capability.

          </p>
        </div>
      </div>
      {/* Main content wrapper */}
      <div className="relative z-10 min-h-screen font-Causten">
        {/* Improved background with natural fade gradient - starts from very top */}
        <div className="absolute inset-0 w-full overflow-hidden font-Causten">
          {/* Main gradient background */}
          <div
            className="absolute top-0 left-0 right-0 w-full font-Causten"
            style={{
              // background: 'linear-gradient(to right, rgb(230,232,255), rgb(251,219,226))',
              height: '680px',
              zIndex: 0,
            }}
          />

          {/* Soft fade-out gradient overlay */}
          <div
            className="absolute top-0 left-0 right-0 w-full bg-purple-50 font-Causten"
            style={{
              // background: 'linear-gradient(to bottom, rgba(255,255,255,0) 60%, rgba(255,255,255,1) 100%)',
              // background:'#FFF6F6',
              height: '680px',
              zIndex: 1,
            }}
          />


        </div>

        {/* Main Content with padding to account for fixed navbar */}
        <div className="relative z-10 pt-20 max-sm:pt-[10px] px-4 sm:px-6 lg:px-8 max-w-7xl 3xl:max-w-none 3xl:px-14 mx-auto font-Causten">


          {/* Pricing Plans */}
          <div className="relative z-10 mb-12 sm:mb-16 lg:mb-20 mt-[50px] font-Causten">


            {/* Content section starts here */}
            <div className="relative z-10 sm:mt-[-60px] font-Causten">
              {/* Pricing Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 font-Causten">
                {/* Lifetime Free  */}
                <div
                  className={`border border-gray-200 bg-white rounded-2xl p-6 sm:p-8 flex flex-col h-full
                    transition-all duration-700 shadow-md font-Causten
                     ${hoveredCard === 'base' ? 'font-Causten transform -translate-y-3 sm:-translate-y-6 shadow-xl border-purple-200' : 'hover:shadow-xl hover:-translate-y-2 '} 
                    ${animate ? 'animate-pulse' : ''}`
                  }
                  onMouseEnter={() => setHoveredCard('base')}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="absolute font-Causten top-4 sm:top-6 right-4 sm:right-6 bg-purple-100 text-purple-600 rounded-full h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 ">
                    Lifetime Free
                  </div>
                  <h3 className="text-lg  sm:text-xl font-bold font-Causten mb-4 text-gray-800 3xl:text-2xl ">Lifetime Free </h3>
                  <div className="mb-4 font-Causten">
                    <div className="flex items-end font-Causten">
                      <span className={`text-3xl sm:text-3xl font-Causten lg:text-5xl xl:text-[48px] font-bold text-gray-800 transition-all duration-500 ${animate ? 'transform scale-110' : ''}`}>

                        ₹{pricingPlans.base.price}

                      </span>
                      {/* <span className="text-gray-600 ml-1 mb-1 text-sm sm:text-base font-Causten"> /year</span> */}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base font-Causten 3xl:text-2xl">Perfect for individuals</p>

                  <div className="space-y-3 sm:space-y-4 flex-grow mb-6 sm:mb-8 font-Causten">
                    {pricingPlans.base.features.map((feature, i) => (
                      <div key={i} className="flex items-center transition-all duration-300 font-Causten hover:transform hover:translate-x-1">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span className="text-sm sm:text-base  3xl:text-2xl" >{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-3 px-4 border border-gray-300 rounded-md bg-black text-white font-medium hover:bg-gray-50 transition-all duration-300 mt-auto  hover:text-purple-600 hover:shadow-md text-sm sm:text-base 3xl:text-xl">
                    Get started
                  </button>
                </div>

                {/* Professional Plan */}
                <div
                  className={`border-2 ${hoveredCard === 'professional' ? 'border-purple-400' : 'border-purple-200'
                    } bg-white rounded-2xl p-6 sm:p-8 flex flex-col h-full shadow-lg relative font-Causten
                    transform transition-all duration-700
                    ${animate ? 'scale-105 sm:scale-110' : hoveredCard === 'professional' ? 'scale-105 -translate-y-3 sm:-translate-y-6' : 'hover:-translate-y-4 hover:scale-105'}`
                  }
                  onMouseEnter={() => setHoveredCard('professional')}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="absolute -top-2 sm:-top-3 -right-2 sm:-right-3 bg-hero-purple-radial text-white text-xs font-bold py-1 sm:py-2 px-3 sm:px-4 rounded-full shadow-md transform rotate-6 transition-all duration-300 hover:rotate-12 font-Causten">
                    25% OFF
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 font-Causten 3xl:text-2xl">Pro</h3>
                  <div className="mb-4 font-Causten">
                    <div className="flex items-end">
                      <span className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 transition-all font-Causten duration-500 ${animate ? 'transform scale-110' : ''}`}>

                        ₹{pricingPlans.premium.price}
                        <span className="text-gray-600 ml-1 mb-1 text-sm sm:text-base font-light font-Causten"> /year</span>
                        <p className='text-2xl text-gray-600 font-light line-through font-Causten'>₹10,000</p>
                      </span>

                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base font-Causten 3xl:text-2xl">Ideal for growing businesses and teams</p>

                  <div className="space-y-3 sm:space-y-4 flex-grow mb-6 sm:mb-8 font-Causten">
                    {pricingPlans.premium.features.map((feature, i) => (
                      <div key={i} className="flex items-center transition-all duration-300 hover:transform hover:translate-x-1 font-Causten">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span className="text-sm sm:text-base 3xl:text-2xl">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full font-Causten py-3 px-4 bg-black  rounded-md text-white font-medium hover:opacity-90 transition-all duration-300 mt-auto shadow-md hover:shadow-lg transform hover:scale-105 text-sm sm:text-base 3xl:text-xl">
                    Get started
                  </button>
                </div>

                {/* Pro */}
                <div
                  className={`border border-gray-200 bg-white rounded-2xl p-6 sm:p-8 flex flex-col h-full sm:col-span-2 lg:col-span-1 font-Causten
                    transition-all duration-700 shadow-md
                    ${hoveredCard === 'premium' ? 'transform -translate-y-3 sm:-translate-y-6 shadow-xl border-purple-200' : 'hover:shadow-xl hover:-translate-y-2 font-Causten'} 
                    ${animate ? 'animate-pulse' : ''}`
                  }
                  onMouseEnter={() => setHoveredCard('premium')}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800 font-Causten 3xl:text-2xl">Premium Plan</h3>

                  <p className='mb-[10px] font-Causten 3xl:text-2xl'>Enterprise-grade flexibility, custom solutions, and priority support, designed just for you</p>
                  <button className="w-full py-3 px-4 border border-gray-300 rounded-md bg-black text-white font-medium hover:bg-gray-50 transition-all duration-300  hover:border-purple-300 hover:text-purple-600 hover:shadow-md text-sm sm:text-base font-Causten 3xl:text-xl">
                    Let's Talk
                  </button>

                </div>
              </div>


            </div>
          </div>

          {/* Plan Comparison */}
          <div className="relative z-10 mb-16 sm:mb-20 lg:mb-24 font-Causten">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 text-[black] px-2 font-Causten 3xl:text-6xl">
              Plan Comparison
            </h2>
            <p className="text-center text-gray-700 mb-8 sm:mb-12 max-w-2xl mx-auto px-4 text-sm sm:text-base font-Causten 3xl:text-2xl">
              Compare all features across plans to find the perfect fit for your business.
            </p>

            {/* Mobile-friendly Plan Headers */}
            {/* <div className="hidden lg:grid grid-cols-4 gap-4 mb-8 font-Causten"> */}
            {/* <div className='flex gap-[rem] text-right sm:ml-[50vw]  '>
            <div className="flex justify-end gap-4 mb-8 font-Causten sm:mr-[230px] 2xl:mr-[100px] ">
              <div className="col-span-1 font-Causten"></div>
              
              <div className="col-span-1 text-center bg-white p-6 rounded-lg shadow-md transform transition-transform duration-300 hover:-translate-y-1 font-Causten max-sm:hidden sm:mr-[100px]">
                <h3 className="font-bold text-lg font-Causten 3xl:text-4xl">Lifetime Free </h3>
                <p className="text-sm text-gray-600 mb-2 font-Causten 3xl:text-2xl">Perfect for individuals</p>
                <div className="font-bold font-Causten text-xl mb-4">
                  ₹{pricingPlans.base.price}
                  
                </div>
                <button className="w-full py-2 rounded-md bg-black font-Causten  text-white text-sm hover:opacity-90 transition-opacity duration-300">
                  Get started
                </button>
              </div>
              
              
              <div className="col-span-1 text-center bg-white font-Causten  p-6 rounded-lg shadow-md transform transition-transform duration-300 hover:-translate-y-1 max-sm:hidden ">
                <h3 className="font-bold text-lg font-Causten 3xl:text-4xl">Pro</h3>
                <p className="text-sm text-gray-600 mb-2 font-Causten 3xl:text-2xl">For large organizations</p>
                <div className="font-bold text-xl mb-4 font-Causten">
                  ₹{pricingPlans.premium.price}
                  <span className="text-sm text-gray-600">/year</span>
                </div>
                <button className="w-full py-2  rounded-md bg-black text-white text-sm hover:opacity-90 transition-opacity duration-300">
                  Get started
                </button>
              </div>
            </div>
            </div> */}
            <div className='flex '>

            </div>

            {/* Mobile Plan Headers */}
            {/* <div className="lg:hidden grid grid-cols-3 gap-2 mb-6 px-2"> */}
            <div className='flex justify-end lg:hidden gap-3 mb-6 px-2 font-Causten'>
              <div className="text-center bg-white p-3 rounded-lg shadow-md font-Causten">
                <h3 className="font-bold text-sm font-Causten">Lifetime Free</h3>
                <div className="font-bold text-lg font-Causten">
                  ₹{pricingPlans.base.price}
                  <span className="text-xs text-gray-600">/yr</span>
                </div>
              </div>
              <div className="text-center bg-white p-3 rounded-lg shadow-lg border-2 border-purple-200 relative">
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-hero-purple-radial text-white text-xs font-bold py-1 px-2 rounded-full">
                  25%OFF
                </div>
                <h3 className="font-bold text-sm">Pro</h3>
                <div className="font-bold text-lg font-Causten">
                  ₹{pricingPlans.premium.price}
                  <span className="text-xs text-gray-600">/yr</span>
                </div>
              </div>


            </div>

            {/* Comparison Table - Desktop */}
            <div className="hidden lg:block border border-gray-200 rounded-lg overflow-hidden shadow-lg font-Causten bg-white mb-16 sm:mb-20 lg:mb-24">

              {comparisonFeatures.map((feature, i) => (
                <div key={i} className="overflow-hidden font-Causten">
                  {/* Desktop Version */}

                  <div
                    className={`grid grid-cols-3 gap-4 cursor-pointer transition-colors duration-300 font-Causten${i % 2 === 0 ? ' bg-gray-50' : ' bg-white'
                      } hover:bg-purple-50 ${expandedRow === i ? ' bg-purple-50' : ''}`}
                    onClick={() => toggleAccordion(i)}
                  >
                    {/* Feature name with arrow */}
                    <div className="col-span-1 p-5 font-medium flex items-center font-Causten 3xl:text-2xl">
                      {feature.name}
                      <svg
                        className={`w-4 h-4 ml-2 transition-transform ${expandedRow === i ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>

                    {/* Base column */}
                    <div className="col-span-1 font-Causten p-5 flex justify-center items-center text-center 3xl:text-2xl">
                      {typeof feature.base === 'boolean' ? (
                        feature.base ? (
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                          </svg>
                        )
                      ) : (
                        feature.base
                      )}
                    </div>

                    {/* Professional column */}
                    <div className="col-span-1 p-5 flex font-Causten justify-center items-center text-center 3xl:text-2xl">
                      {typeof feature.professional === 'boolean' ? (
                        feature.professional ? (
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                          </svg>
                        )
                      ) : (
                        feature.professional
                      )}
                    </div>
                  </div>

                  {/* Accordion Content */}
                  {expandedRow === i && (
                    <div className="col-span-3 px-5 pb-4 bg-purple-25 border-t font-Causten border-purple-100">
                      <p className="text-sm text-gray-600 leading-relaxed font-Causten 3xl:text-2xl ">
                        {feature.description || "Additional information about this feature will be displayed here when you click on the row."}
                      </p>
                    </div>
                  )}

                  {/* Mobile Version */}
                  <div className="md:hidden">
                    <div
                      className={`cursor-pointer transition-colors duration-300 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                        } hover:bg-purple-50 ${expandedRow === i ? 'bg-purple-50' : ''}`}
                      onClick={() => toggleAccordion(i)}
                    >
                      <div className="p-4 font-Causten">
                        <div className="flex justify-between items-center mb-3 font-Causten">
                          <h4 className="font-medium text-gray-800 font-Causten">{feature.name}</h4>
                          <svg
                            className={`w-4 h-4 transition-transform font-Causten ${expandedRow === i ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                          </svg>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-center">
                          <div>
                            <div className="text-xs text-gray-500 mb-1 font-Causten">Base</div>
                            <div className="flex justify-center font-Causten">
                              {typeof feature.base === 'boolean' ? (
                                feature.base ? (
                                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                  </svg>
                                ) : (
                                  <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                  </svg>
                                )
                              ) : (
                                <span className="text-sm">{feature.base}</span>
                              )}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs text-gray-500 mb-1 font-Causten">Professional</div>
                            <div className="flex justify-center">
                              {typeof feature.professional === 'boolean' ? (
                                feature.professional ? (
                                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                  </svg>
                                ) : (
                                  <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                  </svg>
                                )
                              ) : (
                                <span className="text-sm font-Causten">{feature.professional}</span>
                              )}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs text-gray-500 mb-1 font-Causten">Premium</div>
                            <div className="flex justify-center font-Causten">
                              {typeof feature.premium === 'boolean' ? (
                                feature.premium ? (
                                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                  </svg>
                                ) : (
                                  <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                  </svg>
                                )
                              ) : (
                                <span className="text-sm">{feature.premium}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Accordion Content */}
                    {expandedRow === i && (
                      <div className="px-4 pb-4 bg-purple-25 border-t border-purple-100 font-Causten">
                        <p className="text-sm text-gray-600 leading-relaxed font-Causten">
                          {feature.explanation || "Additional information about this feature will be displayed here when you click on the row."}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>




            <div className="lg:hidden space-y-4 mb-16 sm:mb-20 lg:mb-24 font-Causten">
              {comparisonFeatures.map((feature, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hiddenfont-Causten">

                  <div
                    className="p-4 cursor-pointer hover:bg-gray-50 transition-colors font-Causten"
                    onClick={() => toggleAccordion(i)}
                  >
                    <div className="grid grid-cols-3 gap-2 text-center items-center relative font-Causten">

                      <h4 className="font-medium text-gray-800 font-Causten">{feature.name}</h4>


                      <div className="p-2 bg-gray-50 rounded font-Causten">
                        {typeof feature.base === 'boolean' ? (
                          feature.base ? (
                            <svg className="w-4 h-4 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          ) : (
                            <svg className="w-4 h-4 text-purple-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                          )
                        ) : (
                          <span className="text-sm font-medium font-Causten">{feature.base}</span>
                        )}
                      </div>


                      <div className="p-2 bg-gray-50 rounded font-Causten">
                        {typeof feature.premium === 'boolean' ? (
                          feature.premium ? (
                            <svg className="w-4 h-4 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          ) : (
                            <svg className="w-4 h-4 text-purple-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                          )
                        ) : (
                          <span className="text-sm font-medium">{feature.professional}</span>
                        )}
                      </div>


                      <div className="absolute right-[2px] top-1/2 transform -translate-y-1/2 ml-[2px]">
                        <svg
                          className={`w-4 h-4 transition-transform ${expandedRow === i ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                    </div>
                  </div>


                  {expandedRow === i && (
                    <div className="px-4 pb-4 bg-gray-50 border-t border-gray-200 font-Causten">
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {feature.description || "Additional information about this feature will be displayed here when you click on the row."}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* FAQ Section */}
            <div className="mb-[20px] sm:mb-[20px] lg:mb-[20px]">
              {/* <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-purple-600 px-2">
                Frequently Asked Questions
              </h2> */}
              <FAQP />
            </div>

            {/* AboutJoin Component */}
            {/* <AboutJoin /> */}
          </div>
        </div>

        {/* Footer Component */}
        <Footer />
      </div>
    </div>
  );
};

export default PricingPage;