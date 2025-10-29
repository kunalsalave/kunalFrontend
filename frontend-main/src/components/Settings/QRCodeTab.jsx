import React from "react";
import "./accordion-overrides.css";
import Sidebar from "../pix-editor-utils/Sidebar";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../pix-editor-utils/Header";
import {
  Tabs,
  Tab,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Accordion,
  AccordionItem,
  Input,
  Progress,
  button,
  DatePicker,
  TimeInput,
  Button
} from "@heroui/react";
import { CalendarDate, Time } from "@internationalized/date";
import { ChevronLeft } from "lucide-react";
import UpgradeToPro from "../common/UpgradeToPro";
import { qrApi } from "../../services/qr";
import { parseDate, today, getLocalTimeZone } from "@internationalized/date";

const ClockIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 4.83333V9H13.1667M9 16.5C4.85786 16.5 1.5 13.1421 1.5 9C1.5 4.85786 4.85786 1.5 9 1.5C13.1421 1.5 16.5 4.85786 16.5 9C16.5 13.1421 13.1421 16.5 9 16.5Z"
      stroke="#A1A1AA"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const HistoryCard = ({ qrDetails }) => {
  console.log("history Details:", qrDetails);
  const created_at = qrDetails?.created_at ? new Date(qrDetails.created_at) : null;
  const schedule_start = qrDetails?.schedule_start ? new Date(qrDetails.schedule_start) : null;
  const schedule_end = qrDetails?.schedule_end ? new Date(qrDetails.schedule_end) : null;

  const isActive = () => {
    if (!qrDetails?.is_scheduled || !qrDetails?.schedule_start || !qrDetails?.schedule_end) {
      return false;
    }
    const now = new Date();
    const start = new Date(qrDetails.schedule_start);
    const end = new Date(qrDetails.schedule_end);
    return now >= start && now <= end;
  };

  const ClockIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 3.83333V8H12.1667M8 15.5C3.85786 15.5 0.5 12.1421 0.5 8C0.5 3.85786 3.85786 0.5 8 0.5C12.1421 0.5 15.5 3.85786 15.5 8C15.5 12.1421 12.1421 15.5 8 15.5Z" stroke="black" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );

  // if (!qrDetails) {
  //   return (
  //     <Card shadow="none">
  //       <CardHeader className="flex flex-row items-center justify-between">
  //         <div className="flex flex-row items-center gap-2">
  //           <div className="w-8 h-8 bg-gray-300 rounded-xl flex items-center justify-center">
  //             <svg
  //               width="14"
  //               height="14"
  //               viewBox="0 0 14 14"
  //               fill="none"
  //               xmlns="http://www.w3.org/2000/svg"
  //             >
  //               <path
  //                 d="M11.666 12.3327H12.3327M9.66602 12.3327H8.33268V10.3327M10.3327 10.3327H12.3327V8.33268H11.666M8.33268 8.33268H9.66602M1.66602 10.3325C1.66602 9.71125 1.66602 9.40063 1.76751 9.1556C1.90283 8.82889 2.16223 8.5695 2.48893 8.43418C2.73396 8.33268 3.04459 8.33268 3.66584 8.33268C4.2871 8.33268 4.59807 8.33268 4.8431 8.43418C5.1698 8.5695 5.42913 8.82889 5.56445 9.1556C5.66595 9.40063 5.66595 9.71143 5.66595 10.3327C5.66595 10.9539 5.66595 11.2646 5.56445 11.5096C5.42913 11.8363 5.1698 12.0958 4.8431 12.2311C4.59807 12.3326 4.2871 12.3326 3.66584 12.3326C3.04459 12.3326 2.73396 12.3326 2.48893 12.2311C2.16223 12.0958 1.90283 11.8365 1.76751 11.5098C1.66602 11.2647 1.66602 10.9538 1.66602 10.3325ZM8.33268 3.66584C8.33268 3.04459 8.33268 2.73396 8.43418 2.48893C8.5695 2.16223 8.82889 1.90283 9.1556 1.76751C9.40063 1.66602 9.71125 1.66602 10.3325 1.66602C10.9538 1.66602 11.2647 1.66602 11.5098 1.76751C11.8365 1.90283 12.0958 2.16223 12.2311 2.48893C12.3326 2.73396 12.3326 3.04476 12.3326 3.66602C12.3326 4.28727 12.3326 4.5979 12.2311 4.84293C12.0958 5.16963 11.8365 5.42913 11.5098 5.56445C11.2647 5.66595 10.9538 5.66595 10.3325 5.66595C9.71126 5.66595 9.40063 5.66595 9.1556 5.56445C8.82889 5.42913 8.5695 5.1698 8.43418 4.8431C8.33268 4.59807 8.33268 4.2871 8.33268 3.66584ZM1.66602 3.66584C1.66602 3.04459 1.66602 2.73396 1.76751 2.48893C1.90283 2.16223 2.16223 1.90283 2.48893 1.76751C2.73396 1.66602 3.04459 1.66602 3.66584 1.66602C4.2871 1.66602 4.59807 1.66602 4.8431 1.76751C5.1698 1.90283 5.42913 2.16223 5.56445 2.48893C5.66595 2.73396 5.66595 3.04476 5.66595 3.66602C5.66595 4.28727 5.66595 4.5979 5.56445 4.84293C5.42913 5.16963 5.1698 5.42913 4.8431 5.56445C4.59807 5.66595 4.2871 5.66595 3.66584 5.66595C3.04459 5.66595 2.73396 5.66595 2.48893 5.56445C2.16223 5.42913 1.90283 5.1698 1.76751 4.8431C1.66602 4.59807 1.66602 4.2871 1.66602 3.66584Z"
  //                 stroke="white"
  //                 stroke-width="1.5"
  //                 stroke-linecap="round"
  //                 stroke-linejoin="round"
  //               />
  //             </svg>
  //           </div>
  //           <h4 className="p-0">No QR Details</h4>
  //         </div>
  //       </CardHeader>
  //       <CardBody>
  //         <p className="text-sm text-gray-500">No QR code details available</p>
  //       </CardBody>
  //     </Card>
  //   );
  // }

  return (
    <Card shadow="none" className="border border-[#E4E4E7]">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex flex-row items-center gap-2">
          <div className={`w-8 h-8 ${isActive() ? 'bg-green-500' : qrDetails.is_scheduled ? 'bg-orange-500' : 'bg-[#FFBB39]'} rounded-xl flex items-center justify-center`}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.666 12.3327H12.3327M9.66602 12.3327H8.33268V10.3327M10.3327 10.3327H12.3327V8.33268H11.666M8.33268 8.33268H9.66602M1.66602 10.3325C1.66602 9.71125 1.66602 9.40063 1.76751 9.1556C1.90283 8.82889 2.16223 8.5695 2.48893 8.43418C2.73396 8.33268 3.04459 8.33268 3.66584 8.33268C4.2871 8.33268 4.59807 8.33268 4.8431 8.43418C5.1698 8.5695 5.42913 8.82889 5.56445 9.1556C5.66595 9.40063 5.66595 9.71143 5.66595 10.3327C5.66595 10.9539 5.66595 11.2646 5.56445 11.5096C5.42913 11.8363 5.1698 12.0958 4.8431 12.2311C4.59807 12.3326 4.2871 12.3326 3.66584 12.3326C3.04459 12.3326 2.73396 12.3326 2.48893 12.2311C2.16223 12.0958 1.90283 11.8365 1.76751 11.5098C1.66602 11.2647 1.66602 10.9538 1.66602 10.3325ZM8.33268 3.66584C8.33268 3.04459 8.33268 2.73396 8.43418 2.48893C8.5695 2.16223 8.82889 1.90283 9.1556 1.76751C9.40063 1.66602 9.71125 1.66602 10.3325 1.66602C10.9538 1.66602 11.2647 1.66602 11.5098 1.76751C11.8365 1.90283 12.0958 2.16223 12.2311 2.48893C12.3326 2.73396 12.3326 3.04476 12.3326 3.66602C12.3326 4.28727 12.3326 4.5979 12.2311 4.84293C12.0958 5.16963 11.8365 5.42913 11.5098 5.56445C11.2647 5.66595 10.9538 5.66595 10.3325 5.66595C9.71126 5.66595 9.40063 5.66595 9.1556 5.56445C8.82889 5.42913 8.5695 5.1698 8.43418 4.8431C8.33268 4.59807 8.33268 4.2871 8.33268 3.66584ZM1.66602 3.66584C1.66602 3.04459 1.66602 2.73396 1.76751 2.48893C1.90283 2.16223 2.16223 1.90283 2.48893 1.76751C2.73396 1.66602 3.04459 1.66602 3.66584 1.66602C4.2871 1.66602 4.59807 1.66602 4.8431 1.76751C5.1698 1.90283 5.42913 2.16223 5.56445 2.48893C5.66595 2.73396 5.66595 3.04476 5.66595 3.66602C5.66595 4.28727 5.66595 4.5979 5.56445 4.84293C5.42913 5.16963 5.1698 5.42913 4.8431 5.56445C4.59807 5.66595 4.2871 5.66595 3.66584 5.66595C3.04459 5.66595 2.73396 5.66595 2.48893 5.56445C2.16223 5.42913 1.90283 5.1698 1.76751 4.8431C1.66602 4.59807 1.66602 4.2871 1.66602 3.66584Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div>
            <h4 className="p-0">QR Redirection</h4>
            <p className="text-xs text-gray-500">
              {isActive() ? 'Currently Active' : qrDetails.is_scheduled ? 'Scheduled' : 'Default Setting'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Scheduled on: {created_at?.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          })}</p>
        </div>
      </CardHeader>
      <CardBody>
        <div className="space-y-3">
          <Input
            startContent={
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.64317 10.3577L10.3572 5.64367M3.87571 7.41125L2.6972 8.58976C1.39546 9.89151 1.39508 12.0022 2.69682 13.304C3.99857 14.6057 6.10975 14.6053 7.4115 13.3036L8.58875 12.1252M7.41074 3.87541L8.58926 2.6969C9.891 1.39515 12.0013 1.39538 13.303 2.69713C14.6048 3.99888 14.6047 6.10945 13.303 7.41119L12.1251 8.58967"
                  stroke="#A1A1AA"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            }
            value={qrDetails.target_url || ""}
            placeholder="No active URL"
            isReadOnly={true}
            className="w-full"
            label="Current Active URL"
            labelPlacement="outside"
            classNames={{
              input: "focus:outline-none focus:ring-0",
              label: "z-0"
            }}
            description={`Currently redirecting to: ${qrDetails.active_url === qrDetails.target_url ? 'scheduled URL' : 'default URL'}`}
          />
          <div className="w-full flex justify-start items-center p-2 gap-4">
            <div className="font-semibold flex justify-center items-center gap-2">
              <ClockIcon />
              <span className="text-center text-[10px] sm:text-[14px]">
                {schedule_start?.toLocaleString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true
                })}
              </span>
            </div>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.5 5.00065L11.3333 0.833984M15.5 5.00065L11.3333 9.16732M15.5 5.00065H0.5" stroke="black" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <div className="font-semibold flex justify-center items-center gap-2">
              <ClockIcon />
              <span className="text-center text-[10px] sm:text-[14px]">
                {schedule_end?.toLocaleString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true
                })}
              </span>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

