import { useEffect, useState } from "react";
import { useSelector } from 'react-redux';
import { DatePicker } from "@heroui/react";
import { today, getLocalTimeZone, CalendarDate } from "@internationalized/date";
import { TimeInput } from "@heroui/react";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";
import showToast from "../../utils/toast";
import ProBadge from "../common/ProBadge";
import UpgradeToPro from "../common/UpgradeToPro";

const ClockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 4.83333V9H13.1667M9 16.5C4.85786 16.5 1.5 13.1421 1.5 9C1.5 4.85786 4.85786 1.5 9 1.5C13.1421 1.5 16.5 4.85786 16.5 9C16.5 13.1421 13.1421 16.5 9 16.5Z" stroke="#A1A1AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

function jsDateToCalendarDate(jsDate) {
    return new CalendarDate(
        jsDate.getUTCFullYear(),
        jsDate.getUTCMonth() + 1,
        jsDate.getUTCDate()
    );
}

function toUTCISOString(date) {
    // Format as 'YYYY-MM-DDTHH:mm:ss' (no milliseconds, no Z)
    const pad = n => n.toString().padStart(2, '0');
    return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}T${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`;
}

export default function ScheduleComponent({
    component_id,
    onScheduleSave,
    initialStartDate,
    initialEndDate,
    initialStartTime,
    initialEndTime,
    scheduleEnabled,
    setScheduleEnabled
}) {
    const userSettings = useSelector((state) => state.auth.userSettings);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    console.log("Initial Start and End : ", initialStartDate, initialEndDate);
    console.log("Initial Start and End time : ", initialStartTime, initialEndTime);

    useEffect(() => {
    const hasFullSchedule = !!(initialStartDate && initialEndDate && initialStartTime && initialEndTime);
    if (scheduleEnabled !== hasFullSchedule) {
        setScheduleEnabled(hasFullSchedule);
    }
}, [initialStartDate, initialEndDate, initialStartTime, initialEndTime, scheduleEnabled, setScheduleEnabled]);
    const now = new Date();
    // Helper for next hour
    const getNextHour = () => {
        const nextHour = new Date(now.getTime() + 60 * 60 * 1000);
        return { hour: nextHour.getHours(), minute: 0 };
    };
    const [startDate, setStartDate] = useState(
        initialStartDate ? jsDateToCalendarDate(initialStartDate) : jsDateToCalendarDate(new Date())
    );
    const [endDate, setEndDate] = useState(
        initialEndDate ? jsDateToCalendarDate(initialEndDate) : null
    );
    const [startTime, setStartTime] = useState(
        initialStartTime && typeof initialStartTime.hour === 'number' && typeof initialStartTime.minute === 'number'
            ? { hour: initialStartTime.hour, minute: initialStartTime.minute }
            : getNextHour()
    );


    const isStartToday = startDate &&
        startDate.year === now.getFullYear() &&
        startDate.month === now.getMonth() + 1 &&
        startDate.day === now.getDate();
    const minStartTime = isStartToday
        ? { hour: now.getHours(), minute: now.getMinutes() }
        : { hour: 0, minute: 0 };
    const [endTime, setEndTime] = useState(
        initialEndTime
            ? { hour: initialEndTime.hour, minute: initialEndTime.minute }
            : { hour: 23, minute: 59 }
    );
    const [error, setError] = useState("");
    // const [scheduleEnabled, setScheduleEnabled] = useState(scheduled || false);

    useEffect(() => {
        // When component_id changes, reset to initial values or fallback logic
        if (initialStartDate) {
            setStartDate(jsDateToCalendarDate(initialStartDate));
        } else {
            setStartDate(jsDateToCalendarDate(new Date()));
        }
        if (initialEndDate) {
            setEndDate(jsDateToCalendarDate(initialEndDate));
        } else {
            setEndDate(null);
        }
        if (initialStartTime && typeof initialStartTime.hour === 'number' && typeof initialStartTime.minute === 'number') {
            setStartTime({ hour: initialStartTime.hour, minute: initialStartTime.minute });
        } else {
            setStartTime(getNextHour());
        }
        if (initialEndTime && typeof initialEndTime.hour === 'number' && typeof initialEndTime.minute === 'number') {
            setEndTime({ hour: initialEndTime.hour, minute: initialEndTime.minute });
        } else {
            setEndTime({ hour: 23, minute: 59 });
        }
    }, [component_id, initialStartDate, initialEndDate, initialStartTime, initialEndTime]);

    const validateSchedule = () => {
        if (!startDate || !startTime || !endTime) {
            showToast({
                title: "All fields are required.",
                color: "danger"
            });
            setError("All fields are required.");
            return false;
        }
        if (!endDate) {
            showToast({
                title: "End date is required.",
                color: "danger"
            });
            setError("End date is required.");
            return false;
        }
        const sh = startTime.hour;
        const sm = startTime.minute;
        const eh = endTime.hour;
        const em = endTime.minute;
        const start = new Date(
            Date.UTC(startDate.year, startDate.month - 1, startDate.day, sh, sm)
        );
        const end = new Date(
            Date.UTC(endDate.year, endDate.month - 1, endDate.day, eh, em)
        );
        if (end <= start) {
            showToast({
                title: "End time must be after start time.",
                color: "danger"
            });
            setError("End time must be after start time.");
            return false;
        }
        setError("");
        return true;
    };
    const handleScheduleClick = () => {
    if (userSettings?.schedule) {
        handleSchedule(); 
    } else {
        setShowUpgradeModal(true); 
    }
};
    const handleSchedule = () => {
        if (!validateSchedule()) return;
        const sh = startTime.hour;
        const sm = startTime.minute;
        const eh = endTime.hour;
        const em = endTime.minute;
        const start = new Date(
            Date.UTC(startDate.year, startDate.month - 1, startDate.day, sh, sm)
        );
        const end = new Date(
            Date.UTC(endDate.year, endDate.month - 1, endDate.day, eh, em)
        );
        // setScheduleEnabled(true);
        // console.log("Schedule Enabled:", scheduleEnabled);
        // console.log("Start time and End time : ", toUTCISOString(start), toUTCISOString(end));
        onScheduleSave?.({
            component_id,
            schedule_start: toUTCISOString(start),
            schedule_end: toUTCISOString(end),
            schedule_enabled: true
        });
    };

    const handleClear = () => {
        // Reset to the same logic as the else conditions in ContentTypes.jsx
        setStartDate(jsDateToCalendarDate(new Date()));
        setEndDate(null);
        setStartTime(getNextHour());
        setEndTime({ hour: 23, minute: 59 });
        setError("");
        onScheduleSave?.({
            component_id,
            schedule_start: null,
            schedule_end: null,
            schedule_enabled: false
        });
    };

    return (
        <div className="w-full mx-auto md:max-w-6xl px-4 sm:px-6 md:px-8 flex flex-col justify-center gap-6 py-4">
            <div>
                <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                        Schedule
                    </h2>
                    {!userSettings?.schedule && <ProBadge />}
                </div>
                <p className="text-sm text-gray-600">
                    Add when you want this Component to appear on SocialAddress
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-base font-semibold text-gray-800 mb-4">
                        Add Component
                    </h3>
                    <DatePicker
                        className="max-w-full mb-4 text-xl"
                        value={startDate}
                        onChange={setStartDate}
                        minValue={today(getLocalTimeZone())}
                        isDisabled={scheduleEnabled || !userSettings?.schedule}
                    />
                    <TimeInput
                        className="w-full"
                        label="Start Time"
                        value={startTime}
                        onChange={setStartTime}
                        step={60}
                        minValue={minStartTime}
                        startContent={<ClockIcon />}
                        isDisabled={scheduleEnabled || !userSettings?.schedule}
                    />
                </div>

                <div>
                    <h3 className="text-base font-semibold text-gray-800 mb-4">
                        Hide Component
                    </h3>
                    <DatePicker
                        className="max-w-full mb-4 text-xl"
                        value={endDate}
                        onChange={setEndDate}
                        minValue={startDate || today(getLocalTimeZone())}
                        isDisabled={scheduleEnabled || !userSettings?.schedule}
                    />
                    <TimeInput
                        className="w-full"
                        label="End Time"
                        value={endTime}
                        onChange={setEndTime}
                        step={60}
                        startContent={<ClockIcon />}
                        isDisabled={scheduleEnabled || !userSettings?.schedule}
                    />
                </div>
            </div>

            {error && (
                <p className="text-sm text-red-500 font-medium text-center">{error}</p>
            )}

            <div className="w-full flex gap-4 mt-4 sm:mt-6">
                <button
                    className="w-1/2 py-3 bg-[#f4f4f5] border border-[#d4d4d8] text-gray-800 font-normal text-md rounded-lg transition focus:outline-none focus:ring-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleClear}
                    disabled={!userSettings?.schedule}
                >
                    Clear
                </button>
                <button
                    onClick={handleScheduleClick}
                    className={`w-1/2 py-3 text-white font-normal text-md rounded-lg transition focus:outline-none focus:ring-0 ${scheduleEnabled ? 'bg-[#17C964]' : 'bg-[#605BFF]'}`}
                    disabled={scheduleEnabled}
                >
                    {scheduleEnabled ? 'Scheduled' : 'Schedule'}
                </button>
            </div>
            <UpgradeToPro
            show={showUpgradeModal}
            onClose={() => setShowUpgradeModal(false)}
            description="Scheduling components is a Pro feature. Upgrade your plan to control when your content appears."
        />
        </div>
    );
}