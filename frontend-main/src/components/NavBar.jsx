// import React, { useState } from 'react';
// import { Menu, X } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link } from 'react-router-dom';


// const NavbarN = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const navItems = [
//     { to: '/scan-ai', label: 'Sam AI', showStar: true },
//     { to: '/creator', label: 'For Creator' },
//     { to: '/businesses', label: 'For Business' },
//     { to: '/alltemplates', label: 'Templates' },
//     { to: '/blog', label: 'Blogs' },
//     { to: '/pricing', label: 'Pricing' },
//     { to: '/about', label: 'About Us' },
    
//   ];

//   const navLinkStyle = {
//     width: '73px',
//     height: '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px' ,// Reduced font size to fit within 73px width
//     // fontFamily:"Causten", 
//     padding:'50px',
//     // marginLeft:'10px'
//   };

//   const logoStyle = {
//     width: '205px', // Using a more practical size while maintaining aspect ratio
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//     // paddingLeft:'-60px'
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     // fontFamily:"Causten", 
//     fontSize:'16px',
//     marginRight:'-40px',
    

//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
                
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2  ">
//             {navItems.map((item, index) => (
              
//               <Link 
              
//               key={index}
//                 to={item.to} 
//                 className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                             not-italic  leading-relaxed tracking-normal font-Causten"
//                 style={navLinkStyle}
//               >
//                 <span className="flex items-center ml-[2px]">
//                   {item.label}
//                   {item.showStar && (
//                     <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                       <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_desktop)"/>
//                       <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_desktop)"/>
//                       <defs>
//                         <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                           <stop stopColor="#64C2DB"/>
//                           <stop offset="0.510417" stopColor="#7476ED"/>
//                           <stop offset="1" stopColor="#E56F8C"/>
//                         </linearGradient>
//                         <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                           <stop stopColor="#64C2DB"/>
//                           <stop offset="0.510417" stopColor="#7476ED"/>
//                           <stop offset="1" stopColor="#E56F8C"/>
//                         </linearGradient>
//                       </defs>
//                     </svg>
//                   )}
//                 </span>
                
//               </Link>
//             ))}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12  ">
//             <Link 
//               to="/signin"
//               className=" text-gray-700  hover:text-gray-900 text-sm  border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden ">
//             <button
//               onClick={toggleMenu}
//               className="text-gray-700 hover:text-gray-900 p-2 rounded-md transition-colors duration-200 font-Causten"
//             >
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             {navItems.map((item, index) => (
//               <Link 
//                 key={index}
//                 to={item.to} 
//                 onClick={closeMenu}
//                 className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//               >
//                 <span className="flex items-center gap-1">
//                   {item.label}
//                   {item.showStar && (
//                     <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                       <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_mobile)"/>
//                       <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_mobile)"/>
//                       <defs>
//                         <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                           <stop stopColor="#64C2DB"/>
//                           <stop offset="0.510417" stopColor="#7476ED"/>
//                           <stop offset="1" stopColor="#E56F8C"/>
//                         </linearGradient>
//                         <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                           <stop stopColor="#64C2DB"/>
//                           <stop offset="0.510417" stopColor="#7476ED"/>
//                           <stop offset="1" stopColor="#E56F8C"/>
//                         </linearGradient>
//                       </defs>
//                     </svg>
//                   )}
//                 </span>
//               </Link>
//             ))}
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2 ">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className="w-full text-left px-3 py-2  text-Karate leading-[150%] font-Causten font-[400]  text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 block"
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-gray-900 text-white px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavbarN;



// import React, { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link } from 'react-router-dom';


// const NavbarN = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const navItems = [
//     { to: '/scan-ai', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ]
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { to: '/blog', label: 'Blogs' },
//     { to: '/pricing', label: 'Pricing' },
//     { to: '/about', label: 'About Us' },
    
//   ];

//   const navLinkStyle = {
//     width: '73px',
//     height: '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px' ,// Reduced font size to fit within 73px width
//     // fontFamily:"Causten", 
//     padding:'50px',
//     // marginLeft:'10px'
//   };

//   const logoStyle = {
//     width: '205px', // Using a more practical size while maintaining aspect ratio
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//     // paddingLeft:'-60px'
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     // fontFamily:"Causten", 
//     fontSize:'16px',
//     marginRight:'-40px',
    

//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
                
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2  ">
//             {navItems.map((item, index) => (
//               <div key={index} className="relative">
//                 {item.isDropdown ? (
//                   <div className="relative">
//                     <button
//                       onClick={toggleBusinessDropdown}
//                       onMouseEnter={() => setIsBusinessDropdownOpen(true)}
//                       onMouseLeave={closeBusinessDropdown}
//                       className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                                 not-italic  leading-relaxed tracking-normal font-Causten flex items-center"
//                       style={navLinkStyle}
//                     >
//                       <span className="flex items-center ml-[2px]">
//                         {item.label}
//                         <ChevronDown size={12} style={{ marginLeft: '4px' }} />
//                       </span>
//                     </button>
                    
//                     {/* Dropdown Menu */}
//                     {isBusinessDropdownOpen && (
//                       <div 
//                         className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50"
//                         onMouseEnter={() => setIsBusinessDropdownOpen(true)}
//                         onMouseLeave={closeBusinessDropdown}
//                       >
//                         {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
//                           <Link
//                             key={dropdownIndex}
//                             to={dropdownItem.to}
//                             onClick={closeBusinessDropdown}
//                             className="block px-4 py-2 text-sm text-[#444444] hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200 font-Causten"
//                           >
//                             {dropdownItem.label}
//                           </Link>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <Link 
//                     to={item.to} 
//                     className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                                 not-italic  leading-relaxed tracking-normal font-Causten"
//                     style={navLinkStyle}
//                   >
//                     <span className="flex items-center ml-[2px]">
//                       {item.label}
//                       {item.showStar && (
//                         <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                           <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_desktop)"/>
//                           <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_desktop)"/>
//                           <defs>
//                             <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                               <stop stopColor="#64C2DB"/>
//                               <stop offset="0.510417" stopColor="#7476ED"/>
//                               <stop offset="1" stopColor="#E56F8C"/>
//                             </linearGradient>
//                             <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                               <stop stopColor="#64C2DB"/>
//                               <stop offset="0.510417" stopColor="#7476ED"/>
//                               <stop offset="1" stopColor="#E56F8C"/>
//                             </linearGradient>
//                           </defs>
//                         </svg>
//                       )}
//                     </span>
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12  ">
//             <Link 
//               to="/signin"
//               className=" text-gray-700  hover:text-gray-900 text-sm  border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden ">
//             <button
//               onClick={toggleMenu}
//               className="text-gray-700 hover:text-gray-900 p-2 rounded-md transition-colors duration-200 font-Causten"
//             >
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/scan-ai" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_mobile)"/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_mobile)"/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2 ">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className="w-full text-left px-3 py-2  text-Karate leading-[150%] font-Causten font-[400]  text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 block"
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-gray-900 text-white px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavbarN;


// import React, { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link } from 'react-router-dom';


// const NavbarN = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const navItems = [
//     { to: '/scan-ai', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ]
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { to: '/blog', label: 'Blogs' },
//     { to: '/pricing', label: 'Pricing' },
//     { to: '/about', label: 'About Us' },
    
//   ];

//   const navLinkStyle = {
//     width: '73px',
//     height: '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px' ,// Reduced font size to fit within 73px width
//     // fontFamily:"Causten", 
//     padding:'50px',
//     // marginLeft:'10px'
//   };

//   const logoStyle = {
//     width: '205px', // Using a more practical size while maintaining aspect ratio
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//     // paddingLeft:'-60px'
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     // fontFamily:"Causten", 
//     fontSize:'16px',
//     marginRight:'-40px',
    

//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
                
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2  ">
//             {navItems.map((item, index) => (
//               <div key={index} className="relative">
//                 {item.isDropdown ? (
//                   <div className="relative">
//                     <button
//                       onClick={toggleBusinessDropdown}
//                       onMouseEnter={() => setIsBusinessDropdownOpen(true)}
//                       onMouseLeave={closeBusinessDropdown}
//                       className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                                 not-italic  leading-relaxed tracking-normal font-Causten flex items-center"
//                       style={navLinkStyle}
//                     >
//                       <span className="flex items-center ml-[2px]">
//                         {item.label}
//                         <ChevronDown size={12} style={{ marginLeft: '4px' }} />
//                       </span>
//                     </button>
                    
//                     {/* Dropdown Menu */}
//                     {isBusinessDropdownOpen && (
//                       <div 
//                         className="absolute top-full left-0 mt-2 w-48 bg-[#2D3748] border border-gray-600 rounded-lg shadow-xl z-50"
//                         onMouseEnter={() => setIsBusinessDropdownOpen(true)}
//                         onMouseLeave={closeBusinessDropdown}
//                       >
//                         {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
//                           <Link
//                             key={dropdownIndex}
//                             to={dropdownItem.to}
//                             onClick={closeBusinessDropdown}
//                             className="block px-4 py-3 text-sm text-white hover:bg-[#4A5568] transition-colors duration-200 font-Causten first:rounded-t-lg last:rounded-b-lg"
//                           >
//                             {dropdownItem.label}
//                           </Link>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <Link 
//                     to={item.to} 
//                     className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                                 not-italic  leading-relaxed tracking-normal font-Causten"
//                     style={navLinkStyle}
//                   >
//                     <span className="flex items-center ml-[2px]">
//                       {item.label}
//                       {item.showStar && (
//                         <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                           <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_desktop)"/>
//                           <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_desktop)"/>
//                           <defs>
//                             <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                               <stop stopColor="#64C2DB"/>
//                               <stop offset="0.510417" stopColor="#7476ED"/>
//                               <stop offset="1" stopColor="#E56F8C"/>
//                             </linearGradient>
//                             <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                               <stop stopColor="#64C2DB"/>
//                               <stop offset="0.510417" stopColor="#7476ED"/>
//                               <stop offset="1" stopColor="#E56F8C"/>
//                             </linearGradient>
//                           </defs>
//                         </svg>
//                       )}
//                     </span>
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12  ">
//             <Link 
//               to="/signin"
//               className=" text-gray-700  hover:text-gray-900 text-sm  border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden ">
//             <button
//               onClick={toggleMenu}
//               className="text-gray-700 hover:text-gray-900 p-2 rounded-md transition-colors duration-200 font-Causten"
//             >
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/scan-ai" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_mobile)"/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_mobile)"/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2 ">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className="w-full text-left px-3 py-2  text-Karate leading-[150%] font-Causten font-[400]  text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 block"
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-gray-900 text-white px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavbarN;




// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link } from 'react-router-dom';


// const NavbarN = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const navItems = [
//     { to: '/scan-ai', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ]
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { to: '/blog', label: 'Blogs' },
//     { to: '/pricing', label: 'Pricing' },
//     { to: '/about', label: 'About Us' },
    
//   ];

//   const navLinkStyle = {
//     width: '73px',
//     height: '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px' ,// Reduced font size to fit within 73px width
//     // fontFamily:"Causten", 
//     padding:'50px',
//     // marginLeft:'10px'
//   };

//   const logoStyle = {
//     width: '205px', // Using a more practical size while maintaining aspect ratio
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//     // paddingLeft:'-60px'
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     // fontFamily:"Causten", 
//     fontSize:'16px',
//     marginRight:'-40px',
    

//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
                
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2  ">
//             {navItems.map((item, index) => (
//               <div key={index} className="relative" ref={item.isDropdown ? dropdownRef : null}>
//                 {item.isDropdown ? (
//                   <div className="relative">
//                     <button
//                       onClick={toggleBusinessDropdown}
//                       type="button"
//                       className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                                 not-italic  leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none"
//                       style={navLinkStyle}
//                     >
//                       <span className="flex items-center ml-[2px]">
//                         {item.label}
//                         <ChevronDown 
//                           size={12} 
//                           style={{ marginLeft: '4px' }}
//                           className={`transform transition-transform duration-200 ${
//                             isBusinessDropdownOpen ? 'rotate-180' : ''
//                           }`}
//                         />
//                       </span>
//                     </button>
                    
//                     {/* Dropdown Menu */}
//                     {isBusinessDropdownOpen && (
//                       <div className="absolute top-full left-0 mt-2 w-48 bg-[#2D3748] border border-gray-600 rounded-lg shadow-xl z-50">
//                         {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
//                           <Link
//                             key={dropdownIndex}
//                             to={dropdownItem.to}
//                             onClick={closeBusinessDropdown}
//                             // className="block px-4 py-3 text-sm text-white hover:bg-[#4A5568] transition-colors duration-200 font-Causten first:rounded-t-lg last:rounded-b-lg cursor-pointer"
//                                 className="w-full bg-[#FFFFFFE6] text-black px-3 py-2 text-base font-Causten font-font4  hover:bg-gray-800 hover:text-white transition-colors duration-200 block"
//                           >
//                             {dropdownItem.label}
//                           </Link>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <Link 
//                     to={item.to} 
//                     className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                                 not-italic  leading-relaxed tracking-normal font-Causten"
//                     style={navLinkStyle}
//                   >
//                     <span className="flex items-center ml-[2px]">
//                       {item.label}
//                       {item.showStar && (
//                         <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                           <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_desktop)"/>
//                           <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_desktop)"/>
//                           <defs>
//                             <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                               <stop stopColor="#64C2DB"/>
//                               <stop offset="0.510417" stopColor="#7476ED"/>
//                               <stop offset="1" stopColor="#E56F8C"/>
//                             </linearGradient>
//                             <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                               <stop stopColor="#64C2DB"/>
//                               <stop offset="0.510417" stopColor="#7476ED"/>
//                               <stop offset="1" stopColor="#E56F8C"/>
//                             </linearGradient>
//                           </defs>
//                         </svg>
//                       )}
//                     </span>
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12  ">
//             <Link 
//               to="/signin"
//               className=" text-gray-700  hover:text-gray-900 text-sm  border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden ">
//             <button
//               onClick={toggleMenu}
//               // className="text-gray-700 hover:text-gray-900 p-2 rounded-md transition-colors duration-200 font-Causten"
//               //  className="w-full bg-[#FFFFFFE6] text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 hover:text-white transition-colors duration-200 block"
//             >
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/scan-ai" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_mobile)"/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_mobile)"/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2 ">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className="w-full text-left px-3 py-2  text-Karate leading-[150%] font-Causten font-[400]  text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 block"
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-white text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavbarN;


// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link } from 'react-router-dom';


// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ]
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ]
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const navLinkStyle = {
//     width: '73px',
//     height: '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px' ,// Reduced font size to fit within 73px width
//     // fontFamily:"Causten", 
//     padding:'60px',
//     // marginLeft:'10px'
//   };

//   const logoStyle = {
//     width: '205px', // Using a more practical size while maintaining aspect ratio
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//     // paddingLeft:'-60px'
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     // fontFamily:"Causten", 
//     fontSize:'16px',
//     marginRight:'-40px',
    

//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
                
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2  ">
//             {navItems.map((item, index) => (
//               <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                 {item.isDropdown ? (
//                   <div className="relative">
//                     <button
//                       onClick={item.toggle}
//                       type="button"
//                       className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                                 not-italic  leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none"
//                       style={navLinkStyle}
//                     >
//                       <span className="flex items-center ml-[2px]">
//                         {item.label}
//                         <ChevronDown 
//                           size={12} 
//                           style={{ marginLeft: '4px' }}
//                           className={`transform transition-transform duration-200 ${
//                             item.isOpen ? 'rotate-180' : ''
//                           }`}
//                         />
//                       </span>
//                     </button>
                    
//                     {/* Dropdown Menu */}
//                     {item.isOpen && (
//                       <div className="absolute top-full left-0 mt-2 w-48 bg-[#2D3748] border border-gray-600 rounded-lg shadow-xl z-50">
//                         {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
//                           <Link
//                             key={dropdownIndex}
//                             to={dropdownItem.to}
//                             onClick={item.close}
//                             // className="block px-4 py-3 text-sm text-white hover:bg-[#4A5568] transition-colors duration-200 font-Causten first:rounded-t-lg last:rounded-b-lg cursor-pointer"
//                                 className="w-full bg-[#FFFFFFE6] text-black px-3 py-2 text-base font-Causten font-font4  hover:bg-gray-800 hover:text-white transition-colors duration-200 block"
//                           >
//                             {dropdownItem.label}
//                           </Link>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <Link 
//                     to={item.to} 
//                     className="text-[#444444] hover:text-gray-900 transition-colors duration-200 
//                                 not-italic  leading-relaxed tracking-normal font-Causten"
//                     style={navLinkStyle}
//                   >
//                     <span className="flex items-center ml-[5px]">
//                       {item.label}
//                       {item.showStar && (
//                         <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                           <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_desktop)"/>
//                           <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_desktop)"/>
//                           <defs>
//                             <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                               <stop stopColor="#64C2DB"/>
//                               <stop offset="0.510417" stopColor="#7476ED"/>
//                               <stop offset="1" stopColor="#E56F8C"/>
//                             </linearGradient>
//                             <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                               <stop stopColor="#64C2DB"/>
//                               <stop offset="0.510417" stopColor="#7476ED"/>
//                               <stop offset="1" stopColor="#E56F8C"/>
//                             </linearGradient>
//                           </defs>
//                         </svg>
//                       )}
//                     </span>
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12  ">
//             <Link 
//               to="/signin"
//               className=" text-gray-700  hover:text-gray-900 text-sm  border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden ">
//             <button
//               onClick={toggleMenu}
//               // className="text-gray-700 hover:text-gray-900 p-2 rounded-md transition-colors duration-200 font-Causten"
//               //  className="w-full bg-[#FFFFFFE6] text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 hover:text-white transition-colors duration-200 block"
//             >
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill="url(#paint0_linear_1321_17432_mobile)"/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill="url(#paint1_linear_1321_17432_mobile)"/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-0"
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-0"
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-0"
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-0"
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-0"
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className="block px-3 py-2 text-base font-Causten font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-0"
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2 ">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className="w-full text-left px-3 py-2  text-Karate leading-[150%] font-Causten font-[400]  text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-white text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;




// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ]
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ]
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: '73px',
//     height: '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px',
//     padding: '60px',
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '6px',
//     transition: 'all 0.2s ease-in-out',
//   });

//   const logoStyle = {
//     width: '205px',
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '16px',
//     marginRight: '-40px',
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2">
//             {navItems.map((item, index) => {
//               const isActive = item.isDropdown 
//                 ? isActiveRoute(null, item.dropdownItems.map(d => d.to))
//                 : isActiveRoute(item.to);

//               return (
//                 <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                   {item.isDropdown ? (
//                     <div className="relative">
//                       <button
//                         onClick={item.toggle}
//                         type="button"
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[2px]">
//                           {item.label}
//                           <ChevronDown 
//                             size={12} 
//                             style={{ marginLeft: '4px', color: isActive ? '#ffffff' : '#444444' }}
//                             className={`transform transition-transform duration-200 ${
//                               item.isOpen ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </span>
//                       </button>
                      
//                       {/* Dropdown Menu */}
//                       {item.isOpen && (
//                         <div className="absolute top-full left-0 mt-2 w-48 bg-[#2D3748] border border-gray-600 rounded-lg shadow-xl z-50">
//                           {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                             const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                             return (
//                               <Link
//                                 key={dropdownIndex}
//                                 to={dropdownItem.to}
//                                 onClick={item.close}
//                                 className={`w-full px-3 py-2 text-base font-Causten font-font4 hover:bg-gray-800 hover:text-white transition-colors duration-200 block ${
//                                   isDropdownItemActive 
//                                     ? 'bg-black text-white' 
//                                     : 'bg-[#FFFFFFE6] text-black'
//                                 }`}
//                               >
//                                 {dropdownItem.label}
//                               </Link>
//                             );
//                           })}
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <Link 
//                       to={item.to} 
//                       className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten"
//                       style={getNavLinkStyle(isActive)}
//                     >
//                       <span className="flex items-center ml-[5px]">
//                         {item.label}
//                         {item.showStar && (
//                           <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                             <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                             <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                             <defs>
//                               <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                               <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                             </defs>
//                           </svg>
//                         )}
//                       </span>
//                     </Link>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12">
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db'
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden">
//             <button onClick={toggleMenu}>
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/creator')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/businesses')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/alltemplates')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/blog')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/pricing')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/about')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-3 py-2 text-Karate leading-[150%] font-Causten font-[400] rounded-md transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-white text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;
// ---------------------------------------------------------------------------------------------------------------------
// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     if (dropdownPaths && dropdownPaths.length > 0) {
//       return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//     }
//     return false;
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ]
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ]
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: isActive ? 'auto' : '73px',
//     height: isActive ? 'auto' : '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px',
//     padding: isActive ? '8px 12px' : '60px',
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '6px',
//     transition: 'all 0.2s ease-in-out',
//   });

