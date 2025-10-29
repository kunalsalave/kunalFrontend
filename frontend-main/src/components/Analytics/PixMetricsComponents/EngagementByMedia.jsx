import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import {analyticsAPI} from '../../../services/Analytic';
import html2canvas from "html2canvas";

export default function EngagementByMedia({ dateRange, customStartDate, customEndDate }) {
  const { username } = useSelector(state => state.auth);
  const chartRef = useRef(null);

  const [engagement, setEngagement] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEngagementData = async () => {
      try {
        setLoading(true);
        const response = await analyticsAPI.getEngagementByMediaTypeV2(username, dateRange, customStartDate, customEndDate);
        // const response = await axios.get(`/api/analytics/${username}/engagement`, {
        //   params: { range },
        // });
        console.log('Engagement data response:', response);

        if (response.data.success) {
          setEngagement(response.data.data);
        } else {
          console.error('API returned unsuccessful response');
          setEngagement([]);
        }
      } catch (error) {
        console.error('Failed to fetch engagement data:', error);
        setEngagement([]);
      } finally {
        setLoading(false);
      }
    };

    if (username) fetchEngagementData();
  }, [username, dateRange, customEndDate]);


  // if (loading) return <div>Loading engagement…</div>;

  const categories = engagement.map(e => e.mediaType);
  const clicks     = engagement.map(e => e.clicks);

  const options = {
    chart: { type: 'column', backgroundColor: '#fff', height: 320, style: { borderRadius: 20 } },
    title: { text: '' },
    xAxis: {
      categories,
      labels: { style: { fontSize: '15px', color: '#222' } },
      lineWidth: 0,
      tickWidth: 0,
    },
    yAxis: {
      min: 0,
      title: { text: null },
      gridLineColor: '#D1D5DB',
      gridLineDashStyle: 'Dash',
      gridLineWidth: 2,
      labels: { style: { fontSize: '13px', color: '#888' } },
    },
    legend: { enabled: false },
    tooltip: {
      useHTML: true,
      backgroundColor: 'transparent',
      borderColor: '#E5E7EB',
      borderRadius: 12,
      shadow: false,
      style: { color: '#222', fontWeight: 500, fontSize: '15px' },
      formatter: function () {
        return `<div style='padding:10px 16px; border-radius:12px; background:#fff; border:1px solid #e5e7eb; min-width:120px;'>`
          + `<div style='font-weight:700; margin-bottom:8px; font-size:15px;'>${categories[this.x]}</div>`
          + `<div style='display:flex;align-items:center;gap:8px;'>`
          + `<span style='width:10px;height:10px;display:inline-block;background:#6366f1;border-radius:50%;'></span>`
          + `<span style='font-weight:500;font-size:14px;'>Clicks</span>`
          + `<span style='font-weight:500;font-size:14px;margin-left:auto;'>${this.y}</span>`
          + `</div>`
          + `</div>`;
      },
    },
    plotOptions: {
      column: {
        borderRadius: 8,
        pointPadding: 0.2,
        groupPadding: 0.1,
        color: '#6366f1',
        states: { hover: { color: '#4338CA' } },
      },
    },
    series: [{ name: 'Clicks', data: clicks, color: '#6366f1' }],
    credits: { enabled: false },
    exporting: { enabled: false }
  };

  // const handleExport = () => {
  //   if (chartRef.current && chartRef.current.chart) {
  //     chartRef.current.chart.exportChart({ 
  //       type: 'image/png',
  //       filename: `engagement`
  //     });
  //   }
  // };

  const handleExport = async () => {
    const chartContainer = document.getElementById("engagement-highchart-container"); // wrap chart + legend in this div
    if (!chartContainer) return;

    const canvas = await html2canvas(chartContainer);
    const link = document.createElement("a");
    link.download = "engagement.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };


  const totalClicks = engagement.reduce((sum, e) => sum + e.clicks, 0);
  const metrics = engagement.map(e => {
    const percentage = totalClicks > 0 ? ((e.clicks / totalClicks) * 100).toFixed(1) : 0;
    return { mediaType: e.mediaType, percentage };
  });

  return (
    <div
      className="flex flex-col w-full h-full"
      style={{
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 1px 2px rgba(16,30,54,0.06)",
        padding: 24,
        fontFamily: "Inter, sans-serif",
        border: "1px solid #F1F5F9",
      }}
    >
  {/* Header */}
  <div className='flex justify-between items-center'>
    <div className='flex flex-col '>
      <div className="flex items-center gap-2 mb-1">
        <span
          style={{
            background: "#2563EB",
            borderRadius: "8px",
            padding: "6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          className="w-8 h-8"
        >
          {/* SVG */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 16 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.6677 0.832031L9.7959 5.77995C9.7084 5.86881 9.66416 5.91334 9.625 5.94839C8.9922 6.51479 8.03531 6.5148 7.40251 5.94841C7.36333 5.91334 7.31876 5.86885 7.23121 5.77994C7.14368 5.69103 7.09988 5.64655 7.06071 5.61149C6.42791 5.0451 5.47062 5.0451 4.83782 5.61149C4.79874 5.64647 4.75509 5.69081 4.66797 5.77929L1.33398 9.16536M14.6677 0.832031L14.6673 5.83203M14.6677 0.832031H9.66732"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="text-lg font-bold">Engagement by Media Type</span>
      </div>
      <div className="text-sm text-gray-500 mt-2">
        Performance breakdown by content type
      </div>
    </div>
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

  {loading && 
    <div style={{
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
      <div>Loading top performing pix...</div>
    </div>            
  }

  {/* Chart should expand to take all remaining vertical space */}
  {!loading && (<div className='flex flex-col' id="engagement-highchart-container">
    <div className="flex-1 w-full overflow-hidden mt-8" >
      <HighchartsReact
        highcharts={Highcharts}
        options={options}
        containerProps={{ style: { height: "100%", width: "100%" } }}
        ref={chartRef}
      />
    </div>
    {/* Footer Metrics */}
    {/* Footer Metrics - Dynamic */}
    <div className="flex flex-row gap-4 mt-6 legend">
      {metrics.map(m => (
        <div
          key={m.mediaType}
          className="flex-1 bg-[#F4F4FF] rounded-xl p-4 flex flex-col items-center"
        >
          <div className="text-xs text-gray-500 mb-1 capitalize">
            {m.mediaType} CTR
          </div>
          <div className="text-lg font-bold">{m.percentage}%</div>
        </div>
      ))}
    </div>
  </div>)}

</div>

  );
}
