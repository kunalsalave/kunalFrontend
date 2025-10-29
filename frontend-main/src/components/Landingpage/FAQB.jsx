// import React, { useState } from 'react';
// import { ChevronDown, ChevronUp } from 'lucide-react';

// const FAQB = () => {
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
//   {
//     question: "Can I use SocialAddress for my business or local shop?",
//     answer:
//       "Yes — SocialAddress is a fast, shareable hub for businesses. Use it to list services, contact details, menus, and links to booking pages or external stores so customers can find and act on what you offer in one place.",
//   },
//   {
//     question: "Can I accept bookings or payments directly on my page?",
//     answer:
//       "Not in Phase 1. You can link to external booking and payment providers today; native e-commerce and payments are planned for a future release.",
//   },
//   {
//     question: "What are Connect cards and how can my business use them?",
//     answer:
//       "Connect cards are digital employee e-cards you create and manage from your dashboard. Each card holds role, contact info, social links and a mini-profile — ideal for staff profiles, customer introductions, or secure sharing within your team.",
//   },
//   {
//     question: "How do I display hours, location, and booking links?",
//     answer:
//       "Add phone, address, opening hours, map links, and third-party booking links to your page so customers can call, navigate, or reserve services with a single tap.",
//   },
//   {
//     question: "What analytics does SocialAddress provide?",
//     answer:
//       "Analytics are available now. View page views, click counts, top-performing links/blocks, referrers, device breakdowns and date-range filters — all from your dashboard to help you understand visitor behaviour and make smarter updates.",
//   },
//   {
//     question: "Can I use Sam from WhatsApp for quick updates or reports?",
//     answer:
//       "Yes — Sam works inside SocialAddress and via WhatsApp. Ask Sam to prepare edits, draft new copy, or pull a quick analytics summary; Sam will prepare the changes or report and only publish when you manually approve and apply them.",
//   },
// ];

//   return (
//     <div className="w-full bg-purple-50  max-sm:mt-[-10px] mb-[30px] font-Causten">
//       {/* Desktop Layout - Above 1395px */}
//       <div className="max-xl:hidden 2xl:flex ml-[30px] w-full  items-center justify-center max-w-[1440px] max-h-[612px] font-Causten">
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
//                 <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">questions</span>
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
//           }} className="flex flex-col font-Causten">
//             {faqData.map((item, index) => {
//               const isExpanded = expandedItems[index] || false;
              
//               return (
//               <div key={index} className="bg-white font-Causten rounded-xl border border-gray-100 overflow-hidden shadow-sm">
//                 <div
//                   onClick={() => {
//                     console.log(`Clicked item ${index}`);
//                     toggleItem(index);
//                   }}
//                   className="w-full px-6 py-5 flex justify-between items-center hover:bg-gray-50 transition-colors duration-200 cursor-pointer select-none font-Causten"
//                 >
//                   <span className="text-lg font-semibold text-gray-900 text-left font-Causten">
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
//                       <p className="font-Causten text-gray-700 leading-relaxed text-base">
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
//       <section className="block xl:hidden py-4 bg-purple-50 max-sm:mb-[20px] font-Causten">
//         <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 font-Causten">
//           {/* Heading */}
//           <div className="text-center">
//             <h2 className="text-3xl font-bold mb-4 bg-[black] bg-clip-text text-transparent inline-block font-Causten">
//               Frequently asked{' '}
//               <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">questions</span>
//             </h2>
            
//           </div>
          
//           {/* Questions */}
//           <div className="mt-[15px] mb-[40px] space-y-4 font-Causten">
//             {faqData.map((item, index) => {
//               const isExpanded = expandedItems[index] || false;
              
//               return (
//                 <div key={index} className="bg-white font-Causten rounded-xl shadow-md overflow-hidden w-[90%] mx-auto">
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

// export default FAQB;




import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQB = () => {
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
      question: "Can I use SocialAddress for my business or local shop?",
      answer:
        "Yes — SocialAddress is a fast, shareable hub for businesses. Use it to list services, contact details, menus, and links to booking pages or external stores so customers can find and act on what you offer in one place.",
    },
    {
      question: "Can I accept bookings or payments directly on my page?",
      answer:
        "Not in Phase 1. You can link to external booking and payment providers today; native e-commerce and payments are planned for a future release.",
    },
    {
      question: "What are Connect cards and how can my business use them?",
      answer:
        "Connect cards are digital employee e-cards you create and manage from your dashboard. Each card holds role, contact info, social links and a mini-profile — ideal for staff profiles, customer introductions, or secure sharing within your team.",
    },
    {
      question: "How do I display hours, location, and booking links?",
      answer:
        "Add phone, address, opening hours, map links, and third-party booking links to your page so customers can call, navigate, or reserve services with a single tap.",
    },
    {
      question: "What analytics does SocialAddress provide?",
      answer:
        "Analytics are available now. View page views, click counts, top-performing links/blocks, referrers, device breakdowns and date-range filters — all from your dashboard to help you understand visitor behaviour and make smarter updates.",
    },
    {
      question: "Can I use Sam from WhatsApp for quick updates or reports?",
      answer:
        "Yes — Sam works inside SocialAddress and via WhatsApp. Ask Sam to prepare edits, draft new copy, or pull a quick analytics summary; Sam will prepare the changes or report and only publish when you manually approve and apply them.",
    },
  ];

  return (
    <div className="w-full bg-purple-50 max-sm:mt-[-10px] mb-[30px] font-Causten flex justify-center">
      {/* Desktop Layout - Above 1395px */}
      <div className="max-xl:hidden 2xl:flex w-full items-center justify-center max-w-[1440px] max-h-[612px] font-Causten">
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
            <div className="space-y-5 pr-2 font-Causten" style={{ paddingBottom: '20px' }}>
              {faqData.map((item, index) => {
                const isExpanded = expandedItems[index] || false;
                
                return (
                  <div key={index} className="bg-white font-Causten rounded-xl border border-gray-100 overflow-hidden shadow-sm">
                    <div
                      onClick={() => {
                        console.log(`Clicked item ${index}`);
                        toggleItem(index);
                      }}
                      className="w-full px-6 py-5 flex justify-between items-center hover:bg-gray-50 transition-colors duration-200 cursor-pointer select-none font-Causten"
                    >
                      <span className="text-[1.5rem] text-gray-900 text-left font-Causten">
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
                          <p className="font-Causten text-gray-700 leading-relaxed text-[1rem]">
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
      <section className="block xl:hidden py-4 bg-purple-50 max-sm:mb-[20px] font-Causten">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 font-Causten">
          {/* Heading */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4 bg-[black] bg-clip-text text-transparent inline-block font-Causten">
              Frequently asked{' '}
              <span className="bg-hero-purple-radial bg-clip-text text-transparent font-Causten">questions</span>
            </h2>
          </div>
          
          {/* Questions with Scrollbar */}
          <div className="mt-[15px] mb-[40px] overflow-y-auto font-Causten" style={{ maxHeight: '600px' }}>
            <div className="space-y-4 pr-2" style={{ paddingBottom: '20px' }}>
              {faqData.map((item, index) => {
                const isExpanded = expandedItems[index] || false;
                
                return (
                  <div key={index} className="bg-white font-Causten rounded-xl shadow-md overflow-hidden w-[90%] mx-auto">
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

export default FAQB;