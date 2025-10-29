// import React from 'react'
// import NavBar from '../components/NavBar'
// import FAQ from '../components/Landingpage/FAQ'
// import Footer from '../components/Landingpage/Footer'
// // import HeroSection from '../components/HeroSection'
// import FeaturesSectionN from '../components/Landingpage/FeaturesSectionN'
// import CreatorTestimonials from '../components/Landingpage/CreatorTestimonial'

// export default function ForCreator() {
//   return (
//     <div>
//       <NavBar />

//       <div
//         className="w-full flex flex-col  items-center justify-center  py-8 pt-20 bg-hero-purple-radial  "
//       >
//         {/* Main Content */}
//         <div className="flex flex-col items-center text-center z-10 relative px-6 mb-8 lg:mb-12">
//           <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
//             Designed for Creators.<br />
//             Built for Growth.
//           </h1>
//           <p className="text-white text-lg md:text-xl max-w-2xl opacity-90 leading-relaxed mb-8">
//             Whether you're a content creator, influencer, artist, or educator—Social
//             Address helps you bring your audience toher and monetize your presence.
//           </p>
//           <button className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 text-lg font-medium group">
//             Try Now
//             <svg
//               width="20"
//               height="20"
//               viewBox="0 0 16 16"
//               fill="none"
//               className="group-hover:translate-x-1 transition-transform duration-300"
//             >
//               <path
//                 d="M6 3L11 8L6 13"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>
//         </div>

//         {/* Big Container for all mockups */}
//         <div className='w-full flex  items-center justify-center max-xl:scale-80 max-lg:scale-50 '>
//           <div className='flex flex-col  justify-center items-end gap-[24px] max-h-[704px] max-w-[514px]'>

//             <div className=' w-[243px] h-[128px] rounded-[12px]'><img src="/assets/Creator/LI1.svg" alt="Mobile SVG" className=" " /></div>
//             <div className='bg-white w-[515px] h-[221px] rounded-[12px] max-sm:w-[245px] max-sm:h-[180px]'>
//               <div className='flex px-[8px] gap-[6px] justify-between'>
//                 <p className='text-[#27272A] mb-[10px] p-[10px] font-[600] text-[10px]'>Trend Chart</p>
//                 <div className='mt-[5px]'>
//                   <svg width="56" height="22" viewBox="0 0 56 22" fill="none" xmlns="http://www.w3.org/2000/svg">
//                     <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" fill="#F4F4F5" />
//                     <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" stroke="#D4D4D8" stroke-width="0.644745" />
//                     <path d="M13.3587 9.84234H12.6773C12.637 9.64636 12.5665 9.47418 12.4657 9.32581C12.3668 9.17745 12.2459 9.0529 12.1031 8.95216C11.962 8.84958 11.8054 8.77265 11.6332 8.72137C11.4611 8.67008 11.2816 8.64444 11.0947 8.64444C10.754 8.64444 10.4454 8.73052 10.1688 8.9027C9.89407 9.07488 9.67519 9.32856 9.51217 9.66376C9.35098 9.99895 9.27039 10.4102 9.27039 10.8974C9.27039 11.3846 9.35098 11.7958 9.51217 12.131C9.67519 12.4662 9.89407 12.7199 10.1688 12.8921C10.4454 13.0642 10.754 13.1503 11.0947 13.1503C11.2816 13.1503 11.4611 13.1247 11.6332 13.0734C11.8054 13.0221 11.962 12.9461 12.1031 12.8454C12.2459 12.7428 12.3668 12.6173 12.4657 12.4689C12.5665 12.3188 12.637 12.1466 12.6773 11.9524H13.3587C13.3074 12.24 13.214 12.4973 13.0784 12.7245C12.9429 12.9516 12.7744 13.1448 12.5729 13.3042C12.3714 13.4617 12.1452 13.5817 11.8942 13.6641C11.6451 13.7465 11.3786 13.7877 11.0947 13.7877C10.6148 13.7877 10.1881 13.6705 9.8144 13.4361C9.44074 13.2016 9.14675 12.8683 8.93245 12.436C8.71815 12.0037 8.61099 11.4908 8.61099 10.8974C8.61099 10.3039 8.71815 9.79106 8.93245 9.35878C9.14675 8.92651 9.44074 8.59315 9.8144 8.3587C10.1881 8.12424 10.6148 8.00702 11.0947 8.00702C11.3786 8.00702 11.6451 8.04823 11.8942 8.13065C12.1452 8.21308 12.3714 8.33397 12.5729 8.49332C12.7744 8.65085 12.9429 8.84317 13.0784 9.0703C13.214 9.29559 13.3074 9.55294 13.3587 9.84234ZM15.0202 8.08395V13.7108H14.3718V8.08395H15.0202ZM16.2078 13.7108V9.49066H16.8562V13.7108H16.2078ZM16.5375 8.78731C16.4111 8.78731 16.3021 8.74426 16.2106 8.65817C16.1208 8.57209 16.0759 8.4686 16.0759 8.34771C16.0759 8.22682 16.1208 8.12333 16.2106 8.03724C16.3021 7.95115 16.4111 7.90811 16.5375 7.90811C16.6639 7.90811 16.772 7.95115 16.8617 8.03724C16.9533 8.12333 16.9991 8.22682 16.9991 8.34771C16.9991 8.4686 16.9533 8.57209 16.8617 8.65817C16.772 8.74426 16.6639 8.78731 16.5375 8.78731ZM19.7583 13.7987C19.3626 13.7987 19.0219 13.7053 18.7362 13.5185C18.4505 13.3317 18.2307 13.0743 18.0768 12.7464C17.9229 12.4186 17.846 12.044 17.846 11.6227C17.846 11.1941 17.9248 10.8159 18.0823 10.488C18.2416 10.1583 18.4633 9.90096 18.7472 9.71596C19.0329 9.52913 19.3663 9.43571 19.7473 9.43571C20.044 9.43571 20.3114 9.49066 20.5495 9.60056C20.7877 9.71046 20.9827 9.86432 21.1348 10.0621C21.2868 10.26 21.3811 10.4908 21.4178 10.7545H20.7693C20.7199 10.5622 20.61 10.3918 20.4396 10.2435C20.2711 10.0933 20.044 10.0182 19.7583 10.0182C19.5055 10.0182 19.2839 10.0841 19.0934 10.216C18.9047 10.3461 18.7573 10.5301 18.651 10.7682C18.5466 11.0045 18.4944 11.282 18.4944 11.6007C18.4944 11.9268 18.5457 12.2107 18.6483 12.4525C18.7527 12.6942 18.8992 12.882 19.0879 13.0157C19.2784 13.1494 19.5018 13.2163 19.7583 13.2163C19.9268 13.2163 20.0797 13.187 20.2171 13.1283C20.3545 13.0697 20.4708 12.9855 20.566 12.8756C20.6613 12.7657 20.729 12.6338 20.7693 12.4799H21.4178C21.3811 12.729 21.2904 12.9534 21.1457 13.1531C21.0029 13.3509 20.8133 13.5084 20.577 13.6256C20.3426 13.741 20.0696 13.7987 19.7583 13.7987ZM22.9701 12.1722L22.9591 11.37H23.091L24.9373 9.49066H25.7396L23.7724 11.4799H23.7174L22.9701 12.1722ZM22.3656 13.7108V8.08395H23.014V13.7108H22.3656ZM25.0472 13.7108L23.3987 11.6227L23.8603 11.1721L25.8714 13.7108H25.0472ZM29.5634 10.4358L28.9809 10.6007C28.9443 10.5036 28.8902 10.4092 28.8188 10.3177C28.7492 10.2242 28.654 10.1473 28.5331 10.0869C28.4122 10.0264 28.2574 9.9962 28.0687 9.9962C27.8105 9.9962 27.5953 10.0557 27.4231 10.1748C27.2527 10.292 27.1676 10.4413 27.1676 10.6226C27.1676 10.7838 27.2262 10.9111 27.3434 11.0045C27.4606 11.0979 27.6438 11.1758 27.8929 11.2381L28.5193 11.3919C28.8967 11.4835 29.1778 11.6236 29.3628 11.8123C29.5478 11.9991 29.6403 12.24 29.6403 12.5349C29.6403 12.7767 29.5707 12.9928 29.4315 13.1833C29.2941 13.3738 29.1018 13.524 28.8545 13.6339C28.6073 13.7438 28.3197 13.7987 27.9918 13.7987C27.5614 13.7987 27.2051 13.7053 26.923 13.5185C26.641 13.3317 26.4624 13.0587 26.3873 12.6997L27.0027 12.5459C27.0613 12.773 27.1721 12.9433 27.3352 13.0569C27.5 13.1705 27.7152 13.2273 27.9808 13.2273C28.2831 13.2273 28.523 13.1631 28.7007 13.0349C28.8802 12.9049 28.9699 12.7492 28.9699 12.5679C28.9699 12.4213 28.9186 12.2986 28.8161 12.1997C28.7135 12.099 28.556 12.0239 28.3435 11.9744L27.6401 11.8095C27.2537 11.718 26.9697 11.576 26.7884 11.3837C26.6089 11.1895 26.5192 10.9468 26.5192 10.6556C26.5192 10.4175 26.586 10.2068 26.7197 10.0237C26.8553 9.84051 27.0394 9.69673 27.272 9.59232C27.5064 9.48792 27.772 9.43571 28.0687 9.43571C28.4864 9.43571 28.8142 9.5273 29.0524 9.71046C29.2923 9.89363 29.4626 10.1354 29.5634 10.4358Z" fill="black" />
//                     <path d="M43.9038 10.1362L41.7546 12.2854L39.6055 10.1362" stroke="black" stroke-width="0.967118" stroke-linecap="round" stroke-linejoin="round" />
//                   </svg>
//                 </div>



