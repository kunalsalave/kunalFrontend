import React from 'react';
import { motion } from 'framer-motion';

const cardVariants = {
  offscreen: {
    opacity: 0,
    y: 80,
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

const PersonalizationCard = ({ 
  title = "Personalize your social address to reflect your true identity!",
  description = "Showcase all your important links.",
  mainImage = "/assets/FeaturesSection/2.svg",
  blockStyleImage = "/assets/FeaturesSection/4.svg",
  colorsImage = "/assets/FeaturesSection/3.svg",
  layoutImage = "/assets/FeaturesSection/5.svg",
  backgroundColor = "bg-white",
  className = ""
}) => {
  return (
    <>
      <style jsx>{`
        @keyframes float-up-down {
          0% { 
            transform: translateY(0px) rotate(0deg) scale(1);
            filter: brightness(1);
          }
          50% { 
            transform: translateY(-15px) rotate(2deg) scale(1.05);
            filter: brightness(1.2);
          }
          100% { 
            transform: translateY(0px) rotate(0deg) scale(1);
            filter: brightness(1);
          }
        }
        
        @keyframes float-up-down-left {
          0% { 
            transform: translateY(0px) rotate(0deg) scale(1);
            filter: brightness(1) hue-rotate(0deg);
          }
          50% { 
            transform: translateY(-20px) rotate(-3deg) scale(1.08);
            filter: brightness(1.3) hue-rotate(15deg);
          }
          100% { 
            transform: translateY(0px) rotate(0deg) scale(1);
            filter: brightness(1) hue-rotate(0deg);
          }
        }
        
        @keyframes float-up-down-delayed {
          0% { 
            transform: translateY(0px) rotate(0deg) scale(1);
            filter: brightness(1) saturate(1);
          }
          50% { 
            transform: translateY(-18px) rotate(4deg) scale(1.06);
            filter: brightness(1.25) saturate(1.3);
          }
          100% { 
            transform: translateY(0px) rotate(0deg) scale(1);
            filter: brightness(1) saturate(1);
          }
        }
        
        @keyframes pulse-up-down {
          0%, 100% { 
            opacity: 0.4; 
            transform: translateY(0px) scale(1); 
            box-shadow: 0 0 10px rgba(255,255,255,0.3);
          }
          50% { 
            opacity: 0.9; 
            transform: translateY(-12px) scale(1.3); 
            box-shadow: 0 0 25px rgba(255,255,255,0.7);
          }
        }
        
        @keyframes bounce-up-down {
          0% { 
            transform: translateY(0px) scale(1); 
            filter: brightness(1);
          }
          25% { 
            transform: translateY(-8px) scale(1.1); 
            filter: brightness(1.3);
          }
          50% { 
            transform: translateY(-16px) scale(1.2); 
            filter: brightness(1.5);
          }
          75% { 
            transform: translateY(-8px) scale(1.1); 
            filter: brightness(1.3);
          }
          100% { 
            transform: translateY(0px) scale(1); 
            filter: brightness(1);
          }
        }
        
        .animate-float-right {
          animation: float-up-down 2.5s ease-in-out infinite;
          animation-delay: 0s;
        }
        
        .animate-float-left {
          animation: float-up-down-left 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        
        .animate-float-left-delayed {
          animation: float-up-down-delayed 3.5s ease-in-out infinite;
          animation-delay: 1s;
        }
        
        .animate-pulse-slow {
          animation: pulse-up-down 2s ease-in-out infinite;
          animation-delay: 0s;
        }
        
        .animate-bounce-slow {
          animation: bounce-up-down 2.5s ease-in-out infinite;
          animation-delay: 0.3s;
        }
        
        /* Hover effects for extra interactivity */
        .animate-float-right:hover {
          animation-duration: 1.5s;
          transform: scale(1.15);
          transition: all 0.3s ease;
        }
        
        .animate-float-left:hover, .animate-float-left-delayed:hover {
          animation-duration: 2s;
          transform: scale(1.15);
          transition: all 0.3s ease;
        }
      `}</style>

      <motion.div    
        className={`${backgroundColor} text-white py-4 px-4 md:px-6 rounded-lg md:row-span-2 relative overflow-hidden mx-auto w-full max-w-sm md:max-w-none flex flex-col ${className}`}   
        initial="offscreen"    
        whileInView="onscreen"   
        viewport={{ once: true, amount: 0.1 }}   
        variants={cardVariants} 
      >   
        {/* Text content positioned in middle */}   
        <div className="flex-1 flex flex-col justify-center items-center text-center z-10 relative">     
          <h3 className="text-lg md:text-xl font-semibold mb-2">       
            {title}     
          </h3>     
          <p className="text-sm opacity-90">       
            {description}     
          </p>   
        </div>    

        {/* Image positioned at bottom */}   
        <div className="flex justify-center items-end mt-auto">     
          <img       
            src={mainImage}       
            alt="Customization interface"       
            className="rounded-lg w-full max-w-[616px] max-h-[498px]"       
            style={{ marginBottom: '-24px' }}
          />   
        </div>    

        {/* Floating elements */}   
        <img     
          src={blockStyleImage}     
          alt="Blockstyle"     
          className="absolute right-1 md:right-20 bottom-10 md:bottom-10 w-24 h-12 md:w-32 md:h-16 z-20 animate-float-right"   
        />   
        
        <img     
          src={colorsImage}     
          alt="Colorpalate"     
          className="absolute left-4 md:left-14 bottom-44 md:bottom-40 w-[189px] h-[86px] md:w-32 md:h-16 z-20 animate-float-left"   
        />   
        
        <img     
          src={layoutImage}     
          alt="Layout"     
          className="absolute left-8 md:left-16 bottom-8 md:bottom-4 w-28 h-14 md:w-32 md:h-16 z-20 animate-float-left-delayed"   
        />      

        {/* Decorative floating elements */}   
        <div className="absolute right-2 md:right-4 bottom-48 md:bottom-56 w-4 h-4 md:w-6 md:h-6 bg-white/20 rounded-full animate-pulse-slow z-15"></div>   
        <div className="absolute left-16 md:left-24 top-12 md:top-14 w-3 h-3 md:w-4 md:h-4 bg-white/30 rounded-full animate-bounce-slow z-15"></div> 
      </motion.div>
    </>
  );
};

export default PersonalizationCard;