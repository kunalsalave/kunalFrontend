import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Sidebar from "../../pix-editor-utils/Sidebar";
import { DatePicker, Popover, PopoverTrigger, PopoverContent, Button, Table, TableHeader, TableBody, TableColumn, TableRow, TableCell, Pagination  } from "@heroui/react";
import { today, parseDate, getLocalTimeZone } from "@internationalized/date";
import LocationDropdown from "../LocationDropdown"
import locations from "../locationData.json"
import { useSelector } from "react-redux";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { componentAPI } from '../../../services/component';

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

const columns = [
  { key: "location", label: "LOCATION" },
  { key: "clicks", label: "CLICKS" },
  { key: "uniqueClicks", label: "UNIQUE CLICKS" },
  { key: "ctr", label: "CTR (%)" },
];


const sampleData = [
  { location: "New York", clicks: 1800, uniqueClicks: 1450, ctr: 12.5 },
  { location: "San Francisco", clicks: 1500, uniqueClicks: 1200, ctr: 10.8 },
  { location: "Berlin", clicks: 1400, uniqueClicks: 1100, ctr: 10.2 },
  { location: "Chicago", clicks: 1300, uniqueClicks: 1000, ctr: 9.7 },
  { location: "Miami", clicks: 900, uniqueClicks: 750, ctr: 8.5 },
  { location: "London", clicks: 2200, uniqueClicks: 1700, ctr: 14.1 },
  { location: "Tokyo", clicks: 2500, uniqueClicks: 1900, ctr: 15.6 },
  { location: "Los Angeles", clicks: 2100, uniqueClicks: 1600, ctr: 13.2 },
  { location: "Sydney", clicks: 1600, uniqueClicks: 1250, ctr: 11.3 },
  { location: "Toronto", clicks: 1200, uniqueClicks: 950, ctr: 9.2 },
];


