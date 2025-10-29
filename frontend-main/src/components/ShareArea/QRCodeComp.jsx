
import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, X, Download, ChevronLeft } from 'lucide-react';
// import { QRCodeSVG } from 'qrcode.react';
import { qrApi } from '../../services/qr';

export default function QRCodeComp({ onClose, username = "durgesh_tekale" }) {
  const qrRef = useRef(null);
  // const [qrValue, setQrValue] = useState(`https://socialaddress.ai/${username}`);
  const [qrPng, setQrPng] = useState(null); // base64 PNG string

  useEffect(() => {
    // Fetch QR code image as a Blob using qrApi.getQRCode
    const fetchQRCode = async () => {
      try {
        const response = await qrApi.getQRCode(username);
        if (!response || (response.status && response.status !== 200)) throw new Error('Failed to fetch QR code');
        console.log("QR Code Response:", typeof response.data);
        // Treat response.data as a Blob (axios with responseType: 'blob')
        if (response.data instanceof Blob) {
          const imgUrl = URL.createObjectURL(response.data);
          console.log("QR Code Blob URL:", imgUrl);
          setQrPng(imgUrl);
        } else {
          throw new Error('QR code response is not a Blob');
        }
      } catch (error) {
        console.error("Failed to fetch QR code:", error);
      }
    };

    fetchQRCode();
    // Cleanup blob URL on unmount
    return () => {
      if (qrPng) URL.revokeObjectURL(qrPng);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  // Back button handler - just closes the QR modal
  const handleBack = () => {
    if (onClose) onClose(false); // false means don't close everything
  };

  // X button handler - closes everything
  const handleClose = () => {
    if (onClose) onClose(true); // true means close everything
  };

  // Download PNG from base64
  const handleDownloadPNG = () => {
    if (qrPng) {
      const link = document.createElement("a");
      link.href = qrPng;
      link.download = `socialaddress-${username}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="flex flex-col max-h-[490px] sm:w-[380px] max-w-[380px] bg-white overflow-hidden rounded-lg shadow-xl px-2">
      {/* Header */}
      <div className="flex items-center justify-between  mt-2">
        <button className="p-1" onClick={handleBack}>
          <ChevronLeft size={20} className='text-[#A1A1AA]' />
        </button>
        <div className="text-lg font-semibold">My QR code</div>
        <button className="p-1" onClick={handleClose}>
          <X size={20} className='text-[#A1A1AA]' />
        </button>
      </div>

      {/* QR Content */}
      <div className="flex-1 flex flex-col items-center p-4 overflow-y-auto">
        <p className="text-gray-600 text-center text-sm mb-4">
          Here is your unique QR code, After Scanning this people will come to your SocialAddress.
        </p>

        <div ref={qrRef} className="mb-4">
          {qrPng ? (
            <img
              src={qrPng}
              alt="QR Code"
              width={200}
              height={200}
              style={{ borderRadius: 8, background: '#fff' }}
            />
          ) : (
            <div className="w-[200px] h-[200px] flex items-center justify-center bg-gray-100 rounded">Loading...</div>
          )}
        </div>

        {/* Download buttons */}
        <div className="w-full space-y-2 text-sm">
          <div className="flex justify-between items-center px-3 py-2 border border-gray-200 rounded">
            <div>
              <div className="font-medium text-sm">Download PNG</div>
              <div className="text-gray-400 text-xs">High Quality PNG Image</div>
            </div>
            <button className="text-gray-500" onClick={handleDownloadPNG}>
              <div className="flex items-center">
                <span className="text-gray-400 mr-2">.png</span>
                <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 16.5H11M6 1.5V13.1667M6 13.1667L10.1667 9M6 13.1667L1.83333 9" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}