import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from 'react-redux';
import { analyticsAPI } from '../../../services/Analytic';

const dropdownOptions = [
  { label: "Ranked by Views", value: "views" },
  { label: "Ranked by Clicks", value: "click" },
  { label: "Ranked by Downloads", value: "download" },
  { label: "Ranked by Shares", value: "share" },
];

export default function PixTopLoc({ dateRange, customStartDate, customEndDate }) {
  const [selected, setSelected] = useState(dropdownOptions[0].value);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [pixLocData, setPixLocData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { username } = useSelector(state => state.auth);

  // Fetch pix locations data
  useEffect(() => {
    const fetchPixLocations = async (rankBy = 'views') => {
      if (!username) {
        setError('Username is required');
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);

      try {
        const response = await analyticsAPI.getPixLocations(username, dateRange, 10, rankBy, null, null, customStartDate, customEndDate);

        if (response.success) {
          console.log('Pix locations data fetched successfully:', response.data);
          // The actual data array is nested inside response.data.data
          setPixLocData(response.data?.data || []);
        } else {
          setError(response.message || 'Failed to fetch pix locations');
          setPixLocData([]);
        }
      } catch (err) {
        console.error('Fetch pix locations error:', err);
        setError(err.message || 'Failed to fetch pix locations');
        setPixLocData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPixLocations(selected);
  }, [username, selected, dateRange, customEndDate]);

  const handleSelect = (value) => {
    setSelected(value);
    setDropdownOpen(false);
    // fetchPixLocations(value);
  };

  return (
    <div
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
      <div className="flex flex-col sm:flex-row justify-between items-center mb-2 gap-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8" style={{ background: '#FBBF24', borderRadius: '8px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 0.875C3.89453 0.875 1.375 3.27305 1.375 6.22656C1.375 9.625 5.125 15.0105 6.50195 16.8707C6.55911 16.9492 6.63402 17.0131 6.72058 17.0572C6.80713 17.1012 6.90288 17.1242 7 17.1242C7.09712 17.1242 7.19287 17.1012 7.27942 17.0572C7.36598 17.0131 7.44089 16.9492 7.49805 16.8707C8.875 15.0113 12.625 9.62773 12.625 6.22656C12.625 3.27305 10.1055 0.875 7 0.875Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7 8.375C8.03553 8.375 8.875 7.53553 8.875 6.5C8.875 5.46447 8.03553 4.625 7 4.625C5.96447 4.625 5.125 5.46447 5.125 6.5C5.125 7.53553 5.96447 8.375 7 8.375Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

          </span>
          <span className="text-lg font-bold">Pix Top Locations</span>
        </div>
        <div className="flex items-center gap-2">
          <div style={{ position: 'relative' }}>
            <button
              className="rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] px-2 sm:px-4 py-2 text-sm font-medium flex items-center gap-2"
              style={{ minWidth: 140, cursor: 'pointer' }}
              onClick={() => setDropdownOpen((v) => !v)}
            >
              {dropdownOptions.find((o) => o.value === selected)?.label}
              <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                <path d="M4 6l4 4 4-4" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {dropdownOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${selected === option.value ? 'bg-gray-100 font-semibold' : ''}`}
                    onClick={() => handleSelect(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="text-sm text-gray-500 mb-4">Where your audience is coming from</div>
      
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
          <div>Loading pix locations...</div>
        </div>           
      }

      {error && (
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
              <div>• Endpoint: /api/analytics/{username}/pix-locations</div>
              <div>• This endpoint needs to be implemented on the backend</div>
            </div>
          </div>
        </div>
      )}

      {!loading && !error && pixLocData.length === 0 && (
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
            <div className="text-gray-500">No location data found for this user</div>
          </div>
        </div>
      )}
      
      { pixLocData.length > 0 && (
        <div className="overflow-y-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border-separate border-spacing-x-4">
              <thead>
                <tr className="text-gray-500 text-sm">
                  <th className="py-2 font-medium">&nbsp;</th>
                  <th className="py-2 font-medium">Views</th>
                  <th className="py-2 font-medium">Clicks</th>
                  <th className="py-2 font-medium">Downloads</th>
                  <th className="py-2 font-medium">Shares</th>
                </tr>
              </thead>
              <tbody>
                {pixLocData.map((row, idx) => (
                  <tr key={row.city} className="border-b last:border-b-0">
                    <td className="py-2 font-semibold text-gray-800">{row.city}</td>
                    <td className="py-2">{(row.pix_view || 0).toLocaleString()}</td>
                    <td className="py-2">{(row.pix_click || 0).toLocaleString()}</td>
                    <td className="py-2">{(row.pix_download || 0).toLocaleString()}</td>
                    <td className="py-2">{(row.pix_share || 0).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-center mt-6">
            <button
              className="rounded-lg bg-gray-100 px-4 py-1 text-gray-700 text-sm font-medium text-center"
              onClick={() => navigate('/Analytics/pix-top-locations', {
                state: {
                  rangeType: dateRange,
                  customStartDate: customStartDate,
                  customEndDate: customEndDate,
                },
              })}
            >
              See More
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
