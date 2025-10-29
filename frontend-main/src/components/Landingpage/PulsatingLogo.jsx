// import React from 'react';

// const PulsatingLogo = ({ 
//   children, 
//   size = 120, 
//   maxRadius = 300, 
//   waveColor = '#6366f1', 
//   waveOpacity = 0.4,
//   animationDuration = 2,
//   className = '' 
// }) => {
//   return (
//     <div 
//       className={`pulsating-logo-container ${className}`}
//       style={{
//         position: 'relative',
//         width: maxRadius,
//         height: maxRadius,
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center'
//       }}
//     >
//       {/* Two wave elements */}
//       <div
//         style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           background: `radial-gradient(circle, transparent 40%, ${waveColor}40 45%, ${waveColor}20 50%, transparent 55%)`,
//           borderRadius: '50%',
//           pointerEvents: 'none',
//           animation: `pulsating-wave ${animationDuration}s ease-out infinite`
//         }}
//       />
//       <div
//         style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           background: `radial-gradient(circle, transparent 40%, ${waveColor}30 45%, ${waveColor}15 50%, transparent 55%)`,
//           borderRadius: '50%',
//           pointerEvents: 'none',
//           animation: `pulsating-wave ${animationDuration}s ease-out infinite`,
//           animationDelay: `${animationDuration * 0.5}s`
//         }}
//       />
      
//       {/* Logo container - clean, no background */}
//       <div
//         style={{
//           position: 'relative',
//           zIndex: 10,
//           width: size,
//           height: size,
//           animation: `pulsating-logo ${animationDuration}s ease-in-out infinite`,
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center'
//         }}
//       >
//         {children}
//       </div>

//       <style jsx>{`
//         @keyframes pulsating-logo {
//           0%, 100% {
//             transform: scale(1);
//           }
//           50% {
//             transform: scale(1.05);
//           }
//         }

//         @keyframes pulsating-wave {
//           0% {
//             width: ${size}px;
//             height: ${size}px;
//             opacity: 1;
//           }
//           50% {
//             opacity: 0.8;
//           }
//           100% {
//             width: ${maxRadius}px;
//             height: ${maxRadius}px;
//             opacity: 0;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// // Demo usage with placeholder
// const Demo = () => {
//   const PlaceholderSVG = () => (
//     <div
//       style={{
//         width: '100%',
//         height: '100%',
//         border: '2px dashed #ccc',
//         borderRadius: '50%',
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         color: '#666',
//         fontSize: '12px',
//         textAlign: 'center',
//         backgroundColor: '#f9f9f9'
//       }}
//     >
//       {/* Your SVG<br />Here */}
//       <img src="/assets/AISection/SamLogo.svg" alt="" />
//     </div>
//   );

//   return (
//     <div style={{ 
//       padding: '50px', 
//       background: '#f0f0f0',
//       minHeight: '100vh',
//       display: 'flex',
//       gap: '50px',
//       flexWrap: 'wrap',
//       justifyContent: 'center',
//       alignItems: 'center'
//     }}>
      
//       {/* Example with placeholder */}
//       {/* <div style={{ textAlign: 'center' }}>
//         <h3 style={{ color: '#333', marginBottom: '20px' }}>With Placeholder</h3>
//         <PulsatingLogo 
//           size={100} 
//           maxRadius={200} 
//           waveColor="#ff6b6b" 
//           waveOpacity={0.5}
//         >
//           <PlaceholderSVG />
//         </PulsatingLogo>
//       </div> */}

//       {/* Example with actual SVG */}
//       <div style={{ textAlign: 'center' }}>
//         <h3 style={{ color: '#333', marginBottom: '20px' }}>With Your SVG</h3>
//         <PulsatingLogo 
//           size={120} 
//           maxRadius={250} 
//           waveColor="#4ecdc4" 
//           waveOpacity={0.4}
//         >
//           <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
//             <circle cx="50" cy="50" r="45" fill="#8B5A83" stroke="none"/>
//             <circle cx="50" cy="50" r="25" fill="#2C1810"/>
//             <text x="50" y="58" textAnchor="middle" fontFamily="Arial, sans-serif" 
//                   fontSize="20" fontWeight="bold" fill="#6B46C1">@</text>
//           </svg>
//         </PulsatingLogo>
//       </div>

//       {/* Larger example */}
//       {/* <div style={{ textAlign: 'center' }}>
//         <h3 style={{ color: '#333', marginBottom: '20px' }}>Larger Size</h3>
//         <PulsatingLogo 
//           size={150} 
//           maxRadius={300} 
//           waveColor="#ffd93d" 
//           waveOpacity={0.3}
//         >
//           <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
//             <circ   le cx="50" cy="50" r="48" fill="#667eea"/>
//             <circle cx="50" cy="50" r="30" fill="#fff"/>
//             <text x="50" y="58" textAnchor="middle" fontFamily="Arial, sans-serif" 
//                   fontSize="18" fontWeight="bold" fill="#667eea">LOGO</text>
//           </svg>
//         </PulsatingLogo>
//       </div> */}
//     </div>
//   );
// };

