import { useState, useEffect, useMemo } from "react";
import Sidebar from "../../pix-editor-utils/Sidebar";
import { useNavigate, useLocation } from "react-router-dom";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell, Pagination, Button } from "@heroui/react";
import analyticsAPI from "../../../services/Analytic";
import LocationDropdown from "../LocationDropdown";
import locations from "../locationData.json"
import { DatePicker, Popover, PopoverTrigger, PopoverContent, } from "@heroui/react";
import { today, parseDate, getLocalTimeZone, CalendarDate } from "@internationalized/date";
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

const moduleOptions = [
  { value: "all", label: "All Types" },
  { value: "link", label: "Link" },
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

export default function VL2({ username }) {
  const navigate = useNavigate();
  const location = useLocation();

  const { dateRange, customStartDate, customEndDate } = location.state || {}

  const { created_at } = useSelector((state) => state.auth);

  const [currentTab, setCurrentTab] = useState("Analytics");
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const locationTree = {};
  // const [dateRange, setDateRange] = useState("7daysAgo");
  const [cityFilterOpen, setCityFilterOpen] = useState(false);
  const [filteredCities, setFilteredCities] = useState([]);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [time, setTimeFilter] = useState(dateRange || '7daysAgo');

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
      setTimeFilter('customRange')
    }
  }, [endDate]);  // only depend on endDate

  const [selectedDevice, setSelectedDevice] = useState("all")
  const [selectedModule, setSelectedModule] = useState("all")

  const [moduleType, setModuleType] = useState("all");
  const [moduleDropDown, setModuleDropDown] = useState(false);

  const [deviceDropdownOpen, setDeviceDropdownOpen] = useState(false);
  const [deviceType, setDeviceType] = useState('all');

  const [selectedLocation, setSelectedLocation] = useState([]);

  const handleSelect = (value) => {
    setTimeFilter(value);
    setStartDate(null)
    setEndDate(null);
    setDropdownOpen(false);
  };

  // const handleDateRangeChange = (value) => {
  //   setDateRange(value);
  // };

  // Table columns array
  const columns = [
    { key: "location", label: "LOCATION" },
    { key: "views", label: "VIEWS" },
    { key: "clicks", label: "CLICKS" },
    { key: "shares", label: "SHARES" },
    { key: "ctr", label: "CTR" },
  ];

  const [locationData, setLocationData] = useState([])
  const [limit, setLimit] = useState(50)
  const [rankBy, setRankBy] = useState('views')
  const [loading, setLoading] = useState(true);

  // Add validation function
  const validateRankBy = (value) => {
    const allowedValues = ['views', 'clicks', 'shares', 'ctr'];
    return allowedValues.includes(value) ? value : 'views';
  };

  const getLocationData = async (username, range, rankBy, limit, selectedDevice, moduleType, selectedLocation) => {
    setLoading(true);
    try {
      // if(!endDate) return;

      const newLocation = selectedLocation?.map(loc => loc.city).join(",") || null;
      
      const newDevice = selectedDevice === "all" ? null : selectedDevice;

      console.log("API call parameters:", {
        username,
        dateRange: range,
        rankBy,
        limit,
        device: selectedDevice,
        componentType: moduleType,
        location: newLocation
      });

      const res = await analyticsAPI.getTopLocationsForEditor(
        username, 
        range, 
        rankBy, 
        limit, 
        newDevice, 
        moduleType, 
        newLocation,
        startDate,
        endDate
      );
      
      console.log("API response:", res);
      
      if(res.success){
        setLocationData(res.data.data);
      } else {
        setLocationData([])
      }
    } catch (error) {
      console.log("error in fetching loc details", error);
      setLocationData([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
      getLocationData(username, time, rankBy, limit, selectedDevice, moduleType, selectedLocation);
  }, [username, time, rankBy, limit, selectedDevice, moduleType, selectedLocation, endDate])

  console.log("locdata", locationData);

  // Unique city list from API data
  const allCities = useMemo(() => {
    return [...new Set(locationData.map(item => item.location))];
  }, [locationData]);

  // Update selectedCities when locationData changes
  useEffect(() => {
    // If no location filter is applied, show all cities from API
    if (!selectedLocation.cities || selectedLocation.cities.length === 0) {
      setSelectedCities(allCities);
      setFilteredCities(allCities);
    } else {
      // If location filter is applied, use the filtered cities
      const filteredByLocation = allCities.filter(city => 
        selectedLocation.cities.includes(city)
      );
      setSelectedCities(filteredByLocation);
      setFilteredCities(filteredByLocation);
    }
    
    // Reset to first page when data changes
    setCurrentPage(1);
  }, [allCities, selectedLocation.cities]);

  // Handle click outside for city filter dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cityFilterOpen && !event.target.closest('.city-filter')) {
        setCityFilterOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [cityFilterOpen]);

  const rowsPerPage = 10;
  
  // Filter table data based on selected cities
  const filteredData = useMemo(() => {
    return locationData.filter(item =>
      selectedCities.includes(item.location)
    );
  }, [locationData, selectedCities]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;

  // Chart options
  const chartOptions = useMemo(() => ({
    chart: { type: "column", height: 320, backgroundColor: "#fff" },
    title: { text: "" },
    xAxis: {
      categories: filteredCities,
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
        data: filteredCities.map(city => {
          const cityData = locationData.find(d => d.location === city);
          return cityData ? cityData.pageViews || 0 : 0;
        }),
        color: "#6366f1",
      },
      {
        name: "Clicks",
        data: filteredCities.map(city => {
          const cityData = locationData.find(d => d.location === city);
          return cityData ? cityData.linkClicks || 0 : 0;
        }),
        color: "#22c55e",
      },
      {
        name: "Share",
        data: filteredCities.map(city => {
          const cityData = locationData.find(d => d.location === city);
          return cityData ? cityData.pageShares || 0 : 0;
        }),
        color: "#f59e0b",
      },
    ],
    credits: { enabled: false },
  }), [filteredCities, locationData]);

  const handleExport = () => {
    const header = "Location,Views,Clicks,Shares,CTR\n";
    const rows = filteredData.map(row => {
      const ctr = row.pageViews
        ? `${((row.linkClicks / row.pageViews) * 100).toFixed(1)}%`
        : "0%";
      return `${row.location},${row.pageViews},${row.linkClicks},${row.pageShares},${ctr}`;
    }).join("\n");

    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "visitor_location.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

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
                <path d="M1.5 5.50065L5.66667 9.66732M1.5 5.50065L5.66667 1.33398M1.5 5.50065H16.5" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-[#F5A524] h-8 w-8 rounded-lg items-center justify-center hidden sm:flex">
                <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 0.875C3.89453 0.875 1.375 3.27305 1.375 6.22656C1.375 9.625 5.125 15.0105 6.50195 16.8707C6.55911 16.9492 6.63402 17.0131 6.72058 17.0572C6.80713 17.1012 6.90288 17.1242 7 17.1242C7.09712 17.1242 7.19287 17.1012 7.27942 17.0572C7.36598 17.0131 7.44089 16.9492 7.49805 16.8707C8.875 15.0113 12.625 9.62773 12.625 6.22656C12.625 3.27305 10.1055 0.875 7 0.875Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M7 8.375C8.03553 8.375 8.875 7.53553 8.875 6.5C8.875 5.46447 8.03553 4.625 7 4.625C5.96447 4.625 5.125 5.46447 5.125 6.5C5.125 7.53553 5.96447 8.375 7 8.375Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-bold">Visitor Location</span>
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
        <div className="flex-1 overflow-x-hidden overflow-y-auto p-8">
          <h1 className="text-[16px] p-0">Filter</h1>
          <div className="flex flex-col md:flex-row gap-4 my-6">
            {/* Module Type Select */}
            <div className="relative flex-1">
              <label className="block text-xs text-gray-500 mb-2">Module Type</label>
              <button
                className="px-2 w-full sm:px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2 min-w-[100px] sm:min-w-[140px] justify-between"
                onClick={() => setModuleDropDown((v) => !v)}
              >
                {moduleOptions.find((o) => o.value === moduleType)?.label}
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

              {moduleDropDown && (
                <div className="absolute mt-1 top-full w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {moduleOptions.map((option) => (
                    <button
                      key={option.value}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                        moduleType === option.value ? "bg-gray-100 font-semibold" : ""
                      }`}
                      onClick={() => {
                        setModuleType(option.value);
                        setModuleDropDown(false);
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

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
                        setSelectedDevice(option.value);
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
          <div className="bg-white px-2 py-4 border border-[#E4E4E7] rounded-[14px]">
            <HighchartsReact highcharts={Highcharts} options={chartOptions} />
            <Table
              shadow="none"
              border={0}
              classNames={{
                wrapper: "border-none shadow-none p-0 m-0",
              }}
              bottomContent={(
                <div className="flex justify-center">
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
              )}
              bottomContentPlacement="outside"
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
                    <TableCell colSpan={5} className="text-center">Loading...</TableCell>
                  </TableRow>
                ) : filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">No data available</TableCell>
                  </TableRow>
                ) : (
                  filteredData
                    .slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
                    .map((row, idx) => (
                      <TableRow key={`${row.location}-${idx}`}>
                        <TableCell>{row.location || "-"}</TableCell>
                        <TableCell>{row.pageViews || 0}</TableCell>
                        <TableCell>{row.linkClicks || 0}</TableCell>
                        <TableCell>{row.pageShares || 0}</TableCell>
                        <TableCell>
                          {row.pageViews
                            ? `${((row.linkClicks / row.pageViews) * 100).toFixed(1)}%`
                            : "0%"}
                        </TableCell>
                      </TableRow>
                    ))
                )}
              </TableBody>
            </Table>
            {/* <div className="flex justify-center pt-4">
              <Pagination
                isCompact
                showControls
                showShadow
                color="primary"
                page={currentPage}
                total={totalPages}
                onChange={setCurrentPage}
              />
            </div> */}
          </div>
        </div>
      </div>
    </main>
  )
}