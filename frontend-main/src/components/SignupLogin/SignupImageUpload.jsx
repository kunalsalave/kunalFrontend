import React, { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, ZoomIn, ZoomOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setProfileImage } from "../../redux/actions/authActions";
import { editorApi } from "../../services/editor";
import updateUserAPI from "../../services/updateUser";
import showToast from "../../utils/showToast";
import Cropper from "react-easy-crop";

// Helper: create Image element from src
const createImage = (url) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.setAttribute("crossOrigin", "anonymous");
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

  return canvas.toDataURL(outputType, 0.8);
}

const ProfileImageUpload = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { profileImage } = useSelector((state) => state.auth);

  const fileInputRef = useRef(null);

  const [imgSrc, setImgSrc] = useState("");
  const [error, setError] = useState("");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [croppedImage, setCroppedImage] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const MIN_DIMENSION = 150;

  const handleSkip = () => {
    navigate("/signup/signupsocialiconform");
  };

  const handleContinue = () => {
    navigate("/signup/signupsocialiconform");
  };

  const hasSavedImage = !!(profileImage || croppedImage);

  const handleCameraClick = () => {
    fileInputRef.current.click();
  };

  const onSelectFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("Image should be below 5MB");
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const imageElement = new Image();
      const imageUrl = reader.result?.toString() || "";
      imageElement.src = imageUrl;

      imageElement.addEventListener("load", (e) => {
        const { naturalWidth, naturalHeight } = e.currentTarget;
        if (naturalWidth < MIN_DIMENSION || naturalHeight < MIN_DIMENSION) {
          setError("Image must be at least 150x150 pixels");
          return setImgSrc("");
        }
        setImgSrc(imageUrl);
        setError("");
        setZoom(1);
        setCrop({ x: 0, y: 0 });
      });
    });
    reader.readAsDataURL(file);
  };

  const handleCancel = () => {
    setImgSrc("");
    setError("");
  };

  const handleCropAndSave = async () => {
    try {
      setIsUploading(true);

      if (!croppedAreaPixels || !imgSrc) {
        setError("Please adjust the crop area before saving");
        setIsUploading(false);
        return;
      }

      const dataUrl = await getCroppedImg(imgSrc, croppedAreaPixels, true, "image/png");
      setCroppedImage(dataUrl);
      dispatch(setProfileImage(dataUrl));

      const response = await fetch(dataUrl);
      const blob = await response.blob();
      const file = new File([blob], "profile.jpg", { type: "image/jpeg" });

      const filename = file.name.replace(/\s+/g, "_");
      const contentType = file.type;
      const uploadUrlResponse = await editorApi.getUploadUrl(contentType);
      if (!uploadUrlResponse.success) {
        setError(`Failed to get upload URL for ${filename}.`);
        showToast({
          title: "Upload failed",
          description: `Failed to get upload URL for ${filename}`,
          color: "danger",
        });
        setIsUploading(false);
        return;
      }
      const { url, s3Key } = uploadUrlResponse;

      const s3Response = await fetch(url, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": contentType },
      });
      if (!s3Response.ok) {
        throw new Error(`S3 upload failed with status ${s3Response.status}`);
      }
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const targetType = "profile";
      const targetId = 8;
      const notifyResponse = await editorApi.uploadData(targetType, targetId, "image", s3Key);
      if (notifyResponse.success) {
        const getPalette = await updateUserAPI.getPalette(false);
        if (getPalette.success) {
          console.log("Color palette retrieved successfully:", getPalette.data);
        }
        showToast({
          title: "Upload success",
          description: `Image ${filename} uploaded successfully`,
          color: "success",
        });
      } else {
        setError(`Failed to notify backend for ${filename}.`);
        showToast({
          title: "Upload failed",
          description: `Failed to notify backend for ${filename}`,
          color: "danger",
        });
        setIsUploading(false);
        return;
      }

      navigate("/signup/signupsocialiconform");
    } catch (err) {
      setIsUploading(false);
      setError(err.message || "Failed to crop and save image");
      showToast({
        title: "Error",
        description: err.message || "Failed to crop and save image",
        color: "danger",
      });
    }
  };

  const onCropComplete = useCallback((croppedArea, pixels) => {
    setCroppedAreaPixels(pixels);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg relative">
        <button
          onClick={handleSkip}
          disabled={isUploading}
          className="absolute top-2 right-2 z-10 px-4 py-1.5 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
        >
          Skip
        </button>

        <h1 className="text-2xl font-semibold text-center mb-6">Upload Profile Picture</h1>
        {!imgSrc ? (
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-8">
              <div className="w-80 h-80 rounded-full bg-gray-300 flex items-center justify-center relative overflow-hidden">
                {hasSavedImage ? (
                  <img
                    src={croppedImage || profileImage}
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full">
                    <svg width="200" height="200" viewBox="0 0 120 120" className="text-white">
                      <circle cx="60" cy="40" r="32" fill="currentColor" />
                      <path d="M20 120 Q20 85 60 85 Q100 85 100 120 L20 120 Z" fill="currentColor" />
                    </svg>
                  </div>
                )}
              </div>
              <button
                onClick={handleCameraClick}
                className="absolute bottom-4 right-10 w-12 h-12 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-colors flex items-center justify-center shadow-lg"
              >
                <Camera size={20} />
              </button>
            </div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-2">Add a profile picture</h2>
            <p className="text-lg text-gray-600 mb-2">* Image should be below 5MB</p>
            {hasSavedImage && (
              <p className="text-sm text-green-600 mb-4">✓ Profile picture saved! Click camera to change or continue.</p>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={onSelectFile}
              className="hidden"
            />
            <button
              onClick={handleContinue}
              disabled={!hasSavedImage}
              className={`w-full h-12 rounded-lg text-white font-medium transition-colors flex items-center justify-center ${
                !hasSavedImage
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {hasSavedImage ? "Continue" : "Next"}
            </button>
            {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-[500px] h-[300px] sm:h-[500px] rounded-lg mb-6 overflow-hidden bg-gray-900">
              <Cropper
                image={imgSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
                showGrid={false}
                cropShape="round"
                style={{ containerStyle: { width: "100%", height: "100%" } }}
              />
            </div>
            <div className="flex items-center mb-6 space-x-2 sm:space-x-4">
              <button
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.1).toFixed(2))))}
                className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
                disabled={isUploading}
              >
                <ZoomOut size={20} />
              </button>
              <input
                type="range"
                min="1"
                max="3"
                step="0.01"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-48 sm:w-64 accent-blue-600"
                disabled={isUploading}
              />
              <button
                onClick={() => setZoom((z) => Math.min(3, Number((z + 0.1).toFixed(2))))}
                disabled={isUploading}
                className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              >
                <ZoomIn size={20} />
              </button>
            </div>
            <div className="flex space-x-4 w-full">
              <button
                onClick={handleCancel}
                disabled={isUploading}
                className={`flex-1 py-3 border-2 rounded-lg font-medium transition-colors ${
                  isUploading
                    ? "border-gray-400 text-gray-400 cursor-not-allowed"
                    : "border-blue-600 text-blue-600 hover:bg-blue-50"
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleCropAndSave}
                disabled={isUploading}
                className={`flex-1 py-3 bg-blue-600 rounded-lg text-white font-medium transition-colors ${
                  isUploading ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700"
                }`}
              >
                {isUploading ? "Saving..." : "Crop & Save"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileImageUpload;