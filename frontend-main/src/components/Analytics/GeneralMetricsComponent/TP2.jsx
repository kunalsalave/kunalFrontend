import { useState, useEffect } from "react";
import Sidebar from "../../pix-editor-utils/Sidebar";
import { IconLink, IconVideo, IconPhoto, IconLayoutGrid, IconDeviceMobile } from "@tabler/icons-react";
import { saveAs } from "file-saver"; // npm install file-saver
import { useNavigate, useLocation  } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import analyticsAPI from "../../../services/Analytic";
import { componentAPI } from "../../../services/component";
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell, Pagination, Button } from "@heroui/react";
import { Select, SelectSection, SelectItem } from "@heroui/react";
import Header from "../../pix-editor-utils/Header";
import { capitalize } from "lodash";
import { DatePicker, Popover, PopoverTrigger, PopoverContent, } from "@heroui/react";
import { today, parseDate, getLocalTimeZone, CalendarDate } from "@internationalized/date";
import LocationDropdown from "../LocationDropdown"
import locations from "../locationData.json"
import { useSelector } from "react-redux";

const dropdownOptions = [
  { label: 'Last 7 days', value: '7daysAgo' },
  { label: 'Last 30 days', value: '30daysAgo' },
  { label: 'Last 90 days', value: '90daysAgo' },
  { label: 'All Time', value: '900daysAgo' },
  { label: 'Custom Range', value: 'customRange' },
];

const deviceOptions = [
  { value: "all", label: "All Device" },
  { value: "mobile", label: "Mobile" },
  { value: "desktop", label: "Desktop" },
  { value: "tablet", label: "Tablet" },
];

const contentOptions = [
  { value: "all", label: "All" },
  { value: "link", label: "Link" },
  { value: "audio", label: "Audio" },
];

const rankOptions = [
  { value: "clicks", label: "Clicks" },
  { value: "ctr", label: "CTR" },
];