//               </div>
//               <p className='font-[400] font-inter text-[9.03px] leading-[12.89px] align-middle tracking-[0%] text-[#71717A] ml-[18px] mt-[-7px]'>Growth trend for last 6 weeks</p>
//               <img src="/assets/Creator/LI2.svg" alt="Mobile SVG" className=" mt-[12px] px-[5px]" />
//             </div>
//             {/* <div className='bg-white p-[12px] w-[218px] h-[307px] max-sm:w-[245px] flex flex-col rounded-[12px]'>
//               <img className='' src="/assets/Creator/LI3.svg" alt="Mobile SVG" />
//               <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[10px]'> Puma Jersey</p>
//               <button className=' self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'><span className='font-sans font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span></button>  
//             </div> */}
//             <div className='w-[218px] h-[307px] rounded-[12px] p-[12px] bg-white'>
//               <div
//                 className="  bg-[#FFFFFF]  max-w-[250px] "

//               >
//                 <img src="/assets/Creator/LI3.svg" alt="Mobile SVG" className=" max-sm:w-[220px] " />
//                 <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[18px]'> Puma Jersey</p>
//                 <button className=' self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'><span className='font-sans font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span></button>  
//               </div>
//             </div>

//           </div>
//           <div className='flex-shrink-0'><img src="/assets/Creator/Mobile.svg" alt="Mobile SVG" className="max-w-full h-auto max:sm-[w-800px]" /></div>
//           <div className='flex flex-col gap-[86px] max-sm:gap-[40px]'>
//             <div className='w-[218px] h-[307px] rounded-[12px] p-[12px] bg-white'>
//               <div
//                 className="  bg-[#FFFFFF]  max-w-[250px] "

//               >
//                 <img src="/assets/Creator/RI1.svg" alt="Mobile SVG" className=" max-sm:w-[220px] " />
//                 <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[18px]'> Puma Scoot</p>
//                 <button className=' self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'><span className='font-sans font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span></button>  
//               </div>
//             </div>
//             <div className='w-[385px] h-[182px] max-sm:w-[300px] max-sm:h-[140px] rounded-[12px] p-[8px] bg-white'>

//               <div className='max-sm:block'>My Posts</div>
//               <div className='flex  justify-evenly '>
//                 <img src="/assets/Creator/RI21.svg" alt="Mobile SVG" className="max-sm:w-[60px]" />
//                 <img src="/assets/Creator/RI22.svg" alt="Mobile SVG" className="max-sm:w-[60px]" />
//                 <img src="/assets/Creator/RI23.svg" alt="Mobile SVG" className="max-sm:w-[60px]" />
//                 <img src="/assets/Creator/RI24.svg" alt="Mobile SVG" className="max-sm:w-[60px]" />
//               </div>

//               {/* </div> */}

//             </div>
//           </div>
//         </div>
//       </div>


//       <FeaturesSectionN />
//       <CreatorTestimonials />
//       <FAQ />
//       <Footer />
//     </div>
//   )
// }


// import React, { useState, useEffect } from 'react';

// export default function ForCreator() {
//   const [animationPhase, setAnimationPhase] = useState(0);
//   // Phase 0: Left and right images visible
//   // Phase 1: Transition - images moving together
//   // Phase 2: Only mobile screen visible
//   // Phase 3: Transition back

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setAnimationPhase((prev) => (prev + 1) % 4);
//     }, 2000); // Change phase every 2 seconds

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div>
//       {/* NavBar component would go here */}
//             <div className="w-full flex flex-col items-center justify-center py-8 pt-20 bg-hero-purple-radial">
//         {/* Main Content */}
//         <div className="flex flex-col items-center text-center z-10 relative px-6 mb-8 lg:mb-12">
//           <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
//             Designed for Creators.<br />
//             Built for Growth.
//           </h1>
//           <p className="text-white text-lg md:text-xl max-w-2xl opacity-90 leading-relaxed mb-8">
//             Whether you're a content creator, influencer, artist, or educator—Social
//             Address helps you bring your audience together and monetize your presence.
//           </p>
//           <button className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 text-lg font-medium group">
//             Try Now
//             <svg
//               width="20"
//               height="20"
//               viewBox="0 0 16 16"
//               fill="none"
//               className="group-hover:translate-x-1 transition-transform duration-300"
//             >
//               <path
//                 d="M6 3L11 8L6 13"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>
//         </div>

//         {/* Big Container for all mockups */}
//         <div className='w-full flex items-center justify-center max-xl:scale-80 max-lg:scale-50'>