//   const logoStyle = {
//     width: '205px',
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '16px',
//     marginRight: '-40px',
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2">
//             {navItems.map((item, index) => {
//               const isActive = item.isDropdown 
//                 ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
//                 : isActiveRoute(item.to);

//               return (
//                 <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                   {item.isDropdown ? (
//                     <div className="relative">
//                       <button
//                         onClick={item.toggle}
//                         type="button"
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[2px]">
//                           {item.label}
//                           <ChevronDown 
//                             size={12} 
//                             style={{ marginLeft: '4px', color: isActive ? '#ffffff' : '#444444' }}
//                             className={`transform transition-transform duration-200 ${
//                               item.isOpen ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </span>
//                       </button>
                      
//                       {/* Dropdown Menu */}
//                       {item.isOpen && (
//                         <div className="absolute top-full left-0 mt-2 w-48 bg-[#2D3748] border border-gray-600 rounded-lg shadow-xl z-50">
//                           {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                             const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                             return (
//                               <Link
//                                 key={dropdownIndex}
//                                 to={dropdownItem.to}
//                                 onClick={item.close}
//                                 className={`w-full px-3 py-2 text-base font-Causten font-font4 hover:bg-gray-800 hover:text-white transition-colors duration-200 block ${
//                                   isDropdownItemActive 
//                                     ? 'bg-black text-white' 
//                                     : 'bg-[#FFFFFFE6] text-black'
//                                 }`}
//                               >
//                                 {dropdownItem.label}
//                               </Link>
//                             );
//                           })}
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <Link 
//                       to={item.to} 
//                       className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten"
//                       style={getNavLinkStyle(isActive)}
//                     >
//                       <span className="flex items-center ml-[5px]">
//                         {item.label}
//                         {item.showStar && (
//                           <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                             <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                             <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                             <defs>
//                               <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                               <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                             </defs>
//                           </svg>
//                         )}
//                       </span>
//                     </Link>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12">
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db'
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden">
//             <button onClick={toggleMenu}>
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/creator')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/businesses')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/alltemplates')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/blog')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/pricing')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/about')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-3 py-2 text-Karate leading-[150%] font-Causten font-[400] rounded-md transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-white text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;


// ----------------------------------------------------------------------------------------------------------------------




// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     if (dropdownPaths && dropdownPaths.length > 0) {
//       return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//     }
//     return false;
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ]
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ]
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: isActive ? 'auto' : '73px',
//     height: isActive ? 'auto' : '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px',
//     padding: isActive ? '8px 12px' : '60px',
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '6px',
//     transition: 'all 0.2s ease-in-out',
//   });

//   const logoStyle = {
//     width: '205px',
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '16px',
//     marginRight: '-40px',
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2">
//             {navItems.map((item, index) => {
//               const isActive = item.isDropdown 
//                 ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
//                 : isActiveRoute(item.to);

//               return (
//                 <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                   {item.isDropdown ? (
//                     <div className="relative">
//                       <button
//                         onClick={item.toggle}
//                         type="button"
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[2px]">
//                           {item.label}
//                           <ChevronDown 
//                             size={12} 
//                             style={{ marginLeft: '4px', color: isActive ? '#ffffff' : '#444444' }}
//                             className={`transform transition-transform duration-200 ${
//                               item.isOpen ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </span>
//                       </button>
                      
//                       {/* Dropdown Menu */}
//                       {item.isOpen && (
//                         <div className="absolute top-full left-0 mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44">
//                           <ul className="py-2 text-sm text-gray-700" aria-labelledby="dropdownDefaultButton">
//                             {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                               const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                               return (
//                                 <li key={dropdownIndex}>
//                                   <Link
//                                     to={dropdownItem.to}
//                                     onClick={item.close}
//                                     className={`block px-4 py-2 hover:bg-gray-100 transition-colors duration-200 font-Causten ${
//                                       isDropdownItemActive 
//                                         ? 'bg-gray-100 text-gray-900' 
//                                         : 'text-gray-700'
//                                     }`}
//                                   >
//                                     {dropdownItem.label}
//                                   </Link>
//                                 </li>
//                               );
//                             })}
//                           </ul>
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <Link 
//                       to={item.to} 
//                       className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten"
//                       style={getNavLinkStyle(isActive)}
//                     >
//                       <span className="flex items-center ml-[5px]">
//                         {item.label}
//                         {item.showStar && (
//                           <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                             <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                             <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                             <defs>
//                               <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                               <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                             </defs>
//                           </svg>
//                         )}
//                       </span>
//                     </Link>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12">
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db'
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden">
//             <button onClick={toggleMenu}>
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/creator')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/businesses')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/alltemplates')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/blog')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/pricing')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/about')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-3 py-2 text-Karate leading-[150%] font-Causten font-[400] rounded-md transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-white text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;

// -------------------------------------------------------------------------------------------------------------------------

// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     if (dropdownPaths && dropdownPaths.length > 0) {
//       return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//     }
//     return false;
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ]
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ]
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: isActive ? 'auto' : '73px',
//     height: isActive ? 'auto' : '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px',
//     padding: isActive ? '8px 12px' : '60px',
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '6px',
//     transition: 'all 0.2s ease-in-out',
//   });

//   const logoStyle = {
//     width: '205px',
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '16px',
//     marginRight: '-40px',
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2">
//             {navItems.map((item, index) => {
//               const isActive = item.isDropdown 
//                 ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
//                 : isActiveRoute(item.to);

//               return (
//                 <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                   {item.isDropdown ? (
//                     <div className="relative">
//                       <button
//                         onClick={item.toggle}
//                         type="button"
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[2px]">
//                           {item.label}
//                           <ChevronDown 
//                             size={12} 
//                             style={{ marginLeft: '4px', color: isActive ? '#ffffff' : '#444444' }}
//                             className={`transform transition-transform duration-200 ${
//                               item.isOpen ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </span>
//                       </button>
                      
//                       {/* Dropdown Menu */}
//                       {item.isOpen && (
//                         <div className="absolute top-full left-0 mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44">
//                           <ul className="py-2 text-sm text-gray-700" aria-labelledby="dropdownDefaultButton">
//                             {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                               const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                               return (
//                                 <li key={dropdownIndex}>
//                                   <Link
//                                     to={dropdownItem.to}
//                                     onClick={item.close}
//                                     className={`block px-4 py-2 hover:bg-gray-100 transition-colors duration-200 font-Causten rounded-md mx-2 ${
//                                       isDropdownItemActive 
//                                         ? 'bg-black text-white hover:bg-gray-800' 
//                                         : 'text-gray-700'
//                                     }`}
//                                   >
//                                     {dropdownItem.label}
//                                   </Link>
//                                 </li>
//                               );
//                             })}
//                           </ul>
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <Link 
//                       to={item.to} 
//                       className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten"
//                       style={getNavLinkStyle(isActive)}
//                     >
//                       <span className="flex items-center ml-[5px]">
//                         {item.label}
//                         {item.showStar && (
//                           <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                             <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                             <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                             <defs>
//                               <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                               <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                             </defs>
//                           </svg>
//                         )}
//                       </span>
//                     </Link>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12">
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db'
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden">
//             <button onClick={toggleMenu}>
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/creator')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/businesses')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/alltemplates')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/blog')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/pricing')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/about')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-3 py-2 text-Karate leading-[150%] font-Causten font-[400] rounded-md transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-white text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;

// -------------------------------------------------------------------------------------------------------------------------


// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     if (dropdownPaths && dropdownPaths.length > 0) {
//       return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//     }
//     return false;
//   };

//   // Helper function to get the current dropdown label based on active route
//   const getDropdownLabel = (dropdownItems, defaultLabel) => {
//     const activeItem = dropdownItems.find(item => isActiveRoute(item.to));
//     return activeItem ? activeItem.label : defaultLabel;
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'For Business');
//       }
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'Blogs');
//       }
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: isActive ? 'auto' : '73px',
//     height: isActive ? 'auto' : '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px',
//     padding: isActive ? '8px 12px' : '60px',
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '6px',
//     transition: 'all 0.2s ease-in-out',
//   });

//   const logoStyle = {
//     width: '205px',
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '16px',
//     marginRight: '-40px',
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2">
//             {navItems.map((item, index) => {
//               const isActive = item.isDropdown 
//                 ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
//                 : isActiveRoute(item.to);

//               // Get the dynamic label for dropdown items
//               const displayLabel = item.isDropdown ? item.getDynamicLabel() : item.label;

//               return (
//                 <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                   {item.isDropdown ? (
//                     <div className="relative">
//                       <button
//                         onClick={item.toggle}
//                         type="button"
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[2px]">
//                           {displayLabel}
//                           <ChevronDown 
//                             size={12} 
//                             style={{ marginLeft: '4px', color: isActive ? '#ffffff' : '#444444' }}
//                             className={`transform transition-transform duration-200 ${
//                               item.isOpen ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </span>
//                       </button>
                      
