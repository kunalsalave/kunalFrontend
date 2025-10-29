import React from "react";
const PixSkeleton = () => {
    return (
        <>
            <div className="animate-pulse rounded-[12px] bg-gray-200 shadow-sm mb-2" style={{height: `${Math.floor(Math.random() * (300 - 150 + 1) + 150)}px`}}></div>
            <div className="animate-pulse rounded-[12px] bg-gray-200 shadow-sm mb-2" style={{height: `${Math.floor(Math.random() * (300 - 150 + 1) + 150)}px`}}></div>
            <div className="animate-pulse rounded-[12px] bg-gray-200 shadow-sm mb-2" style={{height: `${Math.floor(Math.random() * (300 - 150 + 1) + 150)}px`}}></div>
            <div className="animate-pulse rounded-[12px] bg-gray-200 shadow-sm mb-2" style={{height: `${Math.floor(Math.random() * (300 - 150 + 1) + 150)}px`}}></div>
            <div className="animate-pulse rounded-[12px] bg-gray-200 shadow-sm mb-2" style={{height: `${Math.floor(Math.random() * (300 - 150 + 1) + 150)}px`}}></div>
            <div className="animate-pulse rounded-[12px] bg-gray-200 shadow-sm mb-2" style={{height: `${Math.floor(Math.random() * (300 - 150 + 1) + 150)}px`}}></div>
        </>
    );
};
export default PixSkeleton;