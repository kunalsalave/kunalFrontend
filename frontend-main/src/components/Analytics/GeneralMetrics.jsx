import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react'
import ViewsandClicksTrend from "./GeneralMetricsComponent/ViewsandClicksTrend";
import TopPerformingPix from "./GeneralMetricsComponent/TopPerformingPix";
import SocialIconClicks from "./GeneralMetricsComponent/SocialIconClicks";
import VisitorLoc from './GeneralMetricsComponent/VisitorLoc';
import DeviceType from './GeneralMetricsComponent/DeviceType';
import SourceDevice from './GeneralMetricsComponent/SourceDevice';
import { useSelector } from 'react-redux';

import { analyticsAPI } from '../../services/Analytic'; 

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

function TotalViewsCard({ value, pctChange, prev }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/4 min-w-0 mb-3 sm:mb-0">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="text-sm text-gray-500">Total Views</div>
        <div className="rounded-md w-8 h-8 bg-[#F15A47] flex items-center justify-center text-xs">
          <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.72852 10.7454C2.02018 9.82536 1.66602 9.36453 1.66602 7.9987C1.66602 6.63203 2.02018 6.17286 2.72852 5.25203C4.14268 3.41536 6.51435 1.33203 9.99935 1.33203C13.4843 1.33203 15.856 3.41536 17.2702 5.25203C17.9785 6.1737 18.3327 6.63286 18.3327 7.9987C18.3327 9.36536 17.9785 9.82453 17.2702 10.7454C15.856 12.582 13.4843 14.6654 9.99935 14.6654C6.51435 14.6654 4.14268 12.582 2.72852 10.7454Z" stroke="white" stroke-width="1.5"/>
<path d="M12.5 8C12.5 8.66304 12.2366 9.29893 11.7678 9.76777C11.2989 10.2366 10.663 10.5 10 10.5C9.33696 10.5 8.70107 10.2366 8.23223 9.76777C7.76339 9.29893 7.5 8.66304 7.5 8C7.5 7.33696 7.76339 6.70107 8.23223 6.23223C8.70107 5.76339 9.33696 5.5 10 5.5C10.663 5.5 11.2989 5.76339 11.7678 6.23223C12.2366 6.70107 12.5 7.33696 12.5 8Z" stroke="white" stroke-width="1.5"/>
</svg>

        </div>
      </div>
      <div className="flex flex-col justify-start">
        <div className="text-3xl font-bold mb-1">{value.toString()}</div>
        <div className='flex items-center w-fit bg-opacity-20 rounded-full px-2 gap-1'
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
        </div>
      </div>
    </div>
  );
}

