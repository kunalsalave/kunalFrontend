import { useState, useEffect, useRef } from "react";
import SocialAddressCard from "../ShareArea/SocialAddressCard";
import { useNavigate } from "react-router-dom";
import Sidebar from "../pix-editor-utils/Sidebar";
import {
    Trash2,
    Edit2,
    Layout,
    ChevronRight,
    Plus,
    Share2,
    X,
    Search,
    Filter,
    Lock,
    ChevronDown,
} from "lucide-react";
import { subscribersApi } from "../../services/subscribers";
import { set } from "lodash";
import { useSelector, useDispatch } from "react-redux";
import Header from "../pix-editor-utils/Header";
import {
    Table,
    TableHeader,
    TableColumn,
    TableBody,
    TableRow,
    TableCell,
    Input,
    Button,
    Chip,
    Pagination,
    Tabs,
    Tab,
    Checkbox,
    HeroUIProvider,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownSection,
    DropdownItem,
    Popover,
    PopoverTrigger,
    PopoverContent,
    DatePicker,
    Switch,
} from "@heroui/react";
import { parseDate, today, getLocalTimeZone } from "@internationalized/date";
import { ToastProvider } from "@heroui/toast";
import showToast from "../../utils/toast";
import UpgradeToPro from "../common/UpgradeToPro";