//                       {/* Dropdown Menu */}
//                       {item.isOpen && (
//                         <div className="absolute top-full left-0  z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44">
//                           <ul className="py-2 text-sm text-gray-700" aria-labelledby="dropdownDefaultButton">
//                             {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                               const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                               return (
//                                 <li key={dropdownIndex}>
//                                   <Link
//                                     to={dropdownItem.to}
//                                     onClick={item.close}
//                                     className={`block px-4 py-2 hover:bg-gray-100 transition-colors duration-200 font-Causten rounded-md mx-2 ${
//                                       isDropdownItemActive 
//                                         ? 'bg-black text-white hover:bg-gray-800' 
//                                         : 'text-gray-700'
//                                     }`}
//                                   >
//                                     {dropdownItem.label}
//                                   </Link>
//                                 </li>
//                               );
//                             })}
//                           </ul>
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <Link 
//                       to={item.to} 
//                       className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten"
//                       style={getNavLinkStyle(isActive)}
//                     >
//                       <span className="flex items-center ml-[5px]">
//                         {item.label}
//                         {item.showStar && (
//                           <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                             <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                             <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                             <defs>
//                               <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                               <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                             </defs>
//                           </svg>
//                         )}
//                       </span>
//                     </Link>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12">
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db'
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden">
//             <button onClick={toggleMenu}>
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className={`block px-3  text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none  ${
//                 isActiveRoute('/creator')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className={`block px-3  text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none ${
//                 isActiveRoute('/businesses')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/alltemplates')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/blog')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/pricing')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/about')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-3 py-2 text-Karate leading-[150%] font-Causten font-[400] rounded-md transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-white text-black px-3 py-2 text-base font-Causten font-font4 rounded-md hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;


// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     if (dropdownPaths && dropdownPaths.length > 0) {
//       return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//     }
//     return false;
//   };

//   // Helper function to get the current dropdown label based on active route
//   const getDropdownLabel = (dropdownItems, defaultLabel) => {
//     const activeItem = dropdownItems.find(item => isActiveRoute(item.to));
//     return activeItem ? activeItem.label : defaultLabel;
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'For Business');
//       }
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'Blogs');
//       }
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: isActive ? 'auto' : '73px',
//     height: isActive ? 'auto' : '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: '16px',
//     padding: isActive ? '8px 12px' : '60px',
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '6px',
//     transition: 'all 0.2s ease-in-out',
//   });


//   const logoStyle = {
//     width: '205px',
//     height: '30px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: '86px',
//     height: '40px',
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '16px',
//     marginRight: '-40px',
//   };
// const shouldApplyNegativeMargin = () => {
//   const pagesToApplyMargin = ['/alltemplates', '/pricing', '/'];
//   return pagesToApplyMargin.includes(location.pathname);
// };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten 2xl:pl-[-60px]" style={{ height: '72px', borderBottomWidth: '1px' }}>
//       <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-between items-center w-full">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center space-x-2">
//             {navItems.map((item, index) => {
//               const isActive = item.isDropdown 
//                 ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
//                 : isActiveRoute(item.to);

//               // Get the dynamic label for dropdown items
//               const displayLabel = item.isDropdown ? item.getDynamicLabel() : item.label;

//               return (
//                 <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                   {item.isDropdown ? (
//                     <div className="relative">
//                       <button
//                         onClick={item.toggle}
//                         type="button"
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none focus:ring-0"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[3px]">
//                           {displayLabel}
//                           <ChevronDown 
//                             size={12} 
//                             style={{ marginLeft: '4px', color: isActive ? '#ffffff' : '#444444' }}
//                             className={`transform transition-transform duration-200 ${
//                               item.isOpen ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </span>
//                       </button>
                      
//                       {/* Dropdown Menu - No gap between button and dropdown */}
                      
//                       {item.isOpen && (
//                         <div className="absolute top-full left-0 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 border border-gray-200 focus:outline-none focus:ring-0"  style={{ marginTop: shouldApplyNegativeMargin() ? '-25px' : '0px' }}>
//                           <ul className=" text-sm text-gray-700" aria-labelledby="dropdownDefaultButton">
//                             {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                               const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                               return (
//                                 <li key={dropdownIndex}>
//                                   <Link
//                                     to={dropdownItem.to}
//                                     onClick={item.close}
//                                     className={`block px-3 py-2 hover:bg-gray-100 transition-colors duration-200 font-Causten rounded-md mx-2 ${
//                                       isDropdownItemActive 
//                                         ? 'bg-black text-white hover:bg-gray-800' 
//                                         : 'text-gray-700'
//                                     }`}
//                                   >
//                                     {dropdownItem.label}
//                                   </Link>
//                                 </li>
//                               );
//                             })}
//                           </ul>
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <Link 
//                       to={item.to} 
//                       className="hover:text-gray-900 transition-colors duration-200 
//                                   not-italic leading-relaxed tracking-normal font-Causten focus:outline-none focus:ring-0"
//                       style={getNavLinkStyle(isActive)}
//                     >
//                       <span className="flex items-center ml-[0px]">
//                         {item.label}
//                         {item.showStar && (
//                           <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                             <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                             <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                             <defs>
//                               <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                               <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                 <stop stopColor="#64C2DB"/>
//                                 <stop offset="0.510417" stopColor="#7476ED"/>
//                                 <stop offset="1" stopColor="#E56F8C"/>
//                               </linearGradient>
//                             </defs>
//                           </svg>
//                         )}
//                       </span>
//                     </Link>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Auth Buttons - Changed breakpoint to match mobile menu */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-12">
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 text-sm border border-gray-300 rounded-[12px] hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db'
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white text-sm font-medium rounded-[12px] hover:bg-gray-800 transition-colors duration-200 font-Causten "
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Changed breakpoint to match navigation */}
//           <div className="[@media(min-width:1043px)]:hidden focus:outline-none focus:ring-0">
//             <button className='focus:outline-none focus:ring-0' onClick={toggleMenu}>
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Changed breakpoint to match navigation */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0 focus:outline-none focus:ring-0">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-1">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}>
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             <Link 
//               to="/creator" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/creator')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Creator
//             </Link>
//             <Link 
//               to="/businesses" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/businesses')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               For Business
//             </Link>
//             <Link 
//               to="/alltemplates" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/alltemplates')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Templates
//             </Link>
//             <Link 
//               to="/blog" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200  focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/blog')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Blogs
//             </Link>
//             <Link 
//               to="/pricing" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/pricing')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Pricing
//             </Link>
//             <Link 
//               to="/about" 
//               onClick={closeMenu}
//               className={`block px-3 py-2 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/about')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               About Us
//             </Link>
//           </div>
//           <div className="px-2 pt-2 pb-3 border-t border-gray-200 space-y-2">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-3 py-2 text-Karate leading-[150%] font-Causten font-[400] rounded-[12px] transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-white text-black px-3 py-2 text-base font-Causten font-font4 rounded-[12px] hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;

// ------------------------------------------------------------------------------------------------------------9 sept
// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     if (dropdownPaths && dropdownPaths.length > 0) {
//       return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//     }
//     return false;
//   };

//   // Helper function to get the current dropdown label based on active route
//   const getDropdownLabel = (dropdownItems, defaultLabel) => {
//     const activeItem = dropdownItems.find(item => isActiveRoute(item.to));
//     return activeItem ? activeItem.label : defaultLabel;
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'For Business');
//       }
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'Blogs');
//       }
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: isActive ? 'auto' : '73px',
//     height: isActive ? 'auto' : '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: 'clamp(14px, 1.2vw, 18px)', // Responsive font size
//     padding: isActive ? '10px 16px' : '8px 12px', // Increased padding for large screens
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '8px', // Slightly larger border radius
//     transition: 'all 0.2s ease-in-out',
//     minWidth: 'max-content',
//   });

//   const logoStyle = {
//     width: 'clamp(180px, 15vw, 280px)', // Responsive logo width
//     height: 'auto',
//     maxHeight: '40px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: 'clamp(80px, 8vw, 120px)', // Responsive button width
//     height: 'clamp(36px, 4vh, 48px)', // Responsive button height
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: 'clamp(14px, 1.1vw, 18px)', // Responsive font size
//     marginRight: '0px', // Removed negative margin
//   };

//   const shouldApplyNegativeMargin = () => {
//     const pagesToApplyMargin = ['/alltemplates', '/pricing', '/'];
//     return pagesToApplyMargin.includes(location.pathname);
//   };

//   return (
//     <nav 
//       className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten" 
//       style={{ 
//         height: 'clamp(64px, 8vh, 80px)', // Responsive navbar height
//         borderBottomWidth: '1px' 
//       }}
//     >
//       <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24 flex justify-between items-center">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 className="object-contain"
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Enhanced responsive breakpoints */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center justify-center flex-1 mx-8 xl:mx-12 2xl:mx-16">
//             <div className="flex items-center space-x-2 lg:space-x-4 xl:space-x-6 2xl:space-x-8">
//               {navItems.map((item, index) => {
//                 const isActive = item.isDropdown 
//                   ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
//                   : isActiveRoute(item.to);

//                 // Get the dynamic label for dropdown items
//                 const displayLabel = item.isDropdown ? item.getDynamicLabel() : item.label;

//                 return (
//                   <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                     {item.isDropdown ? (
//                       <div className="relative">
//                         <button
//                           onClick={item.toggle}
//                           type="button"
//                           className="hover:text-gray-900 transition-colors duration-200 
//                                     not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none focus:ring-0"
//                           style={getNavLinkStyle(isActive)}
//                         >
//                           <span className="flex items-center ml-[3px]">
//                             {displayLabel}
//                             <ChevronDown 
//                               size={window.innerWidth > 1920 ? 14 : 12} 
//                               style={{ marginLeft: '6px', color: isActive ? '#ffffff' : '#444444' }}
//                               className={`transform transition-transform duration-200 ${
//                                 item.isOpen ? 'rotate-180' : ''
//                               }`}
//                             />
//                           </span>
//                         </button>
                        
