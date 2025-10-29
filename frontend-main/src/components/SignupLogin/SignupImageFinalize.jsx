// import { useState, useRef, useEffect } from 'react';
// import { ZoomIn, ZoomOut } from 'lucide-react';
// import { useLocation } from 'react-router-dom'; // Import useLocation to access route state
// import { useNavigate } from 'react-router-dom';

// export default function CircularImageCropper() {
//   const { state } = useLocation(); // Get route state
//   const imageUrlFromState = state?.imageUrl; // Extract imageUrl from state
//   const navigate=useNavigate();
//   // Use image from state if available, otherwise fallback to placeholder
//   const [imageUrl, setImageUrl] = useState(imageUrlFromState || '/api/placeholder/800/600');
//   const [zoom, setZoom] = useState(1);
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [isCropped, setIsCropped] = useState(false);
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

//   const containerRef = useRef(null);
//   const imageRef = useRef(null);
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     console.log('Image received:', imageUrl || 'using placeholder');
//   }, [imageUrl]);

//   const handleMouseDown = (e) => {
//     e.preventDefault();
//     setIsDragging(true);
//     const clientX = e.clientX || (e.touches && e.touches[0].clientX);
//     const clientY = e.clientY || (e.touches && e.touches[0].clientY);

//     setDragStart({
//       x: clientX - position.x,
//       y: clientY - position.y,
//     });
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging) return;

//     const clientX = e.clientX || (e.touches && e.touches[0].clientX);
//     const clientY = e.clientY || (e.touches && e.touches[0].clientY);

//     const newPosX = clientX - dragStart.x;
//     const newPosY = clientY - dragStart.y;

//     const container = containerRef.current;
//     const image = imageRef.current;

//     if (container && image) {
//       const containerRect = container.getBoundingClientRect();
//       const maxOffsetX = Math.max(0, (image.width * zoom - containerRect.width) / 2);
//       const maxOffsetY = Math.max(0, (image.height * zoom - containerRect.height) / 2);

//       const boundedX = Math.max(Math.min(newPosX, maxOffsetX), -maxOffsetX);
//       const boundedY = Math.max(Math.min(newPosY, maxOffsetY), -maxOffsetY);

//       setPosition({
//         x: boundedX,
//         y: boundedY,
//       });
//     }
//   };

//   const handleMouseUp = () => {
//     setIsDragging(false);
//   };

//   useEffect(() => {
//     document.addEventListener('mousemove', handleMouseMove);
//     document.addEventListener('mouseup', handleMouseUp);
//     document.addEventListener('touchmove', handleMouseMove);
//     document.addEventListener('touchend', handleMouseUp);

//     return () => {
//       document.removeEventListener('mousemove', handleMouseMove);
//       document.removeEventListener('mouseup', handleMouseUp);
//       document.removeEventListener('touchmove', handleMouseMove);
//       document.removeEventListener('touchend', handleMouseUp);
//     };
//   }, [isDragging, dragStart]);

//   const handleCrop = () => {
//     if (!containerRef.current || !imageRef.current) return;

//     const container = containerRef.current;
//     const containerRect = container.getBoundingClientRect();
//     const cropRadius = containerRect.width / 2;

//     const canvas = document.createElement('canvas');
//     canvas.width = cropRadius * 2;
//     canvas.height = cropRadius * 2;

//     const ctx = canvas.getContext('2d');

//     ctx.fillStyle = '#f0b937';
//     ctx.fillRect(0, 0, canvas.width, canvas.height);

//     ctx.beginPath();
//     ctx.arc(cropRadius, cropRadius, cropRadius, 0, Math.PI * 2);
//     ctx.closePath();
//     ctx.clip();

//     const img = imageRef.current;
//     const imgRect = img.getBoundingClientRect();

//     const sourceX = imgRect.width / 2 - position.x;
//     const sourceY = imgRect.height / 2 - position.y;
//     const sourceSize = cropRadius * 2 / zoom;

//     ctx.drawImage(
//       img,
//       imgRect.width / 2 - sourceSize / 2 - position.x / zoom,
//       imgRect.height / 2 - sourceSize / 2 - position.y / zoom,
//       sourceSize,
//       sourceSize,
//       0,
//       0,
//       cropRadius * 2,
//       cropRadius * 2
//     );

//     const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//     const data = imageData.data;

//     for (let i = 0; i < data.length; i += 4) {
//       const r = data[i];
//       const g = data[i + 1];
//       const b = data[i + 2];
//       const gray = 0.3 * r + 0.59 * g + 0.11 * b;
//       data[i] = gray;
//       data[i + 1] = gray;
//       data[i + 2] = gray;
//     }

//     ctx.putImageData(imageData, 0, 0);

//     if (canvasRef.current) {
//       const displayCanvas = canvasRef.current;
//       const displayCtx = displayCanvas.getContext('2d');

//       displayCanvas.width = cropRadius * 2;
//       displayCanvas.height = cropRadius * 2;

//       displayCtx.fillStyle = '#f0b937';
//       displayCtx.fillRect(0, 0, displayCanvas.width, displayCanvas.height);

//       displayCtx.drawImage(canvas, 0, 0);

//       setIsCropped(true);
//     }

//     navigate('/signup/signuppricingselector')
//   };

//   const handleCancel = () => {
//     console.log('Operation cancelled');
//   };

