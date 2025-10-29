import React from 'react';
import { useNavigate } from "react-router-dom";
import Watermark from './WaterMark';

const InactivePage = ({ username }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-4">
      
      
      <img
        src="/assets/ClientPage/inactive.svg" 
        alt="Page inactive illustration"
        className="w-64 h-auto mb-8"
      />

      <h1 className="text-3xl font-bold text-gray-800">This Page is Inactive</h1>
      <p className="mt-2 text-lg text-gray-500">
        The page for <strong className="text-gray-700">@{username}</strong> has expired.
      </p>

      <button
        onClick={() => navigate("/")}
        className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Go to Homepage
      </button>
      <Watermark
        displayUsername={username}
        isModalOpen={false} 
      />
    </div>
  );
};

export default InactivePage;