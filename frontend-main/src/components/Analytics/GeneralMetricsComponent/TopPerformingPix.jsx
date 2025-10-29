import React, { useState, useEffect, useRef } from "react";
// import Sidebar from "../../pix-editor-utils/Sidebar";
import { Link } from "react-router-dom";
// import { IconLink } from '@tabler/icons-react';
import analyticsAPI from "../../../services/Analytic";
// import { range } from "lodash";
import TopContentRow from "./TopContentRow";

const contentData = {
  clicks: [
    {
      rank: 1, color: "#2563eb", title: "AI Launch", url: "www.socialaddress.ai", clicks: 1800, ctr: 12.5, shares: 300, growth: 12.5, iconBg: '#2563eb',
    },
    {
      rank: 2, color: "#10b981", title: "Growth Hack", url: "www.socialaddress.ai", clicks: 1700, ctr: 11.2, shares: 280, growth: 10.2, iconBg: '#10b981',
    },
    {
      rank: 3, color: "#f59e0b", title: "Viral Post", url: "www.socialaddress.ai", clicks: 1600, ctr: 10.1, shares: 260, growth: 9.1, iconBg: '#f59e0b',
    },
    {
      rank: 4, color: "#a855f7", title: "Feature Drop", url: "www.socialaddress.ai", clicks: 1500, ctr: 9.5, shares: 250, growth: 8.5, iconBg: '#a855f7',
    },
    {
      rank: 5, color: "#6366f1", title: "Sam AI Launch", url: "www.socialaddress.ai", clicks: 1400, ctr: 8.9, shares: 240, growth: 7.9, iconBg: '#6366f1',
    },
  ],
  ctr: [
    {
      rank: 1, color: "#10b981", title: "Growth Hack", url: "www.socialaddress.ai", clicks: 1700, ctr: 15.2, shares: 280, growth: 13.2, iconBg: '#10b981',
    },
    {
      rank: 2, color: "#2563eb", title: "AI Launch", url: "www.socialaddress.ai", clicks: 1800, ctr: 14.8, shares: 300, growth: 12.5, iconBg: '#2563eb',
    },
    {
      rank: 3, color: "#f59e0b", title: "Viral Post", url: "www.socialaddress.ai", clicks: 1600, ctr: 13.1, shares: 260, growth: 11.1, iconBg: '#f59e0b',
    },
    {
      rank: 4, color: "#a855f7", title: "Feature Drop", url: "www.socialaddress.ai", clicks: 1500, ctr: 12.0, shares: 250, growth: 10.0, iconBg: '#a855f7',
    },
    {
      rank: 5, color: "#6366f1", title: "Sam AI Launch", url: "www.socialaddress.ai", clicks: 1400, ctr: 11.5, shares: 240, growth: 9.5, iconBg: '#6366f1',
    },
  ],
  shares: [
    {
      rank: 1, color: "#f59e0b", title: "Viral Post", url: "www.socialaddress.ai", clicks: 1600, ctr: 10.1, shares: 400, growth: 15.1, iconBg: '#f59e0b',
    },
    {
      rank: 2, color: "#10b981", title: "Growth Hack", url: "www.socialaddress.ai", clicks: 1700, ctr: 11.2, shares: 380, growth: 14.2, iconBg: '#10b981',
    },
    {
      rank: 3, color: "#2563eb", title: "AI Launch", url: "www.socialaddress.ai", clicks: 1800, ctr: 12.5, shares: 370, growth: 13.5, iconBg: '#2563eb',
    },
    {
      rank: 4, color: "#a855f7", title: "Feature Drop", url: "www.socialaddress.ai", clicks: 1500, ctr: 9.5, shares: 350, growth: 12.5, iconBg: '#a855f7',
    },
    {
      rank: 5, color: "#6366f1", title: "Sam AI Launch", url: "www.socialaddress.ai", clicks: 1400, ctr: 8.9, shares: 340, growth: 11.9, iconBg: '#6366f1',
    },
  ],
};