//   const continueToNextPage = () => {
//     console.log('Continuing to next page with processed image');
//     if (canvasRef.current) {
//       const imageData = canvasRef.current.toDataURL('image/png');
//       console.log('Cropped image data:', imageData.substring(0, 50) + '...');
//     }
//   };

//   const handleZoomChange = (newZoom) => {
//     setZoom(Math.max(1, Math.min(3, newZoom)));
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
//       <div className="bg-white rounded-lg shadow-lg max-w-md w-full overflow-hidden">
//         <div className="px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex-1"></div>
//             <div className="flex-1">
//               <div className="flex justify-center">
//                 <div className="h-1 bg-blue-500 rounded-full w-20"></div>
//                 <div className="h-1 bg-gray-200 rounded-full w-20 ml-1"></div>
//               </div>
//             </div>
//             <div className="flex-1 text-right">
//               <button
//                 onClick={handleCancel}
//                 className="text-gray-500 hover:text-gray-700 text-sm"
//               >
//                 Skip
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white p-6 flex justify-center items-center">
//           <div className="bg-amber-500 rounded-full p-2 flex justify-center items-center">
//             {!isCropped ? (
//               <div
//                 ref={containerRef}
//                 className="relative w-64 h-64 overflow-hidden rounded-full"
//                 onMouseDown={handleMouseDown}
//                 onTouchStart={handleMouseDown}
//                 style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
//               >
//                 <img
//                   ref={imageRef}
//                   src={imageUrl}
//                   alt="Upload"
//                   className="absolute select-none"
//                   style={{
//                     transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
//                     transformOrigin: 'center',
//                   }}
//                   draggable="false"
//                 />
//               </div>
//             ) : (
//               <div className="flex justify-center items-center">
//                 <canvas ref={canvasRef} className="rounded-full w-64 h-64" />
//               </div>
//             )}
//           </div>
//         </div>

//         {!isCropped && (
//           <div className="px-6 py-4 flex items-center justify-center gap-4">
//             <button
//               className="text-gray-600 hover:text-gray-800"
//               onClick={() => handleZoomChange(zoom - 0.2)}
//               disabled={zoom <= 1}
//             >
//               <ZoomOut size={24} />
//             </button>
//             <div className="w-full h-1 bg-gray-200 relative rounded-full">
//               <div
//                 className="absolute h-4 w-4 bg-blue-500 rounded-full top-1/2 -translate-y-1/2"
//                 style={{ left: `${((zoom - 1) / 2) * 100}%` }}
//               ></div>
//               <input
//                 type="range"
//                 min="1"
//                 max="3"
//                 step="0.1"
//                 value={zoom}
//                 onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
//                 className="w-full absolute top-0 h-1 opacity-0 cursor-pointer"
//               />
//             </div>
//             <button
//               className="text-gray-600 hover:text-gray-800"
//               onClick={() => handleZoomChange(zoom + 0.2)}
//               disabled={zoom >= 3}
//             >
//               <ZoomIn size={24} />
//             </button>
//           </div>
//         )}

//         <div className="p-6 flex justify-between gap-4">
//           <button
//             onClick={handleCancel}
//             className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 flex-1 text-center"
//           >
//             Cancel
//           </button>
//           {!isCropped ? (
//             <button
//               onClick={handleCrop}
//               className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
//             >
//               Crop
//             </button>
//           ) : (
//             <button
//               onClick={continueToNextPage}
//               className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
//             >
//               Continue
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState, useRef, useEffect } from 'react';
// import { ZoomIn, ZoomOut } from 'lucide-react';
// import { useLocation, useNavigate } from 'react-router-dom';

// export default function CircularImageCropper() {
//   const { state } = useLocation();
//   const imageUrlFromState = state?.imageUrl;
//   const navigate = useNavigate();

//   const [imageUrl, setImageUrl] = useState(imageUrlFromState || '/api/placeholder/800/600');
//   const [zoom, setZoom] = useState(1);
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [isCropped, setIsCropped] = useState(false);
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

//   const containerRef = useRef(null);
//   const imageRef = useRef(null);
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     console.log('Image received:', imageUrl || 'using placeholder');
//   }, [imageUrl]);

//   const handleMouseDown = (e) => {
//     e.preventDefault();
//     setIsDragging(true);
//     const clientX = e.clientX || (e.touches && e.touches[0].clientX);
//     const clientY = e.clientY || (e.touches && e.touches[0].clientY);

//     setDragStart({
//       x: clientX - position.x,
//       y: clientY - position.y,
//     });
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging) return;

//     const clientX = e.clientX || (e.touches && e.touches[0].clientX);
//     const clientY = e.clientY || (e.touches && e.touches[0].clientY);

//     const newPosX = clientX - dragStart.x;
//     const newPosY = clientY - dragStart.y;

//     const container = containerRef.current;
//     const image = imageRef.current;

//     if (container && image) {
//       const containerRect = container.getBoundingClientRect();
//       const maxOffsetX = Math.max(0, (image.width * zoom - containerRect.width) / 2);
//       const maxOffsetY = Math.max(0, (image.height * zoom - containerRect.height) / 2);

//       const boundedX = Math.max(Math.min(newPosX, maxOffsetX), -maxOffsetX);
//       const boundedY = Math.max(Math.min(newPosY, maxOffsetY), -maxOffsetY);

//       setPosition({
//         x: boundedX,
//         y: boundedY,
//       });
//     }
//   };

