import React, { useState, useEffect, useRef } from "react";
import { useSelector } from 'react-redux';
import { analyticsAPI } from '../../../services/Analytic';
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import html2canvas from "html2canvas";

const DeviceType = ({ dateRange, customStartDate, customEndDate }) => {
  console.log('🔍 DeviceBreakdown - Component mounting/rendering');
  const [hovered, setHovered] = useState(null);
  const [metric, setMetric] = useState("click");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [deviceData, setDeviceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { username } = useSelector(state => state.auth);
  const chartRef = useRef(null);
  
  console.log('🔍 DeviceBreakdown - Current state:', { username, metric, loading, error, deviceDataLength: deviceData.length });

  const dropdownOptions = [
    { label: "Clicks", value: "click" },
    { label: "Downloads", value: "download" },
    { label: "Shares", value: "share" },
  ];
  const [hoveredDevice, setHoveredDevice] = useState(null);

  // Fetch device breakdown data
  
  useEffect(() => {
    const fetchDeviceBreakdown = async (event = 'click') => {
      if (!username) {
        setError('Username is required');
        setLoading(false);
        return;
      }
  
      console.log('🔍 DeviceBreakdown - Fetching device breakdown for:', { username, event });
      setLoading(true);
      setError(null);
  
      try {
        const response = await analyticsAPI.getDeviceBreakdown(username, dateRange, event, customStartDate, customEndDate);
        console.log('🔍 DeviceBreakdown - Raw API response:', response);
  
        if (response.success) {
          console.log('🔍 DeviceBreakdown - Device breakdown data fetched successfully:', response.data);
          // The backend data structure: response.data.data contains {mobile: X, desktop: Y, tablet: Z}
          const backendData = response.data?.data || response.data || {};
          console.log('🔍 DeviceBreakdown - Backend data object:', backendData);
          
          const total = (backendData.mobile || 0) + (backendData.desktop || 0) + (backendData.tablet || 0);
          console.log('🔍 DeviceBreakdown - Total count:', total, 'Mobile:', backendData.mobile, 'Desktop:', backendData.desktop, 'Tablet:', backendData.tablet);
          
          if (total > 0) {
            const transformedData = [
              { 
                label: "Mobile", 
                value: parseFloat(((backendData?.mobile || 0) / total * 100).toFixed(1)), 
                count: backendData?.mobile || 0, 
                color: "#6366F1" 
              },
              { 
                label: "Desktop", 
                value: parseFloat(((backendData?.desktop || 0) / total * 100).toFixed(1)), 
                count: backendData?.desktop || 0, 
                color: "#22C55E" 
              },
              { 
                label: "Tablet", 
                value: parseFloat(((backendData?.tablet || 0) / total * 100).toFixed(1)), 
                count: backendData?.tablet || 0, 
                color: "#F59E42" 
              },
            ];
            console.log('🔍 DeviceBreakdown - Transformed data for chart:', transformedData);
            setDeviceData(transformedData);
          } else {
            console.log('🔍 DeviceBreakdown - No data available - total is 0');
            setDeviceData([]);
          }
        } else {
          console.log('🔍 DeviceBreakdown - API call failed:', response.message);
          setError(response.message || 'Failed to fetch device breakdown');
          setDeviceData([]);
        }
      } catch (err) {
        console.error('🔍 DeviceBreakdown - Fetch device breakdown error:', err);
        setError(err.message || 'Failed to fetch device breakdown');
        setDeviceData([]);
      } finally {
        setLoading(false);
      }
    };
    console.log('🔍 DeviceBreakdown - useEffect triggered with:', { username, metric });
    
    if (username) fetchDeviceBreakdown(metric);
  }, [username, metric, dateRange, customEndDate]);

  const handleSelect = (value) => {
    setMetric(value);
    setDropdownOpen(false);
    // fetchDeviceBreakdown(value);
  };

  // Prepare Highcharts options
  const chartOptions = {
    chart: {
      type: "pie",
      backgroundColor: "#fff",
      height: 300,
    },
    title: { text: "" },
    tooltip: {
      useHTML: true,
      headerFormat: "", 
      pointFormat: `
        <div style="
          display:flex;
          align-items:center;
          gap:12px;
          padding: 12px;
          border:1px solid #E4E4E7;
          border-radius:12px;
          background:#fff;
        ">
          <!-- Color Circle -->
          <span style="
            display:inline-block;
            width:12px;
            height:12px;
            border-radius:50%;
            background:{point.color};
            flex-shrink:0;
          "></span>
          
          <!-- Name -->
          <span style="flex-grow:1; font-weight:500; color:#222;">
            {point.name}
          </span>
          
          <!-- Count -->
          <span style="margin-left:16px; color:#555;">
            <b>{point.y}</b>
          </span>
        </div>
      `,
      backgroundColor: "transparent",
      borderColor: "#E4E4E7;",
      padding: 0, // remove extra space
      borderRadius: 12,
      style: { fontSize: "16px" },
      shadow: false,
    },
    plotOptions: {
        pie: {
          innerSize: '70%',
          borderWidth: 0,
          dataLabels: { enabled: false },
          states: { hover: { enabled: true, brightness: 0.08 } },
          showInLegend: false,
          point: {
            events: {
              mouseOver: function () {
                setHoveredDevice({ name: this.name, count: this.count });
              },
              mouseOut: function () {
                setHoveredDevice(null);
              }
            }
          },
        },
      },
    series: [
      {
        name: metric,
        data: deviceData && deviceData.length > 0 ? deviceData.map((d, i) => ({
          name: d.label,
          y: d.count,
          color: d.color,
        })) : [],
        point: {
          events: {
            mouseOver: function () {
              setHovered(this.index);
            },
            mouseOut: function () {
              setHovered(null);
            },
          },
        },
      },
    ],
    credits: { enabled: false },
    legend: { enabled: false },
    exporting: { enabled: false }
  };

  // Export current metric data as CSV
  // const handleExport = () => {
  //   if (!deviceData.length) return;
  //   const header = `Device,${metric} %,Count\n`;
  //   const rows = deviceData.map(d => `${d.label},${d.value}%,${d.count}`).join("\n");
  //   const csv = header + rows;
  //   const blob = new Blob([csv], { type: "text/csv" });
  //   const url = URL.createObjectURL(blob);
  //   const a = document.createElement("a");
  //   a.href = url;
  //   a.download = `device_type_${metric.toLowerCase()}.csv`;
  //   document.body.appendChild(a);
  //   a.click();
  //   document.body.removeChild(a);
  //   URL.revokeObjectURL(url);
  // };

  // const handleExport = () => {
  //   if (chartRef.current && chartRef.current.chart) {
  //     chartRef.current.chart.exportChart({ 
  //       type: 'image/png',
  //       filename: `device_type`
  //     });
  //   }
  // };


  const handleExport = async () => {
  const chartContainer = document.getElementById("device-type-highchart-container"); // wrap chart + legend in this div
  if (!chartContainer) return;

  const canvas = await html2canvas(chartContainer);
  const link = document.createElement("a");
  link.download = "device_type.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};


  // Loading state
  // if (loading) {
  //   return (
  //     <div style={{
  //       background: '#fff',
  //       borderRadius: 16,
  //       boxShadow: '0 1px 2px rgba(16,30,54,0.06)',
  //       padding: 24,
  //       width: '100%',
  //       height: '100%',
  //       minHeight: 400,
  //       fontFamily: 'Inter, sans-serif',
  //       border: '1px solid #F1F5F9',
  //       display: 'flex',
  //       flexDirection: 'column',
  //       justifyContent: 'center',
  //       alignItems: 'center',
  //     }}>
  //       <div>Loading device breakdown...</div>
  //     </div>
  //   );
  // }

  // Error state
  if (error) {
    return (
      <div style={{
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 1px 2px rgba(16,30,54,0.06)',
        padding: 24,
        width: '100%',
        height: '100%',
        minHeight: 400,
        fontFamily: 'Inter, sans-serif',
        border: '1px solid #F1F5F9',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <div className="text-center">
          <div className="text-red-600 text-lg font-semibold mb-2">API Error</div>
          <div className="text-red-500 mb-4">{error}</div>
          <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
            <div className="font-medium mb-2">Debug Information:</div>
            <div>• Endpoint: /api/analytics/{username}/device-breakdown</div>
            <div>• This endpoint needs to be implemented on the backend</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="z-20"
      style={{
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 1px 2px rgba(16,30,54,0.06)",
        padding: 24,
        width: "100%",
        height: "100%",
        minHeight: 400,
        fontFamily: "Inter, sans-serif",
        border: "1px solid #F1F5F9",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center justify-start">
          <div
            className="w-8 h-8"
            style={{
              background: "#17C964",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            {/* Device icon */}
            <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill="#22C55E" d="M4 4.24886V3.99886C4 3.06544 4 2.59838 4.18166 2.24186C4.34144 1.92826 4.59623 1.67348 4.90983 1.51369C5.26635 1.33203 5.73341 1.33203 6.66683 1.33203H13.8335C14.7669 1.33203 15.233 1.33203 15.5895 1.51369C15.9031 1.67348 16.1587 1.92826 16.3185 2.24186C16.5 2.59803 16.5 3.06453 16.5 3.99612V9.50127C16.5 10.4329 16.5 10.8987 16.3185 11.2549C16.1587 11.5685 15.9033 11.8241 15.5897 11.9839C15.2335 12.1654 14.7675 12.1654 13.8359 12.1654H7.75M1.5 11.9989V7.33219C1.5 6.39877 1.5 5.93171 1.68166 5.5752C1.84144 5.26159 2.09623 5.00681 2.40983 4.84702C2.76635 4.66536 3.23341 4.66536 4.16683 4.66536H4.66683C5.60025 4.66536 6.06631 4.66536 6.42283 4.84702C6.73643 5.00681 6.99207 5.26159 7.15186 5.5752C7.33333 5.93137 7.33333 6.39786 7.33333 7.32946V12.0013C7.33333 12.9329 7.33333 13.3987 7.15186 13.7549C6.99207 14.0685 6.73643 14.3241 6.42283 14.4839C6.06666 14.6654 5.60084 14.6654 4.66924 14.6654H4.16409C3.23249 14.6654 2.766 14.6654 2.40983 14.4839C2.09623 14.3241 1.84144 14.0685 1.68166 13.7549C1.5 13.3983 1.5 12.9323 1.5 11.9989Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div className="text-xl font-semibold text-gray-900">
            Device Type
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* Dropdown styled like VisitorLoc */}
          <div style={{ position: "relative" }}>
            <button
              className="px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2"
              style={{ minWidth: 90, cursor: "pointer" }}
              onClick={() => setDropdownOpen((v) => !v)}
            >
              {dropdownOptions.find((o) => o.value === metric)?.label}
              <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                <path d="M4 6l4 4 4-4" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {dropdownOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${metric === option.value ? "bg-gray-100 font-semibold" : ""}`}
                    onClick={() => handleSelect(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Export as PNG */}
          <button
            title="Export as PNG"
            className="flex items-center justify-center rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] cursor-pointer h-9 w-9"
            onClick={() => handleExport()}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.50065 4L8.00065 1.5M8.00065 1.5L10.5007 4M8.00065 1.5V9.83333M3.83418 7.33333C3.05761 7.33333 2.66932 7.33333 2.36304 7.4602C1.95466 7.62936 1.63001 7.95401 1.46085 8.36239C1.33398 8.66867 1.33398 9.05676 1.33398 9.83333V13.8333C1.33398 14.7668 1.33398 15.2331 1.51564 15.5897C1.67543 15.9033 1.93021 16.1587 2.24382 16.3185C2.59999 16.5 3.06648 16.5 3.99808 16.5H12.0036C12.9352 16.5 13.401 16.5 13.7572 16.3185C14.0708 16.1587 14.3261 15.9033 14.4858 15.5897C14.6673 15.2335 14.6673 14.7675 14.6673 13.8359V9.83333C14.6673 9.05677 14.6672 8.66867 14.5404 8.36239C14.3712 7.95401 14.0468 7.62936 13.6385 7.4602C13.3322 7.33333 12.9439 7.33333 12.1673 7.33333"
                stroke="black"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
      <div
        style={{
          color: "#64748B",
          fontSize: 14,
          marginBottom: 16,
        }}
      >
        Device Preference
      </div>

      {loading && (<div style={{
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 1px 2px rgba(16,30,54,0.06)',
        padding: 24,
        width: '100%',
        height: '100%',
        minHeight: 400,
        fontFamily: 'Inter, sans-serif',
        // border: '1px solid #F1F5F9',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <div>Loading device breakdown...</div>
      </div>)}


      {!loading && !error && deviceData.length === 0 && (
        <div style={{
          background: '#fff',
          borderRadius: 16,
          // boxShadow: '0 1px 2px rgba(16,30,54,0.06)',
          padding: 24,
          width: '100%',
          height: '100%',
          minHeight: 400,
          fontFamily: 'Inter, sans-serif',
          // border: '1px solid #F1F5F9',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <div className="text-center">
            <div className="text-gray-600 text-lg font-semibold mb-2">No Data Available</div>
            <div className="text-gray-500">No device data found for this user</div>
          </div>
        </div>
      )}

      {/* Donut Chart */}
      {(!loading && deviceData && deviceData.length > 0) && (
        <div id="source-highchart-container">
          <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            minHeight: 360,
          }}
          >
            <div className="flex flex-col sm:flex-row justify-center w-full ">
              <HighchartsReact
                highcharts={Highcharts}
                options={chartOptions}
                containerProps={{ id: "device-type-highchart", style: { width: "100%", height: "100%" } }}
                ref={chartRef}
              />
            </div>
          </div>
          {/* Legend */}
          <div
          className="legend"
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 16,
            }}
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4 w-full">
              {/* {deviceData && deviceData.length > 0 ? ( */}
                {deviceData.map((d) => (
                  <div
                    key={d.label}
                    className="flex items-center justify-between flex-1 p-4 rounded-xl"
                    style={{
                      background: "#F4F4FF",
                      fontSize: 15,
                      fontWeight: 500,
                      color: "#64748B",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          display: "inline-block",
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          background: d.color,
                        }}
                      />
                      {d.label}
                    </div>
                    <span className="font-semibold text-gray-900 ml-2">
                      {d.value}%
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeviceType;
