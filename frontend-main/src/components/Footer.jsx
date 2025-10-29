import React, { useState } from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
// import LogoImage from '/assets/Sidebar_icons/sa_white.png';
import LogoImage from "../../assets/Sidebar_icons/sa_white.png";
import { Link } from "react-router-dom";
const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <div className="min-h-screen  flex flex-col justify-end">
      <footer className="w-full min-h-[803px]  p-6 sm:p-8 xl:p-10 rounded-t-[20px] flex flex-col gap-12 xl:gap-20 relative" style={{ backgroundColor: '#161616' }}>
        {/* CTA Section */}
        <div className="rounded-[20px] p-8 sm:p-12 xl:p-16 text-center bg-hero-purple-radial " >
          <h1 className="text-3xl sm:text-4xl xl:text-5xl font-font2 mb-4 xl:mb-6 leading-tight text-white">
            Start Your Free Trial Today
          </h1>
          <p className="text-base xl:text-lg mb-8 xl:mb-10 opacity-90 max-w-2xl mx-auto text-white">
            Experience the benefits of our application with a free trial or personalized demo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 xl:gap-5 justify-center">
            <button className="bg-gray-900 text-white px-6 xl:px-8 py-3 xl:py-4 rounded-lg font-font3 hover:bg-gray-700 transition-colors">
              Sign Up
            </button>
            <button className="bg-transparent border-2 border-white text-white px-6 xl:px-8 py-3 xl:py-4 rounded-lg font-font3 hover:bg-white hover:text-purple-400 transition-colors">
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
            <div className="xl:col-span-1 order-1 w-full xl:w-[491px]">
              <div className="mb-6">
                <img
                  src={LogoImage}
                  alt="Company Logo"
                  className="w-full max-w-[325px] h-auto object-contain"
                  style={{ opacity: 1 }}
                />
              </div>

              {/* <p className="font-font2 font-bold text-base xl:text-lg leading-6 tracking-normal mb-6 ">
                The most powerful creator tools in the game are now integrated with AI features. Get custom insights to learn about and activate your audience, from follower to subscriber to customer.
              </p> */}
              <p className="font-Causten font-light text-[18px] leading-[150%] tracking-[0%] mb-6 text-[#AAAAAA]">
                The most powerful creator tools in the game are now integrated with AI features.
                Get custom insights to learn about and activate your audience,
                from follower to subscriber to customer.
              </p>


              <div className="flex gap-4">
                <Facebook className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
                <Youtube className="w-5 h-5 text-[#AAAAAA] hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Quick Links */}
            <div className="order-2 md:order-3 xl:order-2 xl:ml-[160px]">
              <h3 className="text-lg font-font2 mb-6">Quick links</h3>
              <ul className="space-y-4 xl:space-y-8">
                <li><a href="#" className="text-[#AAAAAA] font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-[#AAAAAA] font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="text-[#AAAAAA] font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="text-[#AAAAAA] font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="order-3 md:order-4 xl:order-3 xl:ml-[20px]">
              <h3 className="text-lg font-font2 mb-6">Company</h3>
              <ul className="space-y-4 xl:space-y-8">
                <li><a href="#" className="text-grey-400 font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">About us</a></li>
                <li><a href="#" className="text-grey-400 font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-grey-400 font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Blog Updates</a></li>
                <li><a href="#" className="text-grey-400 font-font2 font-semibold text-sm leading-6 tracking-normal hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="order-4 md:order-2 xl:order-4 md:col-span-2 xl:col-span-1">
              <h3 className="font-font2 font-font2 text-xl leading-tight tracking-normal mb-6">Join Our Newsletter</h3>
              <div className="mb-4">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your Email ID"
                    className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-400 border-none focus:outline-none focus:ring-2 "
                  />
                  <button
                    onClick={handleSubmit}
                    className="bg-hero-purple-radial  text-white px-6 py-3 rounded-lg font-font2"
                  >
                    Join
                  </button>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Will send you weekly updates for your better business growth.
              </p>
            </div>
          </div>

          {/* Horizontal Divider */}
          <div className="w-full h-px bg-gray-600 mx-auto mb-6" />
        </div>
      </footer>

      {/* Bottom Section */}
      <div className="w-full px-6 sm:px-8 xl:px-10 py-4 bg-[#161616]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2025 Social address All rights reserved
            </p>
            {/* <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm underline transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm underline transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm underline transition-colors">
                Cookies Settings
              </a>
            </div> */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <Link to="/PrivacyPolicy" className="text-gray-400 hover:text-white text-sm underline transition-colors">
                Privacy Policy
              </Link>
              <Link to="/TNC" className="text-gray-400 hover:text-white text-sm underline transition-colors">
                Terms of Service
              </Link>
              <Link to="/RefundPolicy" className="text-gray-400 hover:text-white text-sm underline transition-colors">
                Cookies Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
