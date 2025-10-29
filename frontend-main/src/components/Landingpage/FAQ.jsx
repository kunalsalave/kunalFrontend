// import React, { useState } from 'react';
// import { ChevronDown, ChevronUp } from 'lucide-react';

// const FAQ = () => {
//   const [expandedItems, setExpandedItems] = useState({});

//   const toggleItem = (index) => {
//     console.log(`Toggling item ${index}`);
//     setExpandedItems(prev => {
//       const newState = {
//         ...prev,
//         [index]: !prev[index]
//       };
//       console.log('New state:', newState);
//       return newState;
//     });
//   };





//   const faqData = [
//     {
//        question: "What is SocialAddress?",
//        answer:"SocialAddress is a fast, mobile-first hub that puts all your links, media, and story in one polished page no website building required."
//     },
//     {
//       question: "Who should use a SocialAddress page?",
//       answer: "Anyone who wants a tidy, shareable online presence creators, local businesses, agencies, founders, or anyone with links and content to promote."
//     },
//     {
//       question: "How quickly can I get a page live?",
//       answer: "Minutes. Answer a few onboarding questions (or let Sam build it), tweak if you want, and publish instant social-ready URL."
//     },
//     {
//       question: "What can I add to my page?",
//       answer: "Links, images, videos, text blocks, social feeds and embedded content plus a dynamic QR and brand styling pulled from your logo."
//     },
//     {
//       question: "Is SocialAddress secure and mobile-friendly?",
//       answer: "Yes  pages use HTTPS and are optimized for mobile-first browsing so they load fast and look great on any device."
//     },

// {
//   question:"Is there an app or a way to install my page?",
//   answer:"Yes every page works as a Progressive Web App (PWA) so visitors can install it to their home screen like a native app."
// },
// {
//   question:"What is Sam and can I use it from WhatsApp?",
//   answer:"Sam is your AI assistant that generates and edits pages, suggests copy and layouts, and gives growth tips  you can chat with Sam inside SocialAddress or directly via WhatsApp."
// }

//   ];

//   return (
//     <div className="w-full bg-purple-50  mb-[30px]  max-sm:mt-[-100px] mt-[0px] pt-[40px] pb-[40px] font-Causten">
//       {/* Desktop Layout - Above 1395px */}
//       <div className="max-xl:hidden 2xl:flex ml-[30px] w-full  items-center justify-center max-w-[1440px] max-h-[612px]">
//         <div className="flex items-center" style={{ 
//           paddingTop: '40px', 
//           paddingRight: '64px', 
//           paddingBottom: '40px', 
//           paddingLeft: '64px',
//           gap: '80px'
//         }}>
//           {/* Left Section - Heading and Description */}
//           <div style={{ 
//             width: '455px', 
//             height: '216px',
//             gap: '40px'
//           }} className="flex flex-col justify-center items-center text-center">
//             <div>
//               <h1 className="text-5xl font-bold text-gray-900 leading-tight font-Causten">
//                 Frequently asked{' '}
//                 <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">Questions</span>
//               </h1>
//             </div>
            
//           </div>

//           {/* Right Section - FAQ Items */}
//           <div style={{
//             width: '817px',
//             minHeight: '384px',
//             paddingLeft: '8px',
//             paddingRight: '8px',
//             gap: '20px'
//           }} className="flex flex-col">
//             {faqData.map((item, index) => {
//               const isExpanded = expandedItems[index] || false;
              
//               return (
//               <div key={index} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm font-Causten">
//                 <div
//                   onClick={() => {
//                     console.log(`Clicked item ${index}`);
//                     toggleItem(index);
//                   }}
//                   className="w-full px-6 py-5 flex justify-between items-center hover:bg-gray-50 transition-colors duration-200 cursor-pointer select-none font-Causten"
//                 >
//                   <span className="text-lg font-semibold text-gray-900 text-left">
//                     {item.question}
//                   </span>
//                   {isExpanded ? (
//                     <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
//                   ) : (
//                     <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
//                   )}
//                 </div>
                
//                 {isExpanded && (
//                   <div className="px-6 pb-6 bg-gray-50">
//                     <div className="pt-4 border-t border-gray-200">
//                       <p className="text-gray-700 leading-relaxed text-base">
//                         {item.answer}
//                       </p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* Mobile/Responsive Layout - Below 1395px */}
//       {/* bg-[#FFF6F6] */}
//       <section className="block xl:hidden py-16 bg-purple-50 font-Causten ">
//         <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 font-Causten">
//           {/* Heading */}
//           <div className="text-center">
//             <h2 className="text-3xl font-bold mb-4 bg-[black] bg-clip-text text-transparent inline-block mt-[-30px] font-Causten">
//               Frequently asked{' '}
//               <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">Questions</span>
//             </h2>
           