const QRCodeTab = () => {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeDescription, setUpgradeDescription] = useState("");
  const userSettings = useSelector((state) => state.auth.userSettings);
  const { client_id, username, plan, plan_end_date, subscription_status } = useSelector((state) => state.auth);
  const canUseQRCode = userSettings?.qr_code || false;
  const canSchedule = userSettings?.schedule || false;
  const isexpired=subscription_status==='expired';
  const [qrPng, setQrPng] = useState(null);
  const [qrDetails, setQrDetails] = useState(null);
  // Start / End schedule state
  const [startDate, setStartDate] = useState(today(getLocalTimeZone()));
  const [startTime, setStartTime] = useState(() => {
    const now = new Date();
    const nextHour = new Date(now.getTime() + 60 * 60 * 1000);
    return new Time(nextHour.getHours(), 0);
  });
  const [endDate, setEndDate] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [targetUrl, setTargetUrl] = useState("");

  const [qrHistory, setQrHistory] = useState([]);

  const [showTooltip, setShowTooltip] = useState(false);

  // Helper function to format date and time
  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return "";
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  // Helper function to check if schedule is currently active
  const isScheduleActive = () => {
    if (!qrDetails?.is_scheduled || !qrDetails?.schedule_start || !qrDetails?.schedule_end) {
      return false;
    }
    const now = new Date();
    const start = new Date(qrDetails.schedule_start);
    const end = new Date(qrDetails.schedule_end);
    return now >= start && now <= end;
  };

  // Fetch QR details for this client and populate fields
  const fetchQrDetails = async () => {
    try {
      if (!client_id) return;
      console.log("Fetching QR details for clientId:", client_id);
      const response = await qrApi.getQrDetails(client_id);
      console.log("QR details response:", response);
      if (!response || response.status !== 200 || response.success === false) {
        return;
      }
      const data = response.data;
      setQrDetails(data);
      // Prefill scheduling and target fields
      setQrHistory(data.schedule_history);
      setTargetUrl(data.target_url || "");
      if (data.is_scheduled && data.schedule_start) {
        const start = new Date(data.schedule_start);
        // Convert to CalendarDate for HeroUI DateInput
        const startCalendarDate = new CalendarDate(
          start.getFullYear(),
          start.getMonth() + 1,
          start.getDate()
        );
        setStartDate(startCalendarDate);
        // Convert to Time object for HeroUI TimeInput
        const startTime = new Time(start.getHours(), start.getMinutes());
        setStartTime(startTime);
      }
      if (data.is_scheduled && data.schedule_end) {
        const end = new Date(data.schedule_end);
        // Convert to CalendarDate for HeroUI DateInput
        const endCalendarDate = new CalendarDate(
          end.getFullYear(),
          end.getMonth() + 1,
          end.getDate()
        );
        setEndDate(endCalendarDate);
        // Convert to Time object for HeroUI TimeInput
        const endTime = new Time(end.getHours(), end.getMinutes());
        setEndTime(endTime);
      }
    } catch (error) {
      console.error("Error fetching QR details in UI:", error);
    }
  };

  useEffect(() => {
    const fetchQRCode = async () => {
      try {
        const response = await qrApi.getQRCode(username);
        if (!response || (response.status && response.status !== 200))
          throw new Error("Failed to fetch QR code");
        console.log("QR Code Response:", response);
        // Treat response.data as a Blob (axios with responseType: 'blob')
        if (response.data instanceof Blob) {
          const imgUrl = URL.createObjectURL(response.data);
          console.log("QR Code Blob URL:", imgUrl);
          setQrPng(imgUrl);
        } else {
          throw new Error("QR code response is not a Blob");
        }
      } catch (error) {
        console.error("Failed to fetch QR code:", error);
      }
    };

    fetchQRCode();
    // also fetch details (separate API)
    fetchQrDetails();
  }, [username, client_id]);

  const handleClick = (e) => {
    if (!canSchedule) {
      e.preventDefault();
      setShowUpgradeModal(true);
    }

  };

  const handleScheduleClick = () => {
    if (canSchedule&&!isexpired) {
      // If user has permission, proceed with the scheduling logic
      console.log("Proceeding to schedule...");
      // convert startDate (CalendarDate object) and startTime (Time object) to a single Date object
      let startDateTime;
      if (startDate && startDate.year) {
        // Handle CalendarDate object format
        startDateTime = new Date(startDate.year, startDate.month - 1, startDate.day);
        if (startTime && startTime.hour !== undefined) {
          // Handle Time object
          startDateTime.setHours(startTime.hour || 0, startTime.minute || 0, 0, 0);
        } else if (typeof startTime === 'string') {
          // Handle string format as fallback
          const [h, m] = startTime.split(":").map((s) => Number(s));
          startDateTime.setHours(h || 0, m || 0, 0, 0);
        }
      } else if (startDate) {
        // Handle string format as fallback
        const timeString = startTime && typeof startTime === 'string' ? startTime : '00:00';
        startDateTime = new Date(`${startDate}T${timeString}`);
      }

      let scheduleEnd = null;
      if (endDate) {
        if (endDate && endDate.year) {
          // Handle CalendarDate object format
          scheduleEnd = new Date(endDate.year, endDate.month - 1, endDate.day);
          if (endTime && endTime.hour !== undefined) {
            // Handle Time object
            scheduleEnd.setHours(endTime.hour || 0, endTime.minute || 0, 0, 0);
          } else if (typeof endTime === 'string') {
            // Handle string format as fallback
            const [h, m] = endTime.split(":").map((s) => Number(s));
            scheduleEnd.setHours(h || 0, m || 0, 0, 0);
          }
        } else {
          // Handle string format as fallback
          const timeString = endTime && typeof endTime === 'string' ? endTime : '00:00';
          scheduleEnd = new Date(`${endDate}T${timeString}`);
        }
      }
      const clientId = client_id;
      (async () => {
        try {
          const response = await qrApi.updateQRCode(
            clientId,
            targetUrl,
            true,
            startDateTime,
            scheduleEnd
          );
          console.log("Schedule update response:", response);
          if (response && response.success) {
            // refresh details to reflect the change
            await fetchQrDetails();
          }
        } catch (err) {
          console.error("Error scheduling QR redirect:", err);
        }
      })();
    } else if(!canSchedule) {
      // If permission is denied, show the upgrade modal
      setUpgradeDescription(
        "Scheduling QR code redirections is a Pro feature. Upgrade to unlock advanced controls."
      );
      setShowUpgradeModal(true);
    }
  };

  const handleClearClick = async () => {
    if (canSchedule&&!isexpired) {
      const response = await qrApi.clearQRSchedule(client_id);
      console.log("Clear schedule response:", response);
      if (response && response.success) {
        // refresh details to reflect the change
        fetchQrDetails();
      }
    }
  };

  const handleDownloadPNG = async () => {
    try {
      if (!qrPng) {
        console.error("QR code image not available");
        return;
      }

      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = qrPng;
      link.download = `${username || 'qr-code'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading QR code:", error);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);

      // Show tooltip
      setShowTooltip(true);

      // Hide after 2 sec
      setTimeout(() => {
        setShowTooltip(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <main className="flex justify-between flex-col md:flex-row items-center md:items-start w-full p-4 sm:p-6 gap-8 md:gap-10 mb-20 sm:mb-0">
      <div className="w-full border border-[#E4E4E7] md:max-w-none md:w-[360px] bg-white rounded-xl flex flex-col items-center justify-center p-2 self-start">
        <div className="flex flex-row items-center gap-2 py-2">
          <svg
            width="15"
            height="16"
            viewBox="0 0 15 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.334 14.6673H14.1673M10.834 14.6673H9.16732V12.1673M11.6673 12.1673H14.1673V9.66732H13.334M9.16732 9.66732H10.834M0.833984 12.1671C0.833984 11.3905 0.833984 11.0022 0.960852 10.696C1.13001 10.2876 1.45425 9.96334 1.86263 9.79418C2.16892 9.66732 2.5572 9.66732 3.33377 9.66732C4.11034 9.66732 4.49905 9.66732 4.80534 9.79418C5.21372 9.96334 5.53787 10.2876 5.70703 10.696C5.8339 11.0022 5.8339 11.3908 5.8339 12.1673C5.8339 12.9439 5.8339 13.3322 5.70703 13.6385C5.53787 14.0468 5.21372 14.3712 4.80534 14.5404C4.49905 14.6672 4.11034 14.6672 3.33377 14.6672C2.5572 14.6672 2.16891 14.6672 1.86263 14.5404C1.45425 14.3712 1.13001 14.0471 0.960852 13.6387C0.833984 13.3324 0.833984 12.9437 0.833984 12.1671ZM9.16732 3.83377C9.16732 3.0572 9.16732 2.66892 9.29418 2.36263C9.46334 1.95425 9.78758 1.63001 10.196 1.46085C10.5022 1.33398 10.8905 1.33398 11.6671 1.33398C12.4437 1.33398 12.8324 1.33398 13.1387 1.46085C13.5471 1.63001 13.8712 1.95425 14.0404 2.36263C14.1672 2.66891 14.1672 3.05742 14.1672 3.83398C14.1672 4.61055 14.1672 4.99884 14.0404 5.30512C13.8712 5.7135 13.5471 6.03787 13.1387 6.20703C12.8324 6.3339 12.4437 6.3339 11.6671 6.3339C10.8905 6.3339 10.5022 6.3339 10.196 6.20703C9.78758 6.03787 9.46334 5.71372 9.29418 5.30534C9.16732 4.99905 9.16732 4.61034 9.16732 3.83377ZM0.833984 3.83377C0.833984 3.0572 0.833984 2.66892 0.960852 2.36263C1.13001 1.95425 1.45425 1.63001 1.86263 1.46085C2.16892 1.33398 2.5572 1.33398 3.33377 1.33398C4.11034 1.33398 4.49905 1.33398 4.80534 1.46085C5.21372 1.63001 5.53787 1.95425 5.70703 2.36263C5.8339 2.66891 5.8339 3.05742 5.8339 3.83398C5.8339 4.61055 5.8339 4.99884 5.70703 5.30512C5.53787 5.7135 5.21372 6.03787 4.80534 6.20703C4.49905 6.3339 4.11034 6.3339 3.33377 6.3339C2.5572 6.3339 2.16891 6.3339 1.86263 6.20703C1.45425 6.03787 1.13001 5.71372 0.960852 5.30534C0.833984 4.99905 0.833984 4.61034 0.833984 3.83377Z"
              stroke="#FFC840"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <h5 className="p-0">My QR Code</h5>
        </div>

        {/* QR Details Info */}
        <p className="text-sm text-justify text-[#71717A] p-3">
          Here is your unique QR code, after scanning this people will come to
          your Social Address
        </p>
        <div className="w-full h-full flex justify-center items-center">
          <img
            src={qrPng}
            alt=""
            srcset=""
            className="w-full aspect-square object-contain"
          />
        </div>
        <div className="w-full flex flex-col items-center justify-center mt-4 p-2">
          <div className="flex flex-row justify-between items-center w-full rounded-lg mb-4">
            <div>
              <h5>Download PNG</h5>
              <p className="text-sm text-[#71717A]">High Quality PNG image</p>
            </div>
            <div className="flex flex-row items-center gap-5">
              <p className="text-[#71717A]">.png</p>
              <button onClick={handleDownloadPNG}>
                <svg
                  width="12"
                  height="18"
                  viewBox="0 0 12 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 16.5H11M6 1.5V13.1667M6 13.1667L10.1667 9M6 13.1667L1.83333 9"
                    stroke="black"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          {/* <div className="flex flex-row justify-between items-center w-full rounded-lg mb-4">
            <div>
              <h5>Download SVG</h5>
              <p className="text-sm text-[#71717A]">Scalable Vector</p>
            </div>
            <div className="flex flex-row items-center gap-5">
              <p className="text-[#71717A]">.png</p>
              <button>
                <svg
                  width="12"
                  height="18"
                  viewBox="0 0 12 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 16.5H11M6 1.5V13.1667M6 13.1667L10.1667 9M6 13.1667L1.83333 9"
                    stroke="black"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div> */}
        </div>
      </div>
      <div
        className="w-full flex flex-col justify-start md:w-3/4 md:max-w-none"
        style={{ margin: 0 }}
      >
        <Card
          className="w-full p-4 border border-[#E4E4E7]"
          shadow="none"
          key={"schedule-redirection"}
        >
          <CardHeader className="flex flex-row items-center gap-2">
            <svg
              width="16"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.33398 6.66602H14.6673M1.33398 6.66602V13.9995C1.33398 14.9329 1.33398 15.3994 1.51564 15.7559C1.67543 16.0695 1.93021 16.3247 2.24382 16.4845C2.59999 16.666 3.06648 16.666 3.99808 16.666H12.0036C12.9352 16.666 13.401 16.666 13.7572 16.4845C14.0708 16.3247 14.3261 16.0695 14.4858 15.7559C14.6673 15.3997 14.6673 14.9339 14.6673 14.0023V6.66602M1.33398 6.66602V5.99951C1.33398 5.06609 1.33398 4.59903 1.51564 4.24251C1.67543 3.92891 1.93021 3.67413 2.24382 3.51434C2.60033 3.33268 3.06739 3.33268 4.00081 3.33268H4.66732M14.6673 6.66602V5.99677C14.6673 5.06518 14.6673 4.59868 14.4858 4.24251C14.3261 3.92891 14.0708 3.67413 13.7572 3.51434C13.4007 3.33268 12.9342 3.33268 12.0008 3.33268H11.334M4.66732 3.33268H11.334M4.66732 3.33268V1.66602M11.334 3.33268V1.66602M10.084 11.666H8.00065M8.00065 11.666H5.91732M8.00065 11.666V9.58268M8.00065 11.666V13.7493"
                stroke="#006FEE"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <h3 className="p-0">Schedule Redirection</h3>
          </CardHeader>
          <CardBody className="flex flex-col gap-4">
            <div>
              <p className="text-sm text-[#71717A] mb-3">
                This is where your QR code leads when no scheduled redirect is active
              </p>
            </div>
            <div className="flex flex-row items-center justify-between gap-2 my-4">
              <Input
                type="text"
                startContent={
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.64317 10.3577L10.3572 5.64367M3.87571 7.41125L2.6972 8.58976C1.39546 9.89151 1.39508 12.0022 2.69682 13.304C3.99857 14.6057 6.10975 14.6053 7.4115 13.3036L8.58875 12.1252M7.41074 3.87541L8.58926 2.6969C9.891 1.39515 12.0013 1.39538 13.303 2.69713C14.6048 3.99888 14.6047 6.10945 13.303 7.41119L12.1251 8.58967"
                      stroke="#A1A1AA"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                }
                value={targetUrl}
                onChange={(e) => (canSchedule||!isexpired) && setTargetUrl(e.target.value)}
                placeholder="https://socialaddress.in/username"
                className="w-full"
                variant="bordered"
                classNames={{
                  input: "focus:outline-none focus:ring-0"
                }}
                onClick={handleClick}
                readOnly={!canSchedule||isexpired}
              />
              <div className="relative inline-block">
                <Button
                  className="w-auto sm:w-full sm:max-w-32 flex flex-shrink flex-row items-center justify-center gap-2 bg-[#F4F4F5] p-2 border border-[#D4D4D8] rounded-lg hover:bg-[#E4E4E7] transition-colors duration-200"
                  // disabled={!canSchedule}
                  onPress={handleCopy}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.5 6.5V4.16683C6.5 3.23341 6.5 2.76635 6.68166 2.40983C6.84144 2.09623 7.09623 1.84144 7.40983 1.68166C7.76635 1.5 8.23341 1.5 9.16683 1.5H13.8335C14.7669 1.5 15.2334 1.5 15.5899 1.68166C15.9035 1.84144 16.1587 2.09623 16.3185 2.40983C16.5002 2.76635 16.5002 3.23306 16.5002 4.16648V8.83317C16.5002 9.76659 16.5002 10.2333 16.3185 10.5898C16.1587 10.9034 15.9033 11.1587 15.5897 11.3185C15.2335 11.5 14.7675 11.5 13.8359 11.5H11.5M6.5 6.5H4.16683C3.23341 6.5 2.76635 6.5 2.40983 6.68166C2.09623 6.84144 1.84144 7.09623 1.68166 7.40983C1.5 7.76635 1.5 8.23341 1.5 9.16683V13.8335C1.5 14.7669 1.5 15.2334 1.68166 15.5899C1.84144 15.9035 2.09623 16.1587 2.40983 16.3185C2.766 16.5 3.23249 16.5 4.16409 16.5H8.83629C9.76789 16.5 10.2337 16.5 10.5899 16.3185C10.9035 16.1587 11.1587 15.9033 11.3185 15.5897C11.5 15.2335 11.5 14.7675 11.5 13.8359V11.5M6.5 6.5H8.8335C9.76692 6.5 10.2334 6.5 10.5899 6.68166C10.9035 6.84144 11.1587 7.09623 11.3185 7.40983C11.5 7.766 11.5 8.2325 11.5 9.16412L11.5 11.5"
                      stroke="black"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <p className="hidden sm:block text-xs">Copy Link</p>
                </Button>
                {showTooltip && (
                  <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap px-2 py-1 text-xs rounded-md bg-black text-white">
                    Copied!
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-black"></div>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-2">
              <div className="flex flex-col justify-center items-start w-full md:w-1/2 gap-5">
                <h4>Start Date</h4>
                <DatePicker
                  value={startDate}
                  onChange={(date) => {
                    if (canSchedule&&!isexpired) {
                      setStartDate(date);
                    } else {
                      setShowUpgradeModal(true);
                    }
                  }}
                  endContent={
                    <svg
                      width="16"
                      height="18"
                      viewBox="0 0 16 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4.66732 3.33268H4.00081C3.06739 3.33268 2.60033 3.33268 2.24382 3.51434C1.93021 3.67413 1.67543 3.92891 1.51564 4.24251C1.33398 4.59903 1.33398 5.06609 1.33398 5.99951V6.66602M4.66732 3.33268H11.334M4.66732 3.33268V1.66602M11.334 3.33268H12.0008C12.9342 3.33268 13.4003 3.33268 13.7568 3.51434C14.0704 3.67413 14.3261 3.92891 14.4858 4.24251C14.6673 4.59868 14.6673 5.06518 14.6673 5.99677V6.66602M11.334 3.33268V1.66602M1.33398 6.66602V13.9995C1.33398 14.9329 1.33398 15.3994 1.51564 15.7559C1.67543 16.0695 1.93021 16.3247 2.24382 16.4845C2.59999 16.666 3.06648 16.666 3.99808 16.666H12.0032C12.9348 16.666 13.4006 16.666 13.7568 16.4845C14.0704 16.3247 14.3261 16.0695 14.4858 15.7559C14.6673 15.3997 14.6673 14.9339 14.6673 14.0023V6.66602M1.33398 6.66602H14.6673M11.334 13.3327H11.3357L11.3356 13.3343L11.334 13.3343V13.3327ZM8.00065 13.3327H8.00232L8.00228 13.3343L8.00065 13.3343V13.3327ZM4.66732 13.3327H4.66898L4.66895 13.3343L4.66732 13.3343V13.3327ZM11.3356 9.99935V10.001L11.334 10.001V9.99935H11.3356ZM8.00065 9.99935H8.00232L8.00228 10.001L8.00065 10.001V9.99935ZM4.66732 9.99935H4.66898L4.66895 10.001L4.66732 10.001V9.99935Z"
                        stroke="#A1A1AA"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  }
                  isDisabled={!canSchedule||isexpired || qrDetails?.is_scheduled}
                  minValue={today(getLocalTimeZone())}
                />
                <h4>Start Time</h4>
                <TimeInput
                  isDisabled={!canSchedule||isexpired || qrDetails?.is_scheduled}
                  className="w-full"
                  step={60}
                  value={startTime}
                  minValue={(() => {
                    const now = new Date();
                    return new Time(now.getHours(), now.getMinutes(), 0);
                  })()}
                  onChange={(time) => {
                    if (canSchedule||!isexpired) {
                      setStartTime(time);
                    } else {
                      setShowUpgradeModal(true);
                    }
                  }}
                  startContent={<ClockIcon />}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-full md:w-1/2 gap-5">
                <h4>End Date</h4>
                <DatePicker
                  value={endDate}
                  onChange={(date) => {
                    if (canSchedule||!isexpired) {
                      setEndDate(date);
                    } else {
                      setShowUpgradeModal(true);
                    }
                  }}
                  minValue={startDate ? startDate.add({ days: 1 }) : undefined}
                  maxValue={startDate ? startDate.add({ days: 7 }) : undefined}
                  isDateUnavailable={(date) => {
                    if (!startDate) return false;
                    const daysDiff = Math.abs(date.compare(startDate));
                    return daysDiff > 7;
                  }}
                  endContent={
                    <svg
                      width="16"
                      height="18"
                      viewBox="0 0 16 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4.66732 3.33268H4.00081C3.06739 3.33268 2.60033 3.33268 2.24382 3.51434C1.93021 3.67413 1.67543 3.92891 1.51564 4.24251C1.33398 4.59903 1.33398 5.06609 1.33398 5.99951V6.66602M4.66732 3.33268H11.334M4.66732 3.33268V1.66602M11.334 3.33268H12.0008C12.9342 3.33268 13.4003 3.33268 13.7568 3.51434C14.0704 3.67413 14.3261 3.92891 14.4858 4.24251C14.6673 4.59868 14.6673 5.06518 14.6673 5.99677V6.66602M11.334 3.33268V1.66602M1.33398 6.66602V13.9995C1.33398 14.9329 1.33398 15.3994 1.51564 15.7559C1.67543 16.0695 1.93021 16.3247 2.24382 16.4845C2.59999 16.666 3.06648 16.666 3.99808 16.666H12.0032C12.9348 16.666 13.4006 16.666 13.7568 16.4845C14.0704 16.3247 14.3261 16.0695 14.4858 15.7559C14.6673 15.3997 14.6673 14.9339 14.6673 14.0023V6.66602M1.33398 6.66602H14.6673M11.334 13.3327H11.3357L11.3356 13.3343L11.334 13.3343V13.3327ZM8.00065 13.3327H8.00232L8.00228 13.3343L8.00065 13.3343V13.3327ZM4.66732 13.3327H4.66898L4.66895 13.3343L4.66732 13.3343V13.3327ZM11.3356 9.99935V10.001L11.334 10.001V9.99935H11.3356ZM8.00065 9.99935H8.00232L8.00228 10.001L8.00065 10.001V9.99935ZM4.66732 9.99935H4.66898L4.66895 10.001L4.66732 10.001V9.99935Z"
                        stroke="#A1A1AA"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  }
                  isDisabled={!canSchedule||isexpired || qrDetails?.is_scheduled}
                />
                <h4>End Time</h4>
                <TimeInput
                  isDisabled={!canSchedule||isexpired || qrDetails?.is_scheduled}
                  className="w-full"
                  step={60}
                  value={endTime}
                  onChange={(time) => {
                    if (canSchedule||!isexpired) {
                      setEndTime(time);
                    } else {
                      setShowUpgradeModal(time);
                    }
                  }}
                  startContent={<ClockIcon />}
                  minValue={startTime}
                />
              </div>
            </div>
            <div className="flex flex-row gap-3 mt-2">
              <Button
                className="flex-1 bg-[#F4F4F5] border border-[#E4E4E7] text-black text-center p-2 rounded-lg transition-colors duration-200"
                onPress={handleClearClick}
                isDisabled={!canSchedule || !qrDetails?.is_scheduled}
              >
                Clear
              </Button>
              <Button
                className={`flex-1 text-white text-center p-2 rounded-lg transition-colors duration-200 ${qrDetails?.is_scheduled ? 'bg-[#17C964]' : 'bg-[#605BFF]'
                  }`}
                onPress={handleScheduleClick}
                isDisabled={!canSchedule || qrDetails?.is_scheduled}
              >
                {qrDetails?.is_scheduled ? 'Scheduled' : 'Schedule'}
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card
          key={"schedule-history"}
          shadow="none"
          className="w-full p-4 mt-4 border border-[#E4E4E7]"
        >
          <CardHeader className="flex flex-row items-center gap-2">
            <svg
              width="16"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.33398 6.66602H14.6673M1.33398 6.66602V13.9995C1.33398 14.9329 1.33398 15.3994 1.51564 15.7559C1.67543 16.0695 1.93021 16.3247 2.24382 16.4845C2.59999 16.666 3.06648 16.666 3.99808 16.666H12.0036C12.9352 16.666 13.401 16.666 13.7572 16.4845C14.0708 16.3247 14.3261 16.0695 14.4858 15.7559C14.6673 15.3997 14.6673 14.9339 14.6673 14.0023V6.66602M1.33398 6.66602V5.99951C1.33398 5.06609 1.33398 4.59903 1.51564 4.24251C1.67543 3.92891 1.93021 3.67413 2.24382 3.51434C2.60033 3.33268 3.06739 3.33268 4.00081 3.33268H4.66732M14.6673 6.66602V5.99677C14.6673 5.06518 14.6673 4.59868 14.4858 4.24251C14.3261 3.92891 14.0708 3.67413 13.7572 3.51434C13.4007 3.33268 12.9342 3.33268 12.0008 3.33268H11.334M4.66732 3.33268H11.334M4.66732 3.33268V1.66602M11.334 3.33268V1.66602M10.084 11.666H8.00065M8.00065 11.666H5.91732M8.00065 11.666V9.58268M8.00065 11.666V13.7493"
                stroke="#006FEE"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <h3 className="p-0">Schedule History</h3>
          </CardHeader>
          <CardBody>
            {canSchedule&&!isexpired && qrHistory && qrHistory.length > 0 ? (
              qrHistory.map((history, index) => (
                <div className="py-2">
                  <HistoryCard key={index} qrDetails={history} />
                </div>
              ))
            ) : (
              <div className="w-full p-4 flex flex-col items-start">
                <h4 className="p-0">No Schedule History</h4>
                <p className="text-sm text-gray-500 mt-2">You don't have any past scheduled redirects yet.</p>
              </div>
            )}
          </CardBody>
        </Card>
        <UpgradeToPro
          show={showUpgradeModal}
          onClose={() => setShowUpgradeModal(false)}
          description={upgradeDescription}
        />
      </div>
    </main>
  );
};

export default QRCodeTab;