//   const handleMouseUp = () => {
//     setIsDragging(false);
//   };

//   useEffect(() => {
//     document.addEventListener('mousemove', handleMouseMove);
//     document.addEventListener('mouseup', handleMouseUp);
//     document.addEventListener('touchmove', handleMouseMove);
//     document.addEventListener('touchend', handleMouseUp);

//     return () => {
//       document.removeEventListener('mousemove', handleMouseMove);
//       document.removeEventListener('mouseup', handleMouseUp);
//       document.removeEventListener('touchmove', handleMouseMove);
//       document.removeEventListener('touchend', handleMouseUp);
//     };
//   }, [isDragging, dragStart]);

//   const handleCrop = () => {
//     if (!containerRef.current || !imageRef.current) return;

//     const container = containerRef.current;
//     const containerRect = container.getBoundingClientRect();
//     const cropRadius = containerRect.width / 2;

//     const canvas = document.createElement('canvas');
//     canvas.width = cropRadius * 2;
//     canvas.height = cropRadius * 2;

//     const ctx = canvas.getContext('2d');

//     ctx.fillStyle = '#f0b937';
//     ctx.fillRect(0, 0, canvas.width, canvas.height);

//     ctx.beginPath();
//     ctx.arc(cropRadius, cropRadius, cropRadius, 0, Math.PI * 2);
//     ctx.closePath();
//     ctx.clip();

//     const img = imageRef.current;
//     const imgRect = img.getBoundingClientRect();

//     const sourceX = imgRect.width / 2 - position.x;
//     const sourceY = imgRect.height / 2 - position.y;
//     const sourceSize = cropRadius * 2 / zoom;

//     ctx.drawImage(
//       img,
//       imgRect.width / 2 - sourceSize / 2 - position.x / zoom,
//       imgRect.height / 2 - sourceSize / 2 - position.y / zoom,
//       sourceSize,
//       sourceSize,
//       0,
//       0,
//       cropRadius * 2,
//       cropRadius * 2
//     );

//     const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//     const data = imageData.data;

//     for (let i = 0; i < data.length; i += 4) {
//       const r = data[i];
//       const g = data[i + 1];
//       const b = data[i + 2];
//       const gray = 0.3 * r + 0.59 * g + 0.11 * b;
//       data[i] = gray;
//       data[i + 1] = gray;
//       data[i + 2] = gray;
//     }

//     ctx.putImageData(imageData, 0, 0);

//     if (canvasRef.current) {
//       const displayCanvas = canvasRef.current;
//       const displayCtx = displayCanvas.getContext('2d');

//       displayCanvas.width = cropRadius * 2;
//       displayCanvas.height = cropRadius * 2;

//       displayCtx.fillStyle = '#f0b937';
//       displayCtx.fillRect(0, 0, displayCanvas.width, displayCanvas.height);

//       displayCtx.drawImage(canvas, 0, 0);

//       setIsCropped(true);
//     }

//     navigate('/signup/signuppricingselector');
//   };

//   const handleCancel = () => {
//     console.log('Operation cancelled');
//   };

//   const continueToNextPage = () => {
//     console.log('Continuing to next page with processed image');
//     if (canvasRef.current) {
//       const imageData = canvasRef.current.toDataURL('image/png');
//       console.log('Cropped image data:', imageData.substring(0, 50) + '...');
//     }
//   };