//           {/* Desktop and Tablet View - No Animation */}
//           <div className='hidden sm:flex items-center justify-center'>
//             <div className='flex flex-col justify-center items-end gap-[24px] max-h-[704px] max-w-[514px]'>
//               <div className='w-[243px] h-[128px] rounded-[12px]'>
//                 <img src="/assets/Creator/LI1.svg" alt="Mobile SVG" className="" />
//               </div>
//               <div className='bg-white w-[515px] h-[221px] rounded-[12px]'>
//                 <div className='flex px-[8px] gap-[6px] justify-between'>
//                   <p className='text-[#27272A] mb-[10px] p-[10px] font-[600] text-[10px]'>Trend Chart</p>
//                   <div className='mt-[5px]'>
//                     <svg width="56" height="22" viewBox="0 0 56 22" fill="none" xmlns="http://www.w3.org/2000/svg">
//                       <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" fill="#F4F4F5" />
//                       <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" stroke="#D4D4D8" strokeWidth="0.644745" />
//                       <path d="M13.3587 9.84234H12.6773C12.637 9.64636 12.5665 9.47418 12.4657 9.32581C12.3668 9.17745 12.2459 9.0529 12.1031 8.95216C11.962 8.84958 11.8054 8.77265 11.6332 8.72137C11.4611 8.67008 11.2816 8.64444 11.0947 8.64444C10.754 8.64444 10.4454 8.73052 10.1688 8.9027C9.89407 9.07488 9.67519 9.32856 9.51217 9.66376C9.35098 9.99895 9.27039 10.4102 9.27039 10.8974C9.27039 11.3846 9.35098 11.7958 9.51217 12.131C9.67519 12.4662 9.89407 12.7199 10.1688 12.8921C10.4454 13.0642 10.754 13.1503 11.0947 13.1503C11.2816 13.1503 11.4611 13.1247 11.6332 13.0734C11.8054 13.0221 11.962 12.9461 12.1031 12.8454C12.2459 12.7428 12.3668 12.6173 12.4657 12.4689C12.5665 12.3188 12.637 12.1466 12.6773 11.9524H13.3587C13.3074 12.24 13.214 12.4973 13.0784 12.7245C12.9429 12.9516 12.7744 13.1448 12.5729 13.3042C12.3714 13.4617 12.1452 13.5817 11.8942 13.6641C11.6451 13.7465 11.3786 13.7877 11.0947 13.7877C10.6148 13.7877 10.1881 13.6705 9.8144 13.4361C9.44074 13.2016 9.14675 12.8683 8.93245 12.436C8.71815 12.0037 8.61099 11.4908 8.61099 10.8974C8.61099 10.3039 8.71815 9.79106 8.93245 9.35878C9.14675 8.92651 9.44074 8.59315 9.8144 8.3587C10.1881 8.12424 10.6148 8.00702 11.0947 8.00702C11.3786 8.00702 11.6451 8.04823 11.8942 8.13065C12.1452 8.21308 12.3714 8.33397 12.5729 8.49332C12.7744 8.65085 12.9429 8.84317 13.0784 9.0703C13.214 9.29559 13.3074 9.55294 13.3587 9.84234ZM15.0202 8.08395V13.7108H14.3718V8.08395H15.0202ZM16.2078 13.7108V9.49066H16.8562V13.7108H16.2078ZM16.5375 8.78731C16.4111 8.78731 16.3021 8.74426 16.2106 8.65817C16.1208 8.57209 16.0759 8.4686 16.0759 8.34771C16.0759 8.22682 16.1208 8.12333 16.2106 8.03724C16.3021 7.95115 16.4111 7.90811 16.5375 7.90811C16.6639 7.90811 16.772 7.95115 16.8617 8.03724C16.9533 8.12333 16.9991 8.22682 16.9991 8.34771C16.9991 8.4686 16.9533 8.57209 16.8617 8.65817C16.772 8.74426 16.6639 8.78731 16.5375 8.78731ZM19.7583 13.7987C19.3626 13.7987 19.0219 13.7053 18.7362 13.5185C18.4505 13.3317 18.2307 13.0743 18.0768 12.7464C17.9229 12.4186 17.846 12.044 17.846 11.6227C17.846 11.1941 17.9248 10.8159 18.0823 10.488C18.2416 10.1583 18.4633 9.90096 18.7472 9.71596C19.0329 9.52913 19.3663 9.43571 19.7473 9.43571C20.044 9.43571 20.3114 9.49066 20.5495 9.60056C20.7877 9.71046 20.9827 9.86432 21.1348 10.0621C21.2868 10.26 21.3811 10.4908 21.4178 10.7545H20.7693C20.7199 10.5622 20.61 10.3918 20.4396 10.2435C20.2711 10.0933 20.044 10.0182 19.7583 10.0182C19.5055 10.0182 19.2839 10.0841 19.0934 10.216C18.9047 10.3461 18.7573 10.5301 18.651 10.7682C18.5466 11.0045 18.4944 11.282 18.4944 11.6007C18.4944 11.9268 18.5457 12.2107 18.6483 12.4525C18.7527 12.6942 18.8992 12.882 19.0879 13.0157C19.2784 13.1494 19.5018 13.2163 19.7583 13.2163C19.9268 13.2163 20.0797 13.187 20.2171 13.1283C20.3545 13.0697 20.4708 12.9855 20.566 12.8756C20.6613 12.7657 20.729 12.6338 20.7693 12.4799H21.4178C21.3811 12.729 21.2904 12.9534 21.1457 13.1531C21.0029 13.3509 20.8133 13.5084 20.577 13.6256C20.3426 13.741 20.0696 13.7987 19.7583 13.7987ZM22.9701 12.1722L22.9591 11.37H23.091L24.9373 9.49066H25.7396L23.7724 11.4799H23.7174L22.9701 12.1722ZM22.3656 13.7108V8.08395H23.014V13.7108H22.3656ZM25.0472 13.7108L23.3987 11.6227L23.8603 11.1721L25.8714 13.7108H25.0472ZM29.5634 10.4358L28.9809 10.6007C28.9443 10.5036 28.8902 10.4092 28.8188 10.3177C28.7492 10.2242 28.654 10.1473 28.5331 10.0869C28.4122 10.0264 28.2574 9.9962 28.0687 9.9962C27.8105 9.9962 27.5953 10.0557 27.4231 10.1748C27.2527 10.292 27.1676 10.4413 27.1676 10.6226C27.1676 10.7838 27.2262 10.9111 27.3434 11.0045C27.4606 11.0979 27.6438 11.1758 27.8929 11.2381L28.5193 11.3919C28.8967 11.4835 29.1778 11.6236 29.3628 11.8123C29.5478 11.9991 29.6403 12.24 29.6403 12.5349C29.6403 12.7767 29.5707 12.9928 29.4315 13.1833C29.2941 13.3738 29.1018 13.524 28.8545 13.6339C28.6073 13.7438 28.3197 13.7987 27.9918 13.7987C27.5614 13.7987 27.2051 13.7053 26.923 13.5185C26.641 13.3317 26.4624 13.0587 26.3873 12.6997L27.0027 12.5459C27.0613 12.773 27.1721 12.9433 27.3352 13.0569C27.5 13.1705 27.7152 13.2273 27.9808 13.2273C28.2831 13.2273 28.523 13.1631 28.7007 13.0349C28.8802 12.9049 28.9699 12.7492 28.9699 12.5679C28.9699 12.4213 28.9186 12.2986 28.8161 12.1997C28.7135 12.099 28.556 12.0239 28.3435 11.9744L27.6401 11.8095C27.2537 11.718 26.9697 11.576 26.7884 11.3837C26.6089 11.1895 26.5192 10.9468 26.5192 10.6556C26.5192 10.4175 26.586 10.2068 26.7197 10.0237C26.8553 9.84051 27.0394 9.69673 27.272 9.59232C27.5064 9.48792 27.772 9.43571 28.0687 9.43571C28.4864 9.43571 28.8142 9.5273 29.0524 9.71046C29.2923 9.89363 29.4626 10.1354 29.5634 10.4358Z" fill="black" />
//                       <path d="M43.9038 10.1362L41.7546 12.2854L39.6055 10.1362" stroke="black" strokeWidth="0.967118" strokeLinecap="round" strokeLinejoin="round" />
//                     </svg>
//                   </div>
//                 </div>
//                 <p className='font-[400] font-inter text-[9.03px] leading-[12.89px] align-middle tracking-[0%] text-[#71717A] ml-[18px] mt-[-7px]'>Growth trend for last 6 weeks</p>
//                 <img src="/assets/Creator/LI2.svg" alt="Mobile SVG" className="mt-[12px] px-[5px]" />
//               </div>
//               <div className='w-[218px] h-[307px] rounded-[12px] p-[12px] bg-white'>
//                 <div className="bg-[#FFFFFF] max-w-[250px]">
//                   <img src="/assets/Creator/LI3.svg" alt="Mobile SVG" className="" />
//                   <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[18px]'>Puma Jersey</p>
//                   <button className='self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'>
//                     <span className='font-sans font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span>
//                   </button>  
//                 </div>
//               </div>
//             </div>

//             <div className='flex-shrink-0'>
//               <img src="/assets/Creator/Mobile.svg" alt="Mobile SVG" className="max-w-full h-auto" />
//             </div>

//             <div className='flex flex-col gap-[86px]'>
//               <div className='w-[218px] h-[307px] rounded-[12px] p-[12px] bg-white'>
//                 <div className="bg-[#FFFFFF] max-w-[250px]">
//                   <img src="/assets/Creator/RI1.svg" alt="Mobile SVG" className="" />
//                   <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[18px]'>Puma Scoot</p>
//                   <button className='self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'>
//                     <span className='font-sans font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span>
//                   </button>  
//                 </div>
//               </div>
//               <div className='w-[385px] h-[182px] rounded-[12px] p-[8px] bg-white'>
//                 <div>My Posts</div>
//                 <div className='flex justify-evenly'>
//                   <img src="/assets/Creator/RI21.svg" alt="Mobile SVG" className="" />
//                   <img src="/assets/Creator/RI22.svg" alt="Mobile SVG" className="" />
//                   <img src="/assets/Creator/RI23.svg" alt="Mobile SVG" className="" />
//                   <img src="/assets/Creator/RI24.svg" alt="Mobile SVG" className="" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Mobile View - Animated */}
//           <div className='sm:hidden relative w-full h-[500px] overflow-hidden'>
//             {/* Left Side Images */}
//             <div 
//               className={`absolute left-0 top-0 flex flex-col justify-center items-end gap-[24px] transition-all duration-1000 ease-in-out ${
//                 animationPhase === 0 || animationPhase === 3 
//                   ? 'transform translate-x-0 opacity-100' 
//                   : animationPhase === 1 
//                   ? 'transform translate-x-[150px] opacity-70'
//                   : 'transform translate-x-[300px] opacity-0'
//               }`}
//             >
//               <div className='w-[120px] h-[64px] rounded-[8px]'>
//                 <img src="/assets/Creator/LI1.svg" alt="Mobile SVG" className="w-full h-full object-cover" />
//               </div>
//               <div className='bg-white w-[200px] h-[110px] rounded-[8px] p-2'>
//                 <div className='flex justify-between items-center mb-1'>
//                   <p className='text-[#27272A] font-[600] text-[8px]'>Trend Chart</p>
//                   <div className='text-[6px]'>📈</div>
//                 </div>
//                 <p className='font-[400] text-[6px] text-[#71717A]'>Growth trend</p>
//                 <img src="/assets/Creator/LI2.svg" alt="Chart" className="w-full mt-1" />
//               </div>
//               <div className='w-[110px] h-[150px] rounded-[8px] p-2 bg-white'>
//                 <img src="/assets/Creator/LI3.svg" alt="Product" className="w-full" />
//                 <p className='font-semibold text-[10px] pt-1'>Puma Jersey</p>
//                 <button className='bg-black text-white text-[8px] px-2 py-1 rounded mt-1'>
//                   Buy Now
//                 </button>  
//               </div>
//             </div>

//             {/* Mobile Screen */}
//             <div 
//               className={`absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out ${
//                 animationPhase === 2 
//                   ? 'scale-110 opacity-100 z-20' 
//                   : 'scale-100 opacity-80 z-10'
//               }`}
//             >
//               <img src="/assets/Creator/Mobile.svg" alt="Mobile SVG" className="w-[200px] h-auto" />
//             </div>

//             {/* Right Side Images */}
//             <div 
//               className={`absolute right-0 top-0 flex flex-col gap-[40px] transition-all duration-1000 ease-in-out ${
//                 animationPhase === 0 || animationPhase === 3
//                   ? 'transform translate-x-0 opacity-100' 
//                   : animationPhase === 1 
//                   ? 'transform translate-x-[-150px] opacity-70'
//                   : 'transform translate-x-[-300px] opacity-0'
//               }`}
//             >
//               <div className='w-[110px] h-[150px] rounded-[8px] p-2 bg-white mt-8'>
//                 <img src="/assets/Creator/RI1.svg" alt="Product" className="w-full" />
//                 <p className='font-semibold text-[10px] pt-1'>Puma Scoot</p>
//                 <button className='bg-black text-white text-[8px] px-2 py-1 rounded mt-1'>
//                   Buy Now
//                 </button>  
//               </div>
//               <div className='w-[150px] h-[90px] rounded-[8px] p-1 bg-white'>
//                 <div className='text-[8px] mb-1'>My Posts</div>
//                 <div className='flex justify-evenly'>
//                   <img src="/assets/Creator/RI21.svg" alt="Post" className="w-[25px]" />
//                   <img src="/assets/Creator/RI22.svg" alt="Post" className="w-[25px]" />
//                   <img src="/assets/Creator/RI23.svg" alt="Post" className="w-[25px]" />
//                   <img src="/assets/Creator/RI24.svg" alt="Post" className="w-[25px]" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Other components would go here */}
//       {/* <FeaturesSectionN />
//       <CreatorTestimonials />
//       <FAQ />
//       <Footer /> */}
//     </div>
//   );
// }



// import React, { useState, useEffect } from 'react'
// import NavBar from '../components/NavBar'
// import FAQ from '../components/Landingpage/FAQ'
// import Footer from '../components/Landingpage/Footer'
// import FeaturesSectionN from '../components/Landingpage/FeaturesSectionN'
// import CreatorTestimonials from '../components/Landingpage/CreatorTestimonial'

// export default function ForCreator() {
//   const [showMobile, setShowMobile] = useState(false)

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setShowMobile(prev => !prev)
//     }, 4000) // Switch every 4 seconds

//     return () => clearInterval(interval)
//   }, [])

//   return (
//     <div>
//       <NavBar />

//       <div className="w-full flex flex-col items-center justify-center py-8 pt-20 bg-hero-purple-radial">
//         {/* Main Content */}
//         <div className="flex flex-col items-center text-center z-10 relative px-6 mb-8 lg:mb-12">
//           <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
//             Designed for Creators.<br />
//             Built for Growth.
//           </h1>
//           <p className="text-white text-lg md:text-xl max-w-2xl opacity-90 leading-relaxed mb-8">
//             Whether you're a content creator, influencer, artist, or educator—Social
//             Address helps you bring your audience together and monetize your presence.
//           </p>
//           <button className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 text-lg font-medium group">
//             Try Now
//             <svg
//               width="20"
//               height="20"
//               viewBox="0 0 16 16"
//               fill="none"
//               className="group-hover:translate-x-1 transition-transform duration-300"
//             >
//               <path
//                 d="M6 3L11 8L6 13"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>
//         </div>