//                         {/* Dropdown Menu - Responsive positioning */}
//                         {item.isOpen && (
//                           <div 
//                             className="absolute top-full left-0 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-lg border border-gray-200 focus:outline-none focus:ring-0"  
//                             style={{ 
//                               marginTop: shouldApplyNegativeMargin() ? '-25px' : '0px',
//                               width: 'clamp(160px, 12vw, 200px)', // Responsive dropdown width
//                               minWidth: '180px'
//                             }}
//                           >
//                             <ul className="text-sm text-gray-700 py-1" aria-labelledby="dropdownDefaultButton">
//                               {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                                 const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                                 return (
//                                   <li key={dropdownIndex}>
//                                     <Link
//                                       to={dropdownItem.to}
//                                       onClick={item.close}
//                                       className={`block px-4 py-3 hover:bg-gray-100 transition-colors duration-200 font-Causten rounded-md mx-2 text-sm lg:text-base ${
//                                         isDropdownItemActive 
//                                           ? 'bg-black text-white hover:bg-gray-800' 
//                                           : 'text-gray-700'
//                                       }`}
//                                     >
//                                       {dropdownItem.label}
//                                     </Link>
//                                   </li>
//                                 );
//                               })}
//                             </ul>
//                           </div>
//                         )}
//                       </div>
//                     ) : (
//                       <Link 
//                         to={item.to} 
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                     not-italic leading-relaxed tracking-normal font-Causten focus:outline-none focus:ring-0"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[0px]">
//                           {item.label}
//                           {item.showStar && (
//                             <svg 
//                               width={window.innerWidth > 1920 ? "14" : "12"} 
//                               height={window.innerWidth > 1920 ? "14" : "12"} 
//                               viewBox="0 0 12 12" 
//                               fill="none" 
//                               xmlns="http://www.w3.org/2000/svg" 
//                               style={{ marginLeft: '6px' }}
//                             >
//                               <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                               <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                               <defs>
//                                 <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                   <stop stopColor="#64C2DB"/>
//                                   <stop offset="0.510417" stopColor="#7476ED"/>
//                                   <stop offset="1" stopColor="#E56F8C"/>
//                                 </linearGradient>
//                                 <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                   <stop stopColor="#64C2DB"/>
//                                   <stop offset="0.510417" stopColor="#7476ED"/>
//                                   <stop offset="1" stopColor="#E56F8C"/>
//                                 </linearGradient>
//                               </defs>
//                             </svg>
//                           )}
//                         </span>
//                       </Link>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Auth Buttons - Enhanced for large screens */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-3 lg:gap-4 xl:gap-6 2xl:gap-8">
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 border border-gray-300 rounded-[12px] hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db'
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white font-medium rounded-[12px] hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Enhanced sizing */}
//           <div className="[@media(min-width:1043px)]:hidden focus:outline-none focus:ring-0">
//             <button 
//               className='focus:outline-none focus:ring-0' 
//               onClick={toggleMenu}
//               style={{
//                 padding: 'clamp(8px, 1vh, 12px)',
//               }}
//             >
//               {isMenuOpen ? 
//                 <X size={window.innerWidth > 1920 ? 28 : 24} /> : 
//                 <Menu size={window.innerWidth > 1920 ? 28 : 24} />
//               }
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Enhanced for large mobile screens */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0 focus:outline-none focus:ring-0">
//           <div className="px-4 pt-4 pb-6 space-y-2">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-4 py-3 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-2">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             {/* Rest of mobile menu items with enhanced spacing */}
//             {[
//               { to: '/creator', label: 'For Creator' },
//               { to: '/businesses', label: 'For Business' },
//               { to: '/alltemplates', label: 'Templates' },
//               { to: '/blog', label: 'Blogs' },
//               { to: '/pricing', label: 'Pricing' },
//               { to: '/about', label: 'About Us' }
//             ].map((item) => (
//               <Link 
//                 key={item.to}
//                 to={item.to} 
//                 onClick={closeMenu}
//                 className={`block px-4 py-3 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                   isActiveRoute(item.to)
//                     ? 'bg-black text-white'
//                     : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </div>
//           <div className="px-4 pt-4 pb-6 border-t border-gray-200 space-y-3">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-4 py-3 font-Causten font-[400] rounded-[12px] transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-gray-900 text-white px-4 py-3 text-base font-Causten font-medium rounded-[12px] hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;


// ------------------------------------------------------------------------------------------------------------9 sept

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
import LogoImage from '/assets/New/black logo without background-01.svg';
import { Link, useLocation } from 'react-router-dom';

