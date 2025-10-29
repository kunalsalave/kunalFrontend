import { useEffect, useState, useRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import analyticsAPI from "../../../services/Analytic";
import html2canvas from "html2canvas";

export default function Source({ username, dateRange }) {
  const [sourceData, setSourceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const chartRef = useRef(null)

  const fetchSourceData = async (username) => {
    setLoading(true);
    try {
      const res = await analyticsAPI.getPageViewSource(username);
      console.log("sourcedata", res);
      if (res.success && res.data) {
        // Transform API response into chart-friendly format
        const transformedData = [
          {
            source: "QR Scan",
            count: res.data.qrCount || 0,
            percentage: res.data.percentQR || 0,
          },
          {
            source: "SocialAddress Link",
            count: res.data.normalPageViews || 0,
            percentage: res.data.percentNormal || 0,
          },
        ];
        setSourceData(transformedData);
      }
    } catch (error) {
      console.log("Error fetching source data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSourceData(username);
  }, [username]);

  const sourceColors = {
    "qr scan": "#6366f1", // Blue for QR Scan
    "socialaddress link": "#10b981", // Green for SocialAddress Link
  };

  // Prepare chart options
  const getChartOptions = () => {
    const chartData = sourceData.map((d) => ({
      name: d.source,
      y: d.percentage,
      count: d.count,
      color: sourceColors[d.source.toLowerCase()] || "#6366f1",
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
            <span style="margin-left:8px; color:#555;">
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
          innerSize: "70%",
          borderWidth: 0,
          dataLabels: { enabled: false },
          states: { hover: { enabled: true, brightness: 0.08 } },
          showInLegend: false,
        },
      },
      series: [
        {
          name: "Source",
          data: chartData,
        },
      ],
      credits: { enabled: false },
      exporting: { enabled: false }
    };
  };

//   const handleExport = () => {
//   if (chartRef.current && chartRef.current.chart) {
//     chartRef.current.chart.exportChart({ 
//       type: 'image/png',
//       filename: `source`
//     });
//   }
// };

  const handleExport = async () => {
    const chartContainer = document.getElementById("source-device-highchart-container"); // wrap chart + legend in this div
    if (!chartContainer) return;

    const canvas = await html2canvas(chartContainer);
    const link = document.createElement("a");
    link.download = "source_device.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // CSV Export
  // const handleExportCSV = () => {
  //   const header = "Source,Percentage,Count\n";
  //   const rows = sourceData
  //     .map((d) => `${d.source},${d.percentage}%,${d.count}`)
  //     .join("\n");
  //   const csv = header + rows;
  //   const blob = new Blob([csv], { type: "text/csv" });
  //   const url = URL.createObjectURL(blob);
  //   const a = document.createElement("a");
  //   a.href = url;
  //   a.download = "source_stats.csv";
  //   document.body.appendChild(a);
  //   a.click();
  //   document.body.removeChild(a);
  //   URL.revokeObjectURL(url);
  // };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col w-full overflow-hidden min-h-[500px]">
        <div className="flex items-center justify-center h-full flex-grow">
          <div className="text-lg">Loading Device Source data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 w-full h-fit sm:min-h-full flex flex-col">
      <div className="flex justify-between items-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#10b981] p-2 flex items-center justify-center w-8 h-8">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.834 14.6654H14.6673M11.334 14.6654H9.66732V12.1654M12.1673 12.1654H14.6673V9.66536H13.834M9.66732 9.66536H11.334M1.33398 12.1651C1.33398 11.3886 1.33398 11.0003 1.46085 10.694C1.63001 10.2856 1.95425 9.96139 2.36263 9.79223C2.66892 9.66536 3.0572 9.66536 3.83377 9.66536C4.61034 9.66536 4.99905 9.66536 5.30534 9.79223C5.71372 9.96139 6.03787 10.2856 6.20703 10.694C6.3339 11.0003 6.3339 11.3888 6.3339 12.1654C6.3339 12.9419 6.3339 13.3302 6.20703 13.6365C6.03787 14.0449 5.71372 14.3693 5.30534 14.5384C4.99905 14.6653 4.61034 14.6653 3.83377 14.6653C3.0572 14.6653 2.66891 14.6653 2.36263 14.5384C1.95425 14.3693 1.63001 14.0451 1.46085 13.6367C1.33398 13.3304 1.33398 12.9417 1.33398 12.1651ZM9.66732 3.83182C9.66732 3.05525 9.66732 2.66696 9.79418 2.36068C9.96334 1.9523 10.2876 1.62806 10.696 1.4589C11.0022 1.33203 11.3905 1.33203 12.1671 1.33203C12.9437 1.33203 13.3324 1.33203 13.6387 1.4589C14.0471 1.62806 14.3712 1.9523 14.5404 2.36068C14.6672 2.66696 14.6672 3.05546 14.6672 3.83203C14.6672 4.6086 14.6672 4.99689 14.5404 5.30317C14.3712 5.71155 14.0471 6.03592 13.6387 6.20508C13.3324 6.33195 12.9437 6.33195 12.1671 6.33195C11.3905 6.33195 11.0022 6.33195 10.696 6.20508C10.2876 6.03592 9.96334 5.71177 9.79418 5.30339C9.66732 4.9971 9.66732 4.60839 9.66732 3.83182ZM1.33398 3.83182C1.33398 3.05525 1.33398 2.66696 1.46085 2.36068C1.63001 1.9523 1.95425 1.62806 2.36263 1.4589C2.66892 1.33203 3.0572 1.33203 3.83377 1.33203C4.61034 1.33203 4.99905 1.33203 5.30534 1.4589C5.71372 1.62806 6.03787 1.9523 6.20703 2.36068C6.3339 2.66696 6.3339 3.05546 6.3339 3.83203C6.3339 4.6086 6.3339 4.99689 6.20703 5.30317C6.03787 5.71155 5.71372 6.03592 5.30534 6.20508C4.99905 6.33195 4.61034 6.33195 3.83377 6.33195C3.0572 6.33195 2.66891 6.33195 2.36263 6.20508C1.95425 6.03592 1.63001 5.71177 1.46085 5.30339C1.33398 4.9971 1.33398 4.60839 1.33398 3.83182Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
            <div className="text-lg sm:text-xl font-semibold text-gray-900">Source</div>
          </div>
          <div className="text-xs sm:text-sm text-gray-500">Device Preference</div>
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

      {(!sourceData || sourceData.every((s) => s.count === 0)) ? (
        <div className="flex-1 flex flex-col justify-center items-center text-gray-500">
          <div className="text-lg font-medium mb-2">No source data available</div>
          <div className="text-sm text-center">
            Source statistics will appear here when data is collected.
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center relative flex-col" id="source-device-highchart-container">
          <div className="flex flex-col sm:flex-row justify-center w-full">
            <HighchartsReact highcharts={Highcharts} options={getChartOptions()} ref={chartRef}/>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-8 mt-4 w-full legend">
            {sourceData.map((source) => (
              <div key={source.source} className="w-full flex items-center justify-between gap-2 bg-[#F4F4FF] p-4 rounded-xl">
                <div className="flex items-center justify-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      backgroundColor:
                        sourceColors[source.source.toLowerCase()] || "#6366f1",
                    }}
                  ></div>
                  <span className="text-sm text-gray-700 font-medium ">
                    {source.source}
                  </span>
                </div>
                <span className="text-sm text-gray-900 font-semibold">
                  {source.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