//         {/* Big Container for all mockups */}
//         <div className='w-full flex items-center justify-center max-xl:scale-80 max-lg:scale-50 relative min-h-[704px]'>
//           {/* Desktop View - Always visible on larger screens */}
//           <div className='hidden sm:flex items-center justify-center'>
//             <div className='flex flex-col justify-center items-end gap-[24px] max-h-[704px] max-w-[514px]'>
//               <div className='w-[243px] h-[128px] rounded-[12px]'>
//                 <img src="/assets/Creator/LI1.svg" alt="Mobile SVG" className="" />
//               </div>
//               <div className='bg-white w-[515px] h-[221px] rounded-[12px]'>
//                 <div className='flex px-[8px] gap-[6px] justify-between'>
//                   <p className='text-[#27272A] mb-[10px] p-[10px] font-[600] text-[10px]'>Trend Chart</p>
//                   <div className='mt-[5px]'>
//                     <svg width="56" height="22" viewBox="0 0 56 22" fill="none" xmlns="http://www.w3.org/2000/svg">
//                       <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" fill="#F4F4F5" />
//                       <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" stroke="#D4D4D8" strokeWidth="0.644745" />
//                       <path d="M13.3587 9.84234H12.6773C12.637 9.64636 12.5665 9.47418 12.4657 9.32581C12.3668 9.17745 12.2459 9.0529 12.1031 8.95216C11.962 8.84958 11.8054 8.77265 11.6332 8.72137C11.4611 8.67008 11.2816 8.64444 11.0947 8.64444C10.754 8.64444 10.4454 8.73052 10.1688 8.9027C9.89407 9.07488 9.67519 9.32856 9.51217 9.66376C9.35098 9.99895 9.27039 10.4102 9.27039 10.8974C9.27039 11.3846 9.35098 11.7958 9.51217 12.131C9.67519 12.4662 9.89407 12.7199 10.1688 12.8921C10.4454 13.0642 10.754 13.1503 11.0947 13.1503C11.2816 13.1503 11.4611 13.1247 11.6332 13.0734C11.8054 13.0221 11.962 12.9461 12.1031 12.8454C12.2459 12.7428 12.3668 12.6173 12.4657 12.4689C12.5665 12.3188 12.637 12.1466 12.6773 11.9524H13.3587C13.3074 12.24 13.214 12.4973 13.0784 12.7245C12.9429 12.9516 12.7744 13.1448 12.5729 13.3042C12.3714 13.4617 12.1452 13.5817 11.8942 13.6641C11.6451 13.7465 11.3786 13.7877 11.0947 13.7877C10.6148 13.7877 10.1881 13.6705 9.8144 13.4361C9.44074 13.2016 9.14675 12.8683 8.93245 12.436C8.71815 12.0037 8.61099 11.4908 8.61099 10.8974C8.61099 10.3039 8.71815 9.79106 8.93245 9.35878C9.14675 8.92651 9.44074 8.59315 9.8144 8.3587C10.1881 8.12424 10.6148 8.00702 11.0947 8.00702C11.3786 8.00702 11.6451 8.04823 11.8942 8.13065C12.1452 8.21308 12.3714 8.33397 12.5729 8.49332C12.7744 8.65085 12.9429 8.84317 13.0784 9.0703C13.214 9.29559 13.3074 9.55294 13.3587 9.84234ZM15.0202 8.08395V13.7108H14.3718V8.08395H15.0202ZM16.2078 13.7108V9.49066H16.8562V13.7108H16.2078ZM16.5375 8.78731C16.4111 8.78731 16.3021 8.74426 16.2106 8.65817C16.1208 8.57209 16.0759 8.4686 16.0759 8.34771C16.0759 8.22682 16.1208 8.12333 16.2106 8.03724C16.3021 7.95115 16.4111 7.90811 16.5375 7.90811C16.6639 7.90811 16.772 7.95115 16.8617 8.03724C16.9533 8.12333 16.9991 8.22682 16.9991 8.34771C16.9991 8.4686 16.9533 8.57209 16.8617 8.65817C16.772 8.74426 16.6639 8.78731 16.5375 8.78731ZM19.7583 13.7987C19.3626 13.7987 19.0219 13.7053 18.7362 13.5185C18.4505 13.3317 18.2307 13.0743 18.0768 12.7464C17.9229 12.4186 17.846 12.044 17.846 11.6227C17.846 11.1941 17.9248 10.8159 18.0823 10.488C18.2416 10.1583 18.4633 9.90096 18.7472 9.71596C19.0329 9.52913 19.3663 9.43571 19.7473 9.43571C20.044 9.43571 20.3114 9.49066 20.5495 9.60056C20.7877 9.71046 20.9827 9.86432 21.1348 10.0621C21.2868 10.26 21.3811 10.4908 21.4178 10.7545H20.7693C20.7199 10.5622 20.61 10.3918 20.4396 10.2435C20.2711 10.0933 20.044 10.0182 19.7583 10.0182C19.5055 10.0182 19.2839 10.0841 19.0934 10.216C18.9047 10.3461 18.7573 10.5301 18.651 10.7682C18.5466 11.0045 18.4944 11.282 18.4944 11.6007C18.4944 11.9268 18.5457 12.2107 18.6483 12.4525C18.7527 12.6942 18.8992 12.882 19.0879 13.0157C19.2784 13.1494 19.5018 13.2163 19.7583 13.2163C19.9268 13.2163 20.0797 13.187 20.2171 13.1283C20.3545 13.0697 20.4708 12.9855 20.566 12.8756C20.6613 12.7657 20.729 12.6338 20.7693 12.4799H21.4178C21.3811 12.729 21.2904 12.9534 21.1457 13.1531C21.0029 13.3509 20.8133 13.5084 20.577 13.6256C20.3426 13.741 20.0696 13.7987 19.7583 13.7987ZM22.9701 12.1722L22.9591 11.37H23.091L24.9373 9.49066H25.7396L23.7724 11.4799H23.7174L22.9701 12.1722ZM22.3656 13.7108V8.08395H23.014V13.7108H22.3656ZM25.0472 13.7108L23.3987 11.6227L23.8603 11.1721L25.8714 13.7108H25.0472ZM29.5634 10.4358L28.9809 10.6007C28.9443 10.5036 28.8902 10.4092 28.8188 10.3177C28.7492 10.2242 28.654 10.1473 28.5331 10.0869C28.4122 10.0264 28.2574 9.9962 28.0687 9.9962C27.8105 9.9962 27.5953 10.0557 27.4231 10.1748C27.2527 10.292 27.1676 10.4413 27.1676 10.6226C27.1676 10.7838 27.2262 10.9111 27.3434 11.0045C27.4606 11.0979 27.6438 11.1758 27.8929 11.2381L28.5193 11.3919C28.8967 11.4835 29.1778 11.6236 29.3628 11.8123C29.5478 11.9991 29.6403 12.24 29.6403 12.5349C29.6403 12.7767 29.5707 12.9928 29.4315 13.1833C29.2941 13.3738 29.1018 13.524 28.8545 13.6339C28.6073 13.7438 28.3197 13.7987 27.9918 13.7987C27.5614 13.7987 27.2051 13.7053 26.923 13.5185C26.641 13.3317 26.4624 13.0587 26.3873 12.6997L27.0027 12.5459C27.0613 12.773 27.1721 12.9433 27.3352 13.0569C27.5 13.1705 27.7152 13.2273 27.9808 13.2273C28.2831 13.2273 28.523 13.1631 28.7007 13.0349C28.8802 12.9049 28.9699 12.7492 28.9699 12.5679C28.9699 12.4213 28.9186 12.2986 28.8161 12.1997C28.7135 12.099 28.556 12.0239 28.3435 11.9744L27.6401 11.8095C27.2537 11.718 26.9697 11.576 26.7884 11.3837C26.6089 11.1895 26.5192 10.9468 26.5192 10.6556C26.5192 10.4175 26.586 10.2068 26.7197 10.0237C26.8553 9.84051 27.0394 9.69673 27.272 9.59232C27.5064 9.48792 27.772 9.43571 28.0687 9.43571C28.4864 9.43571 28.8142 9.5273 29.0524 9.71046C29.2923 9.89363 29.4626 10.1354 29.5634 10.4358Z" fill="black" />
//                       <path d="M43.9038 10.1362L41.7546 12.2854L39.6055 10.1362" stroke="black" strokeWidth="0.967118" strokeLinecap="round" strokeLinejoin="round" />
//                     </svg>
//                   </div>
//                 </div>
//                 <p className='font-[400] font-inter text-[9.03px] leading-[12.89px] align-middle tracking-[0%] text-[#71717A] ml-[18px] mt-[-7px]'>Growth trend for last 6 weeks</p>
//                 <img src="/assets/Creator/LI2.svg" alt="Mobile SVG" className="mt-[12px] px-[5px]" />
//               </div>
//               <div className='w-[218px] h-[307px] rounded-[12px] p-[12px] bg-white'>
//                 <div className="bg-[#FFFFFF] max-w-[250px]">
//                   <img src="/assets/Creator/LI3.svg" alt="Mobile SVG" className="" />
//                   <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[18px]'> Puma Jersey</p>
//                   <button className='self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'>
//                     <span className='font-sans font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span>
//                   </button>
//                 </div>
//               </div>
//             </div>

