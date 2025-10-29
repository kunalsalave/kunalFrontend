import TopPerformSeeMore from "./components/Analytics/PixMetricsComponents/TopPerformSeeMore";
import React, { useEffect } from "react";
// Import Navigate and Outlet to handle protected routing
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { HeaderDesignProvider } from "./contexts/HeaderDesignContext";
import { DesignProvider } from "./contexts/DesignContext";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import PixTopLocSeeMore from "./components/Analytics/PixMetricsComponents/PixTopLocSeeMore";
import SignupPage from "./Pages/SignupPage";
import LoginPage from "./Pages/LoginPage";
import PricingPage from "./Pages/PricingPage";
import LearnPage from "./Pages/LearnPage";
import LearnPage1 from "./Pages/LearnPage1";
import LearnPage2 from "./Pages/LearnPage2";
import LearnPage3 from "./Pages/LearnPage3";
import TemplatesPage from "./Pages/TemplatesPage";
import EmailSentConfirmation from "./components/SignupLogin/EmailSentConfirmation";
import LoginForgotPwd from "./components/SignupLogin/LoginForgotPwd";
import LoginPwdChange from "./components/SignupLogin/LoginPwdChange";
import Editor from "./components/Editor/Editor";
import Pix from "./components/Pix/Pix";
import Subscribers from "./components/Subscriber/Subscribers";
import ImageUpload from "./components/ImageUpload";
import Design from "./components/Editor/Design/Design";
import "./App.css";
import SAtemplates from "./Pages/SAtemplates";
import Album from "./components/Pix/Album";
import Signup from "./components/SignupLogin/Signup";
import UserProfilePage from "./components/Clientpage/UserProfilePage";
import SharedContentPage from "./components/Clientpage/SharedContentPage"; // Import new component
import { useSelector, useDispatch } from "react-redux";
import { fetchUserInfo, fetchWebpageData } from "./redux/actions/authActions";
import Settings from "./components/Settings/Settings";
import { ToastProvider } from "@heroui/toast";
import { HeroUIProvider } from '@heroui/react'
import Analytics from "./components/Analytics/Analytics";
import GeneralMetrics from "./components/Analytics/GeneralMetrics";
import TP2 from "./components/Analytics/GeneralMetricsComponent/TP2";
import VL2 from "./components/Analytics/GeneralMetricsComponent/VL2";
import SecurityGroups from "./components/SecurityGroups/SecurityGroups";
import GroupPage from "./components/SecurityGroups/GroupPage"; // Import GroupPage component
import SamAI from "./components/SamAI/SamAI"; // Import SamAI component
import QRRedirect from "./components/ShareArea/QRRedirect"; // Import QRRedirect component
import AuthCallbackPage from "./components/SignupLogin/AuthCallBack";
import ForBusinesses from "./Pages/ForBusinesses.jsx"
import ForCreator from "./Pages/ForCreator.jsx"
import TNC from "./Pages/TNC.jsx"
import PrivacyPolicy from "./Pages/PrivacyPolicy.jsx"
import RefundPolicy from "./Pages/RefundPolicy.jsx"
import Connect from "./components/Connect/Connect"; // Import Connect component
import ConnectCard from "./components/Connect/ConnectCard"; // Import ConnectCard component
import { ProfileProvider } from "./contexts/ProfileContext";
import ConnectClientPage from "./components/Connect/ConnectClientPage";
import ScrollToTop from "./ScrollToTop.jsx";
import AuthHandler from "./components/common/AuthHandler";
import UserNotFound from "./components/Clientpage/UserNotFound.jsx";
import LinkMetrics from "./components/Analytics/DetailedMetrics/LinkMetrics"
import ImpersonatePage from "./impersonate.jsx";

const ProtectedRoute = () => {
    const { client_id, subscription_status } = useSelector((state) => state.auth);

    if (!client_id) {
        return <Navigate to="/signin" replace />;
    }

    if (subscription_status === "expired") {
        return <Navigate to="/settings" state={{ activeTab: "plan" }} replace />;
    }

    return <Outlet />;
};

const ExpiredProtectedRoute = ({ children }) => {
    const { client_id } = useSelector((state) => state.auth);

    if (!client_id) {
        return <Navigate to="/signin" replace />;
    }

    return children ? children : <Outlet />;
};






