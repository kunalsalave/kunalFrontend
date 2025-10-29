import { useState, useEffect, useMemo } from "react";
import Sidebar from "../../pix-editor-utils/Sidebar";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from 'react-redux';
import { analyticsAPI } from '../../../services/Analytic';
import { Button } from "@heroui/react";
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell, Pagination } from "@heroui/react";
import LocationDropdown from "../LocationDropdown";
import locationData from "../locationData.json"
import { DatePicker, Popover, PopoverTrigger, PopoverContent, } from "@heroui/react";
import { today, parseDate, getLocalTimeZone, CalendarDate } from "@internationalized/date";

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
export default function PixTopLocSeeMore() {
  const navigate = useNavigate();
  const location = useLocation()

  const { rangeType, customStartDate, customEndDate } = location.state || {};

  const { username, created_at } = useSelector(state => state.auth);
  // const [deviceType, setDeviceType] = useState("All Device");
  // const [moduleType, setModuleType] = useState("All Module");
  const [rankBy, setRankBy] = useState("views");
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [pixLocData, setPixLocData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState(rangeType || "7daysAgo");

  const [startDate, setStartDate] = useState(normalizeDate(customStartDate) || null);
  // const [startDate, setStartDate] = useState(today(getLocalTimeZone()));
  const [endDate, setEndDate] = useState(normalizeDate(customEndDate) || null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    if (endDate) {   // ensures it runs only when endDate is set/changed
      setDateRange('customRange')
    }
  }, [endDate]);  // only depend on endDate

  const [currentTab, setCurrentTab] = useState("Analytics");

  // const [time, setTimeFilter] = useState('7daysAgo');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  // const [selected, setSelected] = useState('7daysAgo');

  const [contentOpen, setContentOpen] = useState(false);
  const [selectedContent, setSelectedContent] = useState('all');

  const [deviceDropdownOpen, setDeviceDropdownOpen] = useState(false);

  // const [deviceOpen, setDeviceOpen] = useState(false);
  const [deviceType, setDeviceType] = useState('all');

  // Location filter states
  // const [selectedLocation, setSelectedLocation] = useState({ country: null, state: null, city: null });
  // const [locationModalOpen, setLocationModalOpen] = useState(false);
  // const [currentLocationView, setCurrentLocationView] = useState('countries'); // 'countries', 'states', 'cities'
  // const [selectedCountryInModal, setSelectedCountryInModal] = useState(null);
  // const [selectedStateInModal, setSelectedStateInModal] = useState(null);

  const [selectedLocation, setSelectedLocation] = useState([]);


  // Table columns array
  const columns = [
    { key: "city", label: "CITY" },
    { key: "pix_view", label: "VIEWS" },
    { key: "pix_click", label: "CLICKS" },
    { key: "pix_download", label: "DOWNLOADS" },
    { key: "pix_share", label: "SHARES" },
    { key: "pix_link_click", label: "LINK CLICKS" },
  ];

  // For Hero UI Table pagination
  const handleSelect = (value) => {
    // setSelected(value);
    setDropdownOpen(false);
    setDateRange(value);
    setStartDate(null);
    setEndDate(null);
    // fetchTopPix(value);
  };
  // const handleContentSelect = (value) => {
  //   setSelectedContent(value)
  //   setContentOpen(false)
  // }
  // const handleDeviceSelect = (value) => {
  //   setDeviceType(value)
  //   // setDeviceOpen(false)
  // }

  // Location filter handlers
  // const handleLocationModalOpen = () => {
  //   setLocationModalOpen(true);
  //   setCurrentLocationView('countries');
  //   setSelectedCountryInModal(null);
  //   setSelectedStateInModal(null);
  // };

  // const handleLocationModalClose = () => {
  //   setLocationModalOpen(false);
  //   setCurrentLocationView('countries');
  //   setSelectedCountryInModal(null);
  //   setSelectedStateInModal(null);
  // };

  // const handleCountryClick = (country) => {
  //   setSelectedCountryInModal(country);
  //   setCurrentLocationView('states');
  // };

  // const handleStateClick = (state) => {
  //   setSelectedStateInModal(state);
  //   setCurrentLocationView('cities');
  // };

  // const handleCityClick = (city) => {
  //   setSelectedLocation({
  //     country: selectedCountryInModal,
  //     state: selectedStateInModal,
  //     city: city
  //   });
  //   setLocationModalOpen(false);
  //   setCurrentLocationView('countries');
  //   setSelectedCountryInModal(null);
  //   setSelectedStateInModal(null);
  // };

  // const handleClearLocation = () => {
  //   setSelectedLocation({ country: null, state: null, city: null });
  // };

  // const handleBackInModal = () => {
  //   if (currentLocationView === 'cities') {
  //     setCurrentLocationView('states');
  //     setSelectedStateInModal(null);
  //   } else if (currentLocationView === 'states') {
  //     setCurrentLocationView('countries');
  //     setSelectedCountryInModal(null);
  //   }
  // };

  // Get unique countries from data
  // const availableCountries = useMemo(() => {
  //   const countries = [...new Set(pixLocData.map(d => d.country || 'Unknown'))];
  //   return countries.sort();
  // }, [pixLocData]);

  // // Get unique states based on selected country in modal
  // const availableStates = useMemo(() => {
  //   if (!selectedCountryInModal) return [];
  //   const states = [...new Set(
  //     pixLocData
  //       .filter(d => (d.country || 'Unknown') === selectedCountryInModal)
  //       .map(d => d.state || 'Unknown')
  //   )];
  //   return states.sort();
  // }, [pixLocData, selectedCountryInModal]);

  // // Get unique cities based on selected country and state in modal
  // const availableCities = useMemo(() => {
  //   if (!selectedCountryInModal || !selectedStateInModal) return [];
  //   const cities = [...new Set(
  //     pixLocData
  //       .filter(d => 
  //         (d.country || 'Unknown') === selectedCountryInModal && 
  //         (d.state || 'Unknown') === selectedStateInModal
  //       )
  //       .map(d => d.city || 'Unknown')
  //   )];
  //   return cities.sort();
  // }, [pixLocData, selectedCountryInModal, selectedStateInModal]);

  // let filteredData = pixLocData;
  // Replace the line "let filteredData = pixLocData;" with this block:
const filteredData = useMemo(() => {
  if (!pixLocData) return [];
  
  let filtered = [...pixLocData];
  
  // Filter by device type if it's not 'all'
//   if (deviceType !== "all") {
//   filtered = filtered.filter(d => (d.device || "").toLowerCase() === deviceType);
// }

  // Filter by location selection
  // if (selectedLocation.country) {
  //   filtered = filtered.filter(d => (d.country || 'Unknown') === selectedLocation.country);
  // }
  
  // if (selectedLocation.state) {
  //   filtered = filtered.filter(d => (d.state || 'Unknown') === selectedLocation.state);
  // }
  
  // if (selectedLocation.city) {
  //   filtered = filtered.filter(d => (d.city || 'Unknown') === selectedLocation.city);
  // }

  // // Filter by selected locations (keeping original logic for backward compatibility)
  // if (selectedLocations.length > 0) {
  //   filtered = filtered.filter(d =>
  //     selectedLocations.some(sel =>
  //       (!sel.country || sel.country === (d.country || 'Unknown')) &&
  //       (!sel.state || sel.state === (d.state || 'Unknown')) &&
  //       (!sel.city || sel.city === d.city)
  //     )
  //   );
  // }

  return filtered;
}, [pixLocData]);

// console.log("filtered datatata", filteredData);

  const [page, setPage] = useState(1);
  const rowsPerPage = 10;
  const totalPages = Math.ceil(pixLocData.length / rowsPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const heroRowsPerPage = 10;
  const heroTotalPages = Math.ceil(pixLocData.length / heroRowsPerPage) || 1;

  const getPaginationNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
        range.push(i);
      }
    }

    for (let i of range) {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l > 2) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      l = i;
    }

    return rangeWithDots;
  };

  const paginatedData = pixLocData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );


  // Fetch pix locations data from backend
  useEffect(() => {
    const fetchPixLocations = async () => {
      if (!username) {
        setError("Username is required");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        
        // if(!endDate) return;
        const newDeviceType = deviceType === "all" ? null : deviceType;
        // const newLocation = selectedLocation[0]?.city;
        const newLocation = selectedLocation.map(loc => loc.city).join(",");
        const response = await analyticsAPI.getPixLocations(
          username,
          dateRange,
          50,
          rankBy,
          newDeviceType,
          newLocation,
          startDate,
          endDate,
        );

        if (response.success) {
          setPixLocData(response.data?.data || []);
        } else {
          setError(response.message || "Failed to fetch pix locations");
          setPixLocData([]);
        }
      } catch (err) {
        console.error("Fetch pix locations error:", err);
        setError(err.message || "Failed to fetch pix locations");
        setPixLocData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPixLocations();
  }, [username, rankBy, dateRange, deviceType, selectedLocation, endDate]);

  const handleRankByChange = (value) => {
    setRankBy(value);
  };

  const handleDateRangeChange = (value) => {
    setDateRange(value);
  };

  // Export current data as CSV
  const handleExport = () => {
    if (!pixLocData.length) return;
    const header = `Country,State,City,Module Type,Views,Clicks,Downloads,Shares,CTR\n`;
    const rows = pixLocData.map(d =>
      `${d.country || 'N/A'},${d.state || 'N/A'},${d.city},${d.module_type || 'N/A'},"${(d.pix_view || 0).toLocaleString()}","${(d.pix_click || 0).toLocaleString()}","${(d.pix_download || 0).toLocaleString()}","${(d.pix_share || 0).toLocaleString()}",${d.pix_view > 0 ? Math.round((d.pix_click / d.pix_view) * 100) : 0}%`
    ).join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pix_top_locations_${rankBy}_${dateRange}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Build hierarchical location tree from real data
  const locationTree = {};
  pixLocData.forEach(d => {
    const country = d.country || 'Unknown';
    const state = d.state || 'Unknown';
    const city = d.city || 'Unknown';

    if (!locationTree[country]) {
      locationTree[country] = {};
    }
    if (!locationTree[country][state]) {
      locationTree[country][state] = {};
    }
    locationTree[country][state][city] = true;
  });

  console.log('Location tree built from backend data:', locationTree);

  // Error state
  if (error) {
    return (
      <div className="flex h-screen bg-[rgb(250,250,250)] overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden bg-[rgb(250,250,250)]">
          <div className="p-6">
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="text-red-600 text-lg font-semibold mb-2">API Error</div>
                <div className="text-red-500 mb-4">{error}</div>
                <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
                  <div className="font-medium mb-2">Debug Information:</div>
                  <div>• Endpoint: /api/analytics/{username}/pix-locations</div>
                  <div>• This endpoint needs to be implemented on the backend</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="flex h-screen bg-[#F9FAFB] overflow-hidden">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />
      <div className="flex-1 flex flex-col overflow-hidden mb-20 sm:mb-0">
        <div className="top-0 left-0 right-0 flex items-center justify-between gap-2 bg-white border-b border-[#E4E4E7] p-4 w-full">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/Analytics', { state: { tab: 'pix' } })}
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
              <span className="font-bold">Pix Locations</span>
            </div>
          </div>

          <div className="flex justify-center items-center flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="relative">
                <button
                  className="px-2 sm:px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2 min-w-[100px] sm:min-w-[140px]"
                  onClick={() => setDropdownOpen((v) => !v)}
                >
                  {dropdownOptions.find((o) => o.value === dateRange)?.label}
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
                            dateRange === option.value ? "bg-gray-100 font-semibold" : ""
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
                              dateRange === option.value ? "bg-gray-100 font-semibold" : ""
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
        <div className="flex-1 overflow-x-hidden overflow-y-auto p-8">
          <h1 className="text-[16px] p-0">Filter</h1>
          <div className="flex flex-col md:flex-row gap-4 my-6">
            {/* Device Select */}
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
              locationData={locationData}
            />
          </div>
          <div className="bg-white px-2 py-4 border border-[#E4E4E7] rounded-[14px]">
            <HighchartsReact highcharts={Highcharts} options={{
              chart: { type: "column", height: 320, backgroundColor: "#fff" },
              title: { text: "" },
              xAxis: {
                categories: filteredData.slice(0, 10).map(item => item.city),
                crosshair: true,
                labels: { style: { fontSize: "14px" } },
                gridLineWidth: 0,
              },
              yAxis: {
                min: 0,
                title: { text: null },
                gridLineColor: "#e5e7eb",
                gridLineDashStyle: "Dash",
                gridLineWidth: 1,
              },
              tooltip: {
                shared: true,
                useHTML: true,
                backgroundColor: "#fff",
                borderColor: "#e5e7eb",
                borderRadius: 12,
                style: { color: "#222", fontWeight: 500, fontSize: "15px" },
                formatter: function () {
                  let s = `<div style='padding:12px 16px; border-radius:12px; background:#fff; border:1px solid #e5e7eb; min-width:120px;'>`;
                  s += `<div style='font-weight:700; margin-bottom:8px; font-size:15px;'>${this.x}</div>`;
                  this.points.forEach(function (point) {
                    let color = point.color;
                    s += `<div style='display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;'>`;
                    s += `<span style='width:14px;height:14px;display:inline-block;background:${color};border-radius:50%;margin-right:8px;'></span>`;
                    s += `<span style='font-weight:500;font-size:14px;flex:1;text-align:left;'>${point.series.name}</span>`;
                    s += `<span style='font-weight:500;font-size:14px;text-align:right;'>${point.y}</span>`;
                    s += `</div>`;
                  });
                  s += `</div>`;
                  return s;
                },
              },
              plotOptions: {
                column: {
                  borderRadius: 6,
                  pointPadding: 0.2,
                  groupPadding: 0.1,
                },
              },
              series: [
                {
                  name: "Views",
                  data: filteredData.slice(0, 10).map(item => Number(item.pix_view) || 0),
                  color: "#6366f1",
                },
                {
                  name: "Clicks",
                  data: filteredData.slice(0, 10).map(item => Number(item.pix_click) || 0),
                  color: "#22c55e",
                },
                {
                  name: "Downloads",
                  data: filteredData.slice(0, 10).map(item => Number(item.pix_download) || 0),
                  color: "#f59e0b",
                },
                {
                  name: "Shares",
                  data: filteredData.slice(0, 10).map(item => Number(item.pix_share) || 0),
                  color: "#ef4444",
                },
              ],
              credits: { enabled: false },
              legend: {
                align: "center",
                verticalAlign: "bottom",
                layout: "horizontal",
                itemStyle: { fontWeight: "500", fontSize: "14px" },
              },
            }} />
            <Table
              shadow="none"
              border={0}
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
              //       total={heroTotalPages}
              //       onChange={setCurrentPage}
              //     />
              //   </div>
              // )}
            >
              <TableHeader columns={columns}>
                {
                  (column) => (
                    <TableColumn key={column.key} align={column.align}>
                      {column.label}
                    </TableColumn>
                  )
                }
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="text-center">
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="text-center">
                      No data available
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredData
                    .slice((currentPage - 1) * heroRowsPerPage, currentPage * heroRowsPerPage)
                    .map((row, idx) => (
                      <TableRow key={idx}>
                        {columns.map(col => (
                          <TableCell key={col.key}>
                            {col.key === "city"
                              ? row.city || "-"
                              : col.key === "pix_view"
                              ? (row.pix_view || 0).toLocaleString()
                              : col.key === "pix_click"
                              ? (row.pix_click || 0).toLocaleString()
                              : col.key === "pix_download"
                              ? (row.pix_download || 0).toLocaleString()
                              : col.key === "pix_share"
                              ? (row.pix_share || 0).toLocaleString()
                              : col.key === "pix_link_click"
                              ? (row.pix_link_click || 0).toLocaleString()
                              : "-"}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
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
                total={heroTotalPages}
                onChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}