//   const handleZoomChange = (newZoom) => {
//     setZoom(Math.max(1, Math.min(3, newZoom)));
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
//       <div className="bg-white rounded-lg shadow-lg max-w-md w-full overflow-hidden">
//         <div className="px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex-1"></div>
//             <div className="flex-1">
//               <div className="flex justify-center">
//                 <div className="h-1 bg-blue-500 rounded-full w-20"></div>
//                 <div className="h-1 bg-gray-200 rounded-full w-20 ml-1"></div>
//               </div>
//             </div>
//             <div className="flex-1 text-right">
//               <button
//                 onClick={handleCancel}
//                 className="text-gray-500 hover:text-gray-700 text-sm"
//               >
//                 Skip
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white p-6 flex justify-center items-center">
//           {/* Orange rectangular base */}
//           <div className="bg-orange-500 w-80 h-96 rounded-lg flex justify-center items-center">
//             {/* Circular image container */}
//             <div className="bg-amber-500 rounded-full p-2">
//               {!isCropped ? (
//                 <div
//                   ref={containerRef}
//                   className="relative w-64 h-64 overflow-hidden rounded-full"
//                   onMouseDown={handleMouseDown}
//                   onTouchStart={handleMouseDown}
//                   style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
//                 >
//                   <img
//                     ref={imageRef}
//                     src={imageUrl}
//                     alt="Upload"
//                     className="absolute select-none"
//                     style={{
//                       transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
//                       transformOrigin: 'center',
//                     }}
//                     draggable="false"
//                   />
//                 </div>
//               ) : (
//                 <div className="flex justify-center items-center">
//                   <canvas ref={canvasRef} className="rounded-full w-64 h-64" />
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {!isCropped && (
//           <div className="px-6 py-4 flex items-center justify-center gap-4">
//             <button
//               className="text-gray-600 hover:text-gray-800"
//               onClick={() => handleZoomChange(zoom - 0.2)}
//               disabled={zoom <= 1}
//             >
//               <ZoomOut size={24} />
//             </button>
//             <div className="w-full h-1 bg-gray-200 relative rounded-full">
//               <div
//                 className="absolute h-4 w-4 bg-blue-500 rounded-full top-1/2 -translate-y-1/2"
//                 style={{ left: `${((zoom - 1) / 2) * 100}%` }}
//               ></div>
//               <input
//                 type="range"
//                 min="1"
//                 max="3"
//                 step="0.1"
//                 value={zoom}
//                 onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
//                 className="w-full absolute top-0 h-1 opacity-0 cursor-pointer"
//               />
//             </div>
//             <button
//               className="text-gray-600 hover:text-gray-800"
//               onClick={() => handleZoomChange(zoom + 0.2)}
//               disabled={zoom >= 3}
//             >
//               <ZoomIn size={24} />
//             </button>
//           </div>
//         )}

//         <div className="p-6 flex justify-between gap-4">
//           <button
//             onClick={handleCancel}
//             className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 flex-1 text-center"
//           >
//             Cancel
//           </button>
//           {!isCropped ? (
//             <button
//               onClick={handleCrop}
//               className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
//             >
//               Crop
//             </button>
//           ) : (
//             <button
//               onClick={continueToNextPage}
//               className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
//             >
//               Continue
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState, useRef, useEffect } from 'react';
// import { ZoomIn, ZoomOut } from 'lucide-react';
// import { useLocation, useNavigate } from 'react-router-dom';

// export default function CircularImageCropper() {
//   const { state } = useLocation();
//   const imageUrlFromState = state?.imageUrl;
//   const navigate = useNavigate();

//   const [imageUrl, setImageUrl] = useState(imageUrlFromState || '/api/placeholder/800/600');
//   const [zoom, setZoom] = useState(1);
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [isCropped, setIsCropped] = useState(false);
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

//   const containerRef = useRef(null);
//   const imageRef = useRef(null);
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     console.log('Image received:', imageUrl || 'using placeholder');
//   }, [imageUrl]);

//   const handleMouseDown = (e) => {
//     e.preventDefault();
//     setIsDragging(true);
//     const clientX = e.clientX || (e.touches && e.touches[0].clientX);
//     const clientY = e.clientY || (e.touches && e.touches[0].clientY);

//     setDragStart({
//       x: clientX - position.x,
//       y: clientY - position.y,
//     });
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging) return;

//     const clientX = e.clientX || (e.touches && e.touches[0].clientX);
//     const clientY = e.clientY || (e.touches && e.touches[0].clientY);

//     const newPosX = clientX - dragStart.x;
//     const newPosY = clientY - dragStart.y;

//     const container = containerRef.current;
//     const image = imageRef.current;

//     if (container && image) {
//       const containerRect = container.getBoundingClientRect();
//       const maxOffsetX = Math.max(0, (image.width * zoom - containerRect.width) / 2);
//       const maxOffsetY = Math.max(0, (image.height * zoom - containerRect.height) / 2);

//       const boundedX = Math.max(Math.min(newPosX, maxOffsetX), -maxOffsetX);
//       const boundedY = Math.max(Math.min(newPosY, maxOffsetY), -maxOffsetY);

//       setPosition({
//         x: boundedX,
//         y: boundedY,
//       });
//     }
//   };

//   const handleMouseUp = () => {
//     setIsDragging(false);
//   };

//   useEffect(() => {
//     document.addEventListener('mousemove', handleMouseMove);
//     document.addEventListener('mouseup', handleMouseUp);
//     document.addEventListener('touchmove', handleMouseMove);
//     document.addEventListener('touchend', handleMouseUp);

//     return () => {
//       document.removeEventListener('mousemove', handleMouseMove);
//       document.removeEventListener('mouseup', handleMouseUp);
//       document.removeEventListener('touchmove', handleMouseMove);
//       document.removeEventListener('touchend', handleMouseUp);
//     };
//   }, [isDragging, dragStart]);

//   const handleCrop = () => {
//     if (!containerRef.current || !imageRef.current) return;

//     const container = containerRef.current;
//     const containerRect = container.getBoundingClientRect();
//     const cropRadius = containerRect.width / 2;

//     const canvas = document.createElement('canvas');
//     canvas.width = cropRadius * 2;
//     canvas.height = cropRadius * 2;

//     const ctx = canvas.getContext('2d');

//     ctx.fillStyle = '#f0b937';
//     ctx.fillRect(0, 0, canvas.width, canvas.height);

//     ctx.beginPath();
//     ctx.arc(cropRadius, cropRadius, cropRadius, 0, Math.PI * 2);
//     ctx.closePath();
//     ctx.clip();

//     const img = imageRef.current;
//     const imgRect = img.getBoundingClientRect();

//     const sourceX = imgRect.width / 2 - position.x;
//     const sourceY = imgRect.height / 2 - position.y;
//     const sourceSize = cropRadius * 2 / zoom;

//     ctx.drawImage(
//       img,
//       imgRect.width / 2 - sourceSize / 2 - position.x / zoom,
//       imgRect.height / 2 - sourceSize / 2 - position.y / zoom,
//       sourceSize,
//       sourceSize,
//       0,
//       0,
//       cropRadius * 2,
//       cropRadius * 2
//     );

//     const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//     const data = imageData.data;