const changeOptions = {
  'pos': {
    icon: (
      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.6677 0.832031L9.7959 5.77995C9.7084 5.86881 9.66416 5.91334 9.625 5.94839C8.9922 6.51479 8.03531 6.5148 7.40251 5.94841C7.36333 5.91334 7.31876 5.86885 7.23121 5.77994C7.14368 5.69103 7.09988 5.64655 7.06071 5.61149C6.42791 5.0451 5.47062 5.0451 4.83782 5.61149C4.79874 5.64647 4.75509 5.69081 4.66797 5.77929L1.33398 9.16536M14.6677 0.832031L14.6673 5.83203M14.6677 0.832031H9.66732" stroke="#17C964" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    ),
    color: '#17C964',
    bgColor: '#17C96420',
  },
  'neg': {
    icon: (
      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.6671 9.16732L9.79529 4.2194C9.70778 4.13053 9.66356 4.086 9.62439 4.05094C8.99159 3.48455 8.0347 3.48455 7.4019 4.05094C7.36272 4.08601 7.31815 4.13048 7.2306 4.2194C7.14307 4.30831 7.09927 4.35278 7.0601 4.38785C6.4273 4.95424 5.47001 4.95424 4.83721 4.38785C4.79804 4.35278 4.75426 4.30832 4.66671 4.2194L1.33337 0.833984M14.6671 9.16732L14.6667 4.16732M14.6671 9.16732H9.66671" stroke="#F31260" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: '#F31260',
    bgColor: '#F3126020',
  }
}

const LinkMetrics = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { fromAnalytics, fromTopPerformingContent } = location.state || {};
  const { componentId } = useParams();

  const [componentData, setComponentData] = useState(null);
  

  useEffect(() => {
    const fetchComponentDetails = async () => {
      try {
        const id = parseInt(componentId);
        if(!isNaN(id) && Number.isInteger(id)){
          const res = await componentAPI.getComponentById(componentId);
          console.log("compdatain content perf", res, componentId);
          if (res.success && res.data) {
            setComponentData(res.data);
          } else {
            console.warn(`Invalid response for component ${componentId}`);
            setComponentData(null);
          }
        } else {
          console.warn(`Invalid component ID: ${componentId}`);
          setComponentData(null);
        }
      } catch (error) {
        console.error(`Error fetching component ${componentId}:`, error);
        setComponentData(null);
      }
    };

    if (componentId) {
      fetchComponentDetails();
    } else {
      setComponentData(null);
    }
  }, [componentId]);

  const { created_at } = useSelector((state) => state.auth);
  
  const [currentTab, setCurrentTab] = useState("Analytics");

  const [loading, setLoading] = useState(false);
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [time, setTimeFilter] = useState('7daysAgo');
  const [deviceDropdownOpen, setDeviceDropdownOpen] = useState(false);
  const [deviceType, setDeviceType] = useState('all');


  const [isMobile, setIsMobile] = useState(false);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [selectedLocation, setSelectedLocation] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 6;
  const totalPages = Math.ceil(sampleData.length / rowsPerPage) || 1;

  let value = 2;
  let prev = 10
  let pctChange = (prev - value) / value

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const handleSelect = (value) => {
    setTimeFilter(value);
    setDropdownOpen(false);
    setStartDate(null);
    setEndDate(null)
    // fetchTopPix(value);
  };

  const handleExport = () => {
    return
  };

  const handleBack = () => {
    if (fromAnalytics) {
      navigate("/Analytics");
    } else if (fromTopPerformingContent) {
      navigate("/Analytics/top-performing-content");
    } else {
      navigate("/Home");
    }
  };

  return (
    <main className="flex h-screen bg-[#F9FAFB] overflow-hidden">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />
      <div className="flex-1 flex flex-col overflow-hidden mb-20 sm:mb-0">
        <div className="top-0 left-0 right-0 flex items-center justify-between gap-2 bg-white border-b border-[#E4E4E7] p-4 w-full">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 px-1 py-2"
            >
              <svg width="18" height="11" viewBox="0 0 18 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5 5.50065L5.66667 9.66732M1.5 5.50065L5.66667 1.33398M1.5 5.50065H16.5" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-[#7828C8] h-8 w-8 rounded-lg items-center justify-center hidden sm:flex">
                <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.6677 1.33398L9.7959 6.2819C9.7084 6.37076 9.66416 6.41529 9.625 6.45035C8.9922 7.01674 8.03531 7.01675 7.40251 6.45036C7.36333 6.41529 7.31876 6.37081 7.23121 6.28189C7.14368 6.19299 7.09988 6.14851 7.06071 6.11344C6.42791 5.54705 5.47062 5.54705 4.83782 6.11344C4.79874 6.14842 4.75509 6.19276 4.66797 6.28124L1.33398 9.66732M14.6677 1.33398L14.6673 6.33398M14.6677 1.33398H9.66732" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span className="font-bold">Content Performance</span>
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
                        placement={!isMobile ? "left" : "bottom"} 
                        showArrow
                        classNames={{
                          content: [
                            "py-0 px-0 bg-white",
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
                          <div className="flex items-center justify-center gap-3">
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

        <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden pt-10 px-6 pb-8">
          <div className="bg-white p-5 border border-[#E4E4E7] rounded-[14px] mb-8 flex flex-col gap-6">
            
            {/* Metadata */}
            <div className='flex sm:items-center items-end justify-between mb-4'>
              <div className='flex flex-col sm:flex-row gap-3 items-stretch'>
                <div className='w-36 h-20 flex items-center justify-center'>
                  {componentData?.mediaUrl ? (
                    <img src={componentData?.mediaUrl} alt="" className='rounded-md w-36 h-20 object-cover' loading="lazy"/>
                  ) : (
                    <div className="w-36 h-20 bg-gray-200 rounded-md mb-2 flex items-center justify-center text-sm text-gray-500">
                      No Image
                    </div>
                  )}
                </div>
                <div className='flex flex-col max-w-[120px] sm:max-w-[300px]'>
                  <span className='font-semibold text-base truncate'>{componentData?.props?.title}</span>
                  <span className='text-sm text-[#71717A] truncate'>{componentData?.props?.link}</span>
                </div>
              </div>

              <div className='flex flex-col items-center justify-center gap-1'>
                <span className='text-base'>1400 Clicks</span>
                <div className="flex flex-col justify-start">
                  <div className='flex items-center w-fit bg-opacity-20 rounded-full px-2 gap-1'
                    style={{
                      backgroundColor: value - prev >= 0 ? changeOptions['pos'].bgColor : changeOptions['neg'].bgColor,
                      color: value - prev >= 0 ? changeOptions['pos'].color : changeOptions['neg'].color,
                    }}
                  >
                    {value - prev >= 0 ? changeOptions['pos'].icon : changeOptions['neg'].icon}
                    <span className="text-sm flex">
                      {Number(pctChange) % 1 === 0 
                      ? Number(pctChange) 
                      : Number(pctChange).toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className='flex flex-col gap-5'>
              <div className='flex flex-col gap-4'>
                <h1 className="text-[16px] p-0">Filter</h1>
                <div className="flex flex-col md:flex-row gap-4">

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
              </div>

              <div className='flex flex-col'>
                {/* <HighchartsReact highcharts={Highcharts} options={chartOptions} /> */}
                <Table
                  shadow="none"
                  border={0}
                  classNames={{
                    wrapper: "border-none shadow-none p-0 m-0",
                  }}
                >
                  <TableHeader columns={columns}>
                    {(column) => (
                      <TableColumn key={column.key} align={column.align}>
                        {column.label}
                      </TableColumn>
                    )}
                  </TableHeader>
                  <TableBody>
                    {loading ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center">Loading...</TableCell>
                      </TableRow>
                    ) : sampleData.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center">No data available</TableCell>
                      </TableRow>
                    ) : (
                      sampleData
                        .slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
                        .map((row, idx) => (
                          <TableRow key={`${row.location}-${idx}`}>
                            <TableCell>{row.location || "-"}</TableCell>
                            <TableCell>{row.clicks || 0}</TableCell>
                            <TableCell>{row.uniqueClicks || 0}</TableCell>
                            <TableCell>{row.ctr ? `${row.ctr.toFixed(1)}%` : "0%"}</TableCell>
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

export default LinkMetrics