function App() {
    const { client_id, username, fullName } = useSelector(
        (state) => state.auth
    );
    console.log("Client ID after login:", client_id);
    console.log("Username after login:", username);
    console.log("Full name after login:", fullName);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchUserInfo());
        // dispatch(fetchWebpageData)
    }, [dispatch]);

    return (
        <HeroUIProvider>
            <HeaderDesignProvider>

                <ToastProvider placement="bottom-right"/>
                <ProfileProvider>
                    <Router>
                        <ScrollToTop />
                        <AuthHandler />
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/admin" element={<UserNotFound />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/blog" element={<Blog />} />
                            <Route path="/signup/*" element={<SignupPage />} />
                            <Route path="/signin/*" element={<LoginPage />} />
                            <Route path="/claim-username" element={<Signup />} />
                            <Route path="/blog/:id" element={<Blog />} />
                            <Route path="/templates" element={<TemplatesPage />} />
                            <Route path="/pricing" element={<PricingPage />} />
                            <Route path="/learn" element={<LearnPage />} />
                            <Route path="/reels-shorts-ai" element={<LearnPage1 />} />
                            <Route path="/death-of-link-in-bio" element={<LearnPage2 />} />
                            <Route path="/sa-analytics-grow-business" element={<LearnPage3 />} />
                            <Route path="/EmailSentConfirmation" element={<EmailSentConfirmation />} />
                            <Route path="/loginPwdChange" element={<LoginPwdChange />} />
                            <Route path="/forgot-passoword" element={<LoginForgotPwd />} />
                            <Route path="/auth/callback" element={<AuthCallbackPage />} />
                            <Route path="/alltemplates" element={<SAtemplates />} />
                            <Route path="/reset-password" element={<LoginPwdChange />} />
                            <Route path="/creator" element={<ForCreator />} />
                            <Route path="/businesses" element={<ForBusinesses />} />
                            <Route path="/Refund" element={<RefundPolicy />} />
                            <Route path="/Terms" element={<TNC />} />
                            <Route path="/Privacy" element={<PrivacyPolicy />} />
                            <Route path="/impersonate/:token" element={<ImpersonatePage />} />
                            <Route
                                path="/:username"
                                element={
                                    <DesignProvider username={username} client_id={client_id}>
                                        <UserProfilePage />
                                    </DesignProvider>
                                }
                            />
                            <Route
                                path="/:username/pix/:shareId"
                                element={
                                    <DesignProvider
                                        username={username}
                                        client_id={client_id}
                                    >
                                        <SharedContentPage />
                                    </DesignProvider>
                                }
                            />
                            <Route
                                path="/:client_username/:employee_username"
                                element={
                                    <DesignProvider
                                        username={username}
                                        client_id={client_id}
                                    >
                                        <ConnectClientPage />
                                    </DesignProvider>
                                }
                            />
                            <Route path="/qr/:qr_id" element={<QRRedirect />} />

                            {/* --- Protected Routes --- */}
                            {/* These routes are wrapped by the ProtectedRoute component. */}
                            {/* Access is only granted if the user has a `client_id`. */}
                            <Route path="/qr/:qr_id" element={<QRRedirect />} />
                            <Route element={<ExpiredProtectedRoute />}>
                                <Route path="/settings" element={<Settings />} />
                            </Route>
                            <Route element={<ProtectedRoute />}>
                                <Route
                                    path="/Home"
                                    element={
                                        <ProfileProvider>
                                            <DesignProvider
                                                username={username}
                                                client_id={client_id}
                                            >
                                                <Editor />
                                            </DesignProvider>
                                        </ProfileProvider>
                                    }
                                />
                                <Route path="/Connect" element={<Connect />} />
                                <Route
                                    path="/Connect-Card"
                                    element={
                                        <DesignProvider
                                            username={username}
                                            client_id={client_id}
                                        >
                                            <ConnectCard />
                                        </DesignProvider>
                                    }
                                />
                                <Route path="/Security" element={<SecurityGroups />} />
                                <Route
                                    path="/Security/:security_group_id"
                                    element={<GroupPage />}
                                />
                                <Route path="/Analytics" element={<Analytics />} />
                                <Route
                                    path="/AskSam"
                                    element={
                                        <DesignProvider
                                            username={username}
                                            client_id={client_id}
                                        >
                                            <SamAI />
                                        </DesignProvider>
                                    }
                                />
                                <Route
                                    path="/Pix"
                                    element={
                                        <DesignProvider
                                            username={username}
                                            client_id={client_id}
                                        >
                                            <Pix />
                                        </DesignProvider>
                                    }
                                />
                                <Route path="/Subscribers" element={<Subscribers />} />
                                <Route path="/ImageUpload" element={<ImageUpload />} />
                                <Route
                                    path="/design"
                                    element={
                                        <DesignProvider
                                            username={username}
                                            client_id={client_id}
                                        >
                                            <Design />
                                        </DesignProvider>
                                    }
                                />
                                <Route
                                    path="/Album/:albumId"
                                    element={
                                        <DesignProvider
                                            username={username}
                                            client_id={client_id}
                                        >
                                            <Album />
                                        </DesignProvider>
                                    }
                                />
                                {/* <Route
                                path="/general-metrics"
                                element={<GeneralMetrics />}
                            /> */}
                                <Route path="/Analytics/top-performing-content" element={<TP2 username={username} />} />
                                <Route
                                    path="/Analytics/visitor-location"
                                    element={<VL2 username={username} />}
                                />
                                <Route
                                    path="/Analytics/pix-top-locations"
                                    element={<PixTopLocSeeMore />}
                                />
                                <Route
                                    path="/Analytics/top-performing-pix"
                                    element={<TopPerformSeeMore />}
                                />
                                <Route
                                    path="/Analytics/:componentId"
                                    element={<LinkMetrics />}
                                />
                                <Route path="*" element={<UserNotFound />} />
                            </Route>
                        </Routes>
                    </Router>
                </ProfileProvider>
            </HeaderDesignProvider>
        </HeroUIProvider>
    );
}

export default App;
