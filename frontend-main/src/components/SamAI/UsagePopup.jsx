import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
    Button,
    Popover,
    PopoverTrigger,
    PopoverContent,
    Progress,
} from "@heroui/react";
import UpgradePromptsModal from "./UpgradePromptsModal";
import { fetchSamCreditLimits } from "../../redux/actions/authActions";

const UsagePopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
    const { userSettings, samCreditUsage } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    useEffect(() => {
        // Fetch data when the popover is opened if it's not already loaded
        if (isOpen && !samCreditUsage) {
            dispatch(fetchSamCreditLimits());
        }
    }, [isOpen, samCreditUsage, dispatch]);

    const handleUpgradeClick = () => {
        setIsOpen(false);
        setIsUpgradeModalOpen(true);
    };

    // Use fetched data with fallbacks for safety
    const dailyUsage = samCreditUsage?.usage?.daily?.used ?? 0;
    const dailyLimit = samCreditUsage?.usage?.daily?.limit ?? 1;
    const monthlyUsage = samCreditUsage?.usage?.monthly?.used ?? 0;
    const monthlyLimit = samCreditUsage?.usage?.monthly?.limit ?? 1;
    const dailyResetInfo = samCreditUsage?.resetInfo?.daily?.timeUntilReset ?? "...";
    const monthlyResetInfo = samCreditUsage?.resetInfo?.monthly?.timeUntilReset ?? "...";

    // Format numbers to 2 decimal places if they are not integers
    const dailyUsageFormatted = Number.isInteger(dailyUsage) ? dailyUsage : dailyUsage.toFixed(2);
    const monthlyUsageFormatted = Number.isInteger(monthlyUsage) ? monthlyUsage : monthlyUsage.toFixed(2);


    return (
        <>
            <Popover placement="right-start" isOpen={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger>
                    <button
                        type="button"
                        className="mr-2 flex items-center justify-center border border-gray-400/50 bg-white/20 backdrop-blur-md rounded-xl w-8 h-8 cursor-pointer hover:bg-white/30 transition-all duration-200 shadow-lg"
                    >
                        <img
                            src="/assets/Sidebar_icons/sam_ai.svg"
                            alt="Usage Icon"
                            className="w-8 h-8"
                        />
                    </button>

                </PopoverTrigger>

                <PopoverContent className="w-72 bg-white shadow-xl rounded-xl border border-gray-100 px-4 py-3">
                    <div className="flex items-center px-4 pt-3 pb-2">
                        <img
                            src="/assets/Sidebar_icons/sam_ai.svg"
                            alt="Usage Icon"
                            className="w-10 h-10"
                        />
                        <h2 className="text-base font-semibold ml-2">Your Prompt Usage</h2>
                    </div>


                    {!samCreditUsage ? (
                        <div className="text-center text-sm text-gray-500 py-2">Loading...</div>
                    ) : (
                        <div className="space-y-2">
                            <div>
                                <Progress
                                    className="w-full"
                                    value={dailyUsage}
                                    maxValue={dailyLimit}
                                    label="Daily"
                                    showValueLabel={true}
                                    valueLabel={
                                        <span className="text-xs sm:text-sm">
                                            {dailyUsageFormatted}/{dailyLimit}
                                        </span>
                                    }
                                />
                                <p className="text-xs text-gray-500 text-left mt-1">Resets in: {dailyResetInfo}</p>
                            </div>

                            <div>
                                <Progress
                                    className="w-full"
                                    value={monthlyUsage}
                                    maxValue={monthlyLimit}
                                    label="Monthly"
                                    showValueLabel={true}
                                    valueLabel={
                                        <span className="text-xs sm:text-sm">
                                            {monthlyUsageFormatted}/{monthlyLimit}
                                        </span>
                                    }
                                />
                                <p className="text-xs text-gray-500 text-left mt-1">Resets in: {monthlyResetInfo}</p>
                            </div>
                        </div>
                    )}
                    {userSettings.increase_sam_credits && (
                                <Button
                                    onPress={handleUpgradeClick}
                                    className="mt-4 w-full bg-[#605BFF] text-white font-semibold rounded-lg py-2.5 flex items-center justify-center gap-2"
                                >
                                    Upgrade Prompts
                                </Button>
                            )}
                </PopoverContent>


            </Popover>


            <UpgradePromptsModal
                isOpen={isUpgradeModalOpen}
                onClose={() => setIsUpgradeModalOpen(false)}
            />
        </>
    );
};

export default UsagePopup;