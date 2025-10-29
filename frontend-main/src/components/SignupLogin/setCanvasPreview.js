/**
 * This is a utility function for image cropping preview
 * @param {HTMLImageElement} image - The source image
 * @param {HTMLCanvasElement} canvas - The canvas element for preview
 * @param {Object} crop - The crop object with x, y, width, height
 */
const setCanvasPreview = (image, canvas, crop) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }
  
    // Set canvas dimensions to match the cropped image
    canvas.width = crop.width;
    canvas.height = crop.height;
  
    // Calculate scaling factors
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
  
    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  
    // Fill with yellow background for circular crop
    ctx.fillStyle = '#f5a623';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  
    ctx.save();
    
    // Create a circular clipping path for the preview
    ctx.beginPath();
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) / 2;
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.clip();
    
    // Draw the image on the canvas
    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width,
      crop.height
    );
    
    ctx.restore();
  }
  
  export default setCanvasPreview;