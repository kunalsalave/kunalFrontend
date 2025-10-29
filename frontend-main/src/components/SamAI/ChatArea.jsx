import React, { useState, useEffect, useMemo, useRef } from 'react'
import { CircularProgress } from '@heroui/react'
import ReactMarkdown from 'react-markdown'
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Tabs, Tab, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";
import { ChevronDown } from 'lucide-react';
import { ga4Api } from '../../services/ga4';

// ---------- Table Component ----------
const DataTable = ({ data, visualisation_metadata }) => {
  if (!data || data.length === 0) return <p>No data available</p>;

  const columnNames = visualisation_metadata[0]?.columnNames || {};

  const headers = Object.keys(data[0]);

  return (
    <div
      className="mt-2 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent"
      style={{
        scrollbarWidth: "thin",
        scrollbarColor: "gray transparent", // for Firefox
      }}
    >
      <Table
        aria-label="Data Table"
        isStriped
        classNames={{
          base: "min-w-full",
          thead: "sticky top-0 z-10 bg-white",
          wrapper: "overflow-visible", // allows sticky to work
        }}
      >
        <TableHeader>
          {headers.map((header) => (
            <TableColumn
              key={header}
              className="font-semibold text-sm border-b "
            >
              {columnNames[header] || header}
            </TableColumn>
          ))}
        </TableHeader>
        <TableBody>
          {data.map((row, i) => (
            <TableRow key={i}>
              {headers.map((header) => (
                <TableCell key={header} className="text-sm py-2">
                  {row[header]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};


const ChartMessage = ({ isUser = false, sampleData, visualisation_metadata }) => {
  console.log("Visualization metadata:", visualisation_metadata);
  console.log("Sample data:", sampleData);

  const chartRef = useRef(null);

  // ✅ Parse and sanitize data
  function preprocessData(data) {
    if (!Array.isArray(data)) return [];

    return data.map((item) => {
      const newItem = { ...item };

      // Convert eventCount to Number if exists
      if ("eventCount" in newItem) {
        newItem.eventCount = Number(newItem.eventCount);
      }

      // Convert date from yyyymmdd to dd-mm-yyyy if exists
      if ("date" in newItem && /^\d{8}$/.test(newItem.date)) {
        const year = newItem.date.slice(0, 4);
        const month = newItem.date.slice(4, 6);
        const day = newItem.date.slice(6, 8);
        newItem.date = `${day}-${month}-${year}`;
      }

      return newItem;
    });
  }

  const data = preprocessData(sampleData);

  const metadata = visualisation_metadata?.[0] || {};

  console.log("metadata", metadata)

  const {
    chartType: defaultChartType = "line",
    xAxis: defaultX = Object.keys(data[0] || {})[0],
    yAxis: defaultY = "eventCount",
    columnNames = {},
  } = metadata;

  // ✅ Initialize state
  const [xKey, setXKey] = useState(defaultX);
  const [yKey, setYKey] = useState(defaultY);
  const [chartType, setChartType] = useState(defaultChartType);
  const [activeTab, setActiveTab] = useState("chart");

  console.log("x and y axis", xKey, yKey)

  // ✅ Update states if metadata changes dynamically
  useEffect(() => {
    setChartType(defaultChartType);
    setXKey(defaultX);
    setYKey(defaultY);
  }, [defaultChartType, defaultX, defaultY]);

  const actualKeys = Object.keys(data[0] || {});
  const xOptions = actualKeys.filter((col) => col);
  const yOptions = actualKeys.filter((col) => col);

  const isTouchDevice = typeof window !== "undefined" && "ontouchstart" in window;
  const maxVisiblePoints = 10;

  const chartOptions = useMemo(() => {
    const categories = data.map((d) => d[xKey]);
    const seriesData = data.map((d) => Number(d[yKey]) || 0);

    return {
      chart: {
        type: chartType === "bar" ?  "column" : "line",
        height: 400,
        backgroundColor: "transparent",
        reflow: true,
        panning: { enabled: true, type: "x" },
        panKey: isTouchDevice ? undefined : "shift",
        zooming: { type: "x", mouseWheel: { enabled: false } },
      },

      navigator: {
        enabled: !isTouchDevice,
        height: 20,
        margin: 10,
      },

      title: {
        text: `${columnNames[yKey] || yKey} vs ${columnNames[xKey] || xKey}`,
        style: {
          color: isUser ? "white" : "black",
          fontSize: "16px",
          fontWeight: "600",
        },
      },

      xAxis: {
        categories,
        tickmarkPlacement: "on",
        gridLineColor: "#e5e7eb",
        gridLineDashStyle: "Dash",
        gridLineWidth: 1,
        title: { text: columnNames[xKey] || xKey },
        labels: { style: { fontSize: "13px" } },
        min: Math.max(categories.length - maxVisiblePoints, 0),
        max: categories.length - 1,
        scrollbar: {
          enabled: true,
          height: 10,
          buttonArrowColor: "#666",
          buttonBackgroundColor: "#f4f4f5",
          buttonBorderColor: "#d4d4d8",
          rifleColor: "#666",
          trackBackgroundColor: "#f4f4f5",
          trackBorderColor: "#d4d4d8",
        },
      },

      yAxis: {
        title: { text: columnNames[yKey] || yKey },
        min: 0,
        gridLineColor: "#e5e7eb",
        gridLineDashStyle: "Dash",
        gridLineWidth: 1,
        labels: { style: { fontSize: "13px" } },
      },

      tooltip: {
        shared: true,
        backgroundColor: "transparent",
        borderColor: "#e5e7eb",
        borderRadius: 12,
        shadow: false,
        style: {
          color: "#222",
          fontWeight: 500,
          fontSize: "14px",
        },
        useHTML: true,
        followTouchMove: !isTouchDevice,
        hideDelay: isTouchDevice ? 1000 : 100,
        animation: { duration: 150 },
        formatter: function () {
          let s = `<div style='padding:12px 16px; border-radius:12px; background:#fff; border:1px solid #e5e7eb; box-shadow:0 2px 8px rgba(0,0,0,0.08); min-width:160px;'>`;
          s += `<div style='font-weight:700; margin-bottom:8px; font-size:15px;'>${categories[this.x]}</div>`;
          this.points.forEach(function (point) {
            s += `<div style='display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;'>`;
            s += `<span style='font-weight:500;font-size:14px;'>${point.series.name}:</span>`;
            s += `<span style='font-weight:500;font-size:14px;text-align:right;'>${point.y.toLocaleString()}</span>`;
            s += `</div>`;
          });
          s += `</div>`;
          return s;
        },
      },

      plotOptions: {
        series: {
          turboThreshold: 1000,
          allowPointSelect: false,
          marker: {
            enabled: true,
            radius: 6,
          },
          states: {
            hover: { enabled: true },
            inactive: { enabled: false },
          },
        },
      },

      responsive: {
        rules: [
          {
            condition: { maxWidth: 768 },
            chartOptions: {
              tooltip: { style: { fontSize: "12px" } },
              plotOptions: { series: { marker: { radius: 4 } } },
            },
          },
        ],
      },

      series: [
        {
          name: columnNames[yKey] || yKey,
          data: seriesData,
          color: "#6366f1",
          fillColor: {
            linearGradient: [0, 0, 0, 300],
            stops: [
              [0, "rgba(99,102,241,0.5)"],
              [1, "rgba(99,102,241,0)"],
            ],
          },
          marker: {
            symbol: "circle",
            radius: 6,
            fillColor: "#6366f1",
            lineColor: "#fff",
            lineWidth: 2,
          },
        },
      ],

      credits: { enabled: false },
      exporting: { enabled: false },
    };
  }, [chartType, xKey, yKey, data, columnNames, isUser, isTouchDevice]);

  const handleTableExport = () => {
    if (!data || data.length === 0) {
      alert("No data to export!");
      return;
    }

    // Get the column name mapping from metadata
    const columnNames = visualisation_metadata[0]?.columnNames || {};

    // Extract headers from the first object, using mapped column names if available
    const headers = Object.keys(data[0]).map(
      key => columnNames[key] || key
    );

    // Convert data array to CSV string
    const csvRows = [
      headers.join(","), // header row
      ...data.map(row =>
        Object.keys(row)
          .map(key => {
            const value = row[key] !== undefined && row[key] !== null ? String(row[key]) : "";
            const escaped = value.replace(/"/g, '""'); // escape quotes
            return `"${escaped}"`; // wrap each field in quotes
          })
          .join(",")
      ),
    ];

    const csvString = csvRows.join("\n");

    // Create a Blob and trigger download
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "data.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleChartExport = () => {
    console.log("chart ref object", chartRef)
    if (chartRef.current && chartRef.current.chart) {
      chartRef.current.chart.exportChart({ 
        type: 'image/png',
        filename: `chart`
      });
    }
  }

  return (
    <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} mb-4`}>
      <div
        className={`flex items-start gap-3 max-w-[100%] ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* Avatar */}
        <div className="flex-shrink-0">
          {isUser ? (
            <div className="w-8 h-8 bg-[#605BFF] rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
          ) : (
            <img src="/assets/AISection/SamLogo.svg" alt="Sam" className="w-8 h-8" />
          )}
        </div>

        {/* Chart Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl ${
            isUser
              ? "bg-[#605BFF] text-white rounded-br-sm"
              : "bg-white border border-gray-200 text-gray-900 rounded-bl-sm"
          }`}
        >
          {/* Tabs */}
          <div className="flex items-center justify-between mb-3">
            <Tabs
              aria-label="Data view"
              selectedKey={activeTab}
              onSelectionChange={setActiveTab}
              radius="full"
              variant="light"
              className="mb-3"
            >
              <Tab key="chart" title="Chart" />
              <Tab key="table" title="Table" />
            </Tabs>
            {activeTab === "table" && (
              <Button
                className="rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5]"
                data-focus="border border-[#D4D4D8] bg-[#F4F4F5]"
                onPress={handleTableExport}
                isIconOnly
                title="Export as CSV"
                style={{ width: 36, height: 36 }}
              >
                <svg
                  width="16"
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
              </Button>
            )}
          </div>

          {/* Chart Options */}
          {activeTab === "chart" && (
            <div className="flex items-center flex-wrap gap-2 mb-3">
              <Button
                size="sm"
                onPress={() => setChartType("line")}
                color={chartType === "line" ? "primary" : "default"}
              >
                Line
              </Button>
              <Button
                size="sm"
                onPress={() => setChartType("bar")}
                color={(chartType === "bar") ? "primary" : "default"}
              >
                Bar
              </Button>

              {/* X-Axis Dropdown */}
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium">X:</span>
                <Dropdown>
                  <DropdownTrigger>
                    <Button size="sm" variant="flat" endContent={<ChevronDown size={18} />}>
                      {columnNames[xKey] || xKey}
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu onAction={(key) => setXKey(key)}>
                    {xOptions.map((col) => (
                      <DropdownItem key={col}>
                        {columnNames[col] || col}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              </div>

              {/* Y-Axis Dropdown */}
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium">Y:</span>
                <Dropdown>
                  <DropdownTrigger>
                    <Button size="sm" variant="flat" endContent={<ChevronDown size={18} />}>
                      {columnNames[yKey] || yKey}
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu onAction={(key) => setYKey(key)}>
                    {yOptions.map((col) => (
                      <DropdownItem key={col}>
                        {columnNames[col] || col}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              </div>

              {/* Export */}
              <Button
                className="ml-2 p-2 rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5]"
                data-focus="border border-[#D4D4D8] bg-[#F4F4F5]"
                onPress={handleChartExport}
                isIconOnly
                title="Export as CSV"
                style={{ width: 36, height: 36 }}
              >
                <svg
                  width="16"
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
              </Button>
            </div>
          )}

          {/* Chart or Table */}
          {activeTab === "chart" ? (
            <div className="w-full max-w-[70vw] sm:max-w-md">
              <HighchartsReact highcharts={Highcharts} options={chartOptions} ref={chartRef} />
            </div>
          ) : (
            <DataTable data={data} visualisation_metadata={visualisation_metadata} />
          )}
        </div>
      </div>
    </div>
  );
};

// ---------- SAMPLE USAGE ----------
const sampleData = [
  { Month: "Jan", Sales: 120, Profit: 30 },
  { Month: "Feb", Sales: 150, Profit: 45 },
  { Month: "Mar", Sales: 170, Profit: 50 },
  { Month: "Apr", Sales: 140, Profit: 35 },
  { Month: "May", Sales: 190, Profit: 60 },
  { Month: "Jun", Sales: 210, Profit: 80 },
  { Month: "Jul", Sales: 230, Profit: 90 },
  { Month: "Aug", Sales: 250, Profit: 100 },
  { Month: "Sep", Sales: 220, Profit: 70 },
  { Month: "Oct", Sales: 260, Profit: 110 },
];


const ImageMessage = ({ isUser, images }) => {
    return (
        <div className="space-y-2 w-full">
            {images.map((image, index) => (
                <div key={index} className={`flex flex-col ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex items-end gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                        {/* Avatar */}
                        <div className="flex-shrink-0">
                            {isUser ? (
                                <div className="w-8 h-8 bg-[#605BFF] rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm font-medium">U</span>
                                </div>
                            ) : (
                                <img src="/assets/AISection/SamLogo.svg" alt="Sam" className="w-8 h-8" />
                            )}
                        </div>
                        {/* Image bubble */}
                        <div className={`px-4 py-3 rounded-2xl ${isUser
                            ? 'bg-[#605BFF] text-white rounded-br-sm'
                            : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm'
                            }`}>
                            {/* Responsive wrapper: limit width on small screens while keeping aspect ratio */}
                            <div className="w-full max-w-[70vw] sm:max-w-sm">
                                <img src={image} alt={`Chat image ${index}`} className="w-full h-auto rounded-lg" />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

const ChatMessage = ({ message, isUser, timestamp, images, data, visualisation_metadata, ga_queries }) => {
    // skip rendering if message is empty string and no images
    const [queryResult, setQueryResult] = useState({})
    
    console.log("data in each chat message:", visualisation_metadata, ga_queries, data);
    
    useEffect(() => {
      const runGA4Queries = async () => {
        if (!ga_queries || !Array.isArray(ga_queries) || ga_queries.length === 0) return;

        try {
          const res = await ga4Api.executeGA4Queries(ga_queries);
          console.log("execution status", res);

          if (res.success) {
            setQueryResult(res.data.results[0] || {}); // save results for rendering
            console.log("GA4 query results:", res.data.results[0]);
          }
        } catch (err) {
          console.error("Error executing GA4 queries:", err);
        }
      };

      runGA4Queries();
    }, [ga_queries]);
    

    
    if ((!message || message.toString().trim() === '') && !(images && images.length > 0)) return null;

    return (
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} mb-4`}>
            {/* Main message with avatar and text */}
            <div className={`flex items-start gap-3 max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className="flex-shrink-0">
                    {isUser ? (
                        <div className="w-8 h-8 bg-[#605BFF] rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">U</span>
                        </div>
                    ) : (
                        <img src="/assets/AISection/SamLogo.svg" alt="Sam" className="w-8 h-8" />
                    )}
                </div>

                {/* Message bubble */}
                <div
                    className={`px-4 py-3 rounded-2xl ${isUser
                        ? 'bg-[#605BFF] text-white rounded-br-sm'
                        : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm'
                        }`}
                >
                    <div className={`text-sm leading-relaxed ${isUser ? 'text-white' : ''}`}>
                        <ReactMarkdown>{message}</ReactMarkdown>
                    </div>
                    {timestamp && (
                        <p className={`text-xs mt-1 ${isUser ? 'text-blue-100' : 'text-gray-500'}`}>
                            {timestamp}
                        </p>
                    )}
                </div>
            </div>

            {/* {!isUser && (<div className={`mt-2`}>
                <ChartMessage isUser={false} sampleData={sampleData} />
            </div>)} */}

            
            {/* Images below the message */}
            {images && images.length > 0 && (
                <div className={`mt-2`}>
                    <ImageMessage isUser={isUser} images={images.map(image => typeof image === 'string' ? image : image.url)} />
                </div>
            )}

            {(data) && (data.length > 0) && (
              <div className='mt-2'>
                <ChartMessage isUser={false} sampleData={convertAnalyticsToTableData(data[0])} visualisation_metadata={visualisation_metadata} />
              </div>
            )}

            {queryResult?.data?.length > 0 && (
              <div className='mt-2'>
                <ChartMessage
                  isUser={false}
                  sampleData={queryResult.data}
                  visualisation_metadata={visualisation_metadata}
                />
              </div>
            )}

        </div>
    )
}

function convertAnalyticsToTableData(response) {
  if (!response?.data || !Array.isArray(response.data)) return [];

  // Extract all possible keys (columns) from the data
  const columns = Object.keys(response.data[0]);

  // Convert each row object into uniform key-value mapping
  const tableData = response.data.map(item => {
    const row = {};
    columns.forEach(col => {
      row[col] = item[col];
    });
    return row;
  });

  return tableData;
}


const ChatArea = ({ messages = [], isAgentLoading = false, selectedUploadFiles = [] }) => {
    const chatEndRef = React.useRef(null);

    console.log("message in chatarea", messages)

    // React.useEffect(() => {
    //     if (chatEndRef.current) {
    //         chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    //     }
    // }, [messages.length, isAgentLoading]);

    // Scroll to bottom when messages are loaded (for chat selection)
    React.useEffect(() => {
        if (messages.length > 0 && chatEndRef.current) {
            // Use a small delay to ensure the DOM is updated
            const timeoutId = setTimeout(() => {
                chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
            }, 500);
            
            return () => clearTimeout(timeoutId);
        }
    }, [messages, isAgentLoading]);

    return (
        <div className="flex-1 w-full max-h-[60vh] md:max-h-[70vh] overflow-y-auto scrollbar-hide px-6 py-4 pb-8 gap-4 flex flex-col justify-start">
            {/* Chat messages area */}
            {messages.length !== 0 && (
                <div className="space-y-4">
                    {messages.map((message, index) => (
                        <ChatMessage
                            key={index}
                            message={message.message}
                            isUser={message.sender === 'user'}
                            timestamp={message.timestamp}
                            images={message.images}
                            data={message.data}
                            visualisation_metadata={message.visualisation_metadata || message.visualization_metadata}
                            ga_queries={message.ga_queries}
                        />

                    ))}
                    {isAgentLoading && (
                        <div className="flex justify-start mb-4">
                            <div className="flex items-start gap-3 max-w-[80%] flex-row">
                                <div className="flex-shrink-0">
                                    <img src="/assets/AISection/SamLogo.svg" alt="Sam" className="w-8 h-8" />
                                </div>
                                <div className="px-4 py-3 rounded-2xl bg-transparent text-gray-900 rounded-bl-sm">
                                    <p className="text-sm leading-relaxed animate-pulse">Working on it...</p>
                                    <div className='border-l border-[#A1A1AA] pl-3'>
                                        <div>
                                            <span className='text-sm leading-relaxed animate-pulse'>Analyzing current layout...</span>
                                        </div>
                                        <div>
                                            <span className='text-sm leading-relaxed animate-pulse'>Checking best practice...</span>
                                        </div>
                                        <div>
                                            <span className='text-sm leading-relaxed animate-pulse'>Preparing the layout...</span>
                                        </div>
                                        <div>
                                            <span className='text-sm leading-relaxed animate-pulse'>Optimizing colors...</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>
            )}
        </div>
    );
}

export default ChatArea