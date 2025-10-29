import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import analyticsAPI from "../../../services/Analytic";
import { range } from "lodash";
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell, Pagination, Button } from "@heroui/react";

const data = [
  {
    "location": "Hyderabad",
    "pageViews": 615,
    "linkClicks": 5,
    "pageShares": 1,
    "ctr": 0.81
  },
  {
    "location": "Chennai",
    "pageViews": 134,
    "linkClicks": 3,
    "pageShares": 0,
    "ctr": 2.24
  },
  {
    "location": "Bengaluru",
    "pageViews": 420,
    "linkClicks": 12,
    "pageShares": 2,
    "ctr": 2.86
  },
  {
    "location": "Delhi",
    "pageViews": 310,
    "linkClicks": 8,
    "pageShares": 1,
    "ctr": 2.58
  },
  {
    "location": "Mumbai",
    "pageViews": 255,
    "linkClicks": 10,
    "pageShares": 0,
    "ctr": 3.92
  },
  {
    "location": "Pune",
    "pageViews": 180,
    "linkClicks": 4,
    "pageShares": 1,
    "ctr": 2.22
  },
  {
    "location": "Kolkata",
    "pageViews": 145,
    "linkClicks": 2,
    "pageShares": 0,
    "ctr": 1.38
  },
  {
    "location": "Ahmedabad",
    "pageViews": 75,
    "linkClicks": 1,
    "pageShares": 0,
    "ctr": 1.33
  },
  {
    "location": "Jaipur",
    "pageViews": 64,
    "linkClicks": 0,
    "pageShares": 0,
    "ctr": 0
  },
  {
    "location": "Warangal",
    "pageViews": 52,
    "linkClicks": 1,
    "pageShares": 0,
    "ctr": 1.92
  },
  {
    "location": "Coimbatore",
    "pageViews": 38,
    "linkClicks": 0,
    "pageShares": 0,
    "ctr": 0
  },
  {
    "location": "(not set)",
    "pageViews": 34,
    "linkClicks": 0,
    "pageShares": 0,
    "ctr": 0
  }
]


const dropdownOptions = [
  { label: "Sort by Views", value: "views" },
  { label: "Sort by Clicks", value: "clicks" },
  { label: "Sort by Shares", value: "shares" },
];

export default function VisitorLoc({ username, dateRange, customStartDate, customEndDate }) {
  const [selected, setSelected] = useState("views");
  const [open, setOpen] = useState(false);
  const [locationData, setLocationData] = useState([])
  const [range, setRange] = useState('7daysAgo')
  const [limit, setLimit] = useState(10)
  const [rankBy, setRankBy] = useState('views')
  const [loading, setLoading] = useState(true);

  const getLocationData = async (username, range, rankBy, limit) => {
    setLoading(true);
    try {
      const res = await analyticsAPI.getTopLocationsForEditor(username, range, rankBy, limit, null, 'link', null, customStartDate, customEndDate);
      console.log("location details", res);
      if(res.success){
        setLocationData(res.data.data);
      } else {
        setLocationData([])
      }
    } catch (error) {
      console.log("error in fetching loc details", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getLocationData(username, dateRange, rankBy, limit);
  }, [username, dateRange, rankBy, limit, customEndDate])

  const handleSelect = (value) => {
    setRankBy(value);
    setSelected(value);
    setOpen(false);
  };

  const selectedMap = {
  views: "pageViews",
  clicks: "linkClicks",
  shares: "pageShares"
};

if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col w-full overflow-hidden min-h-[500px]">
        <div className="flex items-center justify-center h-full flex-grow">
          <div className="text-lg">Loading Visitor Location data...</div>
        </div>
      </div>
    );
  }


  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 w-full">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-2 gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-[#F5A524] p-2 flex items-center justify-center w-8 h-8">
            <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 0.875C3.89453 0.875 1.375 3.27305 1.375 6.22656C1.375 9.625 5.125 15.0105 6.50195 16.8707C6.55911 16.9492 6.63402 17.0131 6.72058 17.0572C6.80713 17.1012 6.90288 17.1242 7 17.1242C7.09712 17.1242 7.19287 17.1012 7.27942 17.0572C7.36598 17.0131 7.44089 16.9492 7.49805 16.8707C8.875 15.0113 12.625 9.62773 12.625 6.22656C12.625 3.27305 10.1055 0.875 7 0.875Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7 8.375C8.03553 8.375 8.875 7.53553 8.875 6.5C8.875 5.46447 8.03553 4.625 7 4.625C5.96447 4.625 5.125 5.46447 5.125 6.5C5.125 7.53553 5.96447 8.375 7 8.375Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="text-xl font-bold">Visitor Location</span>
        </div>
        <div className="relative">
          <button
            className="rounded-xl border border-[#D4D4D8] bg-[#F4F4F5] px-4 py-2 text-sm font-medium flex items-center gap-2"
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
                  onClick={() => handleSelect(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="text-sm text-gray-500 mb-4">Where your audience is coming from</div>
      <div className="overflow-y-auto max-h-[85%]">
        <table className="min-w-full text-left">
          <thead>
            <tr className="text-gray-500 text-sm">
              <th className="py-1 font-medium">Location</th>
              <th className="py-1 font-medium">Views</th>
              <th className="py-1 font-medium">Clicks</th>
              <th className="py-1 font-medium">Shares</th>
            </tr>
          </thead>
          <tbody>
            {[...locationData]
              .sort((a, b) => b[selectedMap[selected]] - a[selectedMap[selected]] )
              .map((loc) => (
                <tr key={loc.location}>
                  <td className="py-2 font-semibold text-gray-900">{loc.location}</td>
                  <td className="py-2">{loc.pageViews.toLocaleString()}</td>
                  <td className="py-2">{loc.linkClicks.toLocaleString()}</td>
                  <td className="py-2">{loc.pageShares.toLocaleString()}</td>
                </tr>
              ))}
          </tbody>

        </table>
        <div className="flex justify-center mt-4">
          <Link to="/Analytics/visitor-location" className="rounded-lg bg-gray-100 px-4 py-1 text-gray-700 text-sm font-medium" style={{ textDecoration: 'none' }}
            state={{ locationData, dateRange, customStartDate, customEndDate }}
          >See More</Link>
        </div>
      </div>
    </div>
  );
}