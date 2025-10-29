import React, { useState, useEffect, useRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import analyticsAPI from "../../../services/Analytic";
import html2canvas from "html2canvas";

// Static device data to match the Source layout
// const deviceData = [
//   { device: "Mobile", count: 1405, percentage: 45.9 },
//   { device: "Desktop", count: 1200, percentage: 40.7 },
//   { device: "Tablet", count: 430, percentage: 12.5 }
// ];

export default function DeviceType({username, dateRange, customStartDate, customEndDate}) {
  const [selected, setSelected] = useState("view");
  
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const [deviceData, setDeviceData] = useState([])
  const [range, setRange] = useState('7daysAgo')
  const [type, setType] = useState('view')
  const [hoveredDevice, setHoveredDevice] = useState(null);
  const [loading, setLoading] = useState(true);
  const chartRef = useRef(null)

  const handleSelect = (value) => {
    setSelected(value);
    setOpen(false);
    setType(value);
  };

  const deviceStats = async (username, range, type) => {
    setLoading(true);
    try {
      const res = await analyticsAPI.getDeviceStats(username, range, type, customStartDate, customEndDate)
      console.log("device data1", res);
      if (res.success) {
        setDeviceData(res.data.data);
      } else {
        setDeviceData([]); // fallback
      }
    } catch (error) {
      console.log("Error in calling getDeviceStats api", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    deviceStats(username, dateRange, type)
  }, [username, dateRange, type, customEndDate])
  // Device color mapping
  const deviceColors = {
    mobile: '#6366f1',     // Blue for Mobile
    desktop: '#10b981',    // Green for Desktop  
    tablet: '#f59e0b'      // Orange for Tablet
  };

  // const handleExport = () => {
  //   if (chartRef.current && chartRef.current.chart) {
  //     chartRef.current.chart.exportChart({ 
  //       type: 'image/png',
  //       filename: `device_type`
  //     });
  //   }
  // };

  const handleExport = async () => {
    const chartContainer = document.getElementById("device-type1-highchart-container"); // wrap chart + legend in this div
    if (!chartContainer) return;

    const canvas = await html2canvas(chartContainer);
    const link = document.createElement("a");
    link.download = "device_type.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // Prepare chart options
  const getChartOptions = () => {
    const chartData = deviceData.map(d => ({
      name: d.device,
      y: d.percentage,
      count: d.count,
      color: deviceColors[d.device.toLowerCase()] || '#6366f1'
    }));

    return {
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
              {point.count}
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
          name: "Device",
          data: chartData,
        },
      ],
      credits: { enabled: false },
      exporting: { enabled: false }
    };
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // CSV Export for pie chart data
  // const handleExportCSV = () => {
  //   const header = "Device,Percentage,Count\n";
  //   const rows = deviceData.map(d => `${d.device},${d.percentage}%,${d.count}`).join("\n");
  //   const csv = header + rows;
  //   const blob = new Blob([csv], { type: "text/csv" });
  //   const url = URL.createObjectURL(blob);
  //   const a = document.createElement("a");
  //   a.href = url;
  //   a.download = "device_type_stats.csv";
  //   document.body.appendChild(a);
  //   a.click();
  //   document.body.removeChild(a);
  //   URL.revokeObjectURL(url);
  // };

  const dropdownOptions = [
    { label: "Views", value: "view" },
    { label: "Clicks", value: "click" },
    { label: "Shares", value: "share" },
  ];

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col w-full overflow-hidden min-h-[500px]">
        <div className="flex items-center justify-center h-full flex-grow">
          <div className="text-lg">Loading Device Types...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 w-full">
          
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#10b981] p-2 flex items-center justify-center w-8 h-8">
              <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4.24886V3.99886C4 3.06544 4 2.59838 4.18166 2.24186C4.34144 1.92826 4.59623 1.67348 4.90983 1.51369C5.26635 1.33203 5.73341 1.33203 6.66683 1.33203H13.8335C14.7669 1.33203 15.233 1.33203 15.5895 1.51369C15.9031 1.67348 16.1587 1.92826 16.3185 2.24186C16.5 2.59803 16.5 3.06453 16.5 3.99612V9.50127C16.5 10.4329 16.5 10.8987 16.3185 11.2549C16.1587 11.5685 15.9033 11.8241 15.5897 11.9839C15.2335 12.1654 14.7675 12.1654 13.8359 12.1654H7.75M1.5 11.9989V7.33219C1.5 6.39877 1.5 5.93171 1.68166 5.5752C1.84144 5.26159 2.09623 5.00681 2.40983 4.84702C2.76635 4.66536 3.23341 4.66536 4.16683 4.66536H4.66683C5.60025 4.66536 6.06631 4.66536 6.42283 4.84702C6.73643 5.00681 6.99207 5.26159 7.15186 5.5752C7.33333 5.93137 7.33333 6.39786 7.33333 7.32946V12.0013C7.33333 12.9329 7.33333 13.3987 7.15186 13.7549C6.99207 14.0685 6.73643 14.3241 6.42283 14.4839C6.06666 14.6654 5.60084 14.6654 4.66924 14.6654H4.16409C3.23249 14.6654 2.766 14.6654 2.40983 14.4839C2.09623 14.3241 1.84144 14.0685 1.68166 13.7549C1.5 13.3983 1.5 12.9323 1.5 11.9989Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
            <div className="text-xl font-semibold text-gray-900">Device Type</div>
          </div>
          
          <div className="flex items-center justify-center gap-2">
            <div className="relative">
              <button
                className="rounded-xl border px-4 py-2 text-sm font-medium border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2"
                onClick={() => setOpen((v) => !v)}
              >
                {dropdownOptions.find((o) => o.value === selected)?.label}
                <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                  <path d="M4 6l4 4 4-4" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {open && (
                <div className="absolute right-0 mt-1 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {dropdownOptions.map((option) => (
                    <button
                      key={option.value}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                        selected === option.value ? "bg-gray-100 font-semibold" : ""
                      }`}
                      onClick={() => handleSelect(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              className="p-2 w-9 h-9 rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center justify-center"
              onClick={handleExport}
              title="Export as CSV"
            >
              <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.50065 4L8.00065 1.5M8.00065 1.5L10.5007 4M8.00065 1.5V9.83333M3.83418 7.33333C3.05761 7.33333 2.66932 7.33333 2.36304 7.4602C1.95466 7.62936 1.63001 7.95401 1.46085 8.36239C1.33398 8.66867 1.33398 9.05676 1.33398 9.83333V13.8333C1.33398 14.7668 1.33398 15.2331 1.51564 15.5897C1.67543 15.9033 1.93021 16.1587 2.24382 16.3185C2.59999 16.5 3.06648 16.5 3.99808 16.5H12.0036C12.9352 16.5 13.401 16.5 13.7572 16.3185C14.0708 16.1587 14.3261 15.9033 14.4858 15.5897C14.6673 15.2335 14.6673 14.7675 14.6673 13.8359V9.83333C14.6673 9.05677 14.6672 8.66867 14.5404 8.36239C14.3712 7.95401 14.0468 7.62936 13.6385 7.4602C13.3322 7.33333 12.9439 7.33333 12.1673 7.33333" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {(deviceData.length > 0) ? (

        <div className="flex flex-col w-full h-full items-center justify-center" id="device-type1-highchart-container">
          <div className="flex items-center justify-center w-full">
            <HighchartsReact
              highcharts={Highcharts}
              options={getChartOptions()}
              ref={chartRef}
            />
          </div>
          <div className="flex flex-col items-center relative legend">
            <div className="flex flex-col sm:flex-row justify-center gap-8 mt-4 w-full">
              {deviceData.map((device, index) => (
                <div key={device.device} className="flex items-center justify-between gap-2 p-4 bg-[#F4F4FF] rounded-xl w-full">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: deviceColors[device.device.toLowerCase()] || '#6366f1' }}
                    ></div>
                    <span className="text-sm text-gray-700 font-medium">
                      {device.device}
                    </span>
                  </div>
                  <span className="text-sm text-gray-900 font-semibold">
                    {Number(device.percentage).toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-center items-center text-gray-500">
          <div className="text-lg font-medium mb-2">No device data available</div>
          <div className="text-sm text-center">Device statistics will appear here when data is collected.</div>
        </div>
      )}
    </div>
  );
}