const NavBar = ({ setMenuOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
  const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
  const businessDropdownRef = useRef(null);
  const blogsDropdownRef = useRef(null);
  const location = useLocation();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
        setIsBusinessDropdownOpen(false);
      }
      if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
        setIsBlogsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMenu = () => {
    const newState = !isMenuOpen;
    setIsMenuOpen(newState);
    if (setMenuOpen) setMenuOpen(newState);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    if (setMenuOpen) setMenuOpen(false);
  };

  const toggleBusinessDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
    // Close other dropdown
    setIsBlogsDropdownOpen(false);
  };

  const closeBusinessDropdown = () => {
    setIsBusinessDropdownOpen(false);
  };

  const toggleBlogsDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
    // Close other dropdown
    setIsBusinessDropdownOpen(false);
  };

  const closeBlogsDropdown = () => {
    setIsBlogsDropdownOpen(false);
  };

  // Helper function to check if a route is active
  const isActiveRoute = (path, dropdownPaths = []) => {
    if (path) {
      return location.pathname === path;
    }
    // For dropdown items, check if any of the dropdown paths match
    if (dropdownPaths && dropdownPaths.length > 0) {
      return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
    }
    return false;
  };

  // Helper function to get the current dropdown label based on active route
  const getDropdownLabel = (dropdownItems, defaultLabel) => {
    const activeItem = dropdownItems.find(item => isActiveRoute(item.to));
    return activeItem ? activeItem.label : defaultLabel;
  };

  const navItems = [
    { to: '/signup', label: 'Sam AI', showStar: true },
  //  --------------------------------------------------------------------------------------------------------------- 
  //Dropdown facility for for creator and business  
  // { 
    //   label: 'For Business', 
    //   isDropdown: true,
    //   dropdownRef: businessDropdownRef,
    //   isOpen: isBusinessDropdownOpen,
    //   toggle: toggleBusinessDropdown,
    //   close: closeBusinessDropdown,
    //   dropdownItems: [
    //     { to: '/creator', label: 'For Creator' },
    //     { to: '/businesses', label: 'For Business' }
    //   ],
    //   getDynamicLabel: function() {
    //     return getDropdownLabel(this.dropdownItems, 'For Business');
    //   }
    // },

    //  --------------------------------------------------------------------------------------------------------------- 
{ to: '/creator', label: 'For Creator' },
{ to: '/businesses', label: 'For Business' },
    { to: '/alltemplates', label: 'Templates' },
    
    { 
      label: 'Blogs', 
      isDropdown: true,
      dropdownRef: blogsDropdownRef,
      isOpen: isBlogsDropdownOpen,
      toggle: toggleBlogsDropdown,
      close: closeBlogsDropdown,
      dropdownItems: [
        { to: '/blog', label: 'Blogs' },
        { to: '/about', label: 'About Us' }
      ],
      getDynamicLabel: function() {
        return getDropdownLabel(this.dropdownItems, 'Blogs');
      }
    },
    { to: '/pricing', label: 'Pricing' },
  ];

  const getNavLinkStyle = (isActive) => ({
    width: isActive ? 'auto' : '73px',
    height: isActive ? 'auto' : '24px',
    gap: '4px',
    transform: 'rotate(0deg)',
    opacity: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    // fontSize: 'clamp(14px, 1.2vw, 18px)', // Responsive font size
    padding: isActive ? '10px 16px' : '8px 12px', // Increased padding for large screens
    backgroundColor: isActive ? '#000000' : 'transparent',
    color: isActive ? '#ffffff' : '#444444',
    borderRadius: '8px', // Slightly larger border radius
    transition: 'all 0.2s ease-in-out',
    minWidth: 'max-content',
  });

  const logoStyle = {
    width: 'clamp(180px, 15vw, 280px)', // Responsive logo width
    height: 'auto',
    maxHeight: '40px',
    transform: 'rotate(0deg)',
    opacity: 1,
    position: 'relative',
    top: '0px',
    left: '0px',
  };

  const buttonStyle = {
    // width: 'clamp(80px, 8vw, 120px)', // Responsive button width
    height: 'clamp(36px, 4vh, 48px)', // Responsive button height
    width:'5.797vw',
    // height:'55.55vh',
    gap: '8px',
    transform: 'rotate(0deg)',
    opacity: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 'clamp(14px, 1.1vw, 18px)', // Responsive font size
    marginRight: '0px', // Removed negative margin
  };

  return (
    <nav 
      className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten" 
      style={{ 
        height: 'clamp(64px, 8vh, 80px)', // Responsive navbar height
        borderBottomWidth: '1px' 
      }}
    >
      <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24 flex justify-between items-center">
        <div className="flex justify-between items-center w-full h-full">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/">
              <img 
                src={LogoImage} 
                alt="Company Logo" 
                style={logoStyle}
                className="object-contain"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
                }}
              />
            </Link>
          </div>

          {/* Navigation Links - Enhanced responsive breakpoints */}
          <div className="hidden [@media(min-width:1043px)]:flex items-center justify-center flex-1 mx-8 xl:mx-12 2xl:mx-16">
            <div className="flex items-center space-x-2 lg:space-x-4 xl:space-x-6 2xl:space-x-8">
              {navItems.map((item, index) => {
                const isActive = item.isDropdown 
                  ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
                  : isActiveRoute(item.to);

                // Get the dynamic label for dropdown items
                const displayLabel = item.isDropdown ? item.getDynamicLabel() : item.label;

                return (
                  <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
                    {item.isDropdown ? (
                      <div className="relative">
                        <button
                          onClick={item.toggle}
                          type="button"
                          className="hover:text-gray-900 transition-colors duration-200 
                                    not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none focus:ring-0 font-[2.5rem]"
                          style={getNavLinkStyle(isActive)}
                        >
                          <span className="flex items-center ml-[3px]">
                            {displayLabel}
                            <ChevronDown 
                              size={window.innerWidth > 1920 ? 14 : 12} 
                              style={{ marginLeft: '6px', color: isActive ? '#ffffff' : '#444444' }}
                              className={`transform transition-transform duration-200 ${
                                item.isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </span>
                        </button>
                        
                        {/* Dropdown Menu - Fixed positioning */}
                        {item.isOpen && (
                          <div 
                            className="absolute left-1/2 transform -translate-x-1/2 z-50 bg-white divide-y divide-gray-100 rounded-lg shadow-lg border border-gray-200 focus:outline-none focus:ring-0"  
                            style={{ 
                              top: '100%',
                              marginTop: '8px',
                              width: 'clamp(160px, 12vw, 200px)',
                              minWidth: '180px'
                            }}
                          >
                            <ul className="text-sm 3xl:text-4xl text-gray-700 py-1" aria-labelledby="dropdownDefaultButton">
                              {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
                                const isDropdownItemActive = isActiveRoute(dropdownItem.to);
                                return (
                                  <li key={dropdownIndex}>
                                    <Link
                                      to={dropdownItem.to}
                                      onClick={item.close}
                                      className={`block px-4 py-3 hover:bg-gray-100 transition-colors duration-200 font-Causten rounded-md mx-2 text-sm lg:text-base ${
                                        isDropdownItemActive 
                                          ? 'bg-black text-white hover:bg-gray-800' 
                                          : 'text-gray-700'
                                      }`}
                                    >
                                      {dropdownItem.label}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link 
                        to={item.to} 
                        className="hover:text-gray-900 transition-colors duration-200 
                                    not-italic leading-relaxed tracking-normal font-Causten focus:outline-none focus:ring-0"
                        style={getNavLinkStyle(isActive)}
                      >
                        <span className="flex items-center ml-[0px]">
                          {item.label}
                          {item.showStar && (
                            <svg 
                              width={window.innerWidth > 1920 ? "14" : "12"} 
                              height={window.innerWidth > 1920 ? "14" : "12"} 
                              viewBox="0 0 12 12" 
                              fill="none" 
                              xmlns="http://www.w3.org/2000/svg" 
                              style={{ marginLeft: '6px' }}
                            >
                              <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
                              <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
                              <defs>
                                <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
                                  <stop stopColor="#64C2DB"/>
                                  <stop offset="0.510417" stopColor="#7476ED"/>
                                  <stop offset="1" stopColor="#E56F8C"/>
                                </linearGradient>
                                <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
                                  <stop stopColor="#64C2DB"/>
                                  <stop offset="0.510417" stopColor="#7476ED"/>
                                  <stop offset="1" stopColor="#E56F8C"/>
                                </linearGradient>
                              </defs>
                            </svg>
                          )}
                        </span>
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Auth Buttons - Enhanced for large screens */}
          <div className="hidden [@media(min-width:1043px)]:flex items-center gap-3 lg:gap-4 xl:gap-6 2xl:gap-8">
            <Link 
              to="/signin"
              className="text-gray-700 hover:text-gray-900 border border-gray-300 rounded-[12px] hover:bg-gray-50 transition-colors duration-200 font-Causten"
              style={{
                ...buttonStyle,
                backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
                color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
                borderColor: isActiveRoute('/signin') ? '#000000' : '#000000'
              }}
            >
              Sign In
            </Link>
            <Link 
              to="/signup"
              className="bg-gray-900 text-white font-medium rounded-[12px] hover:bg-gray-800 transition-colors duration-200 font-Causten"
              style={buttonStyle}
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button - Enhanced sizing */}
          <div className="[@media(min-width:1043px)]:hidden focus:outline-none focus:ring-0">
            <button 
              className='focus:outline-none focus:ring-0' 
              onClick={toggleMenu}
              style={{
                padding: 'clamp(8px, 1vh, 12px)',
              }}
            >
              {isMenuOpen ? 
                <X size={window.innerWidth > 1920 ? 28 : 24} /> : 
                <Menu size={window.innerWidth > 1920 ? 28 : 24} />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Enhanced for large mobile screens */}
      {isMenuOpen && (
        <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0 focus:outline-none focus:ring-0">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link 
              to="/signup" 
              onClick={closeMenu}
              className={`block px-4 py-3 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
                isActiveRoute('/signup')
                  ? 'bg-black text-white'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <span className="flex items-center gap-2">
                Sam AI
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
                  <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
                  <defs>
                    <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#64C2DB"/>
                      <stop offset="0.510417" stopColor="#7476ED"/>
                      <stop offset="1" stopColor="#E56F8C"/>
                    </linearGradient>
                    <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#64C2DB"/>
                      <stop offset="0.510417" stopColor="#7476ED"/>
                      <stop offset="1" stopColor="#E56F8C"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </Link>
            {/* Rest of mobile menu items with enhanced spacing */}
            {[
              { to: '/creator', label: 'For Creator' },
              { to: '/businesses', label: 'For Business' },
              { to: '/alltemplates', label: 'Templates' },
              { to: '/blog', label: 'Blogs' },
              { to: '/pricing', label: 'Pricing' },
              { to: '/about', label: 'About Us' }
              
            ].map((item) => (
              <Link 
                key={item.to}
                to={item.to} 
                onClick={closeMenu}
                className={`block px-4 py-3 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
                  isActiveRoute(item.to)
                    ? 'bg-black text-white'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="px-4 pt-4 pb-6 border-t border-gray-200 space-y-3">
            <Link
              to="/signin"
              onClick={closeMenu}
              className={`w-full text-left px-4 py-3 font-Causten font-[400] rounded-[12px] transition-colors duration-200 block focus:outline-none focus:ring-0 ${
                isActiveRoute('/signin')
                  ? 'bg-black text-white'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={closeMenu}
              className="w-full bg-gray-900 text-white px-4 py-3 text-base font-Causten font-medium rounded-[12px] hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;

// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     if (dropdownPaths && dropdownPaths.length > 0) {
//       return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//     }
//     return false;
//   };

//   // Helper function to get the current dropdown label based on active route
//   const getDropdownLabel = (dropdownItems, defaultLabel) => {
//     const activeItem = dropdownItems.find(item => isActiveRoute(item.to));
//     return activeItem ? activeItem.label : defaultLabel;
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'For Business');
//       }
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'Blogs');
//       }
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: isActive ? 'auto' : '73px',
//     height: isActive ? 'auto' : '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: 'clamp(14px, 1.2vw, 18px)', // Responsive font size
//     padding: isActive ? '10px 16px' : '8px 12px', // Increased padding for large screens
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '8px', // Slightly larger border radius
//     transition: 'all 0.2s ease-in-out',
//     minWidth: 'max-content',
//   });

//   const logoStyle = {
//     width: 'clamp(180px, 15vw, 280px)', // Responsive logo width
//     height: 'auto',
//     maxHeight: '40px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: 'clamp(80px, 8vw, 120px)', // Responsive button width
//     height: 'clamp(36px, 4vh, 48px)', // Responsive button height
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: 'clamp(14px, 1.1vw, 18px)', // Responsive font size
//     marginRight: '0px', // Removed negative margin
//   };

//   const shouldApplyNegativeMargin = () => {
//     const pagesToApplyMargin = ['/alltemplates', '/pricing', '/'];
//     return pagesToApplyMargin.includes(location.pathname);
//   };

//   return (
//     <nav 
//       className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten" 
//       style={{ 
//         height: 'clamp(64px, 8vh, 80px)', // Responsive navbar height
//         borderBottomWidth: '1px' 
//       }}
//     >
//       <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24 flex justify-between items-center">
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 className="object-contain"
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Enhanced responsive breakpoints */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center justify-center flex-1 mx-8 xl:mx-12 2xl:mx-16">
//             <div className="flex items-center space-x-2 lg:space-x-4 xl:space-x-6 2xl:space-x-8">
//               {navItems.map((item, index) => {
//                 const isActive = item.isDropdown 
//                   ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
//                   : isActiveRoute(item.to);

//                 // Get the dynamic label for dropdown items
//                 const displayLabel = item.isDropdown ? item.getDynamicLabel() : item.label;

//                 return (
//                   <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                     {item.isDropdown ? (
//                       <div className="relative">
//                         <button
//                           onClick={item.toggle}
//                           type="button"
//                           className="hover:text-gray-900 transition-colors duration-200 
//                                     not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none focus:ring-0"
//                           style={getNavLinkStyle(isActive)}
//                         >
//                           <span className="flex items-center ml-[3px]">
//                             {displayLabel}
//                             <ChevronDown 
//                               size={window.innerWidth > 1920 ? 14 : 12} 
//                               style={{ marginLeft: '6px', color: isActive ? '#ffffff' : '#444444' }}
//                               className={`transform transition-transform duration-200 ${
//                                 item.isOpen ? 'rotate-180' : ''
//                               }`}
//                             />
//                           </span>
//                         </button>
                        
//                         {/* Dropdown Menu - Normal positioning below button */}
//                         {item.isOpen && (
//                           <div 
//                             className="absolute top-full left-0 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-lg border border-gray-200 focus:outline-none focus:ring-0 mt-2"  
//                             style={{ 
//                               width: 'clamp(160px, 12vw, 200px)', // Responsive dropdown width
//                               minWidth: '180px'
//                             }}
//                           >
//                             <ul className="text-sm text-gray-700 py-1" aria-labelledby="dropdownDefaultButton">
//                               {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                                 const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                                 return (
//                                   <li key={dropdownIndex}>
//                                     <Link
//                                       to={dropdownItem.to}
//                                       onClick={item.close}
//                                       className={`block px-4 py-3 hover:bg-gray-100 transition-colors duration-200 font-Causten rounded-md mx-2 text-sm lg:text-base ${
//                                         isDropdownItemActive 
//                                           ? 'bg-black text-white hover:bg-gray-800' 
//                                           : 'text-gray-700'
//                                       }`}
//                                     >
//                                       {dropdownItem.label}
//                                     </Link>
//                                   </li>
//                                 );
//                               })}
//                             </ul>
//                           </div>
//                         )}
//                       </div>
//                     ) : (
//                       <Link 
//                         to={item.to} 
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                     not-italic leading-relaxed tracking-normal font-Causten focus:outline-none focus:ring-0"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[0px]">
//                           {item.label}
//                           {item.showStar && (
//                             <svg 
//                               width={window.innerWidth > 1920 ? "14" : "12"} 
//                               height={window.innerWidth > 1920 ? "14" : "12"} 
//                               viewBox="0 0 12 12" 
//                               fill="none" 
//                               xmlns="http://www.w3.org/2000/svg" 
//                               style={{ marginLeft: '6px' }}
//                             >
//                               <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                               <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                               <defs>
//                                 <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                   <stop stopColor="#64C2DB"/>
//                                   <stop offset="0.510417" stopColor="#7476ED"/>
//                                   <stop offset="1" stopColor="#E56F8C"/>
//                                 </linearGradient>
//                                 <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                   <stop stopColor="#64C2DB"/>
//                                   <stop offset="0.510417" stopColor="#7476ED"/>
//                                   <stop offset="1" stopColor="#E56F8C"/>
//                                 </linearGradient>
//                               </defs>
//                             </svg>
//                           )}
//                         </span>
//                       </Link>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Auth Buttons - Enhanced for large screens */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-3 lg:gap-4 xl:gap-6 2xl:gap-8">
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 border border-gray-300 rounded-[12px] hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db'
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white font-medium rounded-[12px] hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={buttonStyle}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Enhanced sizing */}
//           <div className="[@media(min-width:1043px)]:hidden focus:outline-none focus:ring-0">
//             <button 
//               className='focus:outline-none focus:ring-0' 
//               onClick={toggleMenu}
//               style={{
//                 padding: 'clamp(8px, 1vh, 12px)',
//               }}
//             >
//               {isMenuOpen ? 
//                 <X size={window.innerWidth > 1920 ? 28 : 24} /> : 
//                 <Menu size={window.innerWidth > 1920 ? 28 : 24} />
//               }
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Enhanced for large mobile screens */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0 focus:outline-none focus:ring-0">
//           <div className="px-4 pt-4 pb-6 space-y-2">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-4 py-3 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-2">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             {/* Rest of mobile menu items with enhanced spacing */}
//             {[
//               { to: '/creator', label: 'For Creator' },
//               { to: '/businesses', label: 'For Business' },
//               { to: '/alltemplates', label: 'Templates' },
//               { to: '/blog', label: 'Blogs' },
//               { to: '/pricing', label: 'Pricing' },
//               { to: '/about', label: 'About Us' }
//             ].map((item) => (
//               <Link 
//                 key={item.to}
//                 to={item.to} 
//                 onClick={closeMenu}
//                 className={`block px-4 py-3 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                   isActiveRoute(item.to)
//                     ? 'bg-black text-white'
//                     : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </div>
//           <div className="px-4 pt-4 pb-6 border-t border-gray-200 space-y-3">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-4 py-3 font-Causten font-[400] rounded-[12px] transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-gray-900 text-white px-4 py-3 text-base font-Causten font-medium rounded-[12px] hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;

// --------------------------------------------------------------------------------------------------------
// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import LogoImage from '/assets/Logos/logo.svg';
// import { Link, useLocation } from 'react-router-dom';

// const NavBar = ({ setMenuOpen }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
//   const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = useState(false);
//   const businessDropdownRef = useRef(null);
//   const blogsDropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (businessDropdownRef.current && !businessDropdownRef.current.contains(event.target)) {
//         setIsBusinessDropdownOpen(false);
//       }
//       if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target)) {
//         setIsBlogsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const toggleMenu = () => {
//     const newState = !isMenuOpen;
//     setIsMenuOpen(newState);
//     if (setMenuOpen) setMenuOpen(newState);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     if (setMenuOpen) setMenuOpen(false);
//   };

//   const toggleBusinessDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBusinessDropdownOpen(!isBusinessDropdownOpen);
//   };

//   const closeBusinessDropdown = () => {
//     setIsBusinessDropdownOpen(false);
//   };

//   const toggleBlogsDropdown = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsBlogsDropdownOpen(!isBlogsDropdownOpen);
//   };

//   const closeBlogsDropdown = () => {
//     setIsBlogsDropdownOpen(false);
//   };

//   // Helper function to check if a route is active
//   const isActiveRoute = (path, dropdownPaths = []) => {
//     if (path) {
//       return location.pathname === path;
//     }
//     // For dropdown items, check if any of the dropdown paths match
//     if (dropdownPaths && dropdownPaths.length > 0) {
//       return dropdownPaths.some(dropdownPath => location.pathname === dropdownPath);
//     }
//     return false;
//   };

//   // Helper function to get the current dropdown label based on active route
//   const getDropdownLabel = (dropdownItems, defaultLabel) => {
//     const activeItem = dropdownItems.find(item => isActiveRoute(item.to));
//     return activeItem ? activeItem.label : defaultLabel;
//   };

//   const navItems = [
//     { to: '/signup', label: 'Sam AI', showStar: true },
//     { 
//       label: 'For Business', 
//       isDropdown: true,
//       dropdownRef: businessDropdownRef,
//       isOpen: isBusinessDropdownOpen,
//       toggle: toggleBusinessDropdown,
//       close: closeBusinessDropdown,
//       dropdownItems: [
//         { to: '/creator', label: 'For Creator' },
//         { to: '/businesses', label: 'For Business' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'For Business');
//       }
//     },
//     { to: '/alltemplates', label: 'Templates' },
//     { 
//       label: 'Blogs', 
//       isDropdown: true,
//       dropdownRef: blogsDropdownRef,
//       isOpen: isBlogsDropdownOpen,
//       toggle: toggleBlogsDropdown,
//       close: closeBlogsDropdown,
//       dropdownItems: [
//         { to: '/blog', label: 'Blogs' },
//         { to: '/about', label: 'About Us' }
//       ],
//       getDynamicLabel: function() {
//         return getDropdownLabel(this.dropdownItems, 'Blogs');
//       }
//     },
//     { to: '/pricing', label: 'Pricing' },
//   ];

//   const getNavLinkStyle = (isActive) => ({
//     width: isActive ? 'auto' : '73px',
//     height: isActive ? 'auto' : '24px',
//     gap: '4px',
//     transform: 'rotate(0deg)',
//     opacity: 5,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden',
//     fontSize: 'clamp(14px, 1.2vw, 22px)', // Increased max size for 2xl+
//     padding: isActive ? 'clamp(10px, 1.2vh, 14px) clamp(16px, 1.8vw, 22px)' : 'clamp(8px, 1vh, 12px) clamp(12px, 1.4vw, 18px)', // Enhanced padding for 2xl+
//     backgroundColor: isActive ? '#000000' : 'transparent',
//     color: isActive ? '#ffffff' : '#444444',
//     borderRadius: '8px',
//     transition: 'all 0.2s ease-in-out',
//     minWidth: 'max-content',
//   });

//   const logoStyle = {
//     width: 'clamp(180px, 15vw, 340px)', // Increased max width for 2xl+
//     height: 'auto',
//     maxHeight: 'clamp(40px, 5vh, 52px)', // Increased max height for 2xl+
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     position: 'relative',
//     top: '0px',
//     left: '0px',
//   };

//   const buttonStyle = {
//     width: 'clamp(80px, 8vw, 140px)', // Increased max width for 2xl+
//     height: 'clamp(36px, 4vh, 54px)', // Increased max height for 2xl+
//     gap: '8px',
//     transform: 'rotate(0deg)',
//     opacity: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: 'clamp(14px, 1.1vw, 20px)', // Increased max font size for 2xl+
//     marginRight: '0px',
//   };

//   const shouldApplyNegativeMargin = () => {
//     const pagesToApplyMargin = ['/alltemplates', '/pricing', '/'];
//     return pagesToApplyMargin.includes(location.pathname);
//   };

//   return (
//     <nav 
//       className="fixed top-0 left-0 right-0 bg-[#FFFFFFE6] shadow-sm z-50 flex justify-center blur-[85%] font-Causten" 
//       style={{ 
//         height: 'clamp(64px, 8vh, 92px)', // Increased max height for 2xl+
//         borderBottomWidth: '1px' 
//       }}
//     >
//       <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-20 3xl:px-32 flex justify-between items-center"> {/* Enhanced padding for 2xl+ */}
//         <div className="flex justify-between items-center w-full h-full">
//           {/* Logo Section */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/">
//               <img 
//                 src={LogoImage} 
//                 alt="Company Logo" 
//                 style={logoStyle}
//                 className="object-contain"
//                 onError={(e) => {
//                   e.target.onerror = null; 
//                   e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzU1RjciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgOHY4bS00LTV2NW0tNC0ydjJtMTAtNWExMCAxMCAwIDEgMS0yMCAwIDEwIDEwIDAgMCAxIDIwIDB6Ci8+PC9zdmc+";
//                 }}
//               />
//             </Link>
//           </div>

//           {/* Navigation Links - Enhanced responsive breakpoints */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center justify-center flex-1 mx-8 xl:mx-12 2xl:mx-20 3xl:mx-28"> {/* Enhanced margins for 2xl+ */}
//             <div className="flex items-center space-x-2 lg:space-x-4 xl:space-x-6 2xl:space-x-10 3xl:space-x-12"> {/* Enhanced spacing for 2xl+ */}
//               {navItems.map((item, index) => {
//                 const isActive = item.isDropdown 
//                   ? isActiveRoute(null, item.dropdownItems?.map(d => d.to) || [])
//                   : isActiveRoute(item.to);

//                 // Get the dynamic label for dropdown items
//                 const displayLabel = item.isDropdown ? item.getDynamicLabel() : item.label;

//                 return (
//                   <div key={index} className="relative" ref={item.isDropdown ? item.dropdownRef : null}>
//                     {item.isDropdown ? (
//                       <div className="relative">
//                         <button
//                           onClick={item.toggle}
//                           type="button"
//                           className="hover:text-gray-900 transition-colors duration-200 
//                                     not-italic leading-relaxed tracking-normal font-Causten flex items-center focus:outline-none focus:ring-0"
//                           style={getNavLinkStyle(isActive)}
//                         >
//                           <span className="flex items-center ml-[3px]">
//                             {displayLabel}
//                             <ChevronDown 
//                               size={window.innerWidth > 1536 ? 16 : window.innerWidth > 1920 ? 14 : 12} // Enhanced size for 2xl+
//                               style={{ marginLeft: window.innerWidth > 1536 ? '8px' : '6px', color: isActive ? '#ffffff' : '#444444' }} // Enhanced margin for 2xl+
//                               className={`transform transition-transform duration-200 ${
//                                 item.isOpen ? 'rotate-180' : ''
//                               }`}
//                             />
//                           </span>
//                         </button>
                        
//                         {/* Dropdown Menu - Enhanced sizing for 2xl+ */}
//                         {item.isOpen && (
//                           <div 
//                             className="absolute top-full left-0 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-lg border border-gray-200 focus:outline-none focus:ring-0 mt-2"  
//                             style={{ 
//                               width: 'clamp(160px, 12vw, 240px)', // Enhanced max width for 2xl+
//                               minWidth: window.innerWidth > 1536 ? '220px' : '180px' // Enhanced min width for 2xl+
//                             }}
//                           >
//                             <ul className="text-sm text-gray-700 py-1" aria-labelledby="dropdownDefaultButton">
//                               {item.dropdownItems.map((dropdownItem, dropdownIndex) => {
//                                 const isDropdownItemActive = isActiveRoute(dropdownItem.to);
//                                 return (
//                                   <li key={dropdownIndex}>
//                                     <Link
//                                       to={dropdownItem.to}
//                                       onClick={item.close}
//                                       className={`block hover:bg-gray-100 transition-colors duration-200 font-Causten rounded-md mx-2 ${
//                                         isDropdownItemActive 
//                                           ? 'bg-black text-white hover:bg-gray-800' 
//                                           : 'text-gray-700'
//                                       }`}
//                                       style={{
//                                         padding: window.innerWidth > 1536 ? '14px 18px' : '12px 16px', // Enhanced padding for 2xl+
//                                         fontSize: window.innerWidth > 1536 ? '18px' : '16px' // Enhanced font size for 2xl+
//                                       }}
//                                     >
//                                       {dropdownItem.label}
//                                     </Link>
//                                   </li>
//                                 );
//                               })}
//                             </ul>
//                           </div>
//                         )}
//                       </div>
//                     ) : (
//                       <Link 
//                         to={item.to} 
//                         className="hover:text-gray-900 transition-colors duration-200 
//                                     not-italic leading-relaxed tracking-normal font-Causten focus:outline-none focus:ring-0"
//                         style={getNavLinkStyle(isActive)}
//                       >
//                         <span className="flex items-center ml-[0px]">
//                           {item.label}
//                           {item.showStar && (
//                             <svg 
//                               width={window.innerWidth > 1536 ? "16" : window.innerWidth > 1920 ? "14" : "12"} // Enhanced size for 2xl+
//                               height={window.innerWidth > 1536 ? "16" : window.innerWidth > 1920 ? "14" : "12"} // Enhanced size for 2xl+
//                               viewBox="0 0 12 12" 
//                               fill="none" 
//                               xmlns="http://www.w3.org/2000/svg" 
//                               style={{ marginLeft: window.innerWidth > 1536 ? '8px' : '6px' }} // Enhanced margin for 2xl+
//                             >
//                               <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActive ? "#ffffff" : "url(#paint0_linear_1321_17432_desktop)"}/>
//                               <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActive ? "#ffffff" : "url(#paint1_linear_1321_17432_desktop)"}/>
//                               <defs>
//                                 <linearGradient id="paint0_linear_1321_17432_desktop" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                                   <stop stopColor="#64C2DB"/>
//                                   <stop offset="0.510417" stopColor="#7476ED"/>
//                                   <stop offset="1" stopColor="#E56F8C"/>
//                                 </linearGradient>
//                                 <linearGradient id="paint1_linear_1321_17432_desktop" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                                   <stop stopColor="#64C2DB"/>
//                                   <stop offset="0.510417" stopColor="#7476ED"/>
//                                   <stop offset="1" stopColor="#E56F8C"/>
//                                 </linearGradient>
//                               </defs>
//                             </svg>
//                           )}
//                         </span>
//                       </Link>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Auth Buttons - Enhanced for 2xl+ screens */}
//           <div className="hidden [@media(min-width:1043px)]:flex items-center gap-3 lg:gap-4 xl:gap-6 2xl:gap-10 3xl:gap-12"> {/* Enhanced gaps for 2xl+ */}
//             <Link 
//               to="/signin"
//               className="text-gray-700 hover:text-gray-900 border border-gray-300 rounded-[12px] hover:bg-gray-50 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: isActiveRoute('/signin') ? '#000000' : 'transparent',
//                 color: isActiveRoute('/signin') ? '#ffffff' : '#374151',
//                 borderColor: isActiveRoute('/signin') ? '#000000' : '#d1d5db',
//                 borderRadius: window.innerWidth > 1536 ? '14px' : '12px' // Enhanced border radius for 2xl+
//               }}
//             >
//               Sign In
//             </Link>
//             <Link 
//               to="/signup"
//               className="bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors duration-200 font-Causten"
//               style={{
//                 ...buttonStyle,
//                 borderRadius: window.innerWidth > 1536 ? '14px' : '12px' // Enhanced border radius for 2xl+
//               }}
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* Mobile Menu Button - Enhanced sizing for 2xl+ */}
//           <div className="[@media(min-width:1043px)]:hidden focus:outline-none focus:ring-0">
//             <button 
//               className='focus:outline-none focus:ring-0' 
//               onClick={toggleMenu}
//               style={{
//                 padding: 'clamp(8px, 1vh, 14px)', // Enhanced padding for 2xl+
//               }}
//             >
//               {isMenuOpen ? 
//                 <X size={window.innerWidth > 1536 ? 32 : window.innerWidth > 1920 ? 28 : 24} /> : // Enhanced size for 2xl+
//                 <Menu size={window.innerWidth > 1536 ? 32 : window.innerWidth > 1920 ? 28 : 24} /> // Enhanced size for 2xl+
//               }
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu - Enhanced for large mobile screens */}
//       {isMenuOpen && (
//         <div className="[@media(min-width:1043px)]:hidden bg-white border-t border-gray-200 absolute top-full left-0 right-0 focus:outline-none focus:ring-0">
//           <div className="px-4 pt-4 pb-6 space-y-2">
//             <Link 
//               to="/signup" 
//               onClick={closeMenu}
//               className={`block px-4 py-3 text-base font-Causten font-medium rounded-md transition-colors duration-200 ${
//                 isActiveRoute('/signup')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               <span className="flex items-center gap-2">
//                 Sam AI
//                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M0.248425 7.25537C2.28542 7.25537 4.43556 8.99904 4.43608 11.4435C4.43608 11.4439 4.43648 11.4443 4.43696 11.4443C4.43745 11.4443 4.43784 11.4439 4.43784 11.4435C4.43836 8.99904 6.5885 7.25537 8.6255 7.25537H8.62637C6.58938 7.25537 4.43923 5.5117 4.43872 3.06728C4.43872 3.0668 4.43832 3.0664 4.43784 3.0664C4.43735 3.0664 4.43696 3.0668 4.43696 3.06728C4.43644 5.5117 2.28629 7.25537 0.249302 7.25537H0.248425Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint0_linear_1321_17432_mobile)"}/>
//                   <path d="M6.11132 3.06904C7.33352 3.06904 8.62361 4.11524 8.62392 5.58189C8.62392 5.58218 8.62415 5.58242 8.62444 5.58242C8.62474 5.58242 8.62497 5.58218 8.62497 5.58189C8.62528 4.11524 9.91537 3.06904 11.1376 3.06904H11.1381C9.9159 3.06904 8.62581 2.02284 8.6255 0.556186C8.6255 0.555895 8.62526 0.555655 8.62497 0.555655C8.62468 0.555655 8.62444 0.555895 8.62444 0.556186C8.62413 2.02284 7.33405 3.06904 6.11185 3.06904H6.11132Z" fill={isActiveRoute('/signup') ? "#ffffff" : "url(#paint1_linear_1321_17432_mobile)"}/>
//                   <defs>
//                     <linearGradient id="paint0_linear_1321_17432_mobile" x1="0.974311" y1="7.2705" x2="6.58482" y2="5.38016" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                     <linearGradient id="paint1_linear_1321_17432_mobile" x1="6.54686" y1="3.07811" x2="9.91316" y2="1.94391" gradientUnits="userSpaceOnUse">
//                       <stop stopColor="#64C2DB"/>
//                       <stop offset="0.510417" stopColor="#7476ED"/>
//                       <stop offset="1" stopColor="#E56F8C"/>
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </Link>
//             {/* Rest of mobile menu items with enhanced spacing */}
//             {[
//               { to: '/creator', label: 'For Creator' },
//               { to: '/businesses', label: 'For Business' },
//               { to: '/alltemplates', label: 'Templates' },
//               { to: '/blog', label: 'Blogs' },
//               { to: '/pricing', label: 'Pricing' },
//               { to: '/about', label: 'About Us' }
//             ].map((item) => (
//               <Link 
//                 key={item.to}
//                 to={item.to} 
//                 onClick={closeMenu}
//                 className={`block px-4 py-3 text-base font-Causten font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-0 ${
//                   isActiveRoute(item.to)
//                     ? 'bg-black text-white'
//                     : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </div>
//           <div className="px-4 pt-4 pb-6 border-t border-gray-200 space-y-3">
//             <Link
//               to="/signin"
//               onClick={closeMenu}
//               className={`w-full text-left px-4 py-3 font-Causten font-[400] rounded-[12px] transition-colors duration-200 block focus:outline-none focus:ring-0 ${
//                 isActiveRoute('/signin')
//                   ? 'bg-black text-white'
//                   : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
//               }`}
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/signup"
//               onClick={closeMenu}
//               className="w-full bg-gray-900 text-white px-4 py-3 text-base font-Causten font-medium rounded-[12px] hover:bg-gray-800 transition-colors duration-200 block focus:outline-none focus:ring-0"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default NavBar;