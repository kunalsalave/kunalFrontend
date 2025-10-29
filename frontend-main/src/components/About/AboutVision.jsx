// import React from 'react';
// import { motion } from 'framer-motion';

// const AboutVision = () => {
//   // Animation variants
//   const fadeIn = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { 
//       opacity: 1, 
//       y: 0,
//       transition: { duration: 0.8 }
//     }
//   };

//   // Stats counter animation
//   const counterVariants = {
//     hidden: { opacity: 0, scale: 0.8 },
//     visible: { 
//       opacity: 1, 
//       scale: 1,
//       transition: { duration: 0.5, delay: 0.3 }
//     }
//   };

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Who We Are Section */}
//         <motion.div 
//           className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20"
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.1 }} // Trigger earlier when scrolling
//           variants={{
//             hidden: { opacity: 0 },
//             visible: {
//               opacity: 1,
//               transition: { staggerChildren: 0.3 } // Increased for more noticeable staggering
//             }
//           }}
//         >
//           <motion.div variants={fadeIn}>
//             <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
//             {/* <div className="h-1 w-20 bg-purple-500 mb-8"></div> */}
//             <p className="text-lg text-gray-700 leading-relaxed">
//               We are a dedicated team of innovators committed to revolutionizing how people connect online. Our platform empowers users to showcase their digital identity in one centralized hub, making it easier than ever to share and discover social connections.
//             </p>
//           </motion.div>


//         </motion.div>

//         {/* Vision Section */}
//         <motion.div 
//           className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.1 }} // Trigger earlier when scrolling
//           variants={{
//             hidden: { opacity: 0 },
//             visible: {
//               opacity: 1,
//               transition: { staggerChildren: 0.3 }
//             }
//           }}
//         >
//           <motion.div
//             variants={{
//               hidden: { opacity: 0, x: -80 },
//               visible: { 
//                 opacity: 1, 
//                 x: 0,
//                 transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.8 }
//               }
//             }}
//           >
//             <img
//               src="/assets/AboutUs/Group.png"
//               alt="Team celebrating success"
//               className="max-w-full rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 w-[900px] h-[400px] "
//             />
//           </motion.div>

//           <motion.div
//             variants={{
//               hidden: { opacity: 0, x: 80 },
//               visible: { 
//                 opacity: 1, 
//                 x: 0,
//                 transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.8 }
//               }
//             }}
//           >
//             <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Vision, Founder's message</h2>

//             <motion.div 
//               className=" "
//               variants={{
//                 hidden: { opacity: 0, y: 40 },
//                 visible: { 
//                   opacity: 1, 
//                   y: 0,
//                   transition: { duration: 0.6, delay: 0.2 }
//                 }
//               }}
//             >
//               <p className="text-lg text-gray-700 leading-relaxed italic">
//                 At socialAddress, we believe in the power of connection. Our platform was born from the idea that your online presence should be as unique as you are. We're not just creating a tool - we're building a community where individuals and brands can thrive in the digital space.
//               </p>
//               {/* <motion.div 
//                 className="mt-6 flex items-center"
//                 variants={{
//                   hidden: { opacity: 0, y: 20 },
//                   visible: { 
//                     opacity: 1,
//                     y: 0,
//                     transition: { duration: 0.5, delay: 0.5 }
//                   }
//                 }}
//               >
//                 <img 
//                   src="/assets/AboutUs/manager.png" 
//                   alt="Founder" 
//                   className="w-12 h-12 rounded-full object-cover"
//                 />
//                 <div className="ml-4">
//                   <div className="font-medium text-gray-900">Michael Roberts</div>
//                   <div className="text-gray-600">Founder & CEO</div>
//                 </div>
//               </motion.div> */}
//             </motion.div>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default AboutVision;



import React,{useState} from 'react';
import { motion } from 'framer-motion';

const AboutVision = () => {
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  // Stats counter animation
  const counterVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, delay: 0.3 }
    }
  };

  const [currentSlide, setCurrentSlide] = useState(0);

  const values = [
    {
      title: "Customer Obsessed",
      description: "Our customers are at the heart of everything we do. Every product, feature, and idea is shaped with their needs in mind. We constantly listen, learn, and adapt to deliver solutions that not only solve problems but also create lasting impact."
    },
    {
      title: "True to Ourselves",
      description: "Trust is the foundation of growth. At our workplace, there is no room for micromanagement or hidden agendas. We value openness, honesty, and authenticity. This culture of transparency empowers every individual to thrive in an environment built on trust."
    },
    {
      title: "AI-First & Innovative",
      description: "Innovation drives us forward, and AI is at the core of our approach. By harnessing future-ready technologies, we design smarter, faster, and more effective solutions that transform the way people connect and grow digitally."
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % values.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + values.length) % values.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="py-[60px]  bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Who We Are Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-[60px]  sm:mt-[-40px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.3 }
            }
          }}
        >
          <motion.div variants={fadeIn}>
            {/* <h2 className="font-Causten text-black mb-6  max-sm:text-center  text-[3.5rem] font-[600]">Who We Are</h2> */}
            <h2 className="font-Causten text-black mb-6 max-sm:text-center max-sm:text-[2rem] max-sm:leading-snug text-[3.5rem] font-[600]">
  Who We Are