//           </div>
          
//           {/* Questions */}
//           <div className="mt-12 space-y-4 font-Causten">
//             {faqData.map((item, index) => {
//               const isExpanded = expandedItems[index] || false;
              
//               return (
//                 <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden w-[90%] mx-auto font-Causten">
//                   <button
//                     className="flex justify-between items-center w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
//                     onClick={() => toggleItem(index)}
//                   >
//                     <h3 className="text-lg font-bold text-gray-900 pr-4 font-Causten">{item.question}</h3>
//                     <span className="flex-shrink-0">
//                       {isExpanded ? (
//                         <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
//                         </svg>
//                       ) : (
//                         <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                         </svg>
//                       )}
//                     </span>
//                   </button>
//                   {isExpanded && (
//                     <div className="px-6 pb-6 bg-gray-50 border-t border-gray-200">
//                       <p className="text-gray-700 text-base leading-relaxed pt-4 font-Causten">
//                         {item.answer}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default FAQ;




// import React, { useState } from 'react';
// import { ChevronDown, ChevronUp } from 'lucide-react';

// const FAQ = () => {
//   const [expandedItems, setExpandedItems] = useState({});

//   const toggleItem = (index) => {
//     console.log(`Toggling item ${index}`);
//     setExpandedItems(prev => {
//       const newState = {
//         ...prev,
//         [index]: !prev[index]
//       };
//       console.log('New state:', newState);
//       return newState;
//     });
//   };

//   const faqData = [
//     {
//        question: "What is SocialAddress?",
//        answer:"SocialAddress is a fast, mobile-first hub that puts all your links, media, and story in one polished page no website building required."
//     },
//     {
//       question: "Who should use a SocialAddress page?",
//       answer: "Anyone who wants a tidy, shareable online presence creators, local businesses, agencies, founders, or anyone with links and content to promote."
//     },
//     {
//       question: "How quickly can I get a page live?",
//       answer: "Minutes. Answer a few onboarding questions (or let Sam build it), tweak if you want, and publish instant social-ready URL."
//     },
//     {
//       question: "What can I add to my page?",
//       answer: "Links, images, videos, text blocks, social feeds and embedded content plus a dynamic QR and brand styling pulled from your logo."
//     },
//     {
//       question: "Is SocialAddress secure and mobile-friendly?",
//       answer: "Yes  pages use HTTPS and are optimized for mobile-first browsing so they load fast and look great on any device."
//     },
//     {
//       question:"Is there an app or a way to install my page?",
//       answer:"Yes every page works as a Progressive Web App (PWA) so visitors can install it to their home screen like a native app."
//     },
//     {
//       question:"What is Sam and can I use it from WhatsApp?",
//       answer:"Sam is your AI assistant that generates and edits pages, suggests copy and layouts, and gives growth tips  you can chat with Sam inside SocialAddress or directly via WhatsApp."
//     }
//   ];

//   return (
//     <div className="w-full bg-purple-50 mb-[30px] max-sm:mt-[-100px] mt-[0px] pt-[40px] pb-[40px] font-Causten flex justify-center">
//       {/* Desktop Layout - Above 1395px */}
//       <div className="max-xl:hidden 2xl:flex w-full items-center justify-center max-w-[1440px] max-h-[612px]">
//         <div className="flex items-center justify-center" style={{ 
//           paddingTop: '40px', 
//           paddingRight: '64px', 
//           paddingBottom: '40px', 
//           paddingLeft: '64px',
//           gap: '80px'
//         }}>
//           {/* Left Section - Heading and Description */}
//           <div style={{ 
//             width: '455px', 
//             height: '216px',
//             gap: '40px'
//           }} className="flex flex-col justify-center items-center text-center">
//             <div>
//               <h1 className="text-5xl font-bold text-gray-900 leading-tight font-Causten">
//                 Frequently asked{' '}
//                 <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">Questions</span>
//               </h1>
//             </div>
//           </div>

//           {/* Right Section - FAQ Items with Scrollbar */}
//           <div style={{
//             width: '817px',
//             height: '500px', // Fixed height to enable scrolling
//             paddingLeft: '8px',
//             paddingRight: '8px',
//           }} className="overflow-y-auto">
//             <div className="space-y-5 pr-2" style={{ paddingBottom: '20px' }}>
//               {faqData.map((item, index) => {
//                 const isExpanded = expandedItems[index] || false;
                