export default function Subscribers() {
    const { client_id, username } = useSelector((state) => state.auth);
    // console.log("Client ID subscriber.jsx:", client_id);
    // console.log("username subscriber.jsx:", username);

    const [selectedIconIndex, setSelectedIconIndex] = useState(null);
    const [showCopyTooltip, setShowCopyTooltip] = useState(false);
    const [editingField, setEditingField] = useState({
        type: null,
        index: null,
    });
    const [isLargeScreen, setIsLargeScreen] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [openLayoutIndex, setOpenLayoutIndex] = useState(null);
    const [activeTab, setActiveTab] = useState("subscribers");
    const [subscribeNotification, setSubscribeNotification] = useState(true);
    const [subscribeMethod, setSubscribeMethod] = useState("easy");
    const [initialSubscribeMethod, setInitialSubscribeMethod] = useState(null);
    const [currentTab, setCurrentTab] = useState("Subscribers");
    const [subscribersData, setSubscribersData] = useState([]);
    const [totalSubscribersCount, setTotalSubscribersCount] = useState(0);
    const [newSubscribersCount, setNewSubscribersCount] = useState(0);
    const [currentSubscriberCount, setCurrentSubscriberCount] = useState(0);
    const [unsubscribedCount, setUnsubscribedCount] = useState(0);
    const [pageSubscribeRate, setPageSubscribeRate] = useState(0.0);
    const [dropRate, setDropRate] = useState(0.0);
    // Loading state for basic stats (used to show skeletons while fetching)
    const [isLoadingBasicStats, setIsLoadingBasicStats] = useState(true);
    // Loading state for analytics (used to show skeletons while fetching analytics)
    const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
    const iconDropdownRef = useRef(null);
    const navigate = useNavigate();
    const [availableFields, setAvailableFields] = useState([]);
    const [showIconDropdown, setShowIconDropdown] = useState(false);
    const [dateFilter, setDateFilter] = useState("seven"); // Default to last 7 days
    const [showCustomCalendar, setShowCustomCalendar] = useState(false);
    const [customStartDate, setCustomStartDate] = useState(null);
    const [customEndDate, setCustomEndDate] = useState(null);
    const userSettings = useSelector((state) => state.auth.userSettings);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const upgradeDescription =
        "Upgrade to Pro to view subscriber profiles, access shared data, and customize sign-up forms beyond Google sign-in.";
    const canAccessSubscribers = userSettings?.navbar?.subscribers || false;
    const [totalSubsChange, setTotalSubsChange] = useState("0%");
    const [pageSubsRateChange, setPageSubsRateChange] = useState("0%");
    const [totalSubscribersTrend, setTotalSubscribersTrend] = useState("up"); // 'up' or 'down'
    const [totalSubsRateTrend, setTotalSubsRateTrend] = useState("up"); // 'up' or 'down'

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const itemsPerPage = 10;

    // API Pagination state
    const [paginationData, setPaginationData] = useState({
        current_page: 1,
        has_next: false,
        has_prev: false,
        per_page: 10,
        total_pages: 0,
        total_records: 0
    });

    // Since filtering is now server-side, subscribers data is already filtered
    const filteredSubscribers = subscribersData;

    // Use API pagination data instead of local calculations
    const totalPages = paginationData.total_pages || 1;
    const startIndex = (paginationData.current_page - 1) * paginationData.per_page;
    // Remove local pagination slicing since API handles pagination
    const paginatedSubscribers = subscribersData;

    // Reset to page 1 when search term changes and refetch data
    useEffect(() => {
        if (currentPage !== 1) {
            setCurrentPage(1);
        } else {
            // If already on page 1, manually trigger refetch
            if (username) {
                fetchSubscribersList();
            }
        }
    }, [searchTerm, username]);

    // Sample subscribers data
    useEffect(() => {
        // const fetchSubscribersData = async () => {
        //     try {
        //         const response = await subscribersApi.getSubscriberList(

        //         );
        //         // console.log("Response from getSubscriptionInfo:", response);
        //         if (response.success) {
        //             // Only update the subscriber list here. Analytics (counts/rates)
        //             // are handled centrally by the analytics effect.
        //             if (canAccessSubscribers) {
        //                 setSubscribersData(response.subscribers || []);
        //             }
        //         } else {
        //             console.error(
        //                 "Failed to fetch subscribers data:",
        //                 response.message
        //             );
        //         }
        //     } catch (error) {
        //         console.error("Error fetching subscribers data:", error);
        //     }
        // };

        // fetchSubscribersData();

        const fetchClientFormQuestions = async () => {
            try {
                const response = await subscribersApi.getAllQuestions(username);
                console.log("Response from getAllQuestions:", response);
                if (response.success) {
                    // console.log("Client form questions:", response.questions);
                    // Set the fields with their current state from the API
                    const questions = response.questions.map((elt) => ({
                        ...elt,
                        is_required: false,
                    }));
                    console.log(
                        "Questions with updated is_required : ",
                        questions
                    );
                    const selectedResponse =
                        await subscribersApi.getClientFormQuestions(username);
                    console.log(
                        "Selected questions response:",
                        selectedResponse
                    );
                    if (
                        selectedResponse.success &&
                        selectedResponse.questions.length > 0
                    ) {
                        // Match with selected questions and set is_required to true
                        const mergedQuestions = questions.map((elt) => {
                            const selectedField =
                                selectedResponse.questions.find(
                                    (selected) =>
                                        selected.sub_question_id ===
                                        elt.sub_question_id
                                );
                            return {
                                ...elt,
                                is_required:
                                    selectedField || selected.label === "email"
                                        ? true
                                        : false,
                            };
                        });
                        console.log("Merged questions:", mergedQuestions);
                        setAvailableFields(mergedQuestions);
                    } else {
                        // Set only the email question as required
                        const updatedQuestions = questions.map((q) => ({
                            ...q,
                            is_required: q.label === "email",
                        }));
                        console.log(
                            "No selected questions, defaulting to email only:",
                            updatedQuestions
                        );
                        setAvailableFields(updatedQuestions);

                        // Call setClientFormQuestions to persist the default state
                        try {
                            console.log(
                                "Setting default client form questions:",
                                updatedQuestions
                            );
                            const setResponse =
                                await subscribersApi.setClientFormQuestions(
                                    updatedQuestions
                                );
                            if (setResponse.success) {
                                console.log(
                                    "Default client form questions set successfully"
                                );
                            } else {
                                console.error(
                                    "Failed to set default client form questions:",
                                    setResponse.message
                                );
                            }
                        } catch (error) {
                            console.error(
                                "Error setting default client form questions:",
                                error
                            );
                        }
                    }
                } else {
                    console.error(
                        "Failed to fetch client form questions:",
                        response.message
                    );
                }
            } catch (error) {
                console.error("Error fetching client form questions:", error);
            }
        };

        fetchClientFormQuestions();

        const getSubscriptionMethod = async () => {
            try {
                const response =
                    await subscribersApi.checkSubscriptionMethod(username);
                // console.log("Response from checkSubscriptionMethod:", response);
                if (response.success) {
                    const method = response.subscription_method || "easy";
                    setSubscribeMethod(method);
                    setInitialSubscribeMethod(method); // Set the initial value
                    setSubscribeNotification(
                        response.subscribe_notification || true
                    );
                } else {
                    console.error(
                        "Failed to check subscription method:",
                        response.message
                    );
                }
            } catch (error) {
                console.error("Error checking subscription method:", error);
            }
        };
        getSubscriptionMethod();

        // removed immediate analytics call from this effect; analytics will be fetched
        // in a dedicated effect that watches `dateFilter` and `customStartDate`.
    }, [username]);

    // Helper function to build params from date filter state
    const buildDateParams = () => {
        const params = {};

        // Map UI dateFilter values to API params
        if (dateFilter === "custom") {
            // customStartDate can be a JS Date or an object {year, month, day}
            if (!customStartDate) return null; // nothing selected yet

            let startISO;
            if (customStartDate instanceof Date) {
                startISO = customStartDate.toISOString();
            } else if (customStartDate.year) {
                const jsDate = new Date(
                    customStartDate.year,
                    customStartDate.month - 1,
                    customStartDate.day
                );
                startISO = jsDate.toISOString();
            }

            let endISO;
            if (customEndDate) {
                if (customEndDate instanceof Date) {
                    endISO = customEndDate.toISOString();
                } else if (customEndDate.year) {
                    const jsDate = new Date(
                        customEndDate.year,
                        customEndDate.month - 1,
                        customEndDate.day
                    );
                    endISO = jsDate.toISOString();
                }
            } else {
                endISO = new Date().toISOString(); // default to now if no end date
            }

            params.custom_start_date = startISO;
            params.custom_end_date = endISO;
            params.date_filter = 'custom';
        } else if (dateFilter === "all") {
            // backend expects an integer for date_filter, but 'all' is a special case
            // send 'all' so backend can handle it, otherwise default to 7
            params.date_filter = 'all';
        } else {
            const map = {
                seven: 7,
                fourteen: 14,
                thirty: 30,
                ninety: 90,
            };
            params.date_filter = map[dateFilter] ?? 7;
        }

        return params;
    };

    const fetchSubscribersList = async () => {
        try {
            const params = buildDateParams();
            if (!params) return; // custom date not selected yet

            // Add pagination parameters
            params.page = currentPage;
            params.limit = itemsPerPage;

            // Add search parameter if search term exists
            if (searchTerm.trim()) {
                params.search = searchTerm.trim();
            }

            const response = await subscribersApi.getSubscriberList(
                username,
                params
            );
            console.log("Fetch Subscribers list response:", response);
            if (response.success) {
                // console.log("Fetched subscribers list:", response.subscribers);
                setSubscribersData(response.data.subscribers || []);

                // Update pagination data from API response
                if (response.data.pagination) {
                    setPaginationData(response.data.pagination);
                }
            }
        }
        catch (error) {
            console.error("Error fetching subscribers list:", error);
        }
    };

    // Fetch basic subscriber stats
    const fetchBasicStats = async () => {
        try {
            const params = buildDateParams();
            if (!params) return; // custom date not selected yet

            // indicate loading
            setIsLoadingBasicStats(true);

            const basic_response = await subscribersApi.getSubscriptionBasicStats(username, params);

            if (basic_response.success) {
                console.log("Basic stats:", basic_response.data.total_subscribers);
                const total = basic_response.data.total_subscribers || 0;
                // keep both the stored total and the displayed current count in sync
                setTotalSubscribersCount(total);
                setCurrentSubscriberCount(total);
            } else {
                console.error("Failed to fetch basic stats:", basic_response.message);
            }
        } catch (error) {
            console.error("Error fetching basic stats:", error);
        } finally {
            // turn off loading regardless of success/failure
            setIsLoadingBasicStats(false);
        }
    };

    // Fetch analytics data (trends, rates, changes)
    const fetchAnalytics = async () => {
        try {
            // indicate loading
            setIsLoadingAnalytics(true);

            const params = buildDateParams();
            if (!params) {
                // nothing selected yet - stop loading
                setIsLoadingAnalytics(false);
                return; // custom date not selected yet
            }

            const analytics_response = await subscribersApi.getSubscriptionAnalytics(username, params);

            if (analytics_response.success) {
                console.log("Subscription analytics:", analytics_response);
                setPageSubscribeRate(analytics_response.data.subscribe_rate || "0%");
                setPageSubsRateChange(analytics_response.data.changes.subscribe_rate_change || "0%");
                setTotalSubsChange(analytics_response.data.changes.subscribers_change || "0%");
                setTotalSubscribersTrend(analytics_response.data.changes.trend.subscribers || "up");
                setTotalSubsRateTrend(analytics_response.data.changes.trend.subscribe_rate || "up");
            } else {
                console.error("Failed to fetch analytics:", analytics_response.message);
            }
        } catch (error) {
            console.error("Error fetching analytics:", error);
        } finally {
            setIsLoadingAnalytics(false);
        }
    };

    // Fetch both basic stats and analytics whenever the date filter, custom date, or current page changes
    useEffect(() => {
        if (!username) return;

        fetchBasicStats();
        fetchAnalytics();
    }, [username, dateFilter, customStartDate, customEndDate]);

    useEffect(() => {
        if (!username) return;

        fetchSubscribersList();
    }, [username, dateFilter, customStartDate, customEndDate, currentPage]);

    useEffect(() => {
        const setSubscriptionMethodAPI = async (method) => {
            try {
                const response = await subscribersApi.setSubscriptionMethod(
                    username,
                    method
                );
                // console.log("Response from setSubscriptionMethod:", response);
                if (response.success) {
                    console.log("Subscription method updated successfully");
                } else {
                    console.error(
                        "Failed to set subscription method:",
                        response.message
                    );
                    // Revert to previous value on error
                    setSubscribeMethod(initialSubscribeMethod);
                }
            } catch (error) {
                console.error("Error setting subscription method:", error);
                // Revert to previous value on error
                setSubscribeMethod(initialSubscribeMethod);
            }
        };

        // Only call API if this is a user-initiated change (not initial load)
        if (
            initialSubscribeMethod !== null &&
            subscribeMethod !== initialSubscribeMethod
        ) {
            setSubscriptionMethodAPI(subscribeMethod);
            setInitialSubscribeMethod(subscribeMethod);
        }
    }, [subscribeMethod, username, initialSubscribeMethod]);

    const exportSubscribersAsCSV = async () => {
        try {
            const params = {};

            if (dateFilter === "custom") {
                if (customStartDate) {
                    let startISO;
                    if (customStartDate instanceof Date) {
                        startISO = customStartDate.toISOString();
                    } else if (customStartDate.year) {
                        const jsDate = new Date(
                            customStartDate.year,
                            customStartDate.month - 1,
                            customStartDate.day
                        );
                        startISO = jsDate.toISOString();
                    }

                    let endISO;
                    if (customEndDate) {
                        if (customEndDate instanceof Date) {
                            endISO = customEndDate.toISOString();
                        } else if (customEndDate.year) {
                            const jsDate = new Date(
                                customEndDate.year,
                                customEndDate.month - 1,
                                customEndDate.day
                            );
                            endISO = jsDate.toISOString();
                        }
                    } else {
                        endISO = new Date().toISOString(); // Current date as end
                    }

                    if (startISO) {
                        params.start_date = startISO;
                        params.end_date = endISO;
                    }
                }
            } else if (dateFilter !== "all") {
                // Calculate start date based on filter
                const daysMap = {
                    seven: 7,
                    fourteen: 14,
                    thirty: 30,
                    ninety: 90,
                };
                const days = daysMap[dateFilter];

                if (days) {
                    const endDate = new Date();
                    const startDate = new Date();
                    startDate.setDate(endDate.getDate() - days);

                    params.start_date = startDate.toISOString();
                    params.end_date = endDate.toISOString();
                }
            }


            const response = await subscribersApi.exportSubscribers(params);
            if (response.success) {
                const blob = new Blob([response.data], { type: "text/csv" });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "subscribers.csv";
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                // setShowModal(false);
            } else {
                console.error(
                    "Failed to export subscribers:",
                    response.message
                );
            }
        } catch (error) {
            console.error("Error exporting subscribers:", error);
        }
    };

    // Check if the screen is large enough to be considered Nest Hub
    useEffect(() => {
        const checkScreenSize = () => {
            setIsLargeScreen(window.innerWidth >= 1024);
        };

        checkScreenSize();
        window.addEventListener("resize", checkScreenSize);
        return () => {
            window.removeEventListener("resize", checkScreenSize);
        };
    }, []);

    // Close icon dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                iconDropdownRef.current &&
                !iconDropdownRef.current.contains(event.target) &&
                !event.target.closest("[data-icon-toggle]")
            ) {
                setShowIconDropdown(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleFieldToggle = async (fieldId) => {
        // Find the field being toggled
        const fieldBeingToggled = availableFields.find(
            (field) => field.sub_question_id === fieldId
        );

        // Prevent unchecking/removing email field
        if (
            fieldBeingToggled &&
            fieldBeingToggled.label === "email" &&
            fieldBeingToggled.is_required
        ) {
            showToast({
                title: "Required Field",
                description:
                    "Email is a mandatory field and cannot be removed from the form.",
                color: "danger",
                shouldShowTimeoutProgress: true,
                timeout: 3000,
            });
            return;
        }

        // First update the local state
        const updatedFields = availableFields.map((field) =>
            field.sub_question_id === fieldId
                ? {
                    ...field,
                    is_required: !field.is_required,
                    display_order: 0,
                }
                : {
                    ...field,
                    is_required: field.is_required
                        ? field.is_required
                        : false,
                    display_order: 0,
                }
        );

        setAvailableFields(updatedFields);

        // Then send the updated fields to the API
        try {
            // console.log("Sending client form questions:", updatedFields);
            const response =
                await subscribersApi.setClientFormQuestions(updatedFields);
            if (response.success) {
                // console.log("Client form questions updated successfully", response);
            } else {
                console.error(
                    "Failed to update client form questions:",
                    response.message
                );
                // Revert the state on error
                setAvailableFields(availableFields);
            }
        } catch (error) {
            console.error("Error updating client form questions:", error);
            // Revert the state on error
            setAvailableFields(availableFields);
        }
    };

    function TotalSubscribersCard({ value, changes, trend }) {
        return (
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col">
                <div className="flex flex-row justify-between items-center mb-2">
                    <div className="text-sm text-gray-500">
                        Total Subscribers
                    </div>
                    <div className="rounded-md w-8 h-8 bg-[#F15A47] flex items-center justify-center text-xs">
                        <svg
                            width="18"
                            height="15"
                            viewBox="0 0 18 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M13.1667 13.666C13.1667 12.2853 11.3012 11.166 9 11.166C6.69881 11.166 4.83333 12.2853 4.83333 13.666M16.5 11.1663C16.5 10.1412 15.4716 9.26013 14 8.87435M1.5 11.1663C1.5 10.1412 2.52841 9.26013 4 8.87435M14 5.52944C14.5115 5.07167 14.8333 4.40643 14.8333 3.66602C14.8333 2.2853 13.714 1.16602 12.3333 1.16602C11.693 1.16602 11.109 1.40673 10.6667 1.80259M4 5.52944C3.48854 5.07167 3.16667 4.40643 3.16667 3.66602C3.16667 2.2853 4.28595 1.16602 5.66667 1.16602C6.30696 1.16602 6.89104 1.40673 7.33333 1.80259M9 8.66602C7.61929 8.66602 6.5 7.54673 6.5 6.16602C6.5 4.7853 7.61929 3.66602 9 3.66602C10.3807 3.66602 11.5 4.7853 11.5 6.16602C11.5 7.54673 10.3807 8.66602 9 8.66602Z"
                                stroke="white"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
                <div className="flex flex-col justify-start">
                    <div className="text-3xl font-bold mb-1">
                        {value.toString().padStart(2, "0")}
                    </div>
                    {canAccessSubscribers && dateFilter !== "custom" && dateFilter !== "all" && (
                        isLoadingAnalytics ? (
                            <div className="h-5 w-16 bg-gray-200 rounded-full animate-pulse" />
                        ) : (
                            <div
                                className={`flex items-center w-fit ${trend === "up" ? "text-[#17C964] bg-[#17C964]" : "text-[#F15A47] bg-[#F15A47]"} bg-opacity-20 rounded-full px-2`}
                            >
                                {trend === "up" ? (
                                    <svg
                                        width="16"
                                        height="10"
                                        viewBox="0 0 16 10"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M14.667 0.833984L9.79523 5.7819C9.70773 5.87076 9.66349 5.91529 9.62433 5.95035C8.99153 6.51674 8.03464 6.51675 7.40184 5.95036C7.36266 5.91529 7.31809 5.87081 7.23054 5.78189C7.14301 5.69299 7.09921 5.64851 7.06004 5.61344C6.42724 5.04705 5.46995 5.04705 4.83715 5.61344C4.79807 5.64842 4.75442 5.69276 4.6673 5.78124L1.33331 9.16732M14.667 0.833984L14.6666 5.83398M14.667 0.833984H9.66665"
                                            stroke="#17C964"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        width="16"
                                        height="10"
                                        viewBox="0 0 16 10"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M14.667 9.16732L9.79523 4.2194C9.70772 4.13053 9.66349 4.086 9.62433 4.05094C8.99153 3.48455 8.03464 3.48455 7.40184 4.05094C7.36266 4.08601 7.31809 4.13048 7.23054 4.2194C7.14301 4.30831 7.09921 4.35278 7.06004 4.38785C6.42724 4.95424 5.46995 4.95424 4.83715 4.38785C4.79797 4.35278 4.7542 4.30832 4.66665 4.2194L1.33331 0.833984M14.667 9.16732L14.6666 4.16732M14.667 9.16732H9.66665"
                                            stroke="#F15A47"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                )}
                                <span className="text-sm flex">{changes}</span>
                            </div>
                        )
                    )}
                </div>
            </div>
        );
    }

    function NewSubscribersCard({ value }) {
        return (
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col">
                <div className="flex flex-row justify-between items-center mb-2">
                    <div className="text-sm text-gray-500">New Subscribers</div>
                    <div className="rounded-md w-8 h-8 bg-[#17C964] flex items-center justify-center text-xs">
                        <svg
                            width="19"
                            height="15"
                            viewBox="0 0 19 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M11.5 13.834C11.5 11.993 9.26142 10.5007 6.5 10.5007C3.73858 10.5007 1.5 11.993 1.5 13.834M14.8333 11.334V8.83398M14.8333 8.83398V6.33398M14.8333 8.83398H12.3333M14.8333 8.83398H17.3333M6.5 8.00065C4.65905 8.00065 3.16667 6.50827 3.16667 4.66732C3.16667 2.82637 4.65905 1.33398 6.5 1.33398C8.34095 1.33398 9.83333 2.82637 9.83333 4.66732C9.83333 6.50827 8.34095 8.00065 6.5 8.00065Z"
                                stroke="white"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
                <div className="flex flex-col justify-start">
                    <div className="text-3xl font-bold mb-1">
                        {value.toString().padStart(2, "0")}
                    </div>
                    <div className="flex items-center w-fit text-[#17C964] bg-[#17C964] bg-opacity-20 rounded-full px-2">
                        <svg
                            width="16"
                            height="10"
                            viewBox="0 0 16 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M14.667 0.833984L9.79523 5.7819C9.70773 5.87076 9.66349 5.91529 9.62433 5.95035C8.99153 6.51674 8.03464 6.51675 7.40184 5.95036C7.36266 5.91529 7.31809 5.87081 7.23054 5.78189C7.14301 5.69299 7.09921 5.64851 7.06004 5.61344C6.42724 5.04705 5.46995 5.04705 4.83715 5.61344C4.79807 5.64842 4.75442 5.69276 4.6673 5.78124L1.33331 9.16732M14.667 0.833984L14.6666 5.83398M14.667 0.833984H9.66665"
                                stroke="#17C964"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span className="text-sm flex">26%</span>
                    </div>
                </div>
            </div>
        );
    }

    function PageSubscribeRateCard({ value, changes, trend }) {
        return (
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col">
                <div className="flex flex-row justify-between items-center mb-2">
                    <div className="text-sm text-gray-500">
                        Page Subscribe Rate
                    </div>
                    <div className="rounded-md w-8 h-8 bg-[#006FEE] flex items-center justify-center text-xs">
                        <svg
                            width="16"
                            height="10"
                            viewBox="0 0 16 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M14.667 0.833984L9.79523 5.7819C9.70773 5.87076 9.66349 5.91529 9.62433 5.95035C8.99153 6.51674 8.03464 6.51675 7.40184 5.95036C7.36266 5.91529 7.31809 5.87081 7.23054 5.78189C7.14301 5.69299 7.09921 5.64851 7.06004 5.61344C6.42724 5.04705 5.46995 5.04705 4.83715 5.61344C4.79807 5.64842 4.75442 5.69276 4.6673 5.78124L1.33331 9.16732M14.667 0.833984L14.6666 5.83398M14.667 0.833984H9.66665"
                                stroke="white"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
                <div className="flex flex-col justify-start">
                    <div className="text-3xl font-bold mb-1">
                        {value.toString().padStart(2, "0")}
                    </div>
                    {canAccessSubscribers && dateFilter !== "custom" && dateFilter !== "all" && (
                        <div
                            className={`flex items-center w-fit ${trend === "up" ? "text-[#17C964] bg-[#17C964]" : "text-[#F15A47] bg-[#F15A47]"} bg-opacity-20 rounded-full px-2`}
                        >
                            {trend === "up" ? (
                                <svg
                                    width="16"
                                    height="10"
                                    viewBox="0 0 16 10"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M14.667 0.833984L9.79523 5.7819C9.70773 5.87076 9.66349 5.91529 9.62433 5.95035C8.99153 6.51674 8.03464 6.51675 7.40184 5.95036C7.36266 5.91529 7.31809 5.87081 7.23054 5.78189C7.14301 5.69299 7.09921 5.64851 7.06004 5.61344C6.42724 5.04705 5.46995 5.04705 4.83715 5.61344C4.79807 5.64842 4.75442 5.69276 4.6673 5.78124L1.33331 9.16732M14.667 0.833984L14.6666 5.83398M14.667 0.833984H9.66665"
                                        stroke="#17C964"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    width="16"
                                    height="10"
                                    viewBox="0 0 16 10"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M14.667 9.16732L9.79523 4.2194C9.70772 4.13053 9.66349 4.086 9.62433 4.05094C8.99153 3.48455 8.03464 3.48455 7.40184 4.05094C7.36266 4.08601 7.31809 4.13048 7.23054 4.2194C7.14301 4.30831 7.09921 4.35278 7.06004 4.38785C6.42724 4.95424 5.46995 4.95424 4.83715 4.38785C4.79797 4.35278 4.7542 4.30832 4.66665 4.2194L1.33331 0.833984M14.667 9.16732L14.6666 4.16732M14.667 9.16732H9.66665"
                                        stroke="#F15A47"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            )}
                            <span className="text-sm flex">{changes}</span>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    function DropRateCard({ value }) {
        return (
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col">
                <div className="flex flex-row justify-between items-center mb-2">
                    <div className="text-sm text-gray-500">Drop Rate</div>
                    <div className="rounded-md w-8 h-8 bg-[#F15A47] flex items-center justify-center text-xs">
                        <svg
                            width="16"
                            height="10"
                            viewBox="0 0 16 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M14.6671 9.16732L9.79529 4.2194C9.70778 4.13053 9.66356 4.086 9.62439 4.05094C8.99159 3.48455 8.0347 3.48455 7.4019 4.05094C7.36272 4.08601 7.31815 4.13048 7.2306 4.2194C7.14307 4.30831 7.09927 4.35278 7.0601 4.38785C6.4273 4.95424 5.47001 4.95424 4.83721 4.38785C4.79804 4.35278 4.75426 4.30832 4.66671 4.2194L1.33337 0.833984M14.6671 9.16732L14.6667 4.16732M14.6671 9.16732H9.66671"
                                stroke="white"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
                <div className="flex flex-col justify-start">
                    <div className="text-3xl font-bold mb-1">
                        {value.toString().padStart(2, "0")}
                    </div>
                    <div className="flex items-center w-fit text-[#F15A47] bg-[#F15A47] bg-opacity-20 rounded-full px-2">
                        <svg
                            width="16"
                            height="10"
                            viewBox="0 0 16 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M14.6671 9.16732L9.79529 4.2194C9.70778 4.13053 9.66356 4.086 9.62439 4.05094C8.99159 3.48455 8.0347 3.48455 7.4019 4.05094C7.36272 4.08601 7.31815 4.13048 7.2306 4.2194C7.14307 4.30831 7.09927 4.35278 7.0601 4.38785C6.4273 4.95424 5.47001 4.95424 4.83721 4.38785C4.79804 4.35278 4.75426 4.30832 4.66671 4.2194L1.33337 0.833984M14.6671 9.16732L14.6667 4.16732M14.6671 9.16732H9.66671"
                                stroke="#F15A47"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span className="text-sm flex">26%</span>
                    </div>
                </div>
            </div>
        );
    }

    function SkeletonCard() {
        return (
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col w-full min-w-0 mb-3 animate-pulse">
                <div className="flex flex-row justify-between items-center mb-3">
                    {/* Title placeholder (wider to match card title) */}
                    <div className="h-4 w-32 bg-gray-200 rounded"></div>
                    {/* Icon placeholder matches actual icon size */}
                    <div className="rounded-md w-8 h-8 bg-gray-200"></div>
                </div>
                <div className="flex flex-col justify-start gap-2">
                    {/* Main number placeholder sized to approximate text-3xl */}
                    <div className="h-7 w-20 bg-gray-200 rounded"></div>
                    {/* Trend/pill placeholder */}
                    {
                        dateFilter !== "custom" && dateFilter !== "all" && (
                            <div className="h-5 w-16 bg-gray-200 rounded-full"></div>
                        )
                    }
                </div>
            </div>
        );
    }

    const renderStatsCards = () => {
        return (
            // Use flex-wrap so cards stack on small screens and sit in columns on larger screens
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-4">
                {/* Total Subscribers card depends on basic stats */}
                <div className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4">
                    {isLoadingBasicStats ? (
                        <SkeletonCard />
                    ) : (
                        <TotalSubscribersCard
                            value={totalSubscribersCount}
                            changes={totalSubsChange}
                            trend={totalSubscribersTrend}
                        />
                    )}
                </div>

                {/* Page Subscribe Rate card depends on analytics */}
                <div className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4">
                    {isLoadingAnalytics ? (
                        <SkeletonCard />
                    ) : (
                        <PageSubscribeRateCard
                            value={pageSubscribeRate}
                            changes={pageSubsRateChange}
                            trend={totalSubsRateTrend}
                        />
                    )}
                </div>
            </div>
        );
    };

    // Stat Card Components

    const renderSubscribersTable = () => {
        const columns = [
            { key: "name", label: "NAME" },
            { key: "email", label: "EMAIL" },
            { key: "added_on", label: "ADDED ON" },
            { key: "source", label: "SOURCE" },
            { key: "status", label: "STATUS" },
        ];

        const statusColorMap = {
            true: "success",
            false: "danger",
        };

        const renderCell = (subscriber, columnKey) => {
            const cellValue = subscriber[columnKey];

            switch (columnKey) {
                case "name":
                    return (
                        <div className="flex flex-col">
                            <p className="text-bold text-sm">
                                {subscriber.name || "N/A"}
                            </p>
                        </div>
                    );
                case "email":
                    return (
                        <div className="flex flex-col">
                            <p className="text-bold text-sm">
                                {subscriber.email || "N/A"}
                            </p>
                        </div>
                    );
                case "added_on":
                    return (
                        <div className="flex flex-col">
                            <p className="text-bold text-sm">
                                {subscriber.added_on || "N/A"}
                            </p>
                        </div>
                    );
                case "source":
                    return (
                        <div className="flex flex-col items-start">
                            <p className="text-bold text-sm px-2 py-1 border border-[#D4D4D8] bg-[#F4F4F5] rounded-full">
                                {subscriber.source === "Subscribe Form" ? "Form" : subscriber.source === "Sign in with Google" ? "Google" : subscriber.source || "N/A"}
                            </p>
                        </div>
                    );
                case "status":
                    return (
                        <Chip
                            className="capitalize"
                            color={statusColorMap[subscriber.status]}
                            size="sm"
                            variant="flat"
                        >
                            {subscriber.status === true
                                ? "Subscribed"
                                : "Unsubscribed"}
                        </Chip>
                    );
                default:
                    return cellValue;
            }
        };

        return (
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                {/* Search Bar */}
                <div className="mb-4 flex justify-between items-center">
                    <Input
                        isClearable
                        className="w-full sm:max-w-[44%]"
                        placeholder="Search"
                        startContent={
                            <Search size={18} className="mr-1 text-[#A1A1AA]" />
                        }
                        value={searchTerm}
                        onClear={() => setSearchTerm("")}
                        onValueChange={setSearchTerm}
                        disabled={!canAccessSubscribers}
                        classNames={{
                            inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
                            input: "focus:outline-none focus:ring-0",
                        }}
                    />

                    {/* Custom Range Calendar Popup */}
                    {/* {showCustomCalendar && (
            <div className="absolute z-50 mt-2">
              <Calendar
                mode="single"
                selected={customStartDate}
                onSelect={async (date) => {
                  setCustomStartDate(date);
                  setShowCustomCalendar(false);
                  setDateFilter('custom');
                  if (date) {
                    const response = await subscribersApi.getSubscriptionInfo(null, false, date.toISOString());
                    if (response && response.success) {
                      setSubscribersData(response.subscribers || []);
                      setTotalSubscribersCount(response.total);
                      setNewSubscribersCount(response.new_subscribers || 0);
                      setCurrentSubscriberCount(response.subscribed || 0);
                      setUnsubscribedCount(response.unsubscribed || 0);
                      const totalSubscribers = response.total || 1;
                      const newSubscribers = response.new_subscribers || 0;
                      const unsubscribed = response.unsubscribed || 0;
                      setPageSubscribeRate(((newSubscribers / totalSubscribers) * 100).toFixed(2));
                      setDropRate(((unsubscribed / totalSubscribers) * 100).toFixed(2));
                    }
                  }
                }}
                max={new Date()}
              />
            </div>
          )} */}
                </div>

                {/* Table with integrated pagination */}
                <div className="relative">
                    {!canAccessSubscribers && (
                        <div
                            className="absolute inset-0 bg-gray-100 bg-opacity-100 z-10 flex flex-col items-center justify-center cursor-pointer rounded-lg"
                            onClick={() => setShowUpgradeModal(true)}
                        >
                            <Lock className="w-12 h-12 text-gray-400 mb-4" />
                            <p className="text-gray-600 font-semibold">
                                Subscriber data is a Pro feature
                            </p>
                            <p className="text-sm text-gray-500">
                                Upgrade your plan to view and manage your
                                subscribers.
                            </p>
                        </div>
                    )}
                    <Table
                        aria-label="Subscribers table with pagination"
                        bottomContent={
                            <div className="flex justify-center z-0">
                                <Pagination
                                    isCompact
                                    showControls
                                    showShadow
                                    color="primary"
                                    page={currentPage}
                                    total={totalPages}
                                    onChange={setCurrentPage}
                                    isDisabled={!canAccessSubscribers}
                                />
                            </div>
                        }
                        bottomContentPlacement="outside"
                        classNames={{
                            wrapper:
                                "min-h-[400px] border-none shadow-none p-0 m-0 overflow-y-hidden gap-0",
                        }}
                    >
                        <TableHeader columns={columns}>
                            {(column) => (
                                <TableColumn
                                    key={column.key}
                                    className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs"
                                >
                                    {column.label}
                                </TableColumn>
                            )}
                        </TableHeader>
                        <TableBody
                            items={paginatedSubscribers}
                            emptyContent={
                                <div className="text-center py-10">
                                    <p className="text-gray-400">
                                        No subscribers found.
                                    </p>
                                </div>
                            }
                        >
                            {(item) => (
                                <TableRow
                                    key={item.subscription_id || item.email}
                                >
                                    {(columnKey) => (
                                        <TableCell>
                                            {renderCell(item, columnKey)}
                                        </TableCell>
                                    )}
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>

                    {/* Results info */}
                    <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                        <span>
                            Showing{" "}
                            {paginationData.total_records > 0
                                ? Math.min(
                                    startIndex + 1,
                                    paginationData.total_records
                                )
                                : 0
                            }{" "}
                            to{" "}
                            {Math.min(
                                startIndex + paginationData.per_page,
                                paginationData.total_records
                            )}{" "}
                            of {paginationData.total_records} results
                        </span>
                        {/* <span>
                            Page {paginationData.current_page} of {paginationData.total_pages || 1}
                        </span> */}
                    </div>
                </div>
            </div>
        );
    };

    const renderSettings = () => {
        const handleMethodChange = (e) => {
            const newMethod = e.target.value;

            if (newMethod === "form" && !canAccessSubscribers) {
                setShowUpgradeModal(true);
                return;
            }
            setSubscribeMethod(newMethod);
        };
        return (
            <div className="space-y-8">
                <h3 className="p-0 px-2 text-xl text-black">
                    Subscribe Action
                </h3>
                {/* Easy Subscribe Card */}
                <div
                    className={`rounded-[20px] border p-3 sm:p-6 transition-all cursor-pointer bg-white border-gray-200`}
                >
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 mt-1">
                            <input
                                type="radio"
                                id="easy-subscribe"
                                name="subscribe-method"
                                value="easy"
                                checked={subscribeMethod === "easy"}
                                onChange={handleMethodChange}
                                className="w-4 h-4 accent-[#605BFF] border-transparent focus:outline-none focus:ring-0"
                            />
                        </div>
                        <div className="flex-1">
                            <label
                                htmlFor="easy-subscribe"
                                className="block text-xl font-semibold text-gray-900 mb-4 cursor-pointer"
                            >
                                Easy Subscribe
                            </label>
                            <div className="flex flex-col lg:flex-row gap-6">
                                <div className="flex-shrink-0">
                                    <div className="w-48 h-32 sm:w-64 sm:h-40 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center">
                                        <img
                                            src="/assets/Subscribe_page.svg"
                                            alt="Google Login Preview"
                                            className="w-full h-full object-contain rounded-lg"
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                                e.target.nextSibling.style.display =
                                                    "flex";
                                            }}
                                        />
                                        <div className="text-center hidden">
                                            <div className="w-10 h-10 bg-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                                                <svg
                                                    className="w-5 h-5 text-white"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                                </svg>
                                            </div>
                                            <div className="text-sm text-gray-600 mb-3">
                                                Google Login Preview
                                            </div>
                                            <div className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-6 py-2 rounded-md font-medium transition-colors">
                                                Sign in with Google
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Make it effortless for visitors to stay
                                        connected! When someone visits your
                                        SocialAddress page, they'll see an
                                        option to log in with Google to
                                        subscribe. With just one click, you'll
                                        receive their name and email address—no
                                        forms, no friction.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subscriber Form Card */}
                <div
                    className={`rounded-[20px] border p-3 sm:p-6 transition-all cursor-pointer bg-white border-gray-200`}
                >
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 mt-1">
                            <input
                                type="radio"
                                id="subscriber-form"
                                name="subscribe-method"
                                value="form"
                                checked={subscribeMethod === "form"}
                                onChange={handleMethodChange}
                                className="w-4 h-4 accent-[#605BFF] border-transparent focus:outline-none focus:ring-0"
                            />
                        </div>
                        <div className="flex-1">
                            <label
                                htmlFor="subscriber-form"
                                className="block text-xl font-semibold text-gray-900 mb-4 cursor-pointer"
                            >
                                Subscriber Form
                            </label>
                            <div className="flex flex-col lg:flex-row gap-6">
                                <div className="flex-shrink-0">
                                    <div className="w-48 h-32 sm:w-64 sm:h-40 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center">
                                        <img
                                            src="/assets/Subscribers_image.svg"
                                            alt="Subscribe Form Preview"
                                            className="w-full h-full object-contain rounded-lg"
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                                e.target.nextSibling.style.display =
                                                    "flex";
                                            }}
                                        />
                                        <div className="text-center p-4 hidden">
                                            <div className="text-sm font-semibold text-gray-700 mb-4">
                                                Subscribe & Like
                                            </div>
                                            <div className="space-y-3 mb-4">
                                                <div className="bg-white text-sm px-4 py-2 rounded border border-gray-300 text-gray-500 text-left">
                                                    Name
                                                </div>
                                                <div className="bg-white text-sm px-4 py-2 rounded border border-gray-300 text-gray-500 text-left">
                                                    Email
                                                </div>
                                            </div>
                                            <div className="bg-black hover:bg-gray-800 text-white text-sm px-6 py-2 rounded font-medium transition-colors cursor-pointer">
                                                Subscribe
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                        Visitors can also choose to subscribe by
                                        filling out a quick form on your
                                        SocialAddress page. They just enter
                                        their Details—that's it!
                                    </p>
                                    <div className="relative">
                                        {!canAccessSubscribers && (
                                            <div
                                                className="absolute inset-0 pt-10  z-10 flex items-center justify-center cursor-pointer rounded-lg"
                                                onClick={() =>
                                                    setShowUpgradeModal(true)
                                                }
                                            >
                                                <span className="flex items-center gap-2 text-gray-600 font-semibold bg-white p-2 rounded-lg">
                                                    <Lock size={16} />
                                                    Upgrade to Customize Fields
                                                </span>
                                            </div>
                                        )}
                                        {canAccessSubscribers && (
                                            <div>
                                                <h4 className="font-medium text-gray-900 mb-3">
                                                    Form Content
                                                </h4>
                                                <div className="flex flex-wrap gap-4">
                                                    {availableFields.length >
                                                        0 ? (
                                                        availableFields
                                                            .map((field) => {
                                                                // Add safety check for field.label
                                                                if (
                                                                    !field.label
                                                                ) {
                                                                    return null;
                                                                }

                                                                const displayLabel =
                                                                    field.label ===
                                                                        "phone"
                                                                        ? "Mobile No."
                                                                        : field.label ===
                                                                            "date-of-birth"
                                                                            ? "Date of birth"
                                                                            : field.label
                                                                                .charAt(
                                                                                    0
                                                                                )
                                                                                .toUpperCase() +
                                                                            field.label.slice(
                                                                                1
                                                                            );

                                                                const isDisabled =
                                                                    subscribeMethod ===
                                                                    "easy";

                                                                return (
                                                                    <Checkbox
                                                                        key={
                                                                            field.sub_question_id
                                                                        }
                                                                        isSelected={
                                                                            field.is_required ||
                                                                            false
                                                                        }
                                                                        onValueChange={
                                                                            isDisabled
                                                                                ? undefined
                                                                                : () =>
                                                                                    handleFieldToggle(
                                                                                        field.sub_question_id
                                                                                    )
                                                                        }
                                                                        size="sm"
                                                                        color="primary"
                                                                        disabled={
                                                                            isDisabled
                                                                        }
                                                                    >
                                                                        {
                                                                            displayLabel
                                                                        }
                                                                    </Checkbox>
                                                                );
                                                            })
                                                            .filter(Boolean)
                                                    ) : (
                                                        <div className="text-sm text-gray-500">
                                                            Loading form
                                                            fields...
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Notification Section */}

                <div className="p-0 flex flex-col gap-2 w-full">
                    <h2 className="text-xl font-semibold p-0">Notification</h2>
                    <div className="w-full flex items-center justify-between bg-white rounded-[20px] border border-gray-200 p-4">
                        <div>
                            <h3 className="font-medium text-lg text-gray-900 mb-1 p-0">
                                Subscribe Notification
                            </h3>
                            <p className="text-sm text-gray-600 p-0">
                                Turn on to get notified instantly when a new
                                subscriber joins.
                            </p>
                        </div>
                        {/* <div className="flex-shrink-0">
              <button
                onClick={() => setSubscribeNotification(!subscribeNotification)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${subscribeNotification ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${subscribeNotification ? 'translate-x-6' : 'translate-x-1'
                    }`}
                />
              </button>
            </div> */}
                        <Switch
                            isSelected={subscribeNotification}
                            onChange={setSubscribeNotification}
                        />
                    </div>
                </div>
            </div>
        );
    };

    return (
        <HeroUIProvider>
            <div className="flex h-screen bg-[rgb(250,250,250)] overflow-hidden">
                {/* Sidebar Component */}
                <Sidebar
                    currentTab={currentTab}
                    setCurrentTab={setCurrentTab}
                    navigate={navigate}
                />

                {/* Main Content with Fixed Header and Scrollable Content */}
                <div className="flex-1 flex flex-col overflow-hidden bg-[rgb(250,250,250)]">
                    {/* Top Header - Fixed */}
                    <Header title={currentTab} />

                    <div className="flex flex-1 overflow-hidden flex-col md:flex-row bg-[rgb(250,250,250)]">
                        {/* Editor Panel - Scrollable */}
                        <div className="flex-1 overflow-y-auto border-r border-gray-200 bg-[rgb(250,250,250)] scrollbar-hide">
                            <div className="p-6">
                                {/* Tab Navigation with Card/CardBody pattern */}
                                <div className="w-full mb-6">
                                    <div className="flex w-full flex-col relative gap-2">
                                        <div className="flex flex-row gap-3 items-center justify-start sm:justify-end mt-4 sm:mt-0 sm:absolute sm:top-0 sm:right-0">
                                            <Dropdown>
                                                <DropdownTrigger
                                                    disabled={
                                                        !canAccessSubscribers
                                                    }
                                                >
                                                    <Button
                                                        endContent={
                                                            <ChevronDown
                                                                size={18}
                                                            />
                                                        }
                                                        disableRipple
                                                        className="border border-[#D4D4D8] bg-[#F4F4F5]"
                                                        data-focus="border border-[#D4D4D8]"
                                                        variant="light"
                                                    >
                                                        {(() => {
                                                            switch (
                                                            dateFilter
                                                            ) {
                                                                case "seven":
                                                                    return "Last 7 Days";
                                                                case "fourteen":
                                                                    return "Last 14 Days";
                                                                case "thirty":
                                                                    return "Last 30 Days";
                                                                case "ninety":
                                                                    return "Last 90 Days";
                                                                case "all":
                                                                    return "All Time";
                                                                case "custom":
                                                                    if (customStartDate && customEndDate) {
                                                                        const formatDate = (date) => {
                                                                            if (date instanceof Date) {
                                                                                return date.toLocaleDateString();
                                                                            } else if (date.year) {
                                                                                return `${date.month}/${date.day}/${date.year}`;
                                                                            }
                                                                            return date;
                                                                        };
                                                                        return `${formatDate(customStartDate)} - ${formatDate(customEndDate)}`;
                                                                    } else if (customStartDate) {
                                                                        const formatDate = (date) => {
                                                                            if (date instanceof Date) {
                                                                                return date.toLocaleDateString();
                                                                            } else if (date.year) {
                                                                                return `${date.month}/${date.day}/${date.year}`;
                                                                            }
                                                                            return date;
                                                                        };
                                                                        return `From ${formatDate(customStartDate)}`;
                                                                    } else {
                                                                        return "Custom Range";
                                                                    }
                                                                default:
                                                                    return "Last 7 Days";
                                                            }
                                                        })()}
                                                    </Button>
                                                </DropdownTrigger>
                                                <DropdownMenu
                                                    disallowEmptySelection
                                                    selectionMode="single"
                                                    selectedKeys={[dateFilter]}
                                                    onSelectionChange={async (
                                                        keys
                                                    ) => {
                                                        const selectedKey =
                                                            Array.from(keys)[0];
                                                        setDateFilter(
                                                            selectedKey
                                                        );
                                                        if (
                                                            selectedKey ===
                                                            "custom"
                                                        ) {
                                                            setShowCustomCalendar(
                                                                true
                                                            );
                                                            return;
                                                        }
                                                        setShowCustomCalendar(
                                                            false
                                                        );
                                                        // Reset custom dates when switching to non-custom filters
                                                        if (selectedKey !== "custom") {
                                                            setCustomStartDate(null);
                                                            setCustomEndDate(null);
                                                        }
                                                        let response;
                                                        if (
                                                            [
                                                                "seven",
                                                                "fourteen",
                                                                "thirty",
                                                                "ninety",
                                                            ].includes(
                                                                selectedKey
                                                            )
                                                        ) {
                                                            const daysMap = {
                                                                seven: 7,
                                                                fourteen: 14,
                                                                thirty: 30,
                                                                ninety: 90,
                                                            };
                                                            response =
                                                                await subscribersApi.getSubscriptionInfo(
                                                                    daysMap[
                                                                    selectedKey
                                                                    ],
                                                                    false,
                                                                    null
                                                                );
                                                            // console.log("Response from getSubscriptionInfo:", response);
                                                        } else if (
                                                            selectedKey ===
                                                            "all"
                                                        ) {
                                                            response =
                                                                await subscribersApi.getSubscriptionInfo(
                                                                    null,
                                                                    true,
                                                                    null
                                                                );
                                                            // console.log("Response from getSubscriptionInfo (all time):", response);
                                                        }
                                                        if (
                                                            response &&
                                                            response.success
                                                        ) {
                                                            if (
                                                                canAccessSubscribers
                                                            ) {
                                                                setSubscribersData(
                                                                    response.subscribers ||
                                                                    []
                                                                );
                                                            }
                                                            // Do NOT set analytics here; analytics are updated by the analytics effect
                                                        }
                                                    }}
                                                >
                                                    <DropdownItem key="seven">
                                                        Last 7 Days
                                                    </DropdownItem>
                                                    <DropdownItem key="fourteen">
                                                        Last 14 Days
                                                    </DropdownItem>
                                                    <DropdownItem key="thirty">
                                                        Last 30 Days
                                                    </DropdownItem>
                                                    <DropdownItem key="ninety">
                                                        Last 90 Days
                                                    </DropdownItem>
                                                    <DropdownItem key="all">
                                                        All Time
                                                    </DropdownItem>
                                                    <DropdownItem
                                                        key="custom"
                                                        closeOnSelect={false}
                                                    >
                                                        <Popover placement="left-end">
                                                            <PopoverTrigger>
                                                                <Button
                                                                    size="sm"
                                                                    variant="light"
                                                                    aria-label="Custom Date Range"
                                                                    pop
                                                                >
                                                                    Custom Date Range
                                                                </Button>
                                                            </PopoverTrigger>
                                                            <PopoverContent
                                                                close
                                                            >
                                                                <div className="p-4 space-y-4">
                                                                    <div>
                                                                        <DatePicker
                                                                            label="From"
                                                                            value={customStartDate}
                                                                            onChange={async (dateObj) => {
                                                                                let date =
                                                                                    dateObj;
                                                                                let jsDate =
                                                                                    new Date(
                                                                                        date.year,
                                                                                        date.month -
                                                                                        1,
                                                                                        date.day
                                                                                    );
                                                                                // console.log("Selected custom start date:", date);
                                                                                // console.log("Converted JS Start Date:", jsDate);
                                                                                setCustomStartDate(
                                                                                    date
                                                                                );
                                                                                setShowCustomCalendar(
                                                                                    false
                                                                                );
                                                                                setDateFilter(
                                                                                    "custom"
                                                                                );

                                                                                // Only fetch data if we have both dates or just start date
                                                                                if (
                                                                                    jsDate instanceof
                                                                                    Date &&
                                                                                    !isNaN(
                                                                                        jsDate
                                                                                    )
                                                                                ) {
                                                                                    let endDate = null;
                                                                                    if (customEndDate) {
                                                                                        if (customEndDate instanceof Date) {
                                                                                            endDate = customEndDate.toISOString();
                                                                                        } else if (customEndDate.year) {
                                                                                            const endJsDate = new Date(
                                                                                                customEndDate.year,
                                                                                                customEndDate.month - 1,
                                                                                                customEndDate.day
                                                                                            );
                                                                                            endDate = endJsDate.toISOString();
                                                                                        }
                                                                                    }

                                                                                    const response =
                                                                                        await subscribersApi.getSubscriptionInfo(
                                                                                            null,
                                                                                            false,
                                                                                            jsDate.toISOString(),
                                                                                            endDate
                                                                                        );
                                                                                    // console.log("Response from getSubscriptionInfo with custom date range:", response);
                                                                                    if (
                                                                                        response &&
                                                                                        response.success
                                                                                    ) {
                                                                                        if (
                                                                                            canAccessSubscribers
                                                                                        ) {
                                                                                            setSubscribersData(
                                                                                                response.subscribers ||
                                                                                                []
                                                                                            );
                                                                                        }
                                                                                        // Do NOT set analytics here; analytics are updated by the analytics effect
                                                                                    }
                                                                                }
                                                                                setTimeout(
                                                                                    () => {
                                                                                        const dropdown =
                                                                                            document.querySelector(
                                                                                                '[role="menu"]'
                                                                                            );
                                                                                        if (
                                                                                            dropdown
                                                                                        ) {
                                                                                            dropdown.dispatchEvent(
                                                                                                new Event(
                                                                                                    "keydown",
                                                                                                    {
                                                                                                        bubbles: true,
                                                                                                        cancelable: true,
                                                                                                        key: "Escape",
                                                                                                    }
                                                                                                )
                                                                                            );
                                                                                        }
                                                                                    },
                                                                                    0
                                                                                );
                                                                            }}
                                                                            maxValue={customEndDate || today(getLocalTimeZone())}
                                                                            // minValue={parseDate("2025-09-05")}
                                                                            selectionMode="single"
                                                                            className="w-full"
                                                                        />
                                                                    </div>

                                                                    <div>
                                                                        <DatePicker
                                                                            label="To"
                                                                            value={customEndDate}
                                                                            onChange={async (dateObj) => {
                                                                                let date = dateObj;
                                                                                let jsDate = new Date(date.year, date.month - 1, date.day);
                                                                                // console.log("Selected custom end date:", date);
                                                                                // console.log("Converted JS End Date:", jsDate);
                                                                                setCustomEndDate(date);
                                                                                setShowCustomCalendar(false);
                                                                                setDateFilter("custom");
                                                                                // Fetch data with both start and end dates
                                                                                if (jsDate instanceof Date && !isNaN(jsDate) && customStartDate) {
                                                                                    let startDate = null;
                                                                                    if (customStartDate instanceof Date) {
                                                                                        startDate = customStartDate.toISOString();
                                                                                    } else if (customStartDate.year) {
                                                                                        const startJsDate = new Date(
                                                                                            customStartDate.year,
                                                                                            customStartDate.month - 1,
                                                                                            customStartDate.day
                                                                                        );
                                                                                        startDate = startJsDate.toISOString();
                                                                                    }
                                                                                    const response = await subscribersApi.getSubscriptionInfo(
                                                                                        null,
                                                                                        false,
                                                                                        startDate,
                                                                                        jsDate.toISOString()
                                                                                    );
                                                                                    // console.log("Response from getSubscriptionInfo with custom date range:", response);
                                                                                    if (response && response.success) {
                                                                                        if (canAccessSubscribers) {
                                                                                            setSubscribersData(response.subscribers || []);
                                                                                        }
                                                                                        // Do NOT set analytics here; analytics are updated by the analytics effect
                                                                                    }
                                                                                }
                                                                                setTimeout(() => {
                                                                                    const dropdown = document.querySelector('[role="menu"]');
                                                                                    if (
                                                                                        dropdown
                                                                                    ) {
                                                                                        dropdown.dispatchEvent(
                                                                                            new Event(
                                                                                                "keydown",
                                                                                                {
                                                                                                    bubbles: true,
                                                                                                    cancelable: true,
                                                                                                    key: "Escape",
                                                                                                }
                                                                                            )
                                                                                        );
                                                                                    }
                                                                                },
                                                                                    0
                                                                                );
                                                                            }}
                                                                            minValue={customStartDate}
                                                                            maxValue={today(getLocalTimeZone())}
                                                                            selectionMode="single"
                                                                            className="w-full"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </PopoverContent>
                                                        </Popover>
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </Dropdown>
                                            <Button
                                                onPress={() => {
                                                    if (canAccessSubscribers) {
                                                        exportSubscribersAsCSV();
                                                    } else {
                                                        setShowUpgradeModal(
                                                            true
                                                        );
                                                    }
                                                }}
                                                color="primary"
                                                className="hidden sm:block h-[40px] w-auto"
                                            >
                                                Export as CSV
                                            </Button>
                                            <Button
                                                onPress={() => {
                                                    if (canAccessSubscribers) {
                                                        exportSubscribersAsCSV();
                                                    } else {
                                                        setShowUpgradeModal(
                                                            true
                                                        );
                                                    }
                                                }}
                                                color="primary"
                                                isIconOnly
                                                className="sm:hidden w-10 h-10 bg-[#605BFF] rounded-xl  flex items-center justify-center"
                                            >
                                                <svg
                                                    className=""
                                                    width="16"
                                                    height="18"
                                                    viewBox="0 0 16 18"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M5.50065 4L8.00065 1.5M8.00065 1.5L10.5007 4M8.00065 1.5V9.83333M3.83418 7.33333C3.05761 7.33333 2.66932 7.33333 2.36304 7.4602C1.95466 7.62936 1.63001 7.95401 1.46085 8.36239C1.33398 8.66867 1.33398 9.05676 1.33398 9.83333V13.8333C1.33398 14.7668 1.33398 15.2331 1.51564 15.5897C1.67543 15.9033 1.93021 16.1587 2.24382 16.3185C2.59999 16.5 3.06648 16.5 3.99808 16.5H12.0036C12.9352 16.5 13.401 16.5 13.7572 16.3185C14.0708 16.1587 14.3261 15.9033 14.4858 15.5897C14.6673 15.2335 14.6673 14.7675 14.6673 13.8359V9.83333C14.6673 9.05677 14.6672 8.66867 14.5404 8.36239C14.3712 7.95401 14.0468 7.62936 13.6385 7.4602C13.3322 7.33333 12.9439 7.33333 12.1673 7.33333"
                                                        stroke="white"
                                                        stroke-width="1.5"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                    />
                                                </svg>
                                            </Button>
                                        </div>

                                        <Tabs
                                            color="default"
                                            variant="light"
                                            radius="full"
                                            classNames={{
                                                tab: "focus:outline-nonefocus-visible:outline-none focus:ring-0 focus:ring-offset-0 outline-none",
                                                tabList:
                                                    "focus:outline-none outline-none",
                                                cursor: "focus:outline-none outline-none",
                                                panel: "focus:outline-none outline-none",
                                            }}
                                        >
                                            <Tab
                                                key="subscribers"
                                                title={
                                                    <div className="flex items-center space-x-2">
                                                        <span>Subscribers</span>
                                                    </div>
                                                }
                                            >
                                                <div className="mt-4">
                                                    {renderStatsCards()}
                                                    {renderSubscribersTable()}
                                                </div>
                                            </Tab>
                                            <Tab
                                                key="settings"
                                                title={
                                                    <div className="flex items-center space-x-2">
                                                        <span>Settings</span>
                                                    </div>
                                                }
                                            >
                                                <div className="mt-4">
                                                    {renderSettings()}
                                                </div>
                                            </Tab>
                                        </Tabs>

                                        {/* Export button - positioned absolute to align with tabs */}
                                        {/* {activeTab === 'subscribers' && (
                      <div className="absolute right-6 top-6">
                        <button
                          onClick={() => {
                            if (canAccessSubscribers) {
                              exportSubscribersAsCSV();
                            } else {
                              setShowUpgradeModal(true);
                            }
                          }}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                        >
                          Export as CSV
                        </button>
                      </div>
                    )} */}
                                    </div>

                                    {/* Export button - positioned absolute to align with tabs */}
                                    {activeTab === "subscribers" && (
                                        // <div className="absolute right-6 top-6">
                                        //   <button
                                        //     onClick={() => {
                                        //       if (canAccessSubscribers) {
                                        //         exportSubscribersAsCSV();
                                        //       } else {
                                        //         setShowUpgradeModal(true);
                                        //       }
                                        //     }}
                                        //     className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                                        //   >
                                        //     Export as CSV
                                        //   </button>
                                        // </div>
                                        <></>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <UpgradeToPro
                    show={showUpgradeModal}
                    onClose={() => setShowUpgradeModal(false)}
                    description={upgradeDescription}
                />
            </div>
        </HeroUIProvider>
    );
}
