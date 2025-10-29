import React from 'react';
const ComponentSkeleton = () => {
    return (
        <div className="animate-pulse rounded-[12px] bg-gray-200 p-4 shadow-sm">
            <div className="h-6 w-3/4 rounded-md bg-gray-300 mb-2"></div>
            <div className="h-4 w-full rounded-md bg-gray-300"></div>
            <div className="h-4 w-1/2 rounded-md bg-gray-300 mt-2"></div>
        </div>
    );
};
export default ComponentSkeleton;