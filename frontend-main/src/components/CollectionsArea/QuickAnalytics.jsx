import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import ProBadge from '../common/ProBadge';
import UpgradeToPro from '../common/UpgradeToPro';
import { Lock, ChevronDown, Minimize2, X, ImageIcon } from 'lucide-react';
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";
import { analyticsAPI } from '../../services/Analytic';
import { useNavigate } from 'react-router-dom';


const changeOptions = {
  'pos': {
    icon: (
      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.6677 0.832031L9.7959 5.77995C9.7084 5.86881 9.66416 5.91334 9.625 5.94839C8.9922 6.51479 8.03531 6.5148 7.40251 5.94841C7.36333 5.91334 7.31876 5.86885 7.23121 5.77994C7.14368 5.69103 7.09988 5.64655 7.06071 5.61149C6.42791 5.0451 5.47062 5.0451 4.83782 5.61149C4.79874 5.64647 4.75509 5.69081 4.66797 5.77929L1.33398 9.16536M14.6677 0.832031L14.6673 5.83203M14.6677 0.832031H9.66732" stroke="#17C964" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    ),
    color: '#17C964',
    bgColor: '#17C96420',
  },
  'neg': {
    icon: (
      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.6671 9.16732L9.79529 4.2194C9.70778 4.13053 9.66356 4.086 9.62439 4.05094C8.99159 3.48455 8.0347 3.48455 7.4019 4.05094C7.36272 4.08601 7.31815 4.13048 7.2306 4.2194C7.14307 4.30831 7.09927 4.35278 7.0601 4.38785C6.4273 4.95424 5.47001 4.95424 4.83721 4.38785C4.79804 4.35278 4.75426 4.30832 4.66671 4.2194L1.33337 0.833984M14.6671 9.16732L14.6667 4.16732M14.6671 9.16732H9.66671" stroke="#F31260" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: '#F31260',
    bgColor: '#F3126020',
  }
}

const dropdownOptions = [
  { label: '7 Days Ago', value: '7daysAgo' },
  { label: '30 Days Ago', value: '30daysAgo' },
  { label: '90 Days Ago', value: '90daysAgo' },
  { label: 'All Time', value: '1000daysAgo' },
];

function TotalClicksCard({ value, pctChange, prev }) {
  console.log("typebro", typeof value)
  return (
    <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/3 min-w-0">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="text-sm text-gray-500">Total Clicks</div>
        <div className="rounded-md size-8 bg-[#F15A47] flex items-center justify-center">
          <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.03401 1.90667C1.00112 1.83077 0.991807 1.74673 1.00729 1.66547C1.02277 1.58421 1.06233 1.50948 1.12082 1.45099C1.17931 1.39249 1.25404 1.35294 1.3353 1.33746C1.41656 1.32198 1.5006 1.33129 1.5765 1.36417L14.9098 6.78084C14.9909 6.81387 15.0595 6.8716 15.1059 6.94583C15.1523 7.02006 15.1742 7.10702 15.1684 7.19437C15.1626 7.28172 15.1294 7.36502 15.0736 7.43245C15.0177 7.49988 14.9421 7.54801 14.8573 7.57001L9.754 8.88667C9.46566 8.9608 9.20244 9.11081 8.9917 9.32111C8.78096 9.53141 8.6304 9.79432 8.55567 10.0825L7.23984 15.1875C7.21784 15.2722 7.16971 15.3479 7.10228 15.4037C7.03485 15.4596 6.95155 15.4927 6.8642 15.4985C6.77685 15.5044 6.68989 15.4825 6.61566 15.4361C6.54143 15.3897 6.4837 15.3211 6.45067 15.24L1.03401 1.90667Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
      <div className="flex flex-col justify-start">
        <div className="text-3xl font-bold mb-1">{value ? value.toString() : "0"}</div>
        {/* <div className='flex items-center w-fit bg-opacity-20 rounded-full px-2 gap-1'
          style={{
            backgroundColor: value - prev >= 0 ? changeOptions['pos'].bgColor : changeOptions['neg'].bgColor,
            color: value - prev >= 0 ? changeOptions['pos'].color : changeOptions['neg'].color,
          }}
        >
          {value - prev >= 0 ? changeOptions['pos'].icon : changeOptions['neg'].icon}
          <span className="text-sm flex">
            {Number(pctChange) % 1 === 0 
            ? Number(pctChange) 
            : Number(pctChange).toFixed(2)}%
          </span>
        </div> */}
      </div>
    </div>
  );
}

function UniqueClicksCard({ value, pctChange, prev }) {
  return (
    <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/3 min-w-0">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="text-sm text-gray-500">Unique Clicks</div>
        <div className="rounded-md w-8 h-8 bg-[#17C964] flex items-center justify-center text-xs">
          <svg width="19" height="15" viewBox="0 0 19 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.5 13.834C11.5 11.993 9.26142 10.5007 6.5 10.5007C3.73858 10.5007 1.5 11.993 1.5 13.834M14.8333 11.334V8.83398M14.8333 8.83398V6.33398M14.8333 8.83398H12.3333M14.8333 8.83398H17.3333M6.5 8.00065C4.65905 8.00065 3.16667 6.50827 3.16667 4.66732C3.16667 2.82637 4.65905 1.33398 6.5 1.33398C8.34095 1.33398 9.83333 2.82637 9.83333 4.66732C9.83333 6.50827 8.34095 8.00065 6.5 8.00065Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col justify-start">
        <div className="text-3xl font-bold mb-1">{value ? value.toString() : "0"}</div>
        {/* <div className='flex items-center w-fit text-[#17C964] bg-[#17C964] bg-opacity-20 rounded-full px-2 gap-1'style={{
            backgroundColor: value - prev >= 0 ? changeOptions['pos'].bgColor : changeOptions['neg'].bgColor,
            color: value - prev >= 0 ? changeOptions['pos'].color : changeOptions['neg'].color,
          }}
        >
          {value - prev >= 0 ? changeOptions['pos'].icon : changeOptions['neg'].icon}
          <span className="text-sm flex">
            {Number(pctChange) % 1 === 0 
            ? Number(pctChange) 
            : Number(pctChange).toFixed(2)}%
          </span>
        </div> */}
      </div>
    </div>
  );
}

function ClickThroughRateCard({ value, pctChange, prev }) {
  return (
    <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/3 min-w-0">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="text-sm text-gray-500">Click Through Rate</div>
        <div className="rounded-md w-8 h-8 bg-[#006FEE] flex items-center justify-center text-xs">
          <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 7.33333V4.83333M11 6.5V11.5C11 14.2614 8.76142 16.5 6 16.5C3.23858 16.5 1 14.2614 1 11.5V6.5C1 3.73858 3.23858 1.5 6 1.5C8.76142 1.5 11 3.73858 11 6.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
      <div className="flex flex-col justify-start">
        <div className="text-3xl font-bold mb-1">{value ? value.toString() : "0"}</div>
        {/* <div className='flex items-center w-fit text-[#17C964] bg-[#17C964] bg-opacity-20 rounded-full px-2 gap-1'style={{
            backgroundColor: value - prev >= 0 ? changeOptions['pos'].bgColor : changeOptions['neg'].bgColor,
            color: value - prev >= 0 ? changeOptions['pos'].color : changeOptions['neg'].color,
          }}
        >
          {value - prev >= 0 ? changeOptions['pos'].icon : changeOptions['neg'].icon}
          <span className="text-sm flex">
            {Number(pctChange) % 1 === 0 
            ? Number(pctChange) 
            : Number(pctChange).toFixed(2)}%
          </span>
        </div> */}
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/3 min-w-0 animate-pulse">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="h-4 w-24 bg-gray-200 rounded"></div>
        <div className="rounded-md w-8 h-8 bg-gray-200"></div>
      </div>
      <div className="flex flex-col justify-start gap-2">
        <div className="h-8 w-16 bg-gray-200 rounded"></div>
        {/* <div className="h-5 w-20 bg-gray-200 rounded-full"></div> */}
      </div>
    </div>
  );
}

export default function QuickAnalytics({ componentId, username, canAccess, setClicks }) {

  const navigate = useNavigate();  

  const [selected, setSelected] = useState(
    canAccess ? "7daysAgo" : "1000daysAgo" // default based on access
  );
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({})

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const upgradeDescription = "Upgrade to Pro to view Quick Analytics.";

  const selectedLabel =
    dropdownOptions.find((o) => o.value === selected)?.label || "Select";

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSelect = (value) => {
    setSelected(value);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const fetchQuickAnalytics = async (username, componentId, dateRange) => {
      setLoading(true);
      try {
        const res = await analyticsAPI.getQuickAnalytics(username, componentId, dateRange);
        console.log('quickdata', res, dateRange)
        if (res.success) {
          setData(res.data.data);
          setClicks(res.data.data.totalClicks)
        } else {
          setData({});
        }
      } catch (err) {
        console.error("Error fetching analytics", err);
        setData({});
      } finally {
        setLoading(false);
      }
    };
    fetchQuickAnalytics(username, componentId, selected);
  }, [username, componentId, selected, setClicks])

  return (
    <div className='w-full md:max-w-6xl font-sans px-6 py-4'>
      <div className='flex items-center justify-between pb-6'>
        <div className='flex flex-col justify-center'>
          <h1 className='text-[#27272A] text-xl sm:text-2xl font-bold'>Analytics</h1>
          <p className='text-[#52525B] text-sm sm:text-base'>See quick analytics for Link</p>
        </div>
        {/* <Dropdown>
          <DropdownTrigger>
            <Button
              variant="bordered"
              className={`flex items-center justify-center gap-2 bg-[#F4F4F5] border border-[#D4D4D8] rounded-lg px-3 py-1 
                  ${!canAccess ? 'cursor-not-allowed' : '' }
                `}
              data-focus="bg-[#F4F4F5] border border-[#D4D4D8]"
              disabled={!canAccess}
            >
              <span>{selectedLabel}</span>
              <ChevronDown size={18} />
            </Button>
          </DropdownTrigger>

          <DropdownMenu
            aria-label="Select date range"
            selectionMode="single"
            selectedKeys={[selected]}
            onAction={(key) => {
              if (canAccess) {
                setSelected(key);
              }
            }}
            disabledKeys={!canAccess ? dropdownOptions.map((o) => o.value) : []}
          >
            {dropdownOptions.map((option) => (
              <DropdownItem key={option.value}>{option.label}</DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown> */}
        <div className="relative">
          <button
            className={`px-4 py-2 text-sm font-medium rounded-[14px] border border-[#D4D4D8] bg-[#F4F4F5] flex items-center gap-2 ${
              !canAccess ? "cursor-not-allowed opacity-50" : "cursor-pointer"
            }`}
            disabled={!canAccess}
            onClick={() => canAccess && setDropdownOpen((v) => !v)}
          >
            {selectedLabel}
            <ChevronDown size={16} />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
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
      <div className='flex flex-col items-center py-3 gap-6'>
        <div className='flex flex-col xs:flex-col sm:flex-row gap-4 items-stretch justify-start w-full'>
          {loading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : (
              <>
                <TotalClicksCard
                  value={data?.totalClicks}
                  pctChange={-100}
                  prev={10}
                />
                <UniqueClicksCard
                  value={data?.uniqueClicks}
                  pctChange={0}
                  prev={0}
                />
                <ClickThroughRateCard
                  value={data?.clickThroughRate}
                  pctChange={0}
                  prev={0}
                />
              </>
            )}
        </div>
        {canAccess && (
          <Button 
            className='flex items-center justify-center w-full bg-[#605BFF] rounded-[14px] text-white h-12'
            onPress={() => navigate(`/Analytics/${componentId}`, {state: {fromAnalytics: false, fromTopPerformingContent: false}})}
          >
            See Detailed Analytics
          </Button>
        )}
        {!canAccess && (
          <Button className='flex items-center justify-center w-full bg-[#605BFF] rounded-[14px] text-white h-12'
            onPress={() => setShowUpgradeModal(true)}
          >
            Upgrade Plan
          </Button>
        )}
      </div>
      <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description={upgradeDescription}
            />
    </div>
  )
}