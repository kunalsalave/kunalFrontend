import React from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react"; // Optional if you're replacing with image
import Watermark from "./WaterMark";

const UserNotFound = ({ username }) => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white text-center px-4">
            {/* PNG Illustration */}
            <img
                src="/assets/ClientPage/not_found.png" 
                alt="User not found illustration"
                className="w-64 h-auto mb-6"
            />

            <h1 className="text-3xl font-bold text-gray-800">Page Not Found</h1>
            <p className="mt-2 text-gray-500">
                Sorry, we couldn't find a profile for{" "}
                <strong className="text-gray-700">@{username}</strong>.
            </p>

            <button
                onClick={() => navigate("/")}
                className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
                Go to Homepage
            </button>
            <Watermark
        isModalOpen={false} 
        message={"Join SocialAddress" }
      />
        </div>
    );
};

export default UserNotFound;
