import React, { useState, useEffect, useRef } from "react";
import analyticsAPI from "../../../services/Analytic";
import { SocialIcons, ColoredSocialIcons } from "../../common/SocialIcons";
import { capitalize } from "lodash";

// Social platform config for icons and colors
// const platformConfig = {
//   facebook: {
//     icon: (
//       <span className="bg-[#2563eb] rounded-md p-1 flex items-center justify-center">
//         <img
//           src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/1024px-Facebook_f_logo_%282019%29.svg.png"
//           alt="Facebook"
//           className="w-7 h-7 object-contain"
//         />
//       </span>
//     ),
//     label: "Facebook",
//     color: "#2563eb"
//   },
//   twitter: {
//     icon: (
//       <span className="bg-[#1DA1F2] rounded-md p-1 flex items-center justify-center">
//         <svg width="18" height="18" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
//           <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
//         </svg>
//       </span>
//     ),
//     label: "Twitter",
//     color: "#1DA1F2"
//   },
//   instagram: {
//     icon: (
//       <span className="bg-[#FFFFFF] rounded-md p-1 flex items-center justify-center">
//         <img
//           src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/1024px-Instagram_icon.png"
//           alt="Instagram"
//           className="w-7 h-7 object-contain"
//         />
//       </span>
//     ),
//     label: "Instagram",
//     color: "#F15A8A"
//   },
//   linkedin: {
//     icon: (
//       <span className="bg-[#0077B5] rounded-md p-1 flex items-center justify-center">
//         <svg width="18" height="18" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
//           <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//         </svg>
//       </span>
//     ),
//     label: "LinkedIn",
//     color: "#0077B5"
//   },
//   email: {
//     icon: (
//       <span className="bg-[#F15A47] rounded-md p-1 flex items-center justify-center">
//         <svg width="18" height="18" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path d="M1.66667 1.9987L5.73842 5.07354L5.73978 5.07467C6.1919 5.40622 6.41809 5.5721 6.66584 5.63617C6.88482 5.69281 7.115 5.69281 7.33398 5.63617C7.58195 5.57204 7.8088 5.40568 8.26172 5.07354C8.26172 5.07354 10.8734 3.06932 12.3333 1.9987M1 8.53216V3.46549C1 2.71876 1 2.34511 1.14532 2.0599C1.27316 1.80901 1.47698 1.60519 1.72786 1.47736C2.01308 1.33203 2.38673 1.33203 3.13346 1.33203H10.8668C11.6135 1.33203 11.9872 1.33203 12.2724 1.47736C12.5233 1.60519 12.7271 1.80901 12.8549 2.0599C13.0003 2.34511 13.0003 2.71876 13.0003 3.46549V8.53216C13.0003 9.27889 13.0003 9.65254 12.8549 9.93775C12.7271 10.1886 12.5233 10.3925 12.2724 10.5203C11.9872 10.6656 11.6135 10.6656 10.8668 10.6656H3.13346C2.38673 10.6656 2.01308 10.6656 1.72786 10.5203C1.47698 10.3925 1.27316 10.1886 1.14532 9.93775C1 9.65254 1 9.27889 1 8.53216Z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
//         </svg>
//       </span>
//     ),
//     label: "Email",
//     color: "#F15A47"
//   },
//   phone: {
//     icon: (
//       <span className="bg-[#F5A524] rounded-md p-1 flex items-center justify-center">
//         <svg width="18" height="18" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path d="M13.1833 14C11.563 14 9.96204 13.6469 8.38056 12.9407C6.79907 12.2344 5.36019 11.2329 4.06389 9.93611C2.76759 8.6393 1.76633 7.20041 1.06011 5.61944C0.353889 4.03848 0.000518519 2.43756 0 0.816667C0 0.583333 0.0777777 0.388889 0.233333 0.233333C0.388889 0.0777777 0.583333 0 0.816667 0H3.96667C4.14815 0 4.31019 0.0617036 4.45278 0.185111C4.59537 0.308519 4.70741 0.468519 4.78889 0.665L6.13333 4.08333C6.20741 4.27037 6.24444 4.42593 6.24444 4.55C6.24444 4.68148 6.20741 4.80556 6.13333 4.92222C6.06667 5.03148 5.96296 5.13519 5.82222 5.23333L4.26667 6.31667C4.21111 6.35556 4.18333 6.40741 4.18333 6.47222C4.19074 6.52037 4.20556 6.56481 4.22778 6.60556C4.25 6.64629 4.27593 6.69074 4.30556 6.73889C4.48148 7.06667 4.73889 7.47222 5.07778 7.95556C5.41667 8.43889 5.80556 8.92963 6.24444 9.42778C6.68333 9.92593 7.15185 10.3704 7.65 10.7722C8.14815 11.1741 8.58333 11.4815 8.95556 11.6944C9.00371 11.7241 9.05556 11.75 9.11111 11.7722C9.17407 11.7944 9.23704 11.8056 9.3 11.8056C9.37222 11.8056 9.42778 11.7741 9.46667 11.7111L10.5 10.0556C10.6 9.91481 10.7 9.81111 10.8 9.74444C10.9 9.67037 11.0111 9.63333 11.1333 9.63333C11.2556 9.63333 11.4074 9.67037 11.5889 9.74444L15.0556 11.0889C15.2593 11.1704 15.4222 11.2852 15.5444 11.4333C15.6667 11.5815 15.7278 11.75 15.7278 11.9389V15.0333C15.7278 15.2667 15.65 15.4611 15.4944 15.6167C15.3389 15.7722 15.1444 15.85 14.9111 15.85H13.1833Z" fill="white"/>
//         </svg>
//       </span>
//     ),
//     label: "Phone",
//     color: "#F5A524"
//   },
// };