//     for (let i = 0; i < data.length; i += 4) {
//       const r = data[i];
//       const g = data[i + 1];
//       const b = data[i + 2];
//       const gray = 0.3 * r + 0.59 * g + 0.11 * b;
//       data[i] = gray;
//       data[i + 1] = gray;
//       data[i + 2] = gray;
//     }

//     ctx.putImageData(imageData, 0, 0);

//     if (canvasRef.current) {
//       const displayCanvas = canvasRef.current;
//       const displayCtx = displayCanvas.getContext('2d');

//       displayCanvas.width = cropRadius * 2;
//       displayCanvas.height = cropRadius * 2;

//       displayCtx.fillStyle = '#f0b937';
//       displayCtx.fillRect(0, 0, displayCanvas.width, displayCanvas.height);

//       displayCtx.drawImage(canvas, 0, 0);

//       setIsCropped(true);
//     }

//     navigate('/signup/signuppricingselector');
//   };

//   const handleCancel = () => {
//     console.log('Operation cancelled');
//   };

//   const continueToNextPage = () => {
//     console.log('Continuing to next page with processed image');
//     if (canvasRef.current) {
//       const imageData = canvasRef.current.toDataURL('image/png');
//       console.log('Cropped image data:', imageData.substring(0, 50) + '...');
//     }
//   };

//   const handleZoomChange = (newZoom) => {
//     setZoom(Math.max(1, Math.min(3, newZoom)));
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
//       <div className="bg-white rounded-lg shadow-lg w-full max-w-[839px] overflow-hidden">
//         <div className="px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex-1"></div>
//             <div className="flex-1">
//               <div className="flex justify-center">
//                 <div className="h-1 bg-blue-500 rounded-full w-20"></div>
//                 <div className="h-1 bg-gray-200 rounded-full w-20 ml-1"></div>
//               </div>
//             </div>
//             <div className="flex-1 text-right">
//               <button
//                 onClick={handleCancel}
//                 className="text-gray-500 hover:text-gray-700 text-sm"
//               >
//                 Skip
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white p-6 flex justify-center items-center">
//           {/* Orange rectangular base */}
//           <div
//             className="bg-orange-500 rounded-lg flex justify-center items-center"
//             style={{ width: '839px', height: '680px' }}
//           >
//             {/* Circular image container */}
//             <div className="bg-amber-500 rounded-full p-2">
//               {!isCropped ? (
//                 <div
//                   ref={containerRef}
//                   className="relative w-64 h-64 overflow-hidden rounded-full"
//                   onMouseDown={handleMouseDown}
//                   onTouchStart={handleMouseDown}
//                   style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
//                 >
//                   <img
//                     ref={imageRef}
//                     src={imageUrl}
//                     alt="Upload"
//                     className="absolute select-none"
//                     style={{
//                       transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
//                       transformOrigin: 'center',
//                     }}
//                     draggable="false"
//                   />
//                 </div>
//               ) : (
//                 <div className="flex justify-center items-center">
//                   <canvas ref={canvasRef} className="rounded-full w-64 h-64" />
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {!isCropped && (
//           <div className="px-6 py-4 flex items-center justify-center gap-4">
//             <button
//               className="text-gray-600 hover:text-gray-800"
//               onClick={() => handleZoomChange(zoom - 0.2)}
//               disabled={zoom <= 1}
//             >
//               <ZoomOut size={24} />
//             </button>
//             <div className="w-full h-1 bg-gray-200 relative rounded-full">
//               <div
//                 className="absolute h-4 w-4 bg-blue-500 rounded-full top-1/2 -translate-y-1/2"
//                 style={{ left: `${((zoom - 1) / 2) * 100}%` }}
//               ></div>
//               <input
//                 type="range"
//                 min="1"
//                 max="3"
//                 step="0.1"
//                 value={zoom}
//                 onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
//                 className="w-full absolute top-0 h-1 opacity-0 cursor-pointer"
//               />
//             </div>
//             <button
//               className="text-gray-600 hover:text-gray-800"
//               onClick={() => handleZoomChange(zoom + 0.2)}
//               disabled={zoom >= 3}
//             >
//               <ZoomIn size={24} />
//             </button>
//           </div>
//         )}

//         <div className="p-6 flex justify-between gap-4">
//           <button
//             onClick={handleCancel}
//             className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 flex-1 text-center"
//           >
//             Cancel
//           </button>
//           {!isCropped ? (
//             <button
//               onClick={handleCrop}
//               className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
//             >
//               Crop
//             </button>
//           ) : (
//             <button
//               onClick={continueToNextPage}
//               className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
//             >
//               Continue
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState, useRef, useEffect } from 'react';
// import { ZoomIn, ZoomOut } from 'lucide-react';
// import { useLocation, useNavigate } from 'react-router-dom';

// export default function CircularImageCropper() {
//   const { state } = useLocation();
//   const imageUrlFromState = state?.imageUrl;
//   const navigate = useNavigate();

//   const [imageUrl, setImageUrl] = useState(imageUrlFromState || '/api/placeholder/800/600');
//   const [zoom, setZoom] = useState(1);
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [isCropped, setIsCropped] = useState(false);
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

//   const containerRef = useRef(null);
//   const imageRef = useRef(null);
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     console.log('Image received:', imageUrl || 'using placeholder');
//   }, [imageUrl]);

//   const handleMouseDown = (e) => {
//     e.preventDefault();
//     setIsDragging(true);
//     const clientX = e.clientX || (e.touches && e.touches[0].clientX);
//     const clientY = e.clientY || (e.touches && e.touches[0].clientY);

//     setDragStart({
//       x: clientX - position.x,
//       y: clientY - position.y,
//     });
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging) return;

