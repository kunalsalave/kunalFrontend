import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserInfo } from "./redux/actions/authActions";

const BASE_URL = import.meta.env.VITE_API_URL;

export default function ImpersonatePage() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { client_id } = useSelector((state) => state.auth);
    const { token } = useParams(); // Get token from URL path parameter
    const [impersonationComplete, setImpersonationComplete] = useState(false);

    useEffect(() => {
        if (token) {
            console.log("🎯 Received impersonation token:", token);

            // Store impersonation token
            localStorage.setItem("impersonateToken", token);
            localStorage.setItem("isImpersonating", "true");

            const fetchData = async () => {
                try {
                    console.log(
                        "📡 Making impersonation request to:",
                        `${BASE_URL}/admin/impersonate/${token}`
                    );

                    const res = await fetch(
                        `${BASE_URL}/admin/impersonate/${token}`,
                        {
                            method: "GET",
                            credentials: "include",
                            headers: {
                                "Content-Type": "application/json",
                            },
                        }
                    );

                    if (!res.ok) {
                        throw new Error(
                            `Request failed with status ${res.status}`
                        );
                    }

                    console.log("✅ Response received:", res);
                    const data = await res.json();

                    if (data.success) {
                        console.log("✅ Impersonation successful:", data);

                        // Refresh user authentication state
                        console.log("🔄 Dispatching fetchUserInfo...");
                        dispatch(fetchUserInfo());

                        console.log(
                            "✅ fetchUserInfo dispatched, marking impersonation complete"
                        );
                        setImpersonationComplete(true);
                    } else {
                        console.error("❌ Impersonation failed:", data.message);
                    }
                } catch (error) {
                    console.error(
                        "❌ Error during impersonation fetch:",
                        error
                    );
                }
            };

            // Call fetchData
            fetchData();
        } else {
            console.error("❌ No impersonation token found in URL");
        }
    }, [navigate, token, dispatch]);

    // Separate effect to handle navigation only when Redux state is updated
    useEffect(() => {
        if (impersonationComplete && client_id) {
            console.log("✅ Redux state updated with client_id:", client_id);
            console.log("🏠 Navigating to /Home");
            navigate("/Home");
        } else if (impersonationComplete && !client_id) {
            console.log(
                "⏳ Impersonation complete but waiting for client_id..."
            );

            // Safety timeout - if client_id doesn't appear within 5 seconds, something went wrong
            const timeout = setTimeout(() => {
                console.error(
                    "❌ Timeout waiting for client_id - forcing reload"
                );
                window.location.reload();
            }, 5000);

            return () => clearTimeout(timeout);
        }
    }, [impersonationComplete, client_id, navigate]);

    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            <h2>🔄 Starting impersonation...</h2>
            <p>Please wait while we log you in...</p>
            {token && (
                <p style={{ fontSize: "0.8rem", color: "#666" }}>
                    Token: {token.substring(0, 20)}...
                </p>
            )}
        </div>
    );
}
