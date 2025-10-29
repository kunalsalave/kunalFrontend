import { useState, useEffect } from "react";
import PropTypes from "prop-types";
// import { toast } from "react-hot-toast";
import { editorApi } from "../../services/editor";
import { mainAPI } from "../../services/mainpage";
import pixAPI from "../../services/pix";
import { Switch } from "@heroui/react";
import { Checkbox } from "@heroui/react";
import { useSelector } from "react-redux";
import ProBadge from "../common/ProBadge";
import UpgradeToPro from "../common/UpgradeToPro";
import showToast from "../../utils/toast";

const ExportIcon = ({ className = "",onClick }) => {
    return (
        <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            onClick={onClick}
            style={{ cursor: "pointer" }}
        >
            <path
                d="M5.83382 2.16683H4.33382C3.4004 2.16683 2.93334 2.16683 2.57682 2.34849C2.26322 2.50827 2.00844 2.76306 1.84865 3.07666C1.66699 3.43318 1.66699 3.90024 1.66699 4.83366V11.167C1.66699 12.1004 1.66699 12.5669 1.84865 12.9234C2.00844 13.237 2.26322 13.4922 2.57682 13.652C2.93299 13.8335 3.39949 13.8335 4.33108 13.8335H10.6696C11.6012 13.8335 12.067 13.8335 12.4232 13.652C12.7368 13.4922 12.9924 13.2368 13.1522 12.9232C13.3337 12.567 13.3337 12.101 13.3337 11.1694V9.66683M14.167 5.50016V1.3335M14.167 1.3335H10.0003M14.167 1.3335L8.33366 7.16683"
                stroke="#605BFF"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    );
};
export default function SecurityGroupsComp({
    onUpdateSecurity,
    collectionId,
    type = "content",
    allowAllSubscribers = false,
    securityGroupIds = [],
    is_blur,
    // setIsSecured,
}) {
    console.log("blur in security", is_blur);
    const [allowAll, setAllowAll] = useState(allowAllSubscribers);
    const [expandedCard, setExpandedCard] = useState(null);
    const [groups, setGroups] = useState([]);
    const [loadingStates, setLoadingStates] = useState({});
    const [error, setError] = useState(null);
    const [selectedGroups, setSelectedGroups] = useState(securityGroupIds);
    const [isBlur, setIsBlur] = useState(is_blur);
    const [editingGroup, setEditingGroup] = useState(null);
    const [editDrafts, setEditDrafts] = useState({});
    const [debounceTimeout, setDebounceTimeout] = useState(null);
     const userSettings = useSelector((state) => state.auth.userSettings);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false); 

    useEffect(() => {
        setIsBlur(is_blur);
    }, [is_blur]);
    
    useEffect(() => {
        const fetchSecurityData = async () => {
            if (!userSettings?.add_security_groups) {
                setGroups([]);
                setSelectedGroups([]);
                return;
            }
            setLoadingStates((prev) => ({ ...prev, initial: true }));
            try {
                const groupsResponse = await mainAPI.getSecurityGroups();
                if (groupsResponse.success) {
                    setGroups(groupsResponse.data.results || []);
                } else {
                    throw new Error(groupsResponse.message);
                }
            } catch (err) {
                setError(err.message || "Failed to fetch security data");
            }
            setLoadingStates((prev) => ({ ...prev, initial: false }));
        };

        const fetchSelectedGroups = async () => {
            try {
                const response = await pixAPI.getSecurityOfItem(
                    collectionId,
                    type
                );
                console.log("Fetched selected groups:", response.data);
                console.log(
                    "Response printing in fetchSelectedGroups",
                    response
                );
                if (response.success) {
                    console.log("Success response:", response);
                    setSelectedGroups(
                        response.data?.map((g) => g.security_group_id) || []
                    );
                }
            } catch (err) {
                console.error("Error fetching selected groups:", err);
            }
        };

        if (userSettings) {
            fetchSecurityData();
            if(type!=="popup"){
                fetchSelectedGroups();
            }
        }
        
    }, [collectionId, type,userSettings]);

    const debounceSave = (groupId) => {
        if (debounceTimeout) clearTimeout(debounceTimeout);
        const { name, description } = editDrafts[groupId];
        const group = groups.find((g) => g.security_group_id === groupId);
        if (
            !group ||
            (name === group.name && description === group.description)
        )
            return;

        const timeout = setTimeout(async () => {
            setLoadingStates((prev) => ({ ...prev, [groupId]: true }));
            const res = await mainAPI.updateSecurityGroupMetadata(
                groupId,
                name,
                description
            );
            if (res.success) {
                setGroups((prev) =>
                    prev.map((g) =>
                        g.security_group_id === groupId
                            ? { ...g, name, description }
                            : g
                    )
                );
                showToast({
                    title: 'Security group updated',
                    color: 'success',
                })
            } else {
                showToast({
                    title: res.message || "Failed to update",
                    color: 'danger',
                })
            }
            setLoadingStates((prev) => ({ ...prev, [groupId]: false }));
        }, 800);
        setDebounceTimeout(timeout);
    };

    const toggleExpand = (id) => {
        setExpandedCard(expandedCard === id ? null : id);
    };

    const handleGroupSelection = async (groupId) => {
        const newSelected = selectedGroups.includes(groupId)
            ? selectedGroups.filter((id) => id !== groupId)
            : [...selectedGroups, groupId];

        setSelectedGroups(newSelected);

        if (type === "popup") {
            try {
                let response;
                if (selectedGroups.includes(groupId)) {
                    // Remove group
                    response = await editorApi.removePopupSecurityGroups(
                        collectionId,
                        [groupId]
                    );
                } else {
                    response = await editorApi.addPopupSecurityGroups(
                        collectionId,
                        [groupId]
                    );
                }
                if (!response.success) {
                    throw new Error(
                        response.message || "Failed to update security groups"
                    );
                }
                onUpdateSecurity?.(collectionId, {
                    allowAllSubscribers: allowAll,
                    security_group_ids: newSelected,
                    is_blur: isBlur,
                    type,
                });
            } catch (error) {
                
                showToast({
                    title: error.message || "Failed to update security groups",
                    color: 'danger',
                })
                setSelectedGroups(selectedGroups);
            }
        } else {
            onUpdateSecurity?.(collectionId, {
                allowAllSubscribers: allowAll,
                security_group_ids: newSelected,
                is_blur: isBlur,
                type,
                is_secured : (newSelected.length > 0 || isBlur) ? true : false,
            });
            showToast({
                title: "Success",
                description: "Security settings updated for component",
                color:"success"
            })
        }
    };

    const handleAllowAllChange = async () => {
        const newAllowAll = !allowAll;
        setAllowAll(newAllowAll);
        if (type === "popup") {
            try {
                const response = await editorApi.updateWebPage({
                    popup_props: {
                        allowAllSubscribers: newAllowAll,
                    },
                });
                if (!response.success) {
                    throw new Error(
                        response.message ||
                            "Failed to update allow all subscribers"
                    );
                }
                onUpdateSecurity?.(collectionId, {
                    allowAllSubscribers: newAllowAll,
                    security_group_ids: selectedGroups,
                    is_blur: isBlur,
                    type,
                });
            } catch (error) {
                // toast.error(
                //     error.message || "Failed to update allow all subscribers"
                // );
                showToast({
                    title: error.message || "Failed to update allow all subscribers",
                    color: 'danger',
                })
                setAllowAll(allowAll);
            }
        } else {
            onUpdateSecurity?.(collectionId, {
                allowAllSubscribers: newAllowAll,
                security_group_ids: selectedGroups,
                is_blur: isBlur,
                type,
            });
        }
    };

    const handleAllowAllToggle = () => {
        if (userSettings?.add_security_groups) {
            handleAllowAllChange(); 
        } else {
            setShowUpgradeModal(true); 
        }
    };

    const handleBlurChange = (e) => {
        if (!userSettings?.add_security_groups) {
            setShowUpgradeModal(true);
            return;
        }
        const newIsBlur = e.target.value === "blur";
        setIsBlur(newIsBlur);
        console.log("blur thing", newIsBlur);
        onUpdateSecurity(collectionId, {
            allowAllSubscribers: allowAll,
            security_group_ids: selectedGroups,
            is_blur: newIsBlur,
            type,
        });
    };

    const startEditing = (group) => {
        const id = group.security_group_id;
        setEditingGroup(id);
        setEditDrafts((prev) => ({
            ...prev,
            [id]: {
                name: group.name,
                description: group.description || "",
            },
        }));
    };

    const getCardStyle = (name) => {
        const isPremiumOrPro =
            name.toLowerCase().includes("premium") ||
            name.toLowerCase().includes("pro");
        return {
            width: "100%",
            maxWidth: isPremiumOrPro ? "830px" : "755px",
            borderRadius: "12px",
        };
    };

    if (loadingStates.initial) {
        return <div className="p-4 sm:p-6">Loading Security Groups...</div>;
    }

    if (error) {
        return <div className="p-4 text-red-500">Error: {error}</div>;
    }

    return (
        <div className="mx-auto md:max-w-6xl w-full p-4 sm:p-6 font-sans flex flex-col justify-center gap-2">
            <div className="flex items-center gap-2">
                 <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                    Security Groups
                </h1>
                {!userSettings?.add_security_groups && <ProBadge />}
            </div>
            <p className="text-sm sm:text-base text-gray-600 mb-6">
                Choose the group that has access to this {type}
            </p>

            {type !== "popup" && (
                <div className="mb-6 flex flex-col gap-4">
                    <h2 className="text-sm font-medium text-gray-700 mb-2">
                        Locked content visibility
                    </h2>
                    <div className="flex items-center gap-10">
                        <label className={`flex items-center gap-4 ${!userSettings?.add_security_groups ? 'cursor-not-allowed' : ''}`}>
                            <input
                                type="radio"
                                name="visibility"
                                value="blur"
                                checked={isBlur}
                                onChange={handleBlurChange}
                                disabled={!userSettings?.add_security_groups}
                                className="w-4 h-4 text-[#605BFF] accent-[#605BFF] focus:ring-0 focus:outline-none active:outline-none border-2 border-[#605BFF] focus:border-[#605BFF] rounded-full"
                            />
                            <div className={`flex flex-col items-start ${!userSettings?.add_security_groups ? 'opacity-50' : ''}`}>
                                <span className="text-lg text-black">Blur</span>
                                <span className="text-md text-gray-500">
                                    Locked content will be shown as blurred
                                </span>
                            </div>
                        </label>
                        <label className={`flex items-center gap-4 ${!userSettings?.add_security_groups ? 'cursor-not-allowed' : ''}`}>
                            <input
                                type="radio"
                                name="visibility"
                                value="hide"
                                checked={!isBlur}
                                onChange={handleBlurChange}
                                disabled={!userSettings?.add_security_groups}
                                className="w-4 h-4 text-[#605BFF] accent-[#605BFF] focus:ring-0 focus:outline-none active:outline-none border-2 border-[#605BFF] focus:border-[#605BFF] rounded-full"
                            />
                            <div className={`flex flex-col items-start ${!userSettings?.add_security_groups ? 'opacity-50' : ''}`}>
                                <span className="text-lg text-black">
                                    Don't show content
                                </span>
                                <span className="text-md text-gray-500">
                                    Locked content will not be shown on SA page
                                </span>
                            </div>
                        </label>
                    </div>
                </div>
            )}

            <div 
                className={`flex items-center gap-10 mb-6 sm:mb-8 ${!userSettings?.add_security_groups ? 'cursor-pointer' : ''}`}
                onClick={!userSettings?.add_security_groups ? handleAllowAllToggle : undefined}
            >
                <span className="text-sm sm:text-base font-medium">
                    Allow all the subscribers
                </span>
                <div className={`${!userSettings?.add_security_groups ? 'pointer-events-none' : ''}`}>
                <Switch
                    isSelected={allowAll}
                    onChange={handleAllowAllToggle}
                    className="w-12 h-6"
                />
                </div>
            </div>

            {userSettings?.add_security_groups && <div className="grid md:grid-cols-2 grid-cols-1 gap-4 w-full">
                {groups.length > 0 &&
                    groups.map((group) => {
                        const id = group.security_group_id;
                        const isSelected = selectedGroups.includes(id);
                        const isExpanded = expandedCard === id;
                        const isEditing = editingGroup === id;
                        const draft = editDrafts[id] || {};
                        const isSingle = groups.length === 1;

                        return (
                            <div
                                key={id}
                                className={`col-span-1 border border-gray-200 rounded-xl mb-4 overflow-hidden ${
                                    group.name
                                        ?.toLowerCase()
                                        .includes("premium")
                                        ? "bg-blue-50/30"
                                        : ""
                                } ${isSingle ? "justify-self-center w-1/2" : ""}`}
                                style={getCardStyle(group.name)}
                            >
                                <div className="p-4 flex items-center justify-center relative cursor-pointer gap-3 h-full min-h-[72px]">
                                    <Checkbox
                                        key={id}
                                        isSelected={isSelected}
                                        onChange={(e) => {
                                            e.stopPropagation();
                                            handleGroupSelection(id);
                                        }}
                                        radius="md"
                                        size="md"
                                    />
                                    <div className="flex-grow flex flex-col justify-center h-full">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-grow flex flex-col justify-center">
                                                {isEditing ? (
                                                    <>
                                                        <input
                                                            value={draft.name}
                                                            onChange={(e) => {
                                                                const newVal =
                                                                    e.target
                                                                        .value;
                                                                setEditDrafts(
                                                                    (prev) => ({
                                                                        ...prev,
                                                                        [id]: {
                                                                            ...prev[
                                                                                id
                                                                            ],
                                                                            name: newVal,
                                                                        },
                                                                    })
                                                                );
                                                                debounceSave(
                                                                    id
                                                                );
                                                            }}
                                                            className="w-full font-semibold text-lg bg-transparent outline-none border-b border-transparent focus:border-blue-500 px-1"
                                                        />
                                                        <input
                                                            value={
                                                                draft.description
                                                            }
                                                            onChange={(e) => {
                                                                const newVal =
                                                                    e.target
                                                                        .value;
                                                                setEditDrafts(
                                                                    (prev) => ({
                                                                        ...prev,
                                                                        [id]: {
                                                                            ...prev[
                                                                                id
                                                                            ],
                                                                            description:
                                                                                newVal,
                                                                        },
                                                                    })
                                                                );
                                                                debounceSave(
                                                                    id
                                                                );
                                                            }}
                                                            className="w-full text-sm text-gray-600 bg-transparent outline-none border-b border-transparent focus:border-blue-500 px-1 mt-1"
                                                        />
                                                    </>
                                                ) : (
                                                    <>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-lg font-semibold">
                                                                {group.name}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-sm font-semibold">
                                                                {group.description ||
                                                                    "No description available"}
                                                            </span>
                                                        </div>
                                                         <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center">
                                    <ExportIcon
                                        className="w-5 h-5"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            window.open(`${window.origin}/Security/${id}`, '_blank', 'noopener,noreferrer');
                                        }}
                                    />
                                </div>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
            </div>}
            <UpgradeToPro
                show={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                description="Managing content visibility with Security Groups is a Pro feature. Upgrade your plan for advanced access control."
            />
        </div>
    );
}

SecurityGroupsComp.propTypes = {
    onUpdateSecurity: PropTypes.func,
    collectionId: PropTypes.number.isRequired,
    type: PropTypes.oneOf(["content", "album", "popup"]),
    allowAllSubscribers: PropTypes.bool,
    securityGroupIds: PropTypes.arrayOf(PropTypes.number),
    is_blur: PropTypes.bool,
};