//             <div className='flex-shrink-0'>
//               <img src="/assets/Creator/Mobile.svg" alt="Mobile SVG" className="max-w-full h-auto" />
//             </div>

//             <div className='flex flex-col gap-[86px]'>
//               <div className='w-[218px] h-[307px] rounded-[12px] p-[12px] bg-white'>
//                 <div className="bg-[#FFFFFF] max-w-[250px]">
//                   <img src="/assets/Creator/RI1.svg" alt="Mobile SVG" className="" />
//                   <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[18px]'> Puma Scoot</p>
//                   <button className='self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'>
//                     <span className='font-sans font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span>
//                   </button>
//                 </div>
//               </div>
//               <div className='w-[385px] h-[182px] rounded-[12px] p-[8px] bg-white'>
//                 <div className='mb-4'>My Posts</div>
//                 <div className='flex justify-evenly'>
//                   <img src="/assets/Creator/RI21.svg" alt="Mobile SVG" className="" />
//                   <img src="/assets/Creator/RI22.svg" alt="Mobile SVG" className="" />
//                   <img src="/assets/Creator/RI23.svg" alt="Mobile SVG" className="" />
//                   <img src="/assets/Creator/RI24.svg" alt="Mobile SVG" className="" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Mobile Animated View - Only visible on small screens */}
//           <div className='sm:hidden relative w-full flex justify-center items-center'>
//             {/* Left Side Images */}
//             <div className={`absolute left-4 flex flex-col justify-center items-end gap-[24px] transition-all duration-1000 ease-in-out ${
//               showMobile 
//                 ? 'opacity-0 blur-md translate-x-[-100px] pointer-events-none' 
//                 : 'opacity-100 blur-none translate-x-0'
//             }`}>
//               <div className='w-[120px] h-[64px] rounded-[12px]'>
//                 <img src="/assets/Creator/LI1.svg" alt="Mobile SVG" className="w-full h-full object-cover" />
//               </div>
//               <div className='bg-white w-[245px] h-[140px] rounded-[12px] p-2'>
//                 <div className='flex px-[4px] gap-[3px] justify-between'>
//                   <p className='text-[#27272A] mb-[5px] p-[5px] font-[600] text-[8px]'>Trend Chart</p>
//                   <div className='mt-[3px]'>
//                     <svg width="28" height="11" viewBox="0 0 56 22" fill="none" xmlns="http://www.w3.org/2000/svg">
//                       <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" fill="#F4F4F5" />
//                       <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" stroke="#D4D4D8" strokeWidth="0.644745" />
//                       <path d="M43.9038 10.1362L41.7546 12.2854L39.6055 10.1362" stroke="black" strokeWidth="0.967118" strokeLinecap="round" strokeLinejoin="round" />
//                     </svg>
//                   </div>
//                 </div>
//                 <p className='font-[400] font-inter text-[7px] leading-[10px] text-[#71717A] ml-[9px] mt-[-4px]'>Growth trend for last 6 weeks</p>
//                 <img src="/assets/Creator/LI2.svg" alt="Mobile SVG" className="mt-[6px] px-[3px] w-full" />
//               </div>
//               <div className='w-[109px] h-[153px] rounded-[12px] p-[6px] bg-white'>
//                 <div className="bg-[#FFFFFF]">
//                   <img src="/assets/Creator/LI3.svg" alt="Mobile SVG" className="w-full" />
//                   <p className='font-inter font-semibold text-[8px] leading-3 pt-[9px]'>Puma Jersey</p>
//                   <button className='mt-2 px-[6px] py-[4px] rounded-[7px] bg-black text-white flex items-center'>
//                     <span className='font-sans text-[6px]'>Buy Now</span>
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Mobile Screen */}
//             <div className={`transition-all duration-1000 ease-in-out ${
//               showMobile 
//                 ? 'opacity-100 blur-none scale-100' 
//                 : 'opacity-0 blur-md scale-75 pointer-events-none'
//             }`}>
//               <img src="/assets/Creator/Mobile.svg" alt="Mobile SVG" className="w-[300px] h-auto" />
//             </div>

//             {/* Right Side Images */}
//             <div className={`absolute right-4 flex flex-col gap-[43px] transition-all duration-1000 ease-in-out ${
//               showMobile 
//                 ? 'opacity-0 blur-md translate-x-[100px] pointer-events-none' 
//                 : 'opacity-100 blur-none translate-x-0'
//             }`}>
//               <div className='w-[109px] h-[153px] rounded-[12px] p-[6px] bg-white'>
//                 <div className="bg-[#FFFFFF]">
//                   <img src="/assets/Creator/RI1.svg" alt="Mobile SVG" className="w-full" />
//                   <p className='font-inter font-semibold text-[8px] leading-3 pt-[9px]'>Puma Scoot</p>
//                   <button className='mt-2 px-[6px] py-[4px] rounded-[7px] bg-black text-white flex items-center'>
//                     <span className='font-sans text-[6px]'>Buy Now</span>
//                   </button>
//                 </div>
//               </div>
//               <div className='w-[192px] h-[91px] rounded-[12px] p-[4px] bg-white'>
//                 <div className='text-[8px] mb-2'>My Posts</div>
//                 <div className='flex justify-evenly'>
//                   <img src="/assets/Creator/RI21.svg" alt="Mobile SVG" className="w-[30px]" />
//                   <img src="/assets/Creator/RI22.svg" alt="Mobile SVG" className="w-[30px]" />
//                   <img src="/assets/Creator/RI23.svg" alt="Mobile SVG" className="w-[30px]" />
//                   <img src="/assets/Creator/RI24.svg" alt="Mobile SVG" className="w-[30px]" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <FeaturesSectionN />
//       <CreatorTestimonials />
//       <FAQ />
//       <Footer />
//     </div>
//   )
// }


