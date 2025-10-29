
import React, { useState,useEffect } from 'react';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
// import LogoImage from '/assets/Sidebar_icons/sa_white.png';
import LogoImage from "/assets/Sidebar_icons/sa_white.png";
import { useNavigate } from "react-router-dom";
import authAPI from '../../services/auth';
const Footer = () => {
  const [email, setEmail] = useState("");
 
  const handleSubmit = async (e) => {
    const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
        const token = await window.grecaptcha.execute(siteKey, { action: "Join Button" });

        
        const captchaResult = await authAPI.verifyCaptcha(token);

        if (!captchaResult.success) {
            showToast({
                title: "Captcha Failed",
                description: captchaResult.message || "Please try again.",
                color: "danger",
            });
            setIsLoading(false);
            return;
        }

    
    e.preventDefault();
    if (!email) {
      alert("Please enter a valid email");
      return;
    }

    try {
      await fetch("https://script.google.com/macros/s/AKfycbzNONQ1gNko9A4vdVGN-dX0cP6aCwUOgiOrrpJKFP7aK_n4BIi9znz1B-Of-6P8YYK5/exec", {
        method: "POST",
        mode: "no-cors", // required for Google Script
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      alert("✅ Thanks! Your email has been saved.");
      setEmail(""); // clear input after submit
    } catch (error) {
      console.error("Error submitting email:", error);
      alert("❌ Something went wrong. Please try again.");
    }
  };
useEffect(() => {
  const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
  if (!siteKey) {
    console.error("reCAPTCHA site key is missing!");
    return;
  }
  const script = document.createElement("script");
  script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
  script.async = true;
  document.body.appendChild(script);

  return () => {
    document.body.removeChild(script);
  };
}, []);


const navigate = useNavigate();
  return (
    
    // <div className="min-h-screen bg-gray-100 flex flex-col justify-end">
<div className="bg-gray-100 flex flex-col font-Causten mt-[-40px]">

{/* <footer className="w-full h-auto  text-white p-6 sm:p-8 xl:p-10 rounded-t-[20px] flex flex-col  relative" style={{backgroundColor:'#161616'}}> */}
        <footer className="w-full h-auto  text-white px-6 sm:px-8 xl:px-10 pt-6 sm:pt-8 xl:pt-10 rounded-t-[20px] flex flex-col  relative" style={{backgroundColor:'#161616'}}>
        {/* CTA Section */}

        <div className="rounded-[20px] p-8 sm:p-12 xl:p-16 text-center bg-hero-purple-radial sm:mb-[60px] font-Causten" >
          <h1 className="text-3xl sm:text-4xl xl:text-5xl font-Causten font-font2 mb-4 xl:mb-6 leading-tight text-white text-center ">
            Get Your Lifetime Free Plan Today
          </h1>
          <p className="text-base xl:text-lg mb-8 xl:mb-10 opacity-90 max-w-2xl mx-auto text-white font-Causten">
            Experience the benefits of our application with a free trial or personalized demo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 xl:gap-5 justify-center ">
            <button className="bg-gray-900 text-white px-6 xl:px-8 py-3 xl:py-4 rounded-lg font-Causten font-font3 hover:bg-gray-700 transition-colors" onClick={() => navigate("/signup")}>
              
              Sign Up
            </button>
           
            <button className="bg-transparent border-2 border-white text-white px-6 xl:px-8 py-3 xl:py-4 rounded-lg font-Causten font-font3 hover:bg-white hover:text-purple-400 transition-colors" onClick={() => navigate("/pricing")}>
              Learn More
            </button>
          </div>
        </div>

        {/* Footer Content */}
        <div className="flex-1 flex flex-col">
          {/* Main Content Grid - Custom breakpoint for 1432px */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-12 mb-12 xl:mb-16" style={{
          
            '@media (min-width: 1432px)': {
              gridTemplateColumns: 'repeat(4, 1fr)'
            }
          }}>
            
            {/* Logo and Description - First on mobile */}
            <div className="xl:col-span-1 mt-[30px] order-1 w-full xl:w-[491px]">
              <div className="mb-6">
                <img
                  src={LogoImage}
                  alt="Company Logon"
                  className="w-full max-w-[325px] h-auto object-contain max-sm:w-[250px] 2xl:w-[400px]"
                  style={{ opacity: 1 }}
                />
              </div>
              
              {/* <p className="font-font2 font-bold text-base xl:text-lg leading-6 tracking-normal mb-6 ">
                The most powerful creator tools in the game are now integrated with AI features. Get custom insights to learn about and activate your audience, from follower to subscriber to customer.
              </p> */}
              <p className="font-Causten font-light text-[18px] leading-[150%] tracking-[0%] mb-6 text-[#AAAAAA] max-sm:text-[15px] 3xl:text-2xl">
  The most powerful creator tools in the game are now integrated with AI features. 
  Get custom insights to learn about and activate your audience, 
  from follower to subscriber to customer.
</p>

  <h3 className='text-[#AAAAAA] mt-[-20px] 3xl:text-2xl'>Support</h3>


 <div className='flex mt-[7px] mb-[10px] justify-start gap-[5px] items-center ml-[-5px]'>
                    <img src="/assets/Footer/email-svgrepo-com.svg" className=' w-[34px] h-[22px]' alt="" />
                    
                    <a href='mailto:support@socialaddress.ai' className='text-white 3xl:text-xl'>support@socialaddress.ai</a>  

                  </div>
              
              <div className="flex gap-4 mt-[18px] ml-[-2px] ">
                {/* <Facebook className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
                <Youtube className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" /> */}

                <a 
    href="https://www.facebook.com/share/1Bm9NbBR7u/?mibextid=wwXIfr" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    {/* <Facebook className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" /> */}
    <img src="/assets/Icons/Facebook1.svg" className=' ' alt="" />
  </a>

  <a 
    href="https://www.instagram.com/socialaddress.ai?igsh=N2hoc25pa2U0Z2Iy&utm_source=qr" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    {/* <Instagram className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" /> */}
  <img src="/assets/Icons/Instagram1.svg" className='' alt="" />
  </a>

  <a 
    href="https://x.com/socialaddressai" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    {/* <Twitter className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" /> */}
    <img src="/assets/Icons/Twitter1.svg" className=' ' alt="" />
  </a>

  <a 
    href="https://www.linkedin.com/company/socialaddressai/?viewAsMember=true" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    {/* <Linkedin className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" /> */}
    <img src="/assets/Icons/Linkedin1.svg" className=' ' alt="" />
  </a>

  <a 
    href="https://www.youtube.com/@socialaddressin" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    {/* <Youtube className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" /> */}
  <img src="/assets/Icons/Youtube1.svg" className=' ' alt="" />
  </a>
              </div>
              
                  {/* <p className='text-[#AAAAAA] mt-[20px] font-Causten font-light text-[18px] leading-[150%] max-sm:text-[15px]'>Contact:</p> */}
                 
              
            </div>

            {/* Quick Links */}
            <div className="order-2 md:order-3 xl:order-2 xl:ml-[160px]">
              <h3 className="text-lg font-Causten font-font2 mb-6 text-[#FFFFFF]">Quick links</h3>
              <ul className="space-y-4 xl:space-y-8">
                <li><a href="/" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors 3xl:text-xl">Home</a></li>
                {/* <li><a href="#" className="text-gray-300 font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Features</a></li> */}
                <li><a href="/alltemplates" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors 3xl:text-xl">Templates</a></li>
                <li><a href="/creator" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors 3xl:text-xl">For Creator</a></li>
                <li><a href="/businesses" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors 3xl:text-xl">For Business</a></li>
                <li><a href="/pricing" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors 3xl:text-xl">Pricing</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="order-3 md:order-4 xl:order-3 xl:ml-[20px]">
              <h3 className="text-lg font-font2 mb-6 text-[#FFFFFF]">Company</h3>
              <ul className="space-y-4 xl:space-y-8">
                <li><a href="/about" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors 3xl:text-xl">About us</a></li>
                {/* <li><a href="#" className="text-gray-300 font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Contact Us</a></li> */}
                <li><a href="/blog" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors 3xl:text-xl">Blogs</a></li>
                <li><a href="https://www.linkedin.com/company/socialaddressai/jobs/" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors 3xl:text-xl">Career</a></li>
                {/* <li><a href="#" className="text-[#AAAAAA] font-Causten font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Careers</a></li> */}
              </ul>
            </div>

            {/* Newsletter */}
           
            <div className="order-4 md:order-2 xl:order-4 md:col-span-2 xl:col-span-1">
      <h3 className="font-font2 text-xl leading-tight tracking-normal mb-6 text-[#FFFFFF] 3xl:text-2xl">
        Join Our Newsletter
      </h3>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Email ID"
            className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-400 border-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <button
            type="submit"
            className="bg-hero-purple-radial text-white px-6 py-3 rounded-lg font-font2"
          >
            Join
          </button>
        </div>
      </form>
      <p className="text-[#FFFFFF] text-sm font-Causten 3xl:text-xl">
        Will send you weekly updates for your better business growth.
      </p>
    </div>
          </div>

          {/* Horizontal Divider */}
          <div className=" w-full h-px bg-gray-600  " />
          </div>
       
      </footer>
          <div className="flex items-center justify-center bg-[#161616] min-h-[20px]">
            <div className=' flex my-auto  '>
            <div className="w-full my-[10px]  mx-auto flex flex-col justify-center items-center ">
            <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8 font-[700]">
              <p className="text-[#FFFFFF] text-sm text-center md:text-left font-Causten 3xl:text-xl">
                © 2025 SocialAddress All Rights Reserved
              </p>
              <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                <a href="/privacy" className="text-[#FFFFFF]  hover:text-white text-sm underline transition-colors 3xl:text-xl">
                  Privacy Policy
                </a>
                <a href="/terms" className="text-[#FFFFFF]  hover:text-white text-sm underline transition-colors 3xl:text-xl">
                  Terms of Service
                </a>
                <a href="/refund" className="text-[#FFFFFF]   hover:text-white text-sm underline transition-colors 3xl:text-xl">
                  Refund Policy
                </a>
              </div>
            </div>
          </div>
          </div>
          </div>
          

      {/* Bottom Section */}
      {/* <div className="w-full  xl:px-10  bg-[#161616] "> */}
        
      {/* </div> */}
    </div>
  );
};

export default Footer;