//     const clientX = e.clientX || (e.touches && e.touches[0].clientX);
//     const clientY = e.clientY || (e.touches && e.touches[0].clientY);

//     const newPosX = clientX - dragStart.x;
//     const newPosY = clientY - dragStart.y;

//     const container = containerRef.current;
//     const image = imageRef.current;

//     if (container && image) {
//       const containerRect = container.getBoundingClientRect();
//       const maxOffsetX = Math.max(0, (image.width * zoom - containerRect.width) / 2);
//       const maxOffsetY = Math.max(0, (image.height * zoom - containerRect.height) / 2);

//       const boundedX = Math.max(Math.min(newPosX, maxOffsetX), -maxOffsetX);
//       const boundedY = Math.max(Math.min(newPosY, maxOffsetY), -maxOffsetY);

//       setPosition({
//         x: boundedX,
//         y: boundedY,
//       });
//     }
//   };

//   const handleMouseUp = () => {
//     setIsDragging(false);
//   };

//   useEffect(() => {
//     document.addEventListener('mousemove', handleMouseMove);
//     document.addEventListener('mouseup', handleMouseUp);
//     document.addEventListener('touchmove', handleMouseMove);
//     document.addEventListener('touchend', handleMouseUp);

//     return () => {
//       document.removeEventListener('mousemove', handleMouseMove);
//       document.removeEventListener('mouseup', handleMouseUp);
//       document.removeEventListener('touchmove', handleMouseMove);
//       document.removeEventListener('touchend', handleMouseUp);
//     };
//   }, [isDragging, dragStart]);

//   const handleCrop = () => {
//     if (!containerRef.current || !imageRef.current) return;

//     const container = containerRef.current;
//     const containerRect = container.getBoundingClientRect();
//     const cropRadius = containerRect.width / 2;

//     const canvas = document.createElement('canvas');
//     canvas.width = cropRadius * 2;
//     canvas.height = cropRadius * 2;

//     const ctx = canvas.getContext('2d');

//     ctx.fillStyle = '#f0b937';
//     ctx.fillRect(0, 0, canvas.width, canvas.height);

//     ctx.beginPath();
//     ctx.arc(cropRadius, cropRadius, cropRadius, 0, Math.PI * 2);
//     ctx.closePath();
//     ctx.clip();

//     const img = imageRef.current;
//     const imgRect = img.getBoundingClientRect();

//     const sourceX = imgRect.width / 2 - position.x;
//     const sourceY = imgRect.height / 2 - position.y;
//     const sourceSize = cropRadius * 2 / zoom;

//     ctx.drawImage(
//       img,
//       imgRect.width / 2 - sourceSize / 2 - position.x / zoom,
//       imgRect.height / 2 - sourceSize / 2 - position.y / zoom,
//       sourceSize,
//       sourceSize,
//       0,
//       0,
//       cropRadius * 2,
//       cropRadius * 2
//     );

//     const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//     const data = imageData.data;

//     for (let i = 0; i < data.length; i += 4) {
//       const r = data[i];
//       const g = data[i + 1];
//       const b = data[i + 2];
//       const gray = 0.3 * r + 0.59 * g + 0.11 * b;
//       data[i] = gray;
//       data[i + 1] = gray;
//       data[i + 2] = gray;
//     }

//     ctx.putImageData(imageData, 0, 0);

//     if (canvasRef.current) {
//       const displayCanvas = canvasRef.current;
//       const displayCtx = displayCanvas.getContext('2d');

//       displayCanvas.width = cropRadius * 2;
//       displayCanvas.height = cropRadius * 2;

//       displayCtx.fillStyle = '#f0b937';
//       displayCtx.fillRect(0, 0, displayCanvas.width, displayCanvas.height);

//       displayCtx.drawImage(canvas, 0, 0);

//       setIsCropped(true);
//     }

//     navigate('/signup/signuppricingselector');
//   };

//   const handleCancel = () => {
//     console.log('Operation cancelled');
//   };

//   const continueToNextPage = () => {
//     console.log('Continuing to next page with processed image');
//     if (canvasRef.current) {
//       const imageData = canvasRef.current.toDataURL('image/png');
//       console.log('Cropped image data:', imageData.substring(0, 50) + '...');
//     }
//   };

