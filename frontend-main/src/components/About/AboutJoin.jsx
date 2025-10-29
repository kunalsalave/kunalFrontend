// import React from 'react';

// const AboutJoin = () => {
//   return (
//     <section className="w-full bg-purple-50 py-[-30px] px-[64px] pb-[80px]">
//       <div className="max-w-[1440px] mx-auto flex flex-col items-center justify-center gap-[40px] text-center">
        
//         {/* Heading */}
//         <h2
//           className="font-[Causten] font-semibold text-[56px] leading-[120%] tracking-[0%] text-[#000000]"
//         >
//           Join Our Team
//         </h2>
        
//         {/* Paragraph */}
//         <p className="font-[Causten] font-normal text-[20px] leading-[150%] tracking-[0%] text-[#333333] max-w-[870px]">
//           Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
//           Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis 
//           condimentum lobortis.
//         </p>

//         {/* Button */}
//         <button
//           className="mt-4 px-[24px] py-[12px] bg-hero-purple-radial text-white text-[14px] rounded-[8px] font-medium hover:opacity-90 transition"
//         >
//           Apply Now
//         </button>
//       </div>
//     </section>
//   );
// };

// export default AboutJoin;



import React from "react";

const AboutJoin = () => {
  return (
    <section className="w-full bg-purple-50 py-0 px-4 sm:px-8 md:px-16 lg:px-[64px] pb-[20px] mt-[0px] mb-[60px] font-Causten">
      <div className="max-w-4xl mx-auto text-center font-Causten">
        <h2 className=" font-Causten max-sm:text-[2.5rem] text-[3.5rem] font-bold text-black mb-6 text-center  ">
          Join Our Team
        </h2>
        <p className="text-lg text-black mb-8 font-Causten text-[1.2rem]">
          Whether you’re a creator, a brand, or a fan, there’s a place for you in
          our community. Together, we’re building something extraordinary  a new
          way to connect, collaborate, and grow.
        </p>
        <a
          href="https://www.linkedin.com/company/socialaddressai/jobs/"
          className="inline-block px-8 py-3 font-Causten text-white 3xl:text-2xl bg-hero-purple-radial rounded-full shadow-md hover:bg-purple-700 transition"
        >
          Get Started
        </a>
      </div>
    </section>
  );
};

export default AboutJoin;
