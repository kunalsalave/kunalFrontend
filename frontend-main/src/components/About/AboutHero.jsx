// import React from 'react';
// import { Link } from 'react-router-dom';
// import LogoImage from '/assets/Logos/logo.svg';

// const AboutHero = () => {
//   return (
//     <section 
//       className="relative bg-purple-50"
//       style={{
//         // background:'#f5e4e5',
//         minHeight: '680px',
//         zIndex: 0,
//         paddingTop: '80px',
//         paddingBottom: '64px'
//       }}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center">
          

//           {/* Centered Logo */}
//           <div className="flex justify-center mb-6 mt-[10px]">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo"
//                 style={{
//                   width: '670px',
//                   height: '104.68px',
//                   opacity: 1,
//                   objectFit: 'contain'
//                 }}
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* <p className="max-w-6xl mx-auto text-base sm:text-lg text-gray-700 px-2 sm:px-0">
//             <p>"SocialAddress helps you create a powerful, online presence driven by AI —bringing everything you do into one place, making your brand easier to find, manage, and grow." </p>

// <p>Crafted in India, created for the world.—SocialAddress began with one powerful question: Why should creating and maintaining a strong online presence be a privilege only big enterprises can afford? For years, large corporations have thrived with advanced AI tools, dedicated teams, and endless budgets, while small businesses and solopreneurs have had to fight for visibility with limited time, budget, and know-how.</p>
// <p>We set out to change that with an AI-first approach. Our agentic AI, SAM, makes building and managing your digital identity effortless—no coding, no tech overwhelm, no middlemen. Just tell SAM what you want, and in minutes, your brand has a smart, beautiful, and optimized online presence that evolves with you. From small businesses to global entrepreneurs, SocialAddress is leveling the playing field—saving you hours of manual work and giving you the freedom to focus on what you do best while your online presence works for you around the clock.</p>

//           </p> */}
//           <div className="max-w-6xl mx-auto px-2 sm:px-0 text-gray-800">
  

//   <p className="mb-2 text-left text-[20px]">
//     "SocialAddress helps you create a powerful, online presence driven by AI —bringing everything you do into one place, making your brand easier to find, manage, and grow."
//   </p>

//   <p className="mb-2 text-left text-[20px]">
//     Crafted in India, created for the world.—SocialAddress began with one powerful question:{" "}
//     <em>Why should creating and maintaining a strong online presence be a privilege only big enterprises can afford?</em>{" "}
//     For years, large corporations have thrived with advanced AI tools, dedicated teams, and endless budgets, while small businesses and solopreneurs have had to fight for visibility with limited time, budget, and know-how.
//   </p>

//   <p className='text-left text-[20px]'>
//     We set out to change that with an AI-first approach. Our agentic AI, SAM, makes building and managing your digital identity effortless—no coding, no tech overwhelm, no middlemen. Just tell SAM what you want, and in minutes, your brand has a smart, beautiful, and optimized online presence that evolves with you. From small businesses to global entrepreneurs, SocialAddress is leveling the playing field—saving you hours of manual work and giving you the freedom to focus on what you do best while your online presence works for you around the clock.
//   </p>
// </div>

//         </div>

//         <div className="mt-8 sm:mt-12">
//           <img 
//             src="/assets/AboutUs/Group.png"
//             alt="Team celebrating success"
//             className="max-w-full rounded-lg shadow-lg mx-auto"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutHero;




import React from 'react';
import { Link } from 'react-router-dom';
import LogoImage from '/assets/Logos/logo.svg';

const AboutHero = () => {
  return (
    // <section 
    //   className="relative bg-purple-50 font-Causten  "
    //   style={{
    //     // background:'#f5e4e5',
    //     minHeight: '540px',
    //     zIndex: 0,
    //     paddingTop: '40px',
    //     paddingBottom: '0px'
    //   }}
    // >
    //   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-Causten  ">
    //     <div className="text-center">
          
    //       {/* Centered Logo */}
    //       {/* <div className="flex justify-center mb-8 mt-[10px]">
    //         <Link to="/">
    //           <img 
    //             src={LogoImage} 
    //             alt="Company Logo"
    //             className="w-full max-w-[670px] h-auto"
    //             onError={(e) => {
    //               e.target.onerror = null; 
    //               e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
    //             }}
    //           />
    //         </Link>
    //       </div>
    //       <div className="mt-[-5px] sm:mt-12">
    //       <img 
    //         src="/assets/AboutUs/About us w.svg"
    //         alt="Team celebrating success"
    //         className="max-w-full rounded-lg shadow-lg mx-auto"
    //       />
    //     </div> */}
    //       <div className="max-w-6xl mx-auto px-2 sm:px-0 text-gray-800 pt-[18px]  ">
    //         <p className="  text-left text-[20px] 3xl:text-2xl">
    //           "SocialAddress helps you create a powerful, online presence driven by AI bringing everything you do into one place, making your brand easier to find, manage, and grow."
    //         </p>

    //         <p className="mb-2 text-left text-[20px] font-Causten 3xl:text-2xl">
    //           Crafted in India, created for the world.SocialAddress began with one powerful question:{" "}
    //           <em>Why should creating and maintaining a strong online presence be a privilege only big enterprises can afford?</em>{" "}
    //           For years, large corporations have thrived with advanced AI tools, dedicated teams, and endless budgets, while small businesses and solopreneurs have had to fight for visibility with limited time, budget, and know-how.
    //         </p>

    //         <p className='text-left text-[20px] font-Causten 3xl:text-2xl'>
    //           We set out to change that with an AI-first approach. Our agentic AI, SAM, makes building and managing your digital identity effortless—no coding, no tech overwhelm, no middlemen. Just tell SAM what you want, and in minutes, your brand has a smart, beautiful, and optimized online presence that evolves with you. From small businesses to global entrepreneurs, SocialAddress is leveling the playing field—saving you hours of manual work and giving you the freedom to focus on what you do best while your online presence works for you around the clock.
    //         </p>
    //       </div>
    //     </div>

        
    //   </div>
    // </section>

    <section 
  className="relative bg-purple-50 font-Causten flex items-center justify-center "
  style={{
    minHeight: '400px',
    zIndex: 0,
    paddingTop: '10px',
    paddingBottom: '10px'
  }}
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
    <div className="flex flex-col justify-center items-center h-full max-sm:text-left">
      <div className="max-w-7xl px-2 sm:px-0 text-gray-800 ">
        
        <p className="  font-Causten text-[1.2rem] mb-2 text-left">
          "SocialAddress helps you create a powerful, online presence driven by AI bringing everything you do into one place, making your brand easier to find, manage, and grow."
        </p>

        <p className="mb-2 text-left font-Causten text-[1.2rem]">
          Crafted in India, created for the world. SocialAddress began with one powerful question:{" "}
          Why should creating and maintaining a strong online presence be a privilege only big enterprises can afford?{" "}
          For years, large corporations have thrived with advanced AI tools, dedicated teams, and endless budgets, while small businesses and solopreneurs have had to fight for visibility with limited time, budget, and know-how.
        </p>

        <p className="text-left font-Causten text-[1.2rem]">
          We set out to change that with an AI-first approach. Our agentic AI, SAM, makes building and managing your digital identity effortless no coding, no tech overwhelm, no middlemen. Just tell SAM what you want, and in minutes, your brand has a smart, beautiful, and optimized online presence that evolves with you. From small businesses to global entrepreneurs, SocialAddress is leveling the playing field saving you hours of manual work and giving you the freedom to focus on what you do best while your online presence works for you around the clock.
        </p>
        
      </div>
    </div>
  </div>
</section>

  );
};

export default AboutHero;