import React, { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import NavBar from '../components/NavBar'
import FAQC from '../components/Landingpage/FAQC'
import Footer from '../components/Landingpage/Footer'
import FeaturesSectionNC from '../components/Landingpage/FeaturesSectionNC'
import CreatorTestimonials from '../components/Landingpage/CreatorTestimonial'

export default function ForCreator() {
  const [showMobile, setShowMobile] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setShowMobile(prev => !prev)
    }, 4000) // Switch every 4 seconds

    return () => clearInterval(interval)
  }, [])

  const navigate = useNavigate();
  return (
    <div>
      <NavBar />

      {/* <div className="w-full flex flex-col items-center justify-center py-8 pt-20 bg-hero-purple-radial"> */}
      <div className="w-full flex flex-col items-center justify-center py-4 pt-10 sm:py-8 sm:pt-20 bg-hero-purple-radial ">

        {/* Main Content */}
        <div className="flex flex-col items-center text-center z-10 relative px-6 mb-8 lg:mb-12">
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight mt-[40px] font-Causten text-center 2xl:text-8xl">
            Designed for Creators.<br />
            Built for Growth.
          </h1>
          <p className="text-white text-lg md:text-xl max-w-2xl opacity-90 leading-relaxed mb-8 font-Causten 2xl:text-3xl">
            From influencers to educators, SocialAddress unites your audience and helps you monetize your presence.

          </p>
                   <button onClick={() => navigate("/signup")} className= 'flex justify-between items-center  bg-black text-white  w-[135px] h-[48px]  3xl:w-[180px] 3xl:h-[68px] text-[16px] 3xl:text-[24px] font-[400] py-[12px] max-sm:py-[5px] px-[24px] max-sm:px-[15px] max-sm:w-[100px] max-sm:h-[30px] max-sm:text-[12px] rounded-[12px] onClick={() => navigate("/signup")}'>
                     Try Now
                     <svg  viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className=' 3xl:h-[24px] 3xl:w-[24px] w-[20px] h-[20px]'>
<path d="M4.66699 10H16.3337M16.3337 10L11.3337 5M16.3337 10L11.3337 15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


          </button>
        </div>

        {/* Big Container for all mockups */}
        {/* <div className='w-full flex items-center justify-center max-xl:scale-80 max-lg:scale-50 relative min-h-[704px]'> */}
          <div className='w-full flex items-center justify-center max-xl:scale-80 max-lg:scale-50 relative min-h-[500px] sm:min-h-[704px]'>

          {/* Desktop View - Always visible on larger screens */}
          <div className='hidden sm:flex items-center justify-center'>
            <div className='flex flex-col justify-center items-end gap-[24px] max-h-[704px] max-w-[514px]'>
              <div className='w-[243px] h-[128px] rounded-[12px]'>
                <img src="/assets/Creator/LI1.svg" alt="Mobile SVG" className="" />
              </div>
              <div className='bg-white w-[515px] h-[221px] rounded-[12px]'>
                <div className='flex px-[8px] gap-[6px] justify-between'>
                  <p className='text-[#27272A] mb-[10px] p-[10px] font-[600] text-[10px]'>Trend Chart</p>
                  <div className='mt-[5px]'>
                    <svg width="56" height="22" viewBox="0 0 56 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" fill="#F4F4F5" />
                      <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" stroke="#D4D4D8" strokeWidth="0.644745" />
                      <path d="M13.3587 9.84234H12.6773C12.637 9.64636 12.5665 9.47418 12.4657 9.32581C12.3668 9.17745 12.2459 9.0529 12.1031 8.95216C11.962 8.84958 11.8054 8.77265 11.6332 8.72137C11.4611 8.67008 11.2816 8.64444 11.0947 8.64444C10.754 8.64444 10.4454 8.73052 10.1688 8.9027C9.89407 9.07488 9.67519 9.32856 9.51217 9.66376C9.35098 9.99895 9.27039 10.4102 9.27039 10.8974C9.27039 11.3846 9.35098 11.7958 9.51217 12.131C9.67519 12.4662 9.89407 12.7199 10.1688 12.8921C10.4454 13.0642 10.754 13.1503 11.0947 13.1503C11.2816 13.1503 11.4611 13.1247 11.6332 13.0734C11.8054 13.0221 11.962 12.9461 12.1031 12.8454C12.2459 12.7428 12.3668 12.6173 12.4657 12.4689C12.5665 12.3188 12.637 12.1466 12.6773 11.9524H13.3587C13.3074 12.24 13.214 12.4973 13.0784 12.7245C12.9429 12.9516 12.7744 13.1448 12.5729 13.3042C12.3714 13.4617 12.1452 13.5817 11.8942 13.6641C11.6451 13.7465 11.3786 13.7877 11.0947 13.7877C10.6148 13.7877 10.1881 13.6705 9.8144 13.4361C9.44074 13.2016 9.14675 12.8683 8.93245 12.436C8.71815 12.0037 8.61099 11.4908 8.61099 10.8974C8.61099 10.3039 8.71815 9.79106 8.93245 9.35878C9.14675 8.92651 9.44074 8.59315 9.8144 8.3587C10.1881 8.12424 10.6148 8.00702 11.0947 8.00702C11.3786 8.00702 11.6451 8.04823 11.8942 8.13065C12.1452 8.21308 12.3714 8.33397 12.5729 8.49332C12.7744 8.65085 12.9429 8.84317 13.0784 9.0703C13.214 9.29559 13.3074 9.55294 13.3587 9.84234ZM15.0202 8.08395V13.7108H14.3718V8.08395H15.0202ZM16.2078 13.7108V9.49066H16.8562V13.7108H16.2078ZM16.5375 8.78731C16.4111 8.78731 16.3021 8.74426 16.2106 8.65817C16.1208 8.57209 16.0759 8.4686 16.0759 8.34771C16.0759 8.22682 16.1208 8.12333 16.2106 8.03724C16.3021 7.95115 16.4111 7.90811 16.5375 7.90811C16.6639 7.90811 16.772 7.95115 16.8617 8.03724C16.9533 8.12333 16.9991 8.22682 16.9991 8.34771C16.9991 8.4686 16.9533 8.57209 16.8617 8.65817C16.772 8.74426 16.6639 8.78731 16.5375 8.78731ZM19.7583 13.7987C19.3626 13.7987 19.0219 13.7053 18.7362 13.5185C18.4505 13.3317 18.2307 13.0743 18.0768 12.7464C17.9229 12.4186 17.846 12.044 17.846 11.6227C17.846 11.1941 17.9248 10.8159 18.0823 10.488C18.2416 10.1583 18.4633 9.90096 18.7472 9.71596C19.0329 9.52913 19.3663 9.43571 19.7473 9.43571C20.044 9.43571 20.3114 9.49066 20.5495 9.60056C20.7877 9.71046 20.9827 9.86432 21.1348 10.0621C21.2868 10.26 21.3811 10.4908 21.4178 10.7545H20.7693C20.7199 10.5622 20.61 10.3918 20.4396 10.2435C20.2711 10.0933 20.044 10.0182 19.7583 10.0182C19.5055 10.0182 19.2839 10.0841 19.0934 10.216C18.9047 10.3461 18.7573 10.5301 18.651 10.7682C18.5466 11.0045 18.4944 11.282 18.4944 11.6007C18.4944 11.9268 18.5457 12.2107 18.6483 12.4525C18.7527 12.6942 18.8992 12.882 19.0879 13.0157C19.2784 13.1494 19.5018 13.2163 19.7583 13.2163C19.9268 13.2163 20.0797 13.187 20.2171 13.1283C20.3545 13.0697 20.4708 12.9855 20.566 12.8756C20.6613 12.7657 20.729 12.6338 20.7693 12.4799H21.4178C21.3811 12.729 21.2904 12.9534 21.1457 13.1531C21.0029 13.3509 20.8133 13.5084 20.577 13.6256C20.3426 13.741 20.0696 13.7987 19.7583 13.7987ZM22.9701 12.1722L22.9591 11.37H23.091L24.9373 9.49066H25.7396L23.7724 11.4799H23.7174L22.9701 12.1722ZM22.3656 13.7108V8.08395H23.014V13.7108H22.3656ZM25.0472 13.7108L23.3987 11.6227L23.8603 11.1721L25.8714 13.7108H25.0472ZM29.5634 10.4358L28.9809 10.6007C28.9443 10.5036 28.8902 10.4092 28.8188 10.3177C28.7492 10.2242 28.654 10.1473 28.5331 10.0869C28.4122 10.0264 28.2574 9.9962 28.0687 9.9962C27.8105 9.9962 27.5953 10.0557 27.4231 10.1748C27.2527 10.292 27.1676 10.4413 27.1676 10.6226C27.1676 10.7838 27.2262 10.9111 27.3434 11.0045C27.4606 11.0979 27.6438 11.1758 27.8929 11.2381L28.5193 11.3919C28.8967 11.4835 29.1778 11.6236 29.3628 11.8123C29.5478 11.9991 29.6403 12.24 29.6403 12.5349C29.6403 12.7767 29.5707 12.9928 29.4315 13.1833C29.2941 13.3738 29.1018 13.524 28.8545 13.6339C28.6073 13.7438 28.3197 13.7987 27.9918 13.7987C27.5614 13.7987 27.2051 13.7053 26.923 13.5185C26.641 13.3317 26.4624 13.0587 26.3873 12.6997L27.0027 12.5459C27.0613 12.773 27.1721 12.9433 27.3352 13.0569C27.5 13.1705 27.7152 13.2273 27.9808 13.2273C28.2831 13.2273 28.523 13.1631 28.7007 13.0349C28.8802 12.9049 28.9699 12.7492 28.9699 12.5679C28.9699 12.4213 28.9186 12.2986 28.8161 12.1997C28.7135 12.099 28.556 12.0239 28.3435 11.9744L27.6401 11.8095C27.2537 11.718 26.9697 11.576 26.7884 11.3837C26.6089 11.1895 26.5192 10.9468 26.5192 10.6556C26.5192 10.4175 26.586 10.2068 26.7197 10.0237C26.8553 9.84051 27.0394 9.69673 27.272 9.59232C27.5064 9.48792 27.772 9.43571 28.0687 9.43571C28.4864 9.43571 28.8142 9.5273 29.0524 9.71046C29.2923 9.89363 29.4626 10.1354 29.5634 10.4358Z" fill="black" />
                      <path d="M43.9038 10.1362L41.7546 12.2854L39.6055 10.1362" stroke="black" strokeWidth="0.967118" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <p className='font-[400] font-inter text-[9.03px] leading-[12.89px] align-middle tracking-[0%] text-[#71717A] ml-[18px] mt-[-7px]'>Growth trend for last 6 weeks</p>
                <img src="/assets/Creator/LI2.svg" alt="Mobile SVG" className="mt-[12px] px-[5px]" />
              </div>
              <div className='w-[218px] h-[307px] rounded-[12px] p-[12px] bg-white'>
                <div className="bg-[#FFFFFF] max-w-[250px]">
                  <img src="/assets/Creator/LI3.svg" alt="Mobile SVG" className="" />
                  <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[18px]'> Puma Jersey</p>
                  <button className='self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'>
                    <span className='font-Causten font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span>
                  </button>
                </div>
              </div>
            </div>

            <div className='flex-shrink-0'>
              <img src="/assets/Creator/Mobile.svg" alt="Mobile SVG" className="max-w-full h-auto" />
            </div>

            <div className='flex flex-col gap-[86px]'>
              <div className='w-[218px] h-[307px] rounded-[12px] p-[12px] bg-white'>
                <div className="bg-[#FFFFFF] max-w-[250px]">
                  <img src="/assets/Creator/RI1.svg" alt="Mobile SVG" className="" />
                  <p className='font-inter font-semibold text-base leading-6 align-middle tracking-[0%] pt-[18px]'> Puma Scoot</p>
                  <button className='self-start gap-2 pr-[12px] pl-[12px] rounded-[14px] opacity-100 bg-black text-white flex items-center w-[75px] h-[32px]'>
                    <span className='font-Causten  font-normal not-italic text-xs leading-4 tracking-normal align-middle'>Buy Now</span>
                  </button>
                </div>
              </div>
              <div className='w-[385px] h-[182px] rounded-[12px] p-[8px] bg-white'>
                <div className=''>My Posts</div>
                <div className='flex justify-evenly mb-[10px]'>
                  <img src="/assets/Creator/RI21.svg" alt="Mobile SVG" className="" />
                  <img src="/assets/Creator/RI22.svg" alt="Mobile SVG" className="" />
                  <img src="/assets/Creator/RI23.svg" alt="Mobile SVG" className="" />
                  <img src="/assets/Creator/RI24.svg" alt="Mobile SVG" className="" />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Animated View - Only visible on small screens */}
          <div className='sm:hidden relative w-full flex justify-center items-center  max-[290px]:bg-[blue] '>
            {/* Container with fixed layout */}
            <div className="relative flex items-center justify-center mt-[-200px] mb-[-200px]">
              {/* Left Side Images - Fixed position from center */}
              <div className={`absolute flex flex-col justify-center items-end gap-[24px] transition-all duration-1000 ease-in-out ${showMobile
                  ? 'opacity-0 translate-x-[-50px] pointer-events-none'
                  : 'opacity-100 blur-none translate-x-0'
                }`} style={{ right: '170px' }}>
                <div className='w-[200px] h-[100px] rounded-[12px]'>
                  <img src="/assets/Creator/LI1.svg" alt="Mobile SVG" className="w-full h-full object-cover" />
                </div>
                <div className='bg-white w-[300px] h-[180px]  rounded-[12px] p-2'>
                  <div className='flex px-[4px] gap-[3px] justify-between'>
                    <p className='text-[#27272A] mb-[5px] p-[5px] font-[600] text-[8px]'>Trend Chart</p>
                    <div className='mb-[-10px]'>
                      <svg width="28" height="11" viewBox="0 0 56 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" fill="#F4F4F5" />
                        <rect x="0.734482" y="1.21727" width="54.882" height="19.9871" rx="4.83559" stroke="#D4D4D8" strokeWidth="0.644745" />
                        <path d="M43.9038 10.1362L41.7546 12.2854L39.6055 10.1362" stroke="black" strokeWidth="0.967118" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                  <p className='font-[400] font-inter text-[7px] leading-[10px] text-[#71717A] ml-[9px] mt-[-4px]'>Growth trend for last 6 weeks</p>
                  <img src="/assets/Creator/LI2.svg" alt="Mobile SVG" className="mt-[6px] px-[3px] w-full" />
                </div>
                <div className=' rounded-[12px] h-[220px] p-[6px] bg-white'>
                  <div className="bg-[#FFFFFF] w-[150px] h-[118px]">
                    <img src="/assets/Creator/LI3.svg" alt="Mobile SVG" className="w-full" />
                    <p className='font-inter font-semibold text-[8px] leading-3 pt-[9px]'>Puma Jersey</p>
                    <button className='mt-2 px-[6px] py-[4px] rounded-[7px] bg-black text-white flex items-center'>
                      <span className='font-sans text-[6px]'>Buy Now</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Mobile Screen - Center */}
              <div className={`transition-all duration-1000 ease-in-out ${showMobile
                  ? 'opacity-100 blur-none scale-100'
                  : 'opacity-0 blur-md scale-75 pointer-events-none'
                }`}>
                <img src="/assets/Creator/Mobile.svg" alt="Mobile SVG" className="w-[300px] h-auto" />
              </div>

              {/* Right Side Images - Fixed position from center */}
              <div className={`absolute flex flex-col gap-[43px] transition-all duration-1000 ease-in-out ${showMobile
                  ? 'opacity-0 blur-md translate-x-[50px] pointer-events-none'
                  : 'opacity-100 blur-none translate-x-0'
                }`} style={{ left: '170px' }}>
                <div className='w-[150px] h-[220px] rounded-[12px] p-[6px] bg-white'>
                  <div className="bg-[#FFFFFF]">
                    <img src="/assets/Creator/RI1.svg" alt="Mobile SVG" className="w-full" />
                    <p className='font-inter font-semibold text-[8px] leading-3 pt-[9px]'>Puma Scoot</p>
                    <button className='mt-2 px-[6px] py-[4px] rounded-[7px] bg-black text-white flex items-center'>
                      <span className='font-sans text-[6px]'>Buy Now</span>
                    </button>
                  </div>
                </div>
                <div className='w-[330px] h-[200px] rounded-[12px] p-[4px] bg-white '>
                  <div className='text-[8px] text-[400] pt-[10px]-[10px]'>My Posts</div>
                  <div className='flex justify-evenly w-[100px] mt-[20px] '>
                    <img src="/assets/Creator/RI21.svg" alt="Mobile SVG" className="w-[80px]" />
                    <img src="/assets/Creator/RI22.svg" alt="Mobile SVG" className="w-[80px]" />
                    <img src="/assets/Creator/RI23.svg" alt="Mobile SVG" className="w-[80px]" />
                    <img src="/assets/Creator/RI24.svg" alt="Mobile SVG" className="w-[80px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FeaturesSectionNC />
      <CreatorTestimonials />
      <FAQC />
      <Footer />
    </div>
  )
}