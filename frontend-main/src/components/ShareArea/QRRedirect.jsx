import React from 'react'
import { qrApi } from '../../services/qr'
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import {useEffect} from 'react';
import { analyticsAPI } from '../../services/Analytic';
import { ensureHttpsUrl } from '../common/urlHelpers';
import { trackGAEvent, getDeviceType, getUserLocation } from '../../utils/analytics';


const QRRedirect = () => {
    const { qr_id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const redirectQRCode = async () => {
            try {
                const response = await qrApi.redirectQRCode(qr_id);
                console.log("QR Redirect Response:", response);
                if (response.success) {
                    const targetUrl = response.data.target_url;
                    console.log("Target URL:", targetUrl);
                    try {
                        const deviceType = getDeviceType();
                        const locationData = await getUserLocation();

                        trackGAEvent({
                            event: 'qr_scan',
                            params: {
                                qr_id: qr_id,
                                target_url: targetUrl,
                                device_type: deviceType,
                                source: 'qr_code', 
                                ...locationData 
                            }
                        });
                        console.log("GA event 'qr_scan' fired.");

                    } catch (analyticsError) {
                        console.error("Error firing GA event:", analyticsError);
                    }
                    

                    // ✅ Check if URL matches socialaddress.ai/username
                    const urlObj = new URL(targetUrl);
                    if (urlObj.hostname === "socialaddress.ai") {
                        const pathUsername  = urlObj.pathname.replace("/", "");
                        
                       
                            try {
                                // Call your analytics API to increase qr_count
                                await analyticsAPI.increaseQrScanCount(pathUsername);
                                console.log("QR count incremented for:", pathUsername);
                            } catch (err) {
                                console.error("Error incrementing QR count:", err);
                            }
                    }
                    const safeUrl=ensureHttpsUrl(targetUrl);
                    window.location.href = safeUrl;
                    console.log("REDIRECTING");
                } else {
                    console.error("Failed to redirect QR code:", response.message);
                }
            } catch (error) {
                console.error("Error redirecting QR code:", error);
            }
        };

        redirectQRCode();
    }, [qr_id]);

    return (
        <div>QRRedirecting .....</div>
    )
}

export default QRRedirect