const dropdownOptions = [
  { label: "Sort by Clicks", value: "clicks" },
  { label: "Sort by CTR", value: "ctr" },
  // { label: "Sort by Shares", value: "shares" },
];

function TopPerformingPix({ username, dateRange, customStartDate, customEndDate }) {
  const [selected, setSelected] = useState("clicks");
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState('7daysAgo')
  const [rankBy, setRankBy] = useState('click')
  // const [limit, setLimit] = useState(5);
  const [topContent, setTopContent] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleSelectChange = (value) => {
    setSelected(value);
    setRankBy(value);
    setOpen(false);
  };


  const getTopContent = async (username, range, rankBy ) => {
    setLoading(true);
    console.log("somedatatop", username, range, null, null, rankBy, customStartDate, customEndDate, null );
    try {
      const res = await analyticsAPI.getComponentinDetail(username, range, null, null, rankBy, customStartDate, customEndDate, null)
      console.log("topdata", res);
      if(res.success){
        setTopContent(res.data.data)
      }
    } catch (error) {
      console.log("Error in fetching top content data", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTopContent(username, dateRange, rankBy );
  }, [username, dateRange, rankBy, customEndDate])


  // const topContent = contentData[selected];

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col w-full overflow-hidden min-h-[500px]">
        <div className="flex items-center justify-center h-full flex-grow">
          <div className="text-lg">Loading Top Content...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 w-full h-full">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-2 gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#F5A524] p-2 flex items-center justify-center w-8 h-8">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M5.64317 10.3558L10.3572 5.64172M3.87571 7.4093L2.6972 8.58781C1.39546 9.88956 1.39508 12.0003 2.69682 13.302C3.99857 14.6038 6.10975 14.6034 7.4115 13.3016L8.58875 12.1232M7.41074 3.87346L8.58926 2.69494C9.891 1.3932 12.0013 1.39343 13.303 2.69518C14.6048 3.99692 14.6047 6.10749 13.303 7.40924L12.1251 8.58771" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="text-lg sm:text-xl font-semibold text-gray-900">Top Performing Content</span>
            </div>
            <div className="relative">
              <button
                className="rounded-xl border border-[#D4D4D8] bg-[#F4F4F5] px-4 py-2 text-sm font-medium text-gray-700 flex items-center gap-2"
                onClick={() => setOpen((v) => !v)}
              >
                {dropdownOptions.find((o) => o.value === selected)?.label}
                <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                  <path d="M4 6l4 4 4-4" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {dropdownOptions.map((option) => (
                    <button
                      key={option.value}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                        selected === option.value ? "bg-gray-100 font-semibold" : ""
                      }`}
                      onClick={() => handleSelectChange(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="text-sm text-gray-500 mb-4">Most popular links on your SocialAddress</div>
          {topContent.length > 0 ? (
          <div className="space-y-4 overflow-y-auto max-h-[85%]"
            style={{
              scrollbarWidth: "none",
            }}
          >
            <div>
              {topContent.map((item, idx) => (
                <div>
                  <TopContentRow
                    title={item.title}
                    key={item.componentId}
                    rank={idx + 1}
                    clicks={item.clicks}
                    ctr={item.ctr}
                    // shares={item.shares}
                    // growth={item.growth}
                    componentId={item.componentId}
                    selected={selected}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-4">
              <Link
                to="/Analytics/top-performing-content"
                state={{dateRange, customStartDate, customEndDate}}
                className="rounded-lg bg-gray-100 px-4 py-1 text-gray-700 text-sm font-medium text-center"
              >
                See More
              </Link>
            </div>
          </div>
          ) : (
            <div className="flex w-full text-gray-500 items-center justify-center">
              No data available
            </div>
          )}
        </div>
    </div>
  );
}

export default TopPerformingPix;
