import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { analyticsAPI } from '../../../services/Analytic';
import TopPixRow from './TopPixRow';

const dropdownOptions = [
  { label: 'Ranked By Views', value: 'views' },
  { label: 'Ranked By Clicks', value: 'click' },
  { label: 'Ranked By Downloads', value: 'download' },
  { label: 'Ranked By Shares', value: 'share' },
];

export default function TopPerform({ dateRange, customStartDate, customEndDate }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selected, setSelected] = useState('click');
  const [topPixData, setTopPixData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { username } = useSelector(state => state.auth);

  // Fetch top pix data
  useEffect(() => {
    const fetchTopPix = async (rankBy = 'click') => {
      if (!username) {
        setError('Username is required');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await analyticsAPI.getTopPix(
          username,
          dateRange,
          5,
          rankBy,
          null,   // contentType
          null,   // deviceType
          null,   // location
          customStartDate,
          customEndDate
        );

        if (response.success) {
          console.log('Top pix data fetched successfully:', response);
          // The actual data array is nested inside response.data.data
          setTopPixData(response.data?.data || []);
        } else {
          setError(response.message || 'Failed to fetch top pix');
          setTopPixData([]);
        }
      } catch (err) {
        console.error('Fetch top pix error:', err);
        setError(err.message || 'Failed to fetch top pix');
        setTopPixData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTopPix(selected);
  }, [username, selected, customEndDate, dateRange]);

  const handleSelect = (value) => {
    setSelected(value);
    setDropdownOpen(false);
    // fetchTopPix(value);
  };

  // Export current topPixData as CSV
  const handleExport = () => {
    if (!topPixData.length) return;
    
    const header = 'Pix ID,Views,Clicks,Downloads,Shares\n';
    const rows = topPixData.map(item => 
      `${item.pixId},${item.pix_view || 0},${item.pix_click || 0},${item.pix_download || 0},${item.pix_share || 0}`
    ).join('\n');
    const csv = header + rows;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'top_performing_pix.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-[16px] shadow-sm p-6 w-full h-full min-h-[400px] font-sans border border-gray-100 flex flex-col">

      <div className="flex flex-col sm:flex-row justify-between items-center mb-2 gap-3">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8" style={{ background: '#FBBF24', borderRadius: '8px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="19" height="19" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.50004 14.0001C1.5 13.9462 1.5 13.8908 1.5 13.8335V4.16683C1.5 3.23341 1.5 2.76635 1.68166 2.40983C1.84144 2.09623 2.09623 1.84144 2.40983 1.68166C2.76635 1.5 3.23341 1.5 4.16683 1.5H13.8335C14.7669 1.5 15.2334 1.5 15.5899 1.68166C15.9035 1.84144 16.1587 2.09623 16.3185 2.40983C16.5 2.766 16.5 3.23249 16.5 4.16409V13.8359C16.5 14.2401 16.5 14.5566 16.4852 14.8145M1.50004 14.0001C1.50068 14.8237 1.51114 15.2548 1.68166 15.5895C1.84144 15.9031 2.09623 16.1587 2.40983 16.3185C2.766 16.5 3.23249 16.5 4.16409 16.5H13.8363C14.7679 16.5 15.2337 16.5 15.5899 16.3185C15.9035 16.1587 16.1587 15.9031 16.3185 15.5895C16.4213 15.3879 16.4658 15.1511 16.4852 14.8145M1.50004 14.0001L5.47331 9.36458L5.47449 9.3633C5.82689 8.95216 6.00338 8.74625 6.21273 8.67204C6.39662 8.60684 6.59739 8.60836 6.78035 8.67611C6.98886 8.7533 7.16255 8.96156 7.50993 9.37842L9.7359 12.0496C10.0575 12.4355 10.2192 12.6295 10.4155 12.7074C10.5887 12.7761 10.7797 12.7838 10.9584 12.7311C11.1618 12.6711 11.3409 12.492 11.699 12.134L12.1132 11.7197C12.4778 11.3551 12.6601 11.173 12.8664 11.1134C13.0476 11.0611 13.2414 11.0724 13.4157 11.1444C13.6142 11.2263 13.7752 11.427 14.0972 11.8296L16.4852 14.8145M16.4852 14.8145L16.5 14.833M11.5 6.5C11.0398 6.5 10.6667 6.1269 10.6667 5.66667C10.6667 5.20643 11.0398 4.83333 11.5 4.83333C11.9602 4.83333 12.3333 5.20643 12.3333 5.66667C12.3333 6.1269 11.9602 6.5 11.5 6.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>

          </span>
          <span className="text-lg font-bold">Top Performing Pix</span>
        </div>
        <div className="flex items-center gap-2">
          {/* Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              className="px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2"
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
          {/* Export Button */}
          <button
            title="Export as CSV"
            style={{
              padding: '4px 8px',
              cursor: 'pointer',
              marginLeft: 4,
            }}
            className='w-9 h-9 rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center justify-center'
            onClick={handleExport}
          >
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.50065 4L8.00065 1.5M8.00065 1.5L10.5007 4M8.00065 1.5V9.83333M3.83418 7.33333C3.05761 7.33333 2.66932 7.33333 2.36304 7.4602C1.95466 7.62936 1.63001 7.95401 1.46085 8.36239C1.33398 8.66867 1.33398 9.05676 1.33398 9.83333V13.8333C1.33398 14.7668 1.33398 15.2331 1.51564 15.5897C1.67543 15.9033 1.93021 16.1587 2.24382 16.3185C2.59999 16.5 3.06648 16.5 3.99808 16.5H12.0036C12.9352 16.5 13.401 16.5 13.7572 16.3185C14.0708 16.1587 14.3261 15.9033 14.4858 15.5897C14.6673 15.2335 14.6673 14.7675 14.6673 13.8359V9.83333C14.6673 9.05677 14.6672 8.66867 14.5404 8.36239C14.3712 7.95401 14.0468 7.62936 13.6385 7.4602C13.3322 7.33333 12.9439 7.33333 12.1673 7.33333" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

          </button>
        </div>
      </div>
      <div className="text-sm text-gray-500 mb-4">Your most viewed and engaged content</div>
      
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
            <div>• Endpoint: /api/analytics/{username}/top-pix</div>
            <div>• This endpoint needs to be implemented on the backend</div>
          </div>
        </div>
      </div>
      )}

      {!loading && !error && topPixData.length === 0 && (
        <div style={{
        background: '#fff',
        // borderRadius: 16,
        // boxShadow: '0 1px 2px rgba(16,30,54,0.06)',
        padding: 24,
        width: '100%',
        height: '100%',
        minHeight: 400,
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <div className="text-center">
          <div className="text-gray-600 text-lg font-semibold mb-2">No Data Available</div>
          <div className="text-gray-500">No top performing pix found for this user</div>
        </div>
      </div>
      )}
      
      
      {!loading && topPixData.length > 0 && (
        <div className='flex flex-col overflow-hidden'>
          <div className="flex flex-col gap-0 overflow-y-auto">
            {topPixData.map((item, idx) => (
              <TopPixRow
                key={item.pixId || item.albumId}
                id={item.pixId || item.albumId}
                view={item.pix_view}
                click={item.pix_click || item.album_click}
                download={item.pix_download}
                share={item.pix_share}
                rank={idx + 1}
                type={item.type}
              />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
            <button
              onClick={() =>
                navigate('/Analytics/top-performing-pix', {
                  state: {
                    rangeType: dateRange,
                    customStartDate: customStartDate,
                    customEndDate: customEndDate,
                  },
                })
              }
              className="rounded-lg bg-gray-100 px-4 py-1 text-gray-700 text-sm font-medium text-center"
            >
              See More
            </button>

          </div>
        </div>
        )
      }
    </div>
  );
}