</h2>

            <p className="font-Causten text-black text-[1.2rem] font-[400]  leading-relaxed  ">
              We are a dedicated team of innovators committed to revolutionizing how people connect online. Our platform empowers users to showcase their digital identity in one centralized hub, making it easier than ever to share and discover social connections.
            </p>
          </motion.div>
        </motion.div>

        {/* <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Company Values</h2>
          <div className=' flex justify-center items-center gap-[60px]'>
            <div className='bg-gray-100   sm:w-[300px] sm:h-[300px] text-center rounded-[12px] p-[8px]'>
              <h3 className='text-center'>Customer Obsessed</h3>
              <p>Our customers are at the heart of everything we do. Every product, feature, and idea is shaped with their needs in mind. We constantly listen, learn, and adapt to deliver solutions that not only solve problems but also create lasting impact. For us, customer satisfaction is not just a metric, it’s our mission.
              </p>
            </div>
            <div className='bg-gray-100  sm:w-[300px] sm:h-[300px] text-center rounded-[12px] p-[8px]'>
              <h3 className='text-center'>True to Ourselves</h3>
              <p>
                Trust is the foundation of growth. At our workplace, there is no room for micromanagement or hidden agendas. We value openness, honesty, and authenticity, both within our team and with our customers. This culture of transparency empowers every individual to take ownership, make bold decisions, and thrive in an environment built on trust.
              </p>
            </div>
            <div className='bg-gray-100   sm:w-[300px] sm:h-[300px] text-center rounded-[12px] p-[8px]'>
              <h3 className='text-center'>AI-First & Innovative</h3>
              <p>
                Innovation drives us forward, and AI is at the core of our approach. We don’t just follow trends, we aim to create them. By harnessing the power of artificial intelligence and future-ready technologies, we design smarter, faster, and more effective solutions. Our commitment is to always think ahead, simplify complexity, and deliver innovations that transform the way people connect and grow digitally.
              </p>
            </div>
          </div>
        </div> */}
<div>
  <h2 className="font-Causten text-[3.5rem] max-sm:text-[2.5rem] font-[600] text-black mb-6 text-center  ">
    Company Values
  </h2>

  
  <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-6 scroll-pr-6 sm:overflow-visible sm:justify-center sm:gap-[60px]">
    
    
    <div className="bg-purple-100 w-[300px] h-auto text-center rounded-[12px] p-4 flex-shrink-0 snap-center font-Causten">
      <h3 className="text-lg font-semibold mb-2 text-center 3xl:text-2xl font-Causten">Customer Obsessed</h3>
      <p className="text-sm text-gray-700 3xl:text-xl font-Causten">
        Our customers are at the heart of everything we do. Every product, 
        feature, and idea is shaped with their needs in mind. We constantly 
        listen, learn, and adapt to deliver solutions that not only solve 
        problems but also create lasting impact.
      </p>
    </div>

    
    <div className="bg-purple-100 w-[300px] h-auto text-center rounded-[12px] p-4 flex-shrink-0 snap-center font-Causten">
      <h3 className="text-lg font-semibold mb-2 text-center 3xl:text-2xl font-Causten">True to Ourselves</h3>
      <p className="text-sm text-gray-700 3xl:text-xl font-Causten">
        Trust is the foundation of growth. At our workplace, there is no 
        room for micromanagement or hidden agendas. We value openness, 
        honesty, and authenticity. This culture of transparency empowers 
        every individual to thrive in an environment built on trust.
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-purple-100 w-[300px] h-auto text-center rounded-[12px] p-4 flex-shrink-0 snap-center font-Causten">
      <h3 className="text-lg font-semibold mb-2 text-center 3xl:text-2xl font-Causten">AI-First & Innovative</h3>
      <p className="text-sm text-gray-700 3xl:text-xl font-Causten">
        Innovation drives us forward, and AI is at the core of our approach. 
        By harnessing future-ready technologies, we design smarter, faster, 
        and more effective solutions that transform the way people connect 
        and grow digitally.
      </p>
    </div>

  </div>
</div>



        {/* Vision Section */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.3 }
            }
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -80 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.8 }
              }
            }}
          >
            <img
              src="/assets/AboutUs/Group.png"
              alt="Team celebrating success"
              className="w-full max-w-[900px] h-auto rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 font-Causten max-sm:hidden"
            />
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: 80 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.8 }
              }
            }}
          >
            <h2 className="font-Causten max-sm:text-[2.5rem] text-[3.5rem]  font-[600] text-[#000000] mb-6   max-sm:text-center">Our Vision, Founder's message</h2>
            {/* <h2 className="font-Causten text-black mb-6 max-sm:text-center max-sm:text-[2.5rem] max-sm:leading-snug text-[3.5rem] font-[600]">
 Our Vision, Founder's message 
</h2> */}


            <motion.div
              className=" "
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: 0.2 }
                }
              }}
            >
              <p className="font-Causten text-[1.2rem] text-[#000000] font-[400] leading-relaxed   ">
                At socialAddress, we believe in the power of connection. Our platform was born from the idea that your online presence should be as unique as you are. We're not just creating a tool - we're building a community where individuals and brands can thrive in the digital space.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutVision;