//                 return (
//                   <div key={index} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm font-Causten">
//                     <div
//                       onClick={() => {
//                         console.log(`Clicked item ${index}`);
//                         toggleItem(index);
//                       }}
//                       className="w-full px-6 py-5 flex justify-between items-center hover:bg-gray-50 transition-colors duration-200 cursor-pointer select-none font-Causten"
//                     >
//                       <span className="text-lg font-semibold text-gray-900 text-left">
//                         {item.question}
//                       </span>
//                       {isExpanded ? (
//                         <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
//                       ) : (
//                         <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
//                       )}
//                     </div>
                    
//                     {isExpanded && (
//                       <div className="px-6 pb-6 bg-gray-50">
//                         <div className="pt-4 border-t border-gray-200">
//                           <p className="text-gray-700 leading-relaxed text-base">
//                             {item.answer}
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Mobile/Responsive Layout - Below 1395px */}
//       <section className="block xl:hidden py-16 bg-purple-50 font-Causten">
//         <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 font-Causten">
//           {/* Heading */}
//           <div className="text-center">
//             <h2 className="text-3xl font-bold mb-4 bg-[black] bg-clip-text text-transparent inline-block mt-[0px] font-Causten">
//               Frequently asked{' '}
//               <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">Questions</span>
//             </h2>
//           </div>
          
//           {/* Questions with Scrollbar */}
//           <div className="mt-12 overflow-y-auto font-Causten" style={{ maxHeight: '600px' }}>
//             <div className="space-y-4 pr-2" style={{ paddingBottom: '20px' }}>
//               {faqData.map((item, index) => {
//                 const isExpanded = expandedItems[index] || false;
                
//                 return (
//                   <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden w-[90%] mx-auto font-Causten">
//                     <button
//                       className="flex justify-between items-center w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
//                       onClick={() => toggleItem(index)}
//                     >
//                       <h3 className="text-lg font-bold text-gray-900 pr-4 font-Causten">{item.question}</h3>
//                       <span className="flex-shrink-0">
//                         {isExpanded ? (
//                           <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
//                           </svg>
//                         ) : (
//                           <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                           </svg>
//                         )}
//                       </span>
//                     </button>
//                     {isExpanded && (
//                       <div className="px-6 pb-6 bg-gray-50 border-t border-gray-200">
//                         <p className="text-gray-700 text-base leading-relaxed pt-4 font-Causten">
//                           {item.answer}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Custom Scrollbar Styles */}
//       <style dangerouslySetInnerHTML={{
//         __html: `
//           .overflow-y-auto::-webkit-scrollbar {
//             width: 8px;
//           }
          
//           .overflow-y-auto::-webkit-scrollbar-track {
//             background: #f1f5f9;
//             border-radius: 4px;
//           }
          
//           .overflow-y-auto::-webkit-scrollbar-thumb {
//             background: #cbd5e1;
//             border-radius: 4px;
//           }
          
//           .overflow-y-auto::-webkit-scrollbar-thumb:hover {
//             background: #94a3b8;
//           }
          
//           /* For Firefox */
//           .overflow-y-auto {
//             scrollbar-width: thin;
//             scrollbar-color: #cbd5e1 #f1f5f9;
//           }
//         `
//       }} />
//     </div>
//   );
// };

// export default FAQ;