//   const handleZoomChange = (newZoom) => {
//     setZoom(Math.max(1, Math.min(3, newZoom)));
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
//       <div
//         className="bg-white rounded-lg shadow-lg flex flex-col items-center"
//         style={{ width: '839px', height: '680px' }}
//       >
//         <div className="px-6 py-4 w-full">
//           <div className="flex justify-between items-center">
//             <div className="flex-1"></div>
//             <div className="flex-1">
//               <div className="flex justify-center">
//                 <div className="h-1 bg-blue-500 rounded-full w-20"></div>
//                 <div className="h-1 bg-gray-200 rounded-full w-20 ml-1"></div>
//               </div>
//             </div>
//             <div className="flex-1 text-right">
//               <button
//                 onClick={handleCancel}
//                 className="text-gray-500 hover:text-gray-700 text-sm"
//               >
//                 Skip
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="flex flex-col items-center justify-between flex-1 w-full">
//           {/* Orange card with circular image */}
//           <div
//             className="bg-orange-500 rounded-lg flex justify-center items-center"
//             style={{ width: '839px', height: '368px' }}
//           >
//             <div className="bg-amber-500 rounded-full p-2">
//               {!isCropped ? (
//                 <div
//                   ref={containerRef}
//                   className="relative w-64 h-64 overflow-hidden rounded-full"
//                   onMouseDown={handleMouseDown}
//                   onTouchStart={handleMouseDown}
//                   style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
//                 >
//                   <img
//                     ref={imageRef}
//                     src={imageUrl}
//                     alt="Upload"
//                     className="absolute select-none"
//                     style={{
//                       transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
//                       transformOrigin: 'center',
//                     }}
//                     draggable="false"
//                   />
//                 </div>
//               ) : (
//                 <div className="flex justify-center items-center">
//                   <canvas ref={canvasRef} className="rounded-full w-64 h-64" />
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Controls on white background */}
//           <div className="flex flex-col items-center w-full px-6">
//             {/* Zoom controls */}
//             {!isCropped && (
//               <div className="flex items-center justify-center gap-4 mb-4">
//                 <button
//                   className="text-gray-600 hover:text-gray-800"
//                   onClick={() => handleZoomChange(zoom - 0.2)}
//                   disabled={zoom <= 1}
//                 >
//                   <ZoomOut size={24} />
//                 </button>
//                 <div className="w-64 h-1 bg-gray-200 relative rounded-full">
//                   <div
//                     className="absolute h-4 w-4 bg-blue-500 rounded-full top-1/2 -translate-y-1/2"
//                     style={{ left: `${((zoom - 1) / 2) * 100}%` }}
//                   ></div>
//                   <input
//                     type="range"
//                     min="1"
//                     max="3"
//                     step="0.1"
//                     value={zoom}
//                     onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
//                     className="w-full absolute top-0 h-1 opacity-0 cursor-pointer"
//                   />
//                 </div>
//                 <button
//                   className="text-gray-600 hover:text-gray-800"
//                   onClick={() => handleZoomChange(zoom + 0.2)}
//                   disabled={zoom >= 3}
//                 >
//                   <ZoomIn size={24} />
//                 </button>
//               </div>
//             )}