function UniqueVisitorsCard({ value, pctChange, prev }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/4 min-w-0 mb-3 sm:mb-0">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="text-sm text-gray-500">Unique Visitors</div>
        <div className="rounded-md w-8 h-8 bg-[#17C964] flex items-center justify-center text-xs">
          <svg width="19" height="15" viewBox="0 0 19 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.5 13.834C11.5 11.993 9.26142 10.5007 6.5 10.5007C3.73858 10.5007 1.5 11.993 1.5 13.834M14.8333 11.334V8.83398M14.8333 8.83398V6.33398M14.8333 8.83398H12.3333M14.8333 8.83398H17.3333M6.5 8.00065C4.65905 8.00065 3.16667 6.50827 3.16667 4.66732C3.16667 2.82637 4.65905 1.33398 6.5 1.33398C8.34095 1.33398 9.83333 2.82637 9.83333 4.66732C9.83333 6.50827 8.34095 8.00065 6.5 8.00065Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col justify-start">
        <div className="text-3xl font-bold mb-1">{value.toString()}</div>
        <div className='flex items-center w-fit text-[#17C964] bg-[#17C964] bg-opacity-20 rounded-full px-2 gap-1'style={{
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
        </div>
      </div>
    </div>
  );
}

function ClickThroughRateCard({ value, pctChange, prev }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/4 min-w-0 mb-3 sm:mb-0">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="text-sm text-gray-500">Click Through Rate</div>
        <div className="rounded-md w-8 h-8 bg-[#006FEE] flex items-center justify-center text-xs">
          <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 7.33333V4.83333M11 6.5V11.5C11 14.2614 8.76142 16.5 6 16.5C3.23858 16.5 1 14.2614 1 11.5V6.5C1 3.73858 3.23858 1.5 6 1.5C8.76142 1.5 11 3.73858 11 6.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

        </div>
      </div>
      <div className="flex flex-col justify-start">
        <div className="text-3xl font-bold mb-1">{value.toFixed(2).toString()}</div>
        <div className='flex items-center w-fit text-[#17C964] bg-[#17C964] bg-opacity-20 rounded-full px-2 gap-1'style={{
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
        </div>
      </div>
    </div>
  );
}

function PageSharesCard({ value, pctChange, prev }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/4 min-w-0 mb-3 sm:mb-0">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="text-sm text-gray-500">Page Shares</div>
        <div className="rounded-md w-8 h-8 bg-[#F5A524] flex items-center justify-center text-xs">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.5 10.25L11.5 12.75M11.5 5.25L6.5 7.75M14 16.5C12.6193 16.5 11.5 15.3807 11.5 14C11.5 12.6193 12.6193 11.5 14 11.5C15.3807 11.5 16.5 12.6193 16.5 14C16.5 15.3807 15.3807 16.5 14 16.5ZM4 11.5C2.61929 11.5 1.5 10.3807 1.5 9C1.5 7.61929 2.61929 6.5 4 6.5C5.38071 6.5 6.5 7.61929 6.5 9C6.5 10.3807 5.38071 11.5 4 11.5ZM14 6.5C12.6193 6.5 11.5 5.38071 11.5 4C11.5 2.61929 12.6193 1.5 14 1.5C15.3807 1.5 16.5 2.61929 16.5 4C16.5 5.38071 15.3807 6.5 14 6.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

        </div>
      </div>
      <div className="flex flex-col justify-start">
        <div className="text-3xl font-bold mb-1">{value.toString()}</div>
        <div className='flex items-center w-fit text-[#F5A524] bg-[#F5A524] bg-opacity-20 rounded-full px-2 gap-1'style={{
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
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 flex flex-col w-full xs:w-full sm:w-[48%] lg:w-1/4 min-w-0 mb-3 sm:mb-0 animate-pulse">
      <div className="flex flex-row justify-between items-center mb-2">
        <div className="h-4 w-24 bg-gray-200 rounded"></div>
        <div className="rounded-md w-8 h-8 bg-gray-200"></div>
      </div>
      <div className="flex flex-col justify-start gap-2">
        <div className="h-8 w-16 bg-gray-200 rounded"></div>
        <div className="h-5 w-20 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  );
}


const GeneralMetrics = forwardRef((props, ref) => {
  useImperativeHandle(ref, () => ({
    exportCSV: () => {
      const header = 'Metric,Value\n';
      const rows = [
        `Total Views,${totalViews}`,
        `Unique Visitors,${uniqueVisitors}`,
        `Click Through Rate,${clickThroughRate}`,
        `Page Shares,${pageShares}`,
      ];
      const csv = header + rows.join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'general_metrics.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }));

  const {user, username } = useSelector((s) => s.auth);
  const [overviewData, setOverviewData] = useState({})
  const [loading, setLoading] = useState(true);
  // const [range, setRange] = useState('7daysAgo')

  console.log("user profile", user);

  const getTotalViews = async (username, range) => {
    try {
      setLoading(true);
      // alert(`${props.customStartDate} - ${props.customEndDate}`)
      const res = await analyticsAPI.getOverviewStatsForEditor(username, range, props.customStartDate, props.customEndDate);
      console.log("data from overview", res);
      if(res.success){
        setOverviewData(res.data.data)
      } else {
        setOverviewData({})
      }
    } catch (error) {
      console.log("Unable to fetch page views!", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTotalViews(username, props.selectedRange);
  }, [username, props.selectedRange, props.customEndDate])

  useEffect(() => {
  // Prevent auto-scroll on re-render
  const preventScroll = (e) => {
    if (e.target.scrollTop !== undefined && e.target.scrollTop === 0) {
      e.stopPropagation();
    }
  };
  
  document.addEventListener('scroll', preventScroll, true);
  
  return () => {
    document.removeEventListener('scroll', preventScroll, true);
  };
}, []);

  const totalViews = overviewData.pageViews?.current ?? 0;
  const uniqueVisitors = overviewData.uniqueVisitors?.current ?? 0;
  const clickThroughRate = overviewData.ctr?.current ?? 0;
  const pageShares = overviewData.pageShares?.current ?? 0;

  return (
<div className='flex flex-col w-full bg-[#F9FAFB] mb-8'>
  <div className="flex flex-col w-full bg-[#F9FAFB]">
        {/* Main content area */}
        <div className="flex-1 flex flex-col">
          {/* Responsive cards row */}
          <div className="flex flex-col xs:flex-col sm:flex-row gap-4 mb-8 items-stretch justify-start w-full">
            {loading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : (
              <>
                <TotalViewsCard
                  value={totalViews}
                  pctChange={overviewData.pageViews?.pctChange ?? 0}
                  prev={overviewData.pageViews?.previous ?? 0}
                />
                <UniqueVisitorsCard
                  value={uniqueVisitors}
                  pctChange={overviewData.uniqueVisitors?.pctChange ?? 0}
                  prev={overviewData.uniqueVisitors?.previous ?? 0}
                />
                <ClickThroughRateCard
                  value={clickThroughRate}
                  pctChange={overviewData.ctr?.pctChange ?? 0}
                  prev={overviewData.ctr?.previous ?? 0}
                />
                <PageSharesCard
                  value={pageShares}
                  pctChange={overviewData.pageShares?.pctChange ?? 0}
                  prev={overviewData.pageShares?.previous ?? 0}
                />
              </>
            )}
          </div>

          {/* Rest of the analytics content */}
          <div className="flex flex-col gap-6 pl-0">
            <ViewsandClicksTrend username={username} dateRange={props.selectedRange} customStartDate={props.customStartDate} customEndDate={props.customEndDate}/>
            <div className="flex flex-col lg:flex-row gap-6 w-full h-auto lg:h-[600px]">
              {/* Responsive: stack on mobile, side by side on large */}
              <div className="w-full lg:w-1/2 h-full flex mb-4 lg:mb-0">
                <div className="w-full h-full flex">
                  <TopPerformingPix username={username} dateRange={props.selectedRange} customStartDate={props.customStartDate} customEndDate={props.customEndDate}/>
                </div>
              </div>
              <div className="w-full lg:w-1/2 h-full flex">
                <div className="w-full h-full flex">
                  <SocialIconClicks username={username} dateRange={props.selectedRange} customStartDate={props.customStartDate} customEndDate={props.customEndDate}/>
                </div>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-6 w-full h-auto lg:h-[600px]">
              <div className="w-full lg:w-1/2 h-full flex mb-4 lg:mb-0">
                <div className="w-full h-full flex">
                  <VisitorLoc username={username} dateRange={props.selectedRange} customStartDate={props.customStartDate} customEndDate={props.customEndDate}/>
                </div>
              </div>
              <div className="w-full lg:w-1/2 h-full flex">
                <div className="w-full h-full flex">
                  <DeviceType username={username} dateRange={props.selectedRange} customStartDate={props.customStartDate} customEndDate={props.customEndDate}/>
                </div>
              </div>
            </div>
            {/* SourceDevice full-width card below VisitorLoc and DeviceType */}
            <div className="w-full mt-2 pb-8 sm:p-0">
              <SourceDevice username={username} dateRange={props.selectedRange} customStartDate={props.customStartDate} customEndDate={props.customEndDate}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default GeneralMetrics;