// const socialData = [
//   {
//     icon: platformConfig.facebook.icon,
//     label: "Facebook",
//     value: 120,
//     color: "#2563eb"
//   },
//   {
//     icon: platformConfig.twitter.icon,
//     label: "Twitter", 
//     value: 83,
//     color: "#1DA1F2"
//   },
//   {
//     icon: platformConfig.instagram.icon,
//     label: "Instagram",
//     value: 65,
//     color: "#F15A8A"
//   },
//   {
//     icon: platformConfig.linkedin.icon,
//     label: "LinkedIn",
//     value: 45,
//     color: "#0077B5"
//   },
//   {
//     icon: platformConfig.email.icon,
//     label: "Email",
//     value: 30,
//     color: "#F15A47"
//   }
// ];

export default function SocialIconClicks({username, dateRange, customStartDate, customEndDate}) {
  const [range, setRange] = useState('7daysAgo');
  const [socialData, setSocialData] = useState([])
  const [loading, setLoading] = useState(true);

  function useIsMobile(breakpoint = 640) { // default: Tailwind's sm breakpoint
  const [isMobile, setIsMobile] = useState(window.innerWidth < breakpoint);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return isMobile;
}

  const getSocialData = async (username, range, customStartDate, customEndDate) => {
    setLoading(true);
    try {
      const res = await analyticsAPI.getSocialDetail(username, range, customStartDate, customEndDate);
      if (res.success) {
        setSocialData(res.data.data); // keep raw backend data
      } else {
        setSocialData([]);
      }
    } catch (error) {
      console.log("Error in calling getDeviceStats api", error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    getSocialData(username, dateRange, customStartDate, customEndDate);
  }, [username, dateRange, customEndDate])
  
  console.log("mergeddata", socialData);
  // CSV Export
  const handleExportCSV = () => {
    const header = "Platform,Clicks\n";
    const rows = socialData.map(d => `${d.platform},${d.clicks}`).join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "social_icon_clicks.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isMobile = useIsMobile();

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col w-full overflow-hidden min-h-[500px]">
        <div className="flex items-center justify-center h-full flex-grow">
          <div className="text-lg">Loading Socials data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-[#F15A8A] p-2 flex items-center justify-center w-8 h-8">
            <svg width="21" height="22" viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.69531 21H8.93241" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12.582 6.91797V11.4068" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M13.8319 1H3.91602" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M19.997 6.17587V4.34216C19.997 2.49666 18.565 1 16.7993 1H14.0762" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M5.16406 11.3313C5.23059 9.19001 6.9445 7.51068 8.99329 7.58021C10.9485 7.6462 12.5192 9.28782 12.5823 11.3313" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M20 5.31641V11.5871" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12.5821 11.125C12.5155 13.2663 14.119 15.3392 16.1678 15.4088C18.2165 15.4783 19.9304 13.799 19.997 11.6577C19.9992 11.574 19.9992 11.4903 19.997 11.4067" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12.5801 11.2695L12.5823 11.4086C12.5158 13.5499 10.8019 15.2292 8.75312 15.1597C6.79791 15.0937 5.22721 13.4521 5.16406 11.4086V11.3308" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M0.986328 18.5424V4.55859" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M5.94056 1H4.18607C2.42029 1 0.988281 2.49666 0.988281 4.34216V5.17534" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M0.986328 18.543C1.36519 19.9984 2.61003 20.9989 4.1221 20.9989H6.90945" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <span className="text-xl font-bold">Social Icon Clicks</span>
        </div>
        <button
          className="p-1 rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center justify-center w-9 h-9"
          onClick={handleExportCSV}
          title="Export as CSV"
        >
          <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.50065 4L8.00065 1.5M8.00065 1.5L10.5007 4M8.00065 1.5V9.83333M3.83418 7.33333C3.05761 7.33333 2.66932 7.33333 2.36304 7.4602C1.95466 7.62936 1.63001 7.95401 1.46085 8.36239C1.33398 8.66867 1.33398 9.05676 1.33398 9.83333V13.8333C1.33398 14.7668 1.33398 15.2331 1.51564 15.5897C1.67543 15.9033 1.93021 16.1587 2.24382 16.3185C2.59999 16.5 3.06648 16.5 3.99808 16.5H12.0036C12.9352 16.5 13.401 16.5 13.7572 16.3185C14.0708 16.1587 14.3261 15.9033 14.4858 15.5897C14.6673 15.2335 14.6673 14.7675 14.6673 13.8359V9.83333C14.6673 9.05677 14.6672 8.66867 14.5404 8.36239C14.3712 7.95401 14.0468 7.62936 13.6385 7.4602C13.3322 7.33333 12.9439 7.33333 12.1673 7.33333" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      <div className="text-sm text-gray-500 mb-4">
        Where your audience is coming from
      </div>
      
      {/* Total summary */}
      <div className="bg-[#FDEDDC] rounded-xl py-6 mb-6 flex flex-col items-center">
        <span className="text-2xl font-bold text-[#F5A524]">
          {socialData.reduce((sum, item) => sum + (item.clicks || 0), 0).toLocaleString()}
        </span>
        <span className="text-sm text-[#F5A524]">Total Social Icon Clicks</span>
      </div>

      <div className="space-y-4 overflow-y-auto max-h-[60%]"
        style={{
          scrollbarWidth: "none",
        }}
      >
        {socialData.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-1 px-2 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <ColoredSocialIcons type={item.platform} size={isMobile ? 30 : 40} />
              <div>
                <div className="font-medium text-gray-900">{capitalize(item.platform)}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-lg text-gray-900">
                {item.clicks.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">clicks</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