// export default Demo;


// import React from 'react';

// const PulsatingLogo = ({ 
//   children, 
//   size = 120, 
//   maxRadius = 300, 
//   waveColor = '#6366f1', 
//   waveOpacity = 0.4,
//   animationDuration = 2,
//   className = '' 
// }) => {
//   return (
//     <div 
//       className={`pulsating-logo-container ${className}`}
//       style={{
//         position: 'relative',
//         width: maxRadius,
//         height: maxRadius,
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center'
//       }}
//     >
//       {/* Two wave elements */}
//       <div
//         style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           background: `radial-gradient(circle, transparent 40%, ${waveColor}40 45%, ${waveColor}20 50%, transparent 55%)`,
//           borderRadius: '50%',
//           pointerEvents: 'none',
//           animation: `pulsating-wave ${animationDuration}s ease-out infinite`
//         }}
//       />
//       <div
//         style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           background: `radial-gradient(circle, transparent 40%, ${waveColor}30 45%, ${waveColor}15 50%, transparent 55%)`,
//           borderRadius: '50%',
//           pointerEvents: 'none',
//           animation: `pulsating-wave ${animationDuration}s ease-out infinite`,
//           animationDelay: `${animationDuration * 0.5}s`
//         }}
//       />
      
//       {/* Logo container - clean, no background */}
//       <div
//         style={{
//           position: 'relative',
//           zIndex: 10,
//           width: size,
//           height: size,
//           animation: `pulsating-logo ${animationDuration}s ease-in-out infinite`,
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center'
//         }}
//       >
//         {children}
//       </div>

//       <style jsx>{`
//         @keyframes pulsating-logo {
//           0%, 100% {
//             transform: scale(1);
//           }
//           50% {
//             transform: scale(1.05);
//           }
//         }

//         @keyframes pulsating-wave {
//           0% {
//             width: ${size}px;
//             height: ${size}px;
//             opacity: 1;
//           }
//           50% {
//             opacity: 0.8;
//           }
//           100% {
//             width: ${maxRadius}px;
//             height: ${maxRadius}px;
//             opacity: 0;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// // Demo usage with placeholder only
// const Demo = () => {
//   const PlaceholderSVG = () => (
//     <div
//       style={{
//         width: '100%',
//         height: '100%',
//         border: '2px dashed #ccc',
//         borderRadius: '50%',
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         color: '#666',
//         fontSize: '12px',
//         textAlign: 'center',
//         backgroundColor: '#f9f9f9'
//       }}
//     >
//       {/* Your SVG<br />Here */}
//       <img src="/assets/AISection/SamLogo.svg" alt="" />
//     </div>
//   );

//   return (
//     <div style={{ 
//       padding: '50px', 
//       background: '#f0f0f0',
//       minHeight: '100vh',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center'
//     }}>
      
//       {/* Single example with placeholder */}
//       <div style={{ textAlign: 'center' }}>
//         <h3 style={{ color: '#333', marginBottom: '20px' }}>Pulsating Logo Component</h3>
//         <PulsatingLogo 
//           size={120} 
//           maxRadius={250} 
//           waveColor="#ff6b6b" 
//           waveOpacity={0.5}
//         >
//           <PlaceholderSVG />
//         </PulsatingLogo>
//         <p style={{ color: '#666', marginTop: '20px', fontSize: '14px' }}>
//           Replace the placeholder with your SVG
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Demo;


import React from 'react';

const PulsatingLogo = ({ 
  children, 
  size = 120, 
  maxRadius = 300, 
  waveColor = '#6366f1', 
  waveOpacity = 0.4,
  animationDuration = 2,
  className = '' 
}) => {
  return (
    <div 
      className={`pulsating-logo-container ${className}`}
      style={{
        position: 'relative',
        width: maxRadius,
        height: maxRadius,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      {/* Two wave elements */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, transparent 40%, ${waveColor}40 45%, ${waveColor}20 50%, transparent 55%)`,
          borderRadius: '50%',
          pointerEvents: 'none',
          animation: `pulsating-wave ${animationDuration}s ease-out infinite`
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, transparent 40%, ${waveColor}30 45%, ${waveColor}15 50%, transparent 55%)`,
          borderRadius: '50%',
          pointerEvents: 'none',
          animation: `pulsating-wave ${animationDuration}s ease-out infinite`,
          animationDelay: `${animationDuration * 0.5}s`
        }}
      />
      
      {/* Logo container - clean, no background */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: size,
          height: size,
          animation: `pulsating-logo ${animationDuration}s ease-in-out infinite`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {children}
      </div>

      <style jsx>{`
        @keyframes pulsating-logo {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes pulsating-wave {
          0% {
            width: ${size}px;
            height: ${size}px;
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            width: ${maxRadius}px;
            height: ${maxRadius}px;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default PulsatingLogo;