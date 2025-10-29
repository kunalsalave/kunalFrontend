import React, { useEffect, useState } from "react";
// import your component API service here
// import componentAPI from "../../../services/Component";
import { componentAPI } from "../../../services/component";
import { useNavigate } from "react-router-dom";

function TopContentRow({ title, rank, clicks, ctr, componentId, selected }) {
  const [componentData, setComponentData] = useState(null);
  const navigate = useNavigate()

  console.log("topcontentrow", rank, clicks, ctr, componentId, selected)

  useEffect(() => {
    const fetchComponentDetails = async () => {
      try {
        const id = parseInt(componentId);
        if(!isNaN(id) && Number.isInteger(id)){
          const res = await componentAPI.getComponentById(componentId);
          console.log("compdata", res, componentId);
          if (res.success && res.data) {
            setComponentData(res.data);
          } else {
            console.warn(`Invalid response for component ${componentId}`);
            setComponentData(null);
          }
        } else {
          console.warn(`Invalid component ID: ${componentId}`);
          setComponentData(null);
        }
      } catch (error) {
        console.error(`Error fetching component ${componentId}:`, error);
        setComponentData(null);
      }
    };

    if (componentId) {
      fetchComponentDetails();
    } else {
      setComponentData(null);
    }
  }, [componentId]);

  // console.log("compdata", componentData);

  // Don't render anything if the componentId is not a valid number
  const id = parseInt(componentId);
  if (isNaN(id) || !Number.isInteger(id)) {
    return null;
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2 gap-2 w-full cursor-pointer hover:bg-gray-50 transition"
      onClick={() => navigate(`/Analytics/${componentId}`, {state: {fromAnalytics: true, fromTopPerformingContent: false}})}
    >
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <span
          className="font-bold text-base text-gray-500 min-w-[24px]"
        >
          #{rank}
        </span>
        <span
          className="w-28 h-16 rounded-lg flex items-center justify-center"
        >
          {/* Icon logic could be moved here */}
          {(componentData?.source_url || componentData?.mediaUrl) ? (
            <img
              src={componentData?.source_url || componentData?.mediaUrl}
              alt={componentData?.title}
              className="w-28 h-16 object-cover rounded-md mb-2"
              loading="lazy"
            />
          ) : (
            <div className="w-28 h-16 bg-gray-200 rounded-md mb-2 flex items-center justify-center text-sm text-gray-500">
              No Image
            </div>
          )}
        </span>
        <div className="flex flex-col min-w-0">
          <div className="font-semibold text-gray-900 truncate max-w-[120px] sm:max-w-[180px] md:max-w-[220px]">
            {componentData?.props?.title || componentData?.title || "Untitled"}
          </div>
          <div className="text-xs text-gray-400 truncate max-w-[120px] sm:max-w-[180px] md:max-w-[220px]">
            {componentData?.props?.link || componentData?.url || "www.socialaddress.ai"}
          </div>
        </div>
      </div>

      <div className="flex flex-row sm:flex-col items-end sm:items-end gap-1 sm:gap-0 w-full sm:w-auto justify-between sm:justify-end mt-2 sm:mt-0">
        <span className="font-semibold text-gray-900 text-sm sm:text-base">
          {selected === "ctr"
          ? `${(ctr).toFixed(2)}% CTR`
          : `${clicks.toLocaleString()} Clicks`}
        </span>
        {/* <span className="flex items-center mt-0 sm:mt-1 text-xs text-[#17C964] bg-[#17C964]/20 rounded-full px-2 py-0.5 font-medium">
          {0}%
        </span> */}
      </div>
    </div>
  );
}

export default TopContentRow;
