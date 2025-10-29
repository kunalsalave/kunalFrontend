import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import showToast from "../../utils/showToast"; 

const AuthHandler = () => {
    const { error } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (error && error.includes("Session Expired")) {
            showToast({
                title: "Session Expired",
                description: "Please log in again to continue.",
                color: "danger",
            });
            setTimeout(() => {
                navigate("/signin", { replace: true });
            }, 1500);
        }
    }, [error, navigate]);

    return null; 
};

export default AuthHandler;