//             {/* Action buttons */}
//             <div className="flex justify-center gap-4 w-64">
//               <button
//                 onClick={handleCancel}
//                 className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 flex-1 text-center"
//               >
//                 Cancel
//               </button>
//               {!isCropped ? (
//                 <button
//                   onClick={handleCrop}
//                   className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
//                 >
//                   Crop
//                 </button>
//               ) : (
//                 <button
//                   onClick={continueToNextPage}
//                   className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
//                 >
//                   Continue
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useRef, useEffect } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SignupImageFinalize() {
    const { state } = useLocation();
    const imageUrlFromState = state?.imageUrl;
    const navigate = useNavigate();

    const [imageUrl, setImageUrl] = useState(
        imageUrlFromState || "/api/placeholder/800/600"
    );
    const [zoom, setZoom] = useState(1);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isCropped, setIsCropped] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

    const containerRef = useRef(null);
    const imageRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        console.log("Image received:", imageUrl || "using placeholder");
    }, [imageUrl]);

    const handleMouseDown = (e) => {
        e.preventDefault();
        setIsDragging(true);
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);

        setDragStart({
            x: clientX - position.x,
            y: clientY - position.y,
        });
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;

        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);

        const newPosX = clientX - dragStart.x;
        const newPosY = clientY - dragStart.y;

        const container = containerRef.current;
        const image = imageRef.current;

        if (container && image) {
            const containerRect = container.getBoundingClientRect();
            const maxOffsetX = Math.max(
                0,
                (image.width * zoom - containerRect.width) / 2
            );
            const maxOffsetY = Math.max(
                0,
                (image.height * zoom - containerRect.height) / 2
            );

            const boundedX = Math.max(
                Math.min(newPosX, maxOffsetX),
                -maxOffsetX
            );
            const boundedY = Math.max(
                Math.min(newPosY, maxOffsetY),
                -maxOffsetY
            );

            setPosition({
                x: boundedX,
                y: boundedY,
            });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    useEffect(() => {
        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
        document.addEventListener("touchmove", handleMouseMove);
        document.addEventListener("touchend", handleMouseUp);

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseup", handleMouseUp);
            document.removeEventListener("touchmove", handleMouseMove);
            document.removeEventListener("touchend", handleMouseUp);
        };
    }, [isDragging, dragStart]);

    const handleCrop = () => {
        if (!containerRef.current || !imageRef.current) return;

        const container = containerRef.current;
        const containerRect = container.getBoundingClientRect();
        const cropRadius = containerRect.width / 2;

        const canvas = document.createElement("canvas");
        canvas.width = cropRadius * 2;
        canvas.height = cropRadius * 2;

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#f0b937";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.beginPath();
        ctx.arc(cropRadius, cropRadius, cropRadius, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        const img = imageRef.current;
        const imgRect = img.getBoundingClientRect();

        const sourceX = imgRect.width / 2 - position.x;
        const sourceY = imgRect.height / 2 - position.y;
        const sourceSize = (cropRadius * 2) / zoom;

        ctx.drawImage(
            img,
            imgRect.width / 2 - sourceSize / 2 - position.x / zoom,
            imgRect.height / 2 - sourceSize / 2 - position.y / zoom,
            sourceSize,
            sourceSize,
            0,
            0,
            cropRadius * 2,
            cropRadius * 2
        );

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const gray = 0.3 * r + 0.59 * g + 0.11 * b;
            data[i] = gray;
            data[i + 1] = gray;
            data[i + 2] = gray;
        }

        ctx.putImageData(imageData, 0, 0);

        if (canvasRef.current) {
            const displayCanvas = canvasRef.current;
            const displayCtx = displayCanvas.getContext("2d");

            displayCanvas.width = cropRadius * 2;
            displayCanvas.height = cropRadius * 2;

            displayCtx.fillStyle = "#f0b937";
            displayCtx.fillRect(
                0,
                0,
                displayCanvas.width,
                displayCanvas.height
            );

            displayCtx.drawImage(canvas, 0, 0);

            setIsCropped(true);
        }

        // navigate('/signup/signuppricingselector');
    };

    const handleCancel = () => {
        console.log("Operation cancelled");
    };

    const continueToNextPage = () => {
        console.log("Continuing to next page with processed image");
        if (canvasRef.current) {
            const imageData = canvasRef.current.toDataURL("image/png");
            console.log(
                "Cropped image data:",
                imageData.substring(0, 50) + "..."
            );
        }
    };

    const handleZoomChange = (newZoom) => {
        setZoom(Math.max(1, Math.min(3, newZoom)));
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
            <div
                className="bg-white rounded-lg shadow-lg flex flex-col items-center"
                style={{ width: "839px", height: "680px" }}
            >
                <div className="px-6 py-4 w-full">
                    <div className="flex justify-between items-center">
                        <div className="flex-1"></div>
                        <div className="flex-1">
                            <div className="flex justify-center">
                                <div className="h-1 bg-blue-500 rounded-full w-20"></div>
                                <div className="h-1 bg-gray-200 rounded-full w-20 ml-1"></div>
                            </div>
                        </div>
                        <div className="flex-1 text-right">
                            <button
                                onClick={handleCancel}
                                className="text-gray-500 hover:text-gray-700 text-sm"
                            >
                                Skip
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-between flex-1 w-full">
                    {/* Orange card with circular image */}
                    <div
                        className="bg-orange-500 rounded-lg flex justify-center items-center"
                        style={{ width: "839px", height: "520px" }}
                    >
                        <div className="bg-amber-500 rounded-full p-2">
                            {!isCropped ? (
                                <div
                                    ref={containerRef}
                                    className="relative w-64 h-64 overflow-hidden rounded-full"
                                    onMouseDown={handleMouseDown}
                                    onTouchStart={handleMouseDown}
                                    style={{
                                        cursor: isDragging
                                            ? "grabbing"
                                            : "grab",
                                    }}
                                >
                                    <img
                                        ref={imageRef}
                                        src={imageUrl}
                                        alt="Upload"
                                        className="absolute select-none"
                                        style={{
                                            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
                                            transformOrigin: "center",
                                            filter: "grayscale(1)", // Apply grayscale filter
                                        }}
                                        draggable="false"
                                    />
                                </div>
                            ) : (
                                <div className="flex justify-center items-center">
                                    <canvas
                                        ref={canvasRef}
                                        className="rounded-full w-64 h-64"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Controls on white background */}
                    <div className="flex flex-col items-center w-full px-6">
                        {/* Zoom controls */}
                        {!isCropped && (
                            <div className="flex items-center justify-center gap-4 mb-4">
                                <button
                                    className="text-gray-600 hover:text-gray-800"
                                    onClick={() => handleZoomChange(zoom - 0.2)}
                                    disabled={zoom <= 1}
                                >
                                    <ZoomOut size={24} />
                                </button>
                                <div className="w-64 h-1 bg-gray-200 relative rounded-full">
                                    <div
                                        className="absolute h-4 w-4 bg-blue-500 rounded-full top-1/2 -translate-y-1/2"
                                        style={{
                                            left: `${((zoom - 1) / 2) * 100}%`,
                                        }}
                                    ></div>
                                    <input
                                        type="range"
                                        min="1"
                                        max="3"
                                        step="0.1"
                                        value={zoom}
                                        onChange={(e) =>
                                            handleZoomChange(
                                                parseFloat(e.target.value)
                                            )
                                        }
                                        className="w-full absolute top-0 h-1 opacity-0 cursor-pointer"
                                    />
                                </div>
                                <button
                                    className="text-gray-600 hover:text-gray-800"
                                    onClick={() => handleZoomChange(zoom + 0.2)}
                                    disabled={zoom >= 3}
                                >
                                    <ZoomIn size={24} />
                                </button>
                            </div>
                        )}

                        {/* Action buttons */}
                        <div className="flex justify-center gap-4 w-64">
                            <button
                                onClick={handleCancel}
                                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 flex-1 text-center"
                            >
                                Cancel
                            </button>
                            {!isCropped ? (
                                <button
                                    onClick={handleCrop}
                                    className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
                                >
                                    Crop
                                </button>
                            ) : (
                                <button
                                    onClick={continueToNextPage}
                                    className="px-6 py-2 bg-blue-500 text-white rounded-md flex-1 text-center"
                                >
                                    Continue
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
