import React, { useState, useRef, useEffect, useCallback } from "react";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import Cropper from "react-easy-crop";
import { Slider } from "@heroui/react";

// Helper: create Image element from src
const createImage = (url) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.setAttribute("crossOrigin", "anonymous"); // needed for CORS-safe canvas export
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = url;
  });

// Helper: crop using canvas and return dataURL
async function getCroppedImg(imageSrc, pixelCrop, isCircle = false, outputType = "image/png") {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(pixelCrop.width));
  canvas.height = Math.max(1, Math.round(pixelCrop.height));
  const ctx = canvas.getContext("2d");

  if (!ctx) throw new Error("Could not get canvas context");

  if (isCircle) {
    // For circular crops: draw clipped circle then draw the cropped image portion
    ctx.save();
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = Math.min(cx, cy);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
  }

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  if (isCircle) ctx.restore();

  return canvas.toDataURL(outputType, 0.8); // Updated: Lowered quality to 0.8 to reduce file size
}

const ImageCropper = ({
  imageUrl,
  targetType,
  onCancel,
  cropShape = "rect",
  onCroppedFile, // New prop to handle cropped file directly
}) => {
  const isProfile = targetType === "profile" || cropShape === "round";
  const aspect = isProfile ? 1 : 3; // Dynamic aspect: 1 for profile (square), 3 for banner (600:200)
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const modalRef = useRef(null);

  const CROP_WIDTH = isProfile ? 500 : 600; // Updated: 500x500 for profile, 600x200 for banner
  const CROP_HEIGHT = isProfile ? 500 : 200; // Updated: 500x500 for profile, 600x200 for banner

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onCancel && onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const onCropCompleteInternal = useCallback((croppedArea, pixels) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleCrop = useCallback(async () => {
    try {
      if (!croppedAreaPixels) return;
      const outputType = isProfile ? "image/png" : "image/jpeg";
      const dataUrl = await getCroppedImg(imageUrl, croppedAreaPixels, isProfile, outputType);

      const tempImg = await createImage(dataUrl);
      const finalCanvas = document.createElement("canvas");
      finalCanvas.width = CROP_WIDTH;
      finalCanvas.height = CROP_HEIGHT;
      const fctx = finalCanvas.getContext("2d");
      if (!fctx) throw new Error("Could not get final canvas context");

      if (isProfile) {
        fctx.save();
        const cx = CROP_WIDTH / 2;
        const cy = CROP_HEIGHT / 2;
        const r = Math.min(cx, cy);
        fctx.beginPath();
        fctx.arc(cx, cy, r, 0, Math.PI * 2);
        fctx.closePath();
        fctx.clip();
      }

      fctx.drawImage(tempImg, 0, 0, finalCanvas.width, finalCanvas.height);

      if (isProfile) fctx.restore();

      const finalDataUrl = finalCanvas.toDataURL(outputType, 0.8); // Updated: Lowered quality to 0.8
      const response = await fetch(finalDataUrl);
      const blob = await response.blob();
      const fileToUpload = new File([blob], `${targetType || "image"}_cropped.${isProfile ? "png" : "jpeg"}`, {
        type: outputType,
      });

      onCroppedFile(fileToUpload, finalDataUrl); // Updated: Calls onCroppedFile instead of onImagesUploaded
      onCancel();
    } catch (err) {
      console.error("Crop failed", err);
    }
  }, [croppedAreaPixels, imageUrl, isProfile, onCroppedFile, onCancel]);

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 bg-black bg-opacity-60 overflow-auto flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-xl shadow-lg w-full max-w-3xl max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">
            Crop {targetType === "profile" ? "Profile" : "Banner"} Image
          </h2>
          <button
            aria-label="Close"
            onClick={onCancel}
            className="p-2 rounded-md hover:bg-gray-100"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="p-4">
          <div
            className="mx-auto relative w-full rounded-md overflow-hidden bg-gray-800"
            style={{ height: isProfile ? 400 : 200, maxWidth: 1100 }} // Updated: Adjusted height for better visibility
          >
            <Cropper
              image={imageUrl}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              aspect={aspect} // Updated: Uses dynamic aspect instead of aspectRatio
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropCompleteInternal}
              showGrid={false}
              cropShape={isProfile ? "round" : "rect"}
              // Updated: Removed cropSize to rely on aspect ratio
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.1).toFixed(2))))}
              className="p-2 bg-white rounded-full shadow-sm hover:shadow transition"
            >
              <ZoomOut size={18} />
            </button>

            <div className="flex-1">
              <Slider
                size="sm"
                step={0.01}
                minValue={1}
                maxValue={3}
                value={zoom}
                onChange={(v) => setZoom(Number(v))}
                className="w-full"
              />
            </div>

            <button
              onClick={() => setZoom((z) => Math.min(3, Number((z + 0.1).toFixed(2))))}
              className="p-2 bg-white rounded-full shadow-sm hover:shadow transition"
            >
              <ZoomIn size={18} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              onClick={onCancel}
              className="py-3 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50"
            >
              Cancel
            </button>
            <button
              onClick={handleCrop}
              className="py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
            >
              Crop & Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCropper;