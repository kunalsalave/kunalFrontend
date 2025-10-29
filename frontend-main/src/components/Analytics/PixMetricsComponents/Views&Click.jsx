import React, { useState, useRef, useEffect, useMemo } from "react";
import { useSelector } from 'react-redux';
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { analyticsAPI } from '../../../services/Analytic';

const markerBgColors = {
  View: '#6366f1',
  Clicks: '#f59e0b',
};

const detectTouchDevice = () => {
  // Only treat as touch device if maxTouchPoints is > 0 (not > 1)
  // AND there's no mouse or it's primarily touch
  return (
    (('ontouchstart' in window) || (navigator.maxTouchPoints > 0)) &&
    !window.matchMedia("(pointer: fine)").matches
  );
};

function getOptions(trendsData, period, maxVisiblePoints, isTouchDevice) {
  let categories, viewData, clickData;
  
  // Ensure trendsData is an array
  const dataArray = Array.isArray(trendsData) ? trendsData : [];
  
  if (dataArray.length === 0) {
    return {
      chart: { type: "areaspline", height: 400, backgroundColor: "#fff" },
      title: { text: "" },
      xAxis: { categories: [], labels: { style: { fontSize: '14px' } } },
      yAxis: { title: { text: null }, min: 0 },
      series: [
        { name: "View", data: [], color: "#6366f1" },
        { name: "Clicks", data: [], color: "#f59e0b" }
      ]
    };
  }

  if (period === 'daily') {
    categories = dataArray.map(d => {
      try {
        if (d.date) {
          const date = new Date(d.date);
          return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
        return 'Unknown';
      } catch (error) {
        console.error('Error processing daily date:', d, error);
        return 'Invalid Date';
      }
    });
    viewData = dataArray.map(d => d.page_view || 0);
    clickData = dataArray.map(d => d.pix_click || 0);
  } else if (period === 'weekly') {
    categories = dataArray.map(d => {
      try {
        if (d.weekStart) {
          const date = new Date(d.weekStart);
          return `Week ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
        }
        return 'Unknown Week';
      } catch (error) {
        console.error('Error processing weekly date:', d, error);
        return 'Invalid Week';
      }
    });
    viewData = dataArray.map(d => d.page_view || 0);
    clickData = dataArray.map(d => d.pix_click || 0);
  } else { // monthly
    categories = dataArray.map(d => {
      try {
        if (d.month && typeof d.month === 'string') {
          const [year, month] = d.month.split('-');
          const date = new Date(year, month - 1);
          return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        }
        return 'Unknown';
      } catch (error) {
        console.error('Error processing monthly date:', d, error);
        return 'Invalid Date';
      }
    });
    viewData = dataArray.map(d => d.pix_tab_view || 0);
    clickData = dataArray.map(d => d.pix_click || 0);
  }
  
  return {
    chart: {
      type: "areaspline",
      height: 400,
      backgroundColor: "#fff",
      reflow: true,
      panning: {
        enabled: true,
        type: 'x'
      },
      // Different panKey behavior for touch vs non-touch devices
      panKey: isTouchDevice ? undefined : 'shift',
      zooming: {
        type: 'x',
        mouseWheel: {
          enabled: false
        }
      }
    },
    navigator: {
      enabled: !isTouchDevice, // Disable navigator on touch devices
      height: 20,
      margin: 10
    },
    title: { text: "" },
    xAxis: {
      categories,
      tickmarkPlacement: 'on',
      gridLineColor: '#222',
      gridLineDashStyle: 'Dash',
      gridLineWidth: 0,
      title: { text: null },
      labels: { style: { fontSize: '14px' } },
      min: Math.max(categories.length - maxVisiblePoints, 0),
      max: categories.length - 1,
      scrollbar: {
        enabled: true,
        height: 10,
        buttonArrowColor: '#666',
        buttonBackgroundColor: '#f4f4f5',
        buttonBorderColor: '#d4d4d8',
        rifleColor: '#666',
        trackBackgroundColor: '#f4f4f5',
        trackBorderColor: '#d4d4d8'
      }
    },
    yAxis: {
      title: { text: null },
      min: 0,
      gridLineColor: '#222',
      gridLineDashStyle: 'Dash',
      gridLineWidth: 1
    },
    tooltip: {
      shared: true,
      valueSuffix: '',
      backgroundColor: 'transparent',
      borderColor: '#e5e7eb',
      borderRadius: 12,
      style: {
        color: '#222',
        fontWeight: 500,
        fontSize: '16px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
      },
      shadow: false,
      useHTML: true,
      followTouchMove: isTouchDevice ? false : true,
      hideDelay: isTouchDevice ? 1000 : 100,
      animation: {
        duration: 150
      },
      formatter: function() {
        let s = `<div style='padding:12px 16px; border-radius:12px; background:#fff; border:1px solid #e5e7eb; box-shadow:0 2px 8px rgba(0,0,0,0.08); min-width:160px;'>`;
        s += `<div style='font-weight:700; margin-bottom:8px; font-size:15px;'>${categories[this.x]}</div>`;
        this.points.forEach(function(point) {
          let bg = markerBgColors[point.series.name] || '#222';
          s += `<div style='display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;'>`;
          s += `<span style='width:14px;height:14px;display:inline-block;background:${bg};border-radius:50%;margin-right:8px;'></span>`;
          s += `<span style='font-weight:500;font-size:14px;flex:1;text-align:left;'>${point.series.name}</span>`;
          s += `<span style='font-weight:500;font-size:14px;text-align:right;'>${point.y.toLocaleString()}</span>`;
          s += `</div>`;
        });
        s += `</div>`;
        return s;
      }
    },
    plotOptions: {
      areaspline: {
        fillOpacity: 0.3,
        marker: {
          enabled: true,
          radius: 12,
          symbol: 'url'
        },
        // Different tracking behavior for touch vs mouse
        stickyTracking: !isTouchDevice,
        states: {
          hover: {
            enabled: true,
            halo: {
              size: 8
            }
          }
        }
      },
      series: {
        turboThreshold: 1000,
        allowPointSelect: false,
        states: {
          hover: {
            enabled: true
          },
          inactive: {
            enabled: false
          }
        }
      }
    },
    // Responsive configuration
    responsive: {
      rules: [{
        condition: {
          maxWidth: 768
        },
        chartOptions: {
          tooltip: {
            style: {
              fontSize: '14px'
            }
          },
          plotOptions: {
            areaspline: {
              marker: {
                radius: 6
              }
            }
          }
        }
      }]
    },
    series: [
      {
        name: "View",
        data: viewData,
        color: "#6366f1",
        fillColor: {
          linearGradient: [0, 0, 0, 300],
          stops: [
            [0, 'rgba(99,102,241,0.5)'],
            [1, 'rgba(99,102,241,0)']
          ]
        },
        marker: {
          symbol: 'circle',
          radius: 8,
          fillColor: '#6366f1',
          lineColor: '#fff',
          lineWidth: 2
        }
      },
      {
        name: "Clicks",
        data: clickData,
        color: "#f59e0b",
        fillColor: {
          linearGradient: [0, 0, 0, 300],
          stops: [
            [0, 'rgba(245,158,11,0.5)'],
            [1, 'rgba(245,158,11,0)']
          ]
        },
        marker: {
          symbol: 'circle',
          radius: 8,
          fillColor: '#f59e0b',
          lineColor: '#fff',
          lineWidth: 2
        }
      }
    ],
    credits: { enabled: false },
    // Add legend configuration
    legend: {
      enabled: true,
      align: 'center',
      verticalAlign: 'bottom',
      layout: 'horizontal',
      itemStyle: {
        color: '#666666',
        fontWeight: 'normal',
        fontSize: '12px'
      },
      symbolRadius: 6,
      itemDistance: 20
    },
    exporting: { enabled: false }
  };
}

export default function ViewsandClicksTrend({ dateRange, customStartDate, customEndDate }) {
  const { username } = useSelector(state => state.auth);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selected, setSelected] = useState('daily');
  const [trendsData, setTrendsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const chartRef = useRef(null);

  const [maxVisiblePoints, setMaxVisiblePoints] = useState(20);

  const [isTouchDevice, setIsTouchDevice] = useState(false);
  
    useEffect(() => {
      setIsTouchDevice(detectTouchDevice());
    }, []);
  
     useEffect(() => {
      const handleResize = () => {
        const width = window.innerWidth;
        if (width > 1200) setMaxVisiblePoints(20);
        else if (width > 800) setMaxVisiblePoints(15);
        else setMaxVisiblePoints(10);
      };
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

  
  // const dropdownOptions = [
  //   { label: 'Daily', value: 'daily' },
  //   { label: 'Weekly', value: 'weekly' },
  //   { label: 'Monthly', value: 'monthly' },
  // ];

  console.log("date range in pix metrics", (new Date(customEndDate) - new Date(customStartDate))/(1000 * 60 * 60 * 24))

  const dropdownOptions = useMemo(() => {
    if (customStartDate && customEndDate) {
      const diffDays =
        (new Date(customEndDate) - new Date(customStartDate)) /
        (1000 * 60 * 60 * 24);

      if (diffDays <= 14) {
        return [{ label: "Daily", value: "daily" }];
      } else if (diffDays <= 30) {
        return [
          { label: "Daily", value: "daily" },
          { label: "Weekly", value: "weekly" }
        ];
      } 
      else {
        return [
          { label: "Daily", value: "daily" },
          { label: "Weekly", value: "weekly" },
          { label: "Monthly", value: "monthly" }
        ];
      }
    }

    switch (dateRange) {
      case "7daysAgo":
        return [{ label: "Daily", value: "daily" }];
      case "30daysAgo":
        return [
          { label: "Daily", value: "daily" },
          { label: "Weekly", value: "weekly" }
        ];
      case "90daysAgo":
        return [
          { label: "Daily", value: "daily" },
          { label: "Weekly", value: "weekly" },
          { label: "Monthly", value: "monthly" }
        ];
      default:
        return [
          { label: "Daily", value: "daily" },
          { label: "Weekly", value: "weekly" },
          { label: "Monthly", value: "monthly" }
        ];
    }
  }, [dateRange, customStartDate, customEndDate]);

    useEffect(() => {
    if (!dropdownOptions.find(opt => opt.value === selected)) {
      setSelected(dropdownOptions[0].value);
    }
  }, [dropdownOptions, selected]);

  // Fetch trends data from backend
  useEffect(() => {
    const fetchTrends = async () => {
      if (!username) {
        setError('Username is required');
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);

      try {
        console.log('Fetching trends for:', { username, period: selected });
        const response = await analyticsAPI.getTrends(username, selected, customStartDate, customEndDate, dateRange);
        console.log('Raw API response:', response);

        if (response.success) {
          // Handle different response structures
          let data = response.data;
          if (data && typeof data === 'object' && !Array.isArray(data)) {
            // If data is an object, check for common array properties
            data = data.trends || data.data || data.results || [];
          }
          
          console.log('Processed trends data:', data);
          setTrendsData(Array.isArray(data) ? data : []);
        } else {
          setError(response.message || 'Failed to fetch trends data');
          setTrendsData([]);
        }
      } catch (err) {
        console.error('Fetch trends error:', err);
        setError(err.message || 'Failed to fetch trends data');
        setTrendsData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrends();
  }, [username, selected, customEndDate, dateRange]);

  // const handleExport = () => {
  //   if (chartRef.current && chartRef.current.chart) {
  //     chartRef.current.chart.exportChart({ type: 'image/png' });
  //   }
  // };

  const handleExport = () => {
    if (chartRef.current && chartRef.current.chart) {
      chartRef.current.chart.exportChart({ 
        type: 'image/png',
        filename: `trends_${selected}_chart`
      });
    }
  };

//   const handleExport = (pixData, period = "daily") => {
//   if (!pixData || pixData.length === 0) {
//     alert("No data available to export.");
//     return;
//   }

//   // Define CSV headers
//   const headers = ["Date", "Page Views", "Pix Clicks"];

//   // Map rows
//   const rows = pixData.map(d => [
//     d.date || "",
//     d.page_view ?? 0,
//     d.pix_click ?? 0,
//   ]);

//   // Build CSV string
//   const csvContent = [
//     headers.join(","), 
//     ...rows.map(r => r.join(","))
//   ].join("\n");

//   // Create Blob and trigger download
//   const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//   const url = URL.createObjectURL(blob);

//   const link = document.createElement("a");
//   link.href = url;
//   link.setAttribute("download", `pix_trends_${period}.csv`);
//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);
// };


  const handleSelect = (value) => {
    setSelected(value);
    setDropdownOpen(false);
  };

  // const options = getOptions(trendsData, selected);

  const options = getOptions(trendsData, selected, maxVisiblePoints, isTouchDevice);


  // Get description based on period
  const getDescription = () => {
    switch (selected) {
      case 'daily':
        return 'Growth trend for last 50 days';
      case 'weekly':
        return 'Growth trend for last 6 weeks';
      case 'monthly':
        return 'Growth trend for last 6 months';
      default:
        return 'Growth trend data';
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col w-full overflow-hidden" style={{ height: 500 }}>
        <div className="flex items-center justify-center h-full">
          <div className="text-lg">Loading trends data...</div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col w-full overflow-hidden" style={{ height: 500 }}>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="text-red-600 text-lg font-semibold mb-2">API Error</div>
            <div className="text-red-500 mb-4">{error}</div>
            <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
              <div className="font-medium mb-2">Debug Information:</div>
              <div>• Endpoint: /api/analytics/{username}/trends</div>
              <div>• This endpoint needs to be implemented on the backend</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col w-full overflow-hidden min-h-[500px]">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span style={{ background: '#F15A8A', borderRadius: '12px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.6677 5.83203L11.7959 10.7799C11.7084 10.8688 11.6642 10.9133 11.625 10.9484C10.9922 11.5148 10.0353 11.5148 9.40251 10.9484C9.36333 10.9133 9.31876 10.8689 9.23121 10.7799C9.14368 10.691 9.09988 10.6466 9.06071 10.6115C8.42791 10.0451 7.47062 10.0451 6.83782 10.6115C6.79874 10.6465 6.75509 10.6908 6.66797 10.7793L3.33398 14.1654M16.6677 5.83203L16.6673 10.832M16.6677 5.83203H11.6673" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="text-lg md:text-xl lg:text-2xl font-bold">Views and Clicks Trend</span>
        </div>
        {/* Dropdown and Export */}
        <div className="flex items-center gap-2">
          {/* Dropdown */}
          <div style={{ position: "relative" }}>
            <button
              className="px-3 sm:px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2"
              style={{ minWidth: 90, cursor: "pointer" }}
              onClick={() => setDropdownOpen((v) => !v)}
            >
              {dropdownOptions.find((o) => o.value === selected)?.label}
              <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                <path d="M4 6l4 4 4-4" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {dropdownOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${selected === option.value ? "bg-gray-100 font-semibold" : ""}`}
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
            onClick={() => handleExport(trendsData)}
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
      <div className="text-sm text-gray-500 mb-2">
        {getDescription()}
      </div>
      <div style={{ width: '100%', overflow: 'hidden'}}>
        <HighchartsReact highcharts={Highcharts} options={options} containerProps={{ style: { height: '100%', width: '100%' } }} ref={chartRef} />
        <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "8px", textAlign: "center" }}>
          {isTouchDevice
            ? "Tip: Hold and drag to move the chart"
            : "Tip: Hold Shift and drag to move the chart"}
        </p>
      </div>
    </div>
  );}