import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [expandedItems, setExpandedItems] = useState({});

  const toggleItem = (index) => {
    console.log(`Toggling item ${index}`);
    setExpandedItems(prev => {
      const newState = {
        ...prev,
        [index]: !prev[index]
      };
      console.log('New state:', newState);
      return newState;
    });
  };

  const faqData = [
    {
       question: "What is SocialAddress?",
       answer:"SocialAddress is a fast, mobile-first hub that puts all your links, media, and story in one polished page no website building required."
    },
    {
      question: "Who should use a SocialAddress page?",
      answer: "Anyone who wants a tidy, shareable online presence creators, local businesses, agencies, founders, or anyone with links and content to promote."
    },
    {
      question: "How quickly can I get a page live?",
      answer: "Minutes. Answer a few onboarding questions (or let Sam build it), tweak if you want, and publish instant social-ready URL."
    },
    {
      question: "What can I add to my page?",
      answer: "Links, images, videos, text blocks, social feeds and embedded content plus a dynamic QR and brand styling pulled from your logo."
    },
    {
      question: "Is SocialAddress secure and mobile-friendly?",
      answer: "Yes  pages use HTTPS and are optimized for mobile-first browsing so they load fast and look great on any device."
    },
    {
      question:"Is there an app or a way to install my page?",
      answer:"Yes every page works as a Progressive Web App (PWA) so visitors can install it to their home screen like a native app."
    },
    {
      question:"What is Sam and can I use it from WhatsApp?",
      answer:"Sam is your AI assistant that generates and edits pages, suggests copy and layouts, and gives growth tips  you can chat with Sam inside SocialAddress or directly via WhatsApp."
    }
  ];

  return (
    <div className="w-full bg-purple-50 mb-[30px] max-sm:mt-[-100px] mt-[0px] pt-[40px] pb-[40px] font-Causten flex justify-center">
      {/* Desktop Layout - Above 1395px */}
      <div className="max-xl:hidden 2xl:flex w-full items-center justify-center max-w-[1440px] max-h-[612px]">
        <div className="flex items-center justify-center" style={{ 
          paddingTop: '40px', 
          paddingRight: '64px', 
          paddingBottom: '40px', 
          paddingLeft: '64px',
          gap: '80px'
        }}>
          {/* Left Section - Heading and Description */}
          <div style={{ 
            width: '455px', 
            height: '216px',
            gap: '40px'
          }} className="flex flex-col justify-center items-center text-center">
            <div>
              <h1 className="text-[3rem] font-bold text-gray-900 leading-tight font-Causten ">
                Frequently asked{' '}
                <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">questions</span>
              </h1>
            </div>
          </div>

          {/* Right Section - FAQ Items with Scrollbar */}
          <div style={{
            width: '817px',
            height: '500px', // Fixed height to enable scrolling
            paddingLeft: '8px',
            paddingRight: '8px',
          }} className="overflow-y-auto">
            <div className="space-y-5 pr-2" style={{ paddingBottom: '20px' }}>
              {faqData.map((item, index) => {
                const isExpanded = expandedItems[index] || false;
                
                return (
                  <div key={index} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm font-Causten">
                    <div
                      onClick={() => {
                        console.log(`Clicked item ${index}`);
                        toggleItem(index);
                      }}
                      className="w-full px-6 py-5 flex justify-between items-center hover:bg-gray-50 transition-colors duration-200 cursor-pointer select-none font-Causten"
                    >
                      <span className="text-[1.5rem] font-semibold text-gray-900 text-left  ">
                        {item.question}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                      )}
                    </div>
                    
                    {isExpanded && (
                      <div className="px-6 pb-6 bg-gray-50">
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-gray-700 leading-relaxed text-[1rem]">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/Responsive Layout - Below 1395px */}
      <section className="block xl:hidden py-16 bg-purple-50 font-Causten">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 font-Causten">
          {/* Heading */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4 bg-[black] bg-clip-text text-transparent inline-block mt-[-30px] font-Causten ">
              Frequently asked{' '}
              <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">questions</span>
            </h2>
          </div>
          
          {/* Questions with Scrollbar */}
          <div className="mt-12 overflow-y-auto font-Causten" style={{ maxHeight: '600px' }}>
            <div className="space-y-4 pr-2" style={{ paddingBottom: '20px' }}>
              {faqData.map((item, index) => {
                const isExpanded = expandedItems[index] || false;
                
                return (
                  <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden w-[90%] mx-auto font-Causten">
                    <button
                      className="flex justify-between items-center w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => toggleItem(index)}
                    >
                      <h3 className="text-lg font-bold text-gray-900 pr-4 font-Causten">{item.question}</h3>
                      <span className="flex-shrink-0">
                        {isExpanded ? (
                          <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                        ) : (
                          <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        )}
                      </span>
                    </button>
                    {isExpanded && (
                      <div className="px-6 pb-6 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700 text-base leading-relaxed pt-4 font-Causten">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Custom Scrollbar Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .overflow-y-auto::-webkit-scrollbar {
            width: 8px;
          }
          
          .overflow-y-auto::-webkit-scrollbar-track {
            background: #f1f5f9;
            border-radius: 4px;
          }
          
          .overflow-y-auto::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
          }
          
          .overflow-y-auto::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }
          
          /* For Firefox */
          .overflow-y-auto {
            scrollbar-width: thin;
            scrollbar-color: #cbd5e1 #f1f5f9;
          }
        `
      }} />
    </div>
  );
};

export default FAQ;