// Helper to get icon for type
function getTypeIcon(type) {
  const iconProps = { size: 16, stroke: 1.5 };
  switch (type?.toLowerCase()) {
    case "link":
      return {
        color: "#5BA8FF",
        icon: (
          <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.39317 9.35577L10.1072 4.64172M3.62571 6.4093L2.4472 7.58781C1.14546 8.88956 1.14508 11.0003 2.44682 12.302C3.74857 13.6038 5.85975 13.6034 7.1615 12.3016L8.33875 11.1232M7.16074 2.87346L8.33926 1.69494C9.641 0.393197 11.7513 0.393429 13.053 1.69518C14.3548 2.99692 14.3547 5.10749 13.053 6.40924L11.8751 7.58771" stroke="#006FEE" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        )
      };
    case "video":
      return {
        color: "#17C964",
        icon: (
          <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.41602 10.0013C2.41602 6.07293 2.41602 4.10875 3.6364 2.88836C4.85679 1.66797 6.82098 1.66797 10.7493 1.66797C14.6777 1.66797 16.6419 1.66797 17.8623 2.88836C19.0827 4.10875 19.0827 6.07293 19.0827 10.0013C19.0827 13.9297 19.0827 15.8939 17.8623 17.1142C16.6419 18.3346 14.6777 18.3346 10.7493 18.3346C6.82098 18.3346 4.85679 18.3346 3.6364 17.1142C2.41602 15.8939 2.41602 13.9297 2.41602 10.0013Z" stroke="#17C964" stroke-width="1.5" />
            <path d="M18.6673 6.66797H2.83398" stroke="#17C964" stroke-width="1.5" stroke-linecap="round" />
            <path d="M9.50065 2.08203L6.58398 6.66536" stroke="#17C964" stroke-width="1.5" stroke-linecap="round" />
            <path d="M14.9167 2.08203L12 6.66536" stroke="#17C964" stroke-width="1.5" stroke-linecap="round" />
            <path d="M13.2507 12.082C13.2507 11.5542 12.699 11.1983 11.5956 10.4864C10.4772 9.76474 9.91799 9.40393 9.50099 9.66885C9.08398 9.93378 9.08398 10.6499 9.08398 12.082C9.08398 13.5142 9.08398 14.2303 9.50099 14.4952C9.91799 14.7601 10.4772 14.3993 11.5956 13.6777C12.699 12.9658 13.2507 12.6098 13.2507 12.082Z" stroke="#17C964" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        )
      };
    case "image":
      return {
        color: "#F5A524",
        icon: (
          <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.25004 14.0001C1.25 13.9462 1.25 13.8908 1.25 13.8335V4.16683C1.25 3.23341 1.25 2.76635 1.43166 2.40983C1.59144 2.09623 1.84623 1.84144 2.15983 1.68166C2.51635 1.5 2.98341 1.5 3.91683 1.5H13.5835C14.5169 1.5 14.9834 1.5 15.3399 1.68166C15.6535 1.84144 15.9087 2.09623 16.0685 2.40983C16.25 2.766 16.25 3.23249 16.25 4.16409V13.8359C16.25 14.2401 16.25 14.5566 16.2352 14.8145M1.25004 14.0001C1.25068 14.8237 1.26114 15.2548 1.43166 15.5895C1.59144 15.9031 1.84623 16.1587 2.15983 16.3185C2.516 16.5 2.98249 16.5 3.91409 16.5H13.5863C14.5179 16.5 14.9837 16.5 15.3399 16.3185C15.6535 16.1587 15.9087 15.9031 16.0685 15.5895C16.1713 15.3879 16.2158 15.1511 16.2352 14.8145M1.25004 14.0001L5.22331 9.36458L5.22449 9.3633C5.57689 8.95216 5.75338 8.74625 5.96273 8.67204C6.14662 8.60684 6.34739 8.60836 6.53035 8.67611C6.73886 8.7533 6.91255 8.96156 7.25993 9.37842L9.4859 12.0496C9.80746 12.4355 9.96917 12.6295 10.1655 12.7074C10.3387 12.7761 10.5297 12.7838 10.7084 12.7311C10.9118 12.6711 11.0909 12.492 11.449 12.134L11.8632 11.7197C12.2278 11.3551 12.4101 11.173 12.6164 11.1134C12.7976 11.0611 12.9914 11.0724 13.1657 11.1444C13.3642 11.2263 13.5252 11.427 13.8472 11.8296L16.2352 14.8145M16.2352 14.8145L16.25 14.833M11.25 6.5C10.7898 6.5 10.4167 6.1269 10.4167 5.66667C10.4167 5.20643 10.7898 4.83333 11.25 4.83333C11.7102 4.83333 12.0833 5.20643 12.0833 5.66667C12.0833 6.1269 11.7102 6.5 11.25 6.5Z" stroke="#F5A524" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        )
      };
    case "feed":
      return {
        color: "#7828C8",
        icon: (
          <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.25 8.33464C1.25 5.19214 1.25 3.62047 2.22667 2.64464C3.20333 1.6688 4.77417 1.66797 7.91667 1.66797H9.58333C12.7258 1.66797 14.2975 1.66797 15.2733 2.64464C16.2492 3.6213 16.25 5.19214 16.25 8.33464V11.668C16.25 14.8105 16.25 16.3821 15.2733 17.358C14.2967 18.3338 12.7258 18.3346 9.58333 18.3346H7.91667C4.77417 18.3346 3.2025 18.3346 2.22667 17.358C1.25083 16.3813 1.25 14.8105 1.25 11.668V8.33464Z" stroke="#7828C8" stroke-width="1.5" />
            <path d="M3.75 10C3.75 8.82167 3.75 8.2325 4.11667 7.86667C4.48167 7.5 5.07083 7.5 6.25 7.5H11.25C12.4283 7.5 13.0175 7.5 13.3833 7.86667C13.75 8.2325 13.75 8.82167 13.75 10V13.3333C13.75 14.5117 13.75 15.1008 13.3833 15.4667C13.0175 15.8333 12.4283 15.8333 11.25 15.8333H6.25C5.07167 15.8333 4.4825 15.8333 4.11667 15.4667C3.75 15.1017 3.75 14.5125 3.75 13.3333V10Z" stroke="#7828C8" stroke-width="1.5" />
            <path d="M4.58398 5H8.75065" stroke="#7828C8" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        )
      };
    // default:
    //   return {
    //     color: "#F5A524",
    //     icon: (

    //     )
    //   };
  }
}

const normalizeDate = (dateObjOrString) => {
  if (!dateObjOrString) return null;

  // If it’s already a CalendarDate object, return as is
  if (dateObjOrString.year && dateObjOrString.month && dateObjOrString.day) {
    return new CalendarDate(dateObjOrString.year, dateObjOrString.month, dateObjOrString.day);
  }

  // Otherwise, parse if it’s a string like "2025-10-01"
  if (typeof dateObjOrString === "string") {
    return parseDate(dateObjOrString);
  }

  return null;
};

export default function TopPerformingContent({ type = "all", username }) {

  const { userSettings, created_at } = useSelector((state) => state.auth);
  const location = useLocation();
  const { dateRange, customStartDate, customEndDate } = location.state || {};

  console.log("some date im getting", customStartDate, customEndDate)

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [time, setTimeFilter] = useState(dateRange || '7daysAgo');
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState("Analytics");

  const [topContent, setTopContent] = useState([]);
  // const [loading, setLoading] = useState(true);
  const [detailedComponentData, setDetailedComponentData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const [fetchingTopContent, setFetchingTopContent] = useState(true);
  const [fetchingDetails, setFetchingDetails] = useState(false);
  
  
  const [deviceDropdownOpen, setDeviceDropdownOpen] = useState(false);
  const [deviceType, setDeviceType] = useState('all');
  
  const [rankDropdownOpen, setRankDropdownOpen] = useState(false);
  const [rankedByType, setRankedByType] = useState("clicks");

  const [contentDropdownOpen, setContentDropdownOpen] = useState(false);
  const [contentType, setContentType] = useState('all');

  // const [startDate, setStartDate] = useState(today(getLocalTimeZone()));
  const [startDate, setStartDate] = useState(normalizeDate(customStartDate) || null);
  const [endDate, setEndDate] = useState(normalizeDate(customEndDate) || null);

  const [isMobile, setIsMobile] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState([]);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    if (endDate) {   // ensures it runs only when endDate is set/changed
      setTimeFilter('customRange')
    }
  }, [endDate]);  // only depend on endDate


  const handleSelect = (value) => {
    setTimeFilter(value);
    setDropdownOpen(false);
    setStartDate(null);
    setEndDate(null)
    // fetchTopPix(value);
  };


  // Filter the data based on selected filters (case-insensitive)
  const filteredData = detailedComponentData.filter(item => {
    const typeKey = item.component_type?.toLowerCase() || '';
    const matchesContentType = contentType === "all" || contentType === typeKey;
    const matchesDevice = deviceType === "all" || (item.device && item.device.toLowerCase() === deviceType.toLowerCase());
    return matchesContentType && matchesDevice;
  });


  // Sort the filtered data based on rankedByType (case-insensitive)
  const sortedData = [...filteredData].sort((a, b) => {
    switch (rankedByType.toLowerCase()) {
      case "clicks":
        return (b.clicks || 0) - (a.clicks || 0);
      case "ctr":
        return (b.ctr || 0) - (a.ctr || 0);
      case "shares":
        return (b.shares || 0) - (a.shares || 0);
      default:
        return (b.clicks || 0) - (a.clicks || 0);
    }
  });

  const totalPages = Math.ceil(sortedData.length / rowsPerPage) || 1;


  // const { username } = useSelector((s) => s.auth);

  useEffect(() => {
    const getTopContent = async () => {
      setFetchingTopContent(true);
      // if(!endDate) return;
      try {
        console.log("checkkk")
        const newDevice = deviceType === "all" ? null : deviceType;
        const newLocation = selectedLocation?.map(loc => loc.city).join(",") || null;
        const res = await analyticsAPI.getComponentinDetail(username, time, contentType, newDevice, rankedByType, startDate, endDate, newLocation);
        console.log("topdataseemore", res);

        if (res.success) {
          setTopContent(res.data.data || []); // ensure safe access
        } else {
          console.error("Failed:", res.message);
        }
      } catch (error) {
        console.error("Error in fetching top content data", error);
      } finally {
        setFetchingTopContent(false);
      }
    };

    if (username) { // don't call with missing username
      getTopContent();
    }
  }, [username, time, contentType, deviceType, rankedByType, endDate, selectedLocation]);


  useEffect(() => {
    if (!topContent || topContent.length === 0) {
      setDetailedComponentData([]);
      setFetchingDetails(false);
      return;
    }

    const fetchDetails = async () => {
      setFetchingDetails(true);
      try {
        // Filter items where componentId is a number
        const validItems = topContent.filter(item => {
          const id = parseInt(item.componentId);
          return !isNaN(id) && Number.isInteger(id);
        });

        const results = await Promise.all(
          validItems.map(async (item) => {
            try {
              const numericId = Number(item.componentId);

              const res = await componentAPI.getComponentById(numericId);
              console.log("Component data for ID:", numericId, res, typeof numericId);
              if (res.success) {
                // Merge the data and ensure all required fields exist
                const mergedData = {
                  ...item,
                  ...res.data,
                  componentId: numericId,
                  clicks: item.clicks || 0,
                  pageViews: item.pageViews || 0,
                  ctr: item.ctr || 0,
                  component_type: res.data.component_type?.toLowerCase() || 'unknown'
                };
                console.log("Merged data:", mergedData);
                return mergedData;
              } else {
                console.warn("Failed to fetch component data for ID:", item.componentId);
                return null;
              }
            } catch (err) {
              console.error("Error fetching component data:", err);
              return null;
            }
          })
        );

        // Filter out null results and update state
        const validResults = results.filter(result => result !== null);
        console.log("Final processed results:", validResults);
        setDetailedComponentData(validResults);
      } catch (err) {
        console.error("Error in fetchDetails:", err);
      } finally {
        setFetchingDetails(false);
      }
    };

    fetchDetails();
  }, [topContent])

  console.log("detailedcompdata", detailedComponentData)



  const handleExport = () => {
    if (!detailedComponentData.length) return;
    const header = `Content,Type,Created On,Device,Total Clicks,Page Views,CTR in %\n`;
    const rows = detailedComponentData.map(d =>
      `"${d?.props?.title || d.title || d.name || 'Untitled'}","${d.component_type || 'Unknown'}","${d.schedule_start || 'N/A'}","${d.device || 'N/A'}","${(d.clicks || 0).toLocaleString()}","${(d.pageViews || 0).toLocaleString()}","${(d.ctr || 0).toLocaleString()}"`
    ).join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `top_performing_pix_${rankedByType}_${time}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Table columns array
  const columns = [
    { key: "ranking", label: "RANKING" },
    { key: "content", label: "CONTENT" },
    { key: "type", label: "TYPE" },
    // { key: "createdOn", label: "CREATED ON" },
    // { key: "device", label: "DEVICE" },
    { key: "totalClicks", label: "TOTAL CLICKS" },
    { key: "pageViews", label: "PAGE VIEWS" },
    { key: "ctr", label: "CTR IN %" },
  ];

  return (
    <main className="flex h-screen bg-[#F9FAFB] overflow-hidden">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />
      <div className="flex-1 flex flex-col overflow-hidden mb-20 sm:mb-0">
        <div className="top-0 left-0 right-0 flex items-center justify-between gap-2 bg-white border-b border-[#E4E4E7] p-4 w-full">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/Analytics', { state: { tab: 'general' } })}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 px-1 py-2"
            >
              <svg width="18" height="11" viewBox="0 0 18 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5 5.50065L5.66667 9.66732M1.5 5.50065L5.66667 1.33398M1.5 5.50065H16.5" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-[#F5A524] h-8 w-8 rounded-lg items-center justify-center hidden sm:flex">
                <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 0.875C3.89453 0.875 1.375 3.27305 1.375 6.22656C1.375 9.625 5.125 15.0105 6.50195 16.8707C6.55911 16.9492 6.63402 17.0131 6.72058 17.0572C6.80713 17.1012 6.90288 17.1242 7 17.1242C7.09712 17.1242 7.19287 17.1012 7.27942 17.0572C7.36598 17.0131 7.44089 16.9492 7.49805 16.8707C8.875 15.0113 12.625 9.62773 12.625 6.22656C12.625 3.27305 10.1055 0.875 7 0.875Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M7 8.375C8.03553 8.375 8.875 7.53553 8.875 6.5C8.875 5.46447 8.03553 4.625 7 4.625C5.96447 4.625 5.125 5.46447 5.125 6.5C5.125 7.53553 5.96447 8.375 7 8.375Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-bold">Top Performing Content</span>
            </div>
          </div>

          <div className="flex justify-center items-center flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="relative">
                <button
                  className="px-2 sm:px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2 min-w-[100px] sm:min-w-[140px]"
                  onClick={() => setDropdownOpen((v) => !v)}
                >
                  {dropdownOptions.find((o) => o.value === time)?.label}
                  <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                    <path
                      d="M4 6l4 4 4-4"
                      stroke="#333"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    {dropdownOptions.map((option) =>
                      option.value !== "customRange" ? (
                        <button
                          key={option.value}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                            time === option.value ? "bg-gray-100 font-semibold" : ""
                          }`}
                          onClick={() => handleSelect(option.value)}
                        >
                          {option.label}
                        </button>
                      ) : (
                      <Popover 
                        placement={!isMobile ? "left-end" : "bottom"} 
                        classNames={{
                          content: [
                            "bg-white",
                            "",
                            "dark:from-default-100 dark:to-default-50",
                          ],
                        }}  
                      >
                        <PopoverTrigger>
                          <button
                            key={option.value}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                              time === option.value ? "bg-gray-100 font-semibold" : ""
                            }`}
                          >
                            {option.label}
                          </button>
                        </PopoverTrigger>
                        <PopoverContent>
                          <div className="p-4 space-y-4">
                            <DatePicker 
                              label="From" 
                              value={startDate} 
                              onChange={setStartDate} 
                              minValue={created_at ? parseDate(created_at.split('T')[0]) : parseDate("2025-09-05")}  
                              maxValue={today(getLocalTimeZone())}
                            />
                            <DatePicker 
                              label="To" 
                              value={endDate} 
                              onChange={setEndDate}
                              minValue={created_at ? parseDate(created_at.split('T')[0]) : parseDate("2025-09-05")}  
                              maxValue={today(getLocalTimeZone())}
                            />
                          </div>
                        </PopoverContent>
                      </Popover>
                      )
                    )}
                  </div>
                )}
              </div>

              <Button
                className="hidden sm:block px-4 py-2 bg-[#6366F1] text-white rounded-xl text-sm"
                onPress={handleExport}
                size="md"
              >
                Export as CSV
              </Button>
              <Button
                className="sm:hidden w-9 h-9 rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center justify-center"
                onPress={handleExport}
                isIconOnly
              >
                <svg width="16" height="18" fill="none" viewBox="0 0 16 18">
                  <path
                    d="M5.5 4L8 1.5 10.5 4M8 1.5V9.83M3.83 7.33c-.77 0-1.16 0-1.47.13-.4.17-.73.5-.9.91-.13.31-.13.7-.13 1.46v4c0 .93 0 1.4.18 1.76.16.31.42.57.76.74.36.18.83.18 1.76.18h8c.93 0 1.39 0 1.76-.18.34-.17.6-.43.76-.74.18-.36.18-.83.18-1.76V9.83c0-.77 0-1.16-.13-1.47-.17-.4-.5-.73-.91-.9-.31-.13-.7-.13-1.46-.13"
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col overflow-x-hidden overflow-y-auto flex-1 pt-10 px-6 pb-8">
          <div className="w-full flex flex-col justify-center gap-5">
            <div className="bg-white px-4 py-4 border border-[#E4E4E7] rounded-[14px]">
              <div className="mb-8">
                <div className="flex items-center gap-2">
                  <div className="bg-[#7828C8] px-2 py-3 rounded-xl">
                    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.6677 0.832031L9.7959 5.77995C9.7084 5.86881 9.66416 5.91334 9.625 5.94839C8.9922 6.51479 8.03531 6.5148 7.40251 5.94841C7.36333 5.91334 7.31876 5.86885 7.23121 5.77994C7.14368 5.69103 7.09988 5.64655 7.06071 5.61149C6.42791 5.0451 5.47062 5.0451 4.83782 5.61149C4.79874 5.64647 4.75509 5.69081 4.66797 5.77929L1.33398 9.16536M14.6677 0.832031L14.6673 5.83203M14.6677 0.832031H9.66732" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </div>
                  <div className="text-xl font-bold text-gray-900">
                    Content Performance
                  </div>
                </div>
                <div className="text-gray-600 text-sm mt-3">
                  Detailed metrics for each Home page
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full mb-6">
                {/* Content Type Select */}
                {/* <div className="relative flex-1">
                  <label className="block text-xs text-gray-500 mb-1 ">Content Type</label>
                  <Select
                    className="w-full"
                    selectedKeys={[contentType]}
                    onSelectionChange={keys => setContentType(Array.from(keys)[0])}
                    aria-label="Content Type"
                    size="md"
                  >
                    <SelectItem key="all">All</SelectItem>
                    <SelectItem key="link">Link</SelectItem>
                    <SelectItem key="audio">Audio</SelectItem>
                  </Select>
                </div> */}
                <div className="relative flex-1">
                  <label className="block text-xs text-gray-500 mb-2">Content type</label>
                  <button
                    className="px-2 w-full sm:px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2 min-w-[100px] sm:min-w-[140px] justify-between"
                    onClick={() => setContentDropdownOpen((v) => !v)}
                  >
                    {contentOptions.find((o) => o.value === contentType)?.label}
                    <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                      <path
                        d="M4 6l4 4 4-4"
                        stroke="#333"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {contentDropdownOpen && (
                    <div className="absolute mt-1 top-full w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      {contentOptions.map((option) => (
                        <button
                          key={option.value}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                            contentType === option.value ? "bg-gray-100 font-semibold" : ""
                          }`}
                          onClick={() => {
                            setContentType(option.value);
                            setContentDropdownOpen(false);
                          }}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {/* Ranked By Select */}
                {/* <div className="relative flex-1">
                  <label className="block text-xs text-gray-500 mb-1 ">Ranked By</label>
                  <Select
                    className="w-full"
                    selectedKeys={[rankedByType]}
                    onSelectionChange={keys => setRankedByType(Array.from(keys)[0])}
                    aria-label="Ranked By"
                    size="md"
                  >
                    <SelectItem key="clicks">Clicks</SelectItem>
                    <SelectItem key="ctr">CTR</SelectItem>
                  </Select>
                </div> */}
                {/* <div className="relative flex-1">
                  <label className="block text-xs text-gray-500 mb-2">Ranked By</label>
                  <button
                    className="px-2 w-full sm:px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2 min-w-[100px] sm:min-w-[140px] justify-between"
                    onClick={() => setRankDropdownOpen((v) => !v)}
                  >
                    {rankOptions.find((o) => o.value === rankedByType)?.label}
                    <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                      <path
                        d="M4 6l4 4 4-4"
                        stroke="#333"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {rankDropdownOpen && (
                    <div className="absolute mt-1 top-full w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      {rankOptions.map((option) => (
                        <button
                          key={option.value}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                            rankedByType === option.value ? "bg-gray-100 font-semibold" : ""
                          }`}
                          onClick={() => {
                            setRankedByType(option.value);
                            setRankDropdownOpen(false);
                          }}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div> */}
                {/* Device Select */}
                {/* <div className="relative flex-1">
                  <label className="block text-xs text-gray-500 mb-1">Device</label>
                  <Select
                    className="w-full"
                    selectedKeys={[deviceType]}
                    onSelectionChange={keys => setDeviceType(Array.from(keys)[0])}
                    aria-label="Device"
                    size="md"
                  >
                    <SelectItem key="all">All</SelectItem>
                    <SelectItem key="mobile">Mobile</SelectItem>
                    <SelectItem key="desktop">Desktop</SelectItem>
                    <SelectItem key="tablet">Tablet</SelectItem>
                  </Select>
                </div> */}
                <div className="relative flex-1">
                  <label className="block text-xs text-gray-500 mb-2">Device</label>
                  <button
                    className="px-2 w-full sm:px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2 min-w-[100px] sm:min-w-[140px] justify-between"
                    onClick={() => setDeviceDropdownOpen((v) => !v)}
                  >
                    {deviceOptions.find((o) => o.value === deviceType)?.label}
                    <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                      <path
                        d="M4 6l4 4 4-4"
                        stroke="#333"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {deviceDropdownOpen && (
                    <div className="absolute mt-1 top-full w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      {deviceOptions.map((option) => (
                        <button
                          key={option.value}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                            deviceType === option.value ? "bg-gray-100 font-semibold" : ""
                          }`}
                          onClick={() => {
                            setDeviceType(option.value);
                            setDeviceDropdownOpen(false);
                          }}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <LocationDropdown
                  selectedCities={selectedLocation.cities}
                  onLocationSelect={(loc) => setSelectedLocation(loc)}
                  locationData={locations}
                />
              </div>
              <div className="">
                <Table shodow="none" border={0}
                  classNames={{
                    wrapper: "border-none shadow-none p-0 m-0",
                  }}
                  // bottomContent={(
                  //   <div className="flex justify-center">
                  //     <Pagination
                  //       isCompact
                  //       showControls
                  //       showShadow
                  //       color="primary"
                  //       page={currentPage}
                  //       total={totalPages}
                  //       onChange={setCurrentPage}
                  //     />
                  //   </div>
                  // )}
                >
                  <TableHeader columns={columns}>
                    {
                      (column) => (
                        <TableColumn className="" key={column.key}> {column.label} </TableColumn>
                      )
                    }
                  </TableHeader>
                    <TableBody>
                      {(fetchingTopContent || fetchingDetails) ? (
                        <TableRow>
                          <TableCell colSpan={columns.length} className="text-center">
                            Loading...
                          </TableCell>
                        </TableRow>
                      ) : detailedComponentData.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={columns.length} className="text-center">
                            No data available
                          </TableCell>
                        </TableRow>
                      ) : (
                        detailedComponentData
                          .slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
                          .map((item, index) => {
                            const typeInfo = getTypeIcon(item.component_type); // ✅ compute once
                            return (
                              <TableRow key={item.componentId || index} onClick={() => navigate(`/Analytics/${item?.componentId}`, {state: {fromAnalytics: false, fromTopPerformingContent: true}})}
                                className="cursor-pointer hover:bg-gray-50 transition"
                              >
                                <TableCell>#{(currentPage - 1) * rowsPerPage + index + 1}</TableCell>
                                <TableCell>
                                  <div className="flex sm:flex-row flex-col items-start justify-center sm:justify-start sm:gap-2 gap-0">
                                    {(item?.source_url || item?.mediaUrl) ? (
                                      <img
                                        src={item?.source_url || item?.mediaUrl}
                                        alt={item?.props?.title || item.title || "Untitled"}
                                        loading="lazy"
                                        className="w-28 h-16 object-cover rounded-md mb-2"
                                      />
                                    ) : (
                                      <div className="w-28 h-16 bg-gray-200 rounded-md mb-2 flex items-center justify-center text-sm text-gray-500">
                                        No Image
                                      </div>
                                    )}
                                    <span
                                      className="text-sm font-medium text-center sm:text-left max-w-[200px] truncate"
                                      title={item?.props?.title || item.title || "Untitled"}
                                    >
                                      {item?.props?.title || item.title || "Untitled"}
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <span
                                      className="inline-flex items-center gap-1 px-2 py-1 rounded-xl text-sm font-medium whitespace-nowrap"
                                      style={{
                                        color: typeInfo?.color || "#000",
                                        backgroundColor: typeInfo?.color ? `${typeInfo.color}20` : "transparent", // transparent bg if no color
                                      }}
                                    >
                                      {typeInfo?.icon}
                                      {capitalize(item.component_type) || "UNKNOWN"}
                                    </span>
                                  </div>
                                </TableCell>
                                {/* <TableCell>{item.schedule_start || "N/A"}</TableCell> */}
                                {/* <TableCell>{item.device || "N/A"}</TableCell> */}
                                <TableCell>{(item.clicks || 0).toLocaleString()}</TableCell>
                                <TableCell>{(item.pageViews || 0).toLocaleString()}</TableCell>
                                <TableCell>{(item.ctr || 0).toLocaleString()}</TableCell>
                              </TableRow>
                            );
                          })
                      )}
                    </TableBody>
                </Table>
                <div className="flex justify-center pt-4">
                  <Pagination
                    isCompact
                    showControls
                    showShadow
                    color="primary"
                    page={currentPage}
                    total={totalPages}
                    onChange={setCurrentPage}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}