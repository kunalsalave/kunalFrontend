import React, { use, useEffect, useState } from "react";
import Sidebar from "../pix-editor-utils/Sidebar";
import { useNavigate, useParams } from "react-router-dom";
import { div } from "framer-motion/client";
import Header from "../pix-editor-utils/Header";
import { mainAPI } from "../../services/mainpage";
import PixIcons from "../Pix/PixIcons";
import AlbumThumbnail from "../common/AlbumThumbnail";
import {
    Tabs,
    Tab,
    Card,
    CardHeader,
    CardBody,
    CardFooter,
    Divider,
    Accordion,
    AccordionItem,
    Input,
    Progress,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    useDisclosure,
    Table,
    TableHeader,
    TableBody,
    TableColumn,
    TableRow,
    TableCell,
    Pagination,
    CircularProgress,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownSection,
    DropdownItem,
} from "@heroui/react";
import { current } from "@reduxjs/toolkit";
import { editorApi } from "../../services/editor";
import showToast from "../../utils/toast";
import pixAPI from "../../services/pix";

const DeleteButton = ({ emailToDelete, onClick }) => {
    return (
        <Button
            className="focus:outline-none focus:ring-0 focus:border-transparent bg-inherit"
            onPress={() => onClick(emailToDelete)}
            isIconOnly
        >
            <svg
                width="16"
                height="18"
                viewBox="0 0 16 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M9.66732 7.33333V13.1667M6.33398 7.33333V13.1667M3.00065 4V13.8333C3.00065 14.7668 3.00065 15.2331 3.18231 15.5897C3.3421 15.9033 3.59688 16.1587 3.91048 16.3185C4.26665 16.5 4.73315 16.5 5.66474 16.5H10.3366C11.2682 16.5 11.734 16.5 12.0901 16.3185C12.4037 16.1587 12.6594 15.9033 12.8192 15.5897C13.0007 15.2335 13.0007 14.7675 13.0007 13.8359V4M3.00065 4H4.66732M3.00065 4H1.33398M4.66732 4H11.334M4.66732 4C4.66732 3.22343 4.66732 2.83534 4.79418 2.52905C4.96334 2.12067 5.28758 1.79602 5.69596 1.62687C6.00225 1.5 6.39075 1.5 7.16732 1.5H8.83398C9.61055 1.5 9.99884 1.5 10.3051 1.62687C10.7135 1.79602 11.0379 2.12067 11.207 2.52905C11.3339 2.83534 11.334 3.22343 11.334 4M11.334 4H13.0007M13.0007 4H14.6673"
                    stroke="#F31260"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </Button>
    );
};

const ModifiedTimeIcon = () => (
    <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M7 3.66667V7H10.3333M7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7C13 10.3137 10.3137 13 7 13Z"
            stroke="#71717A"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
);

const DateIcon = () => (
    <svg
        width="12"
        height="14"
        viewBox="0 0 12 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M0.666016 5.33398H11.3327M0.666016 5.33398V11.2008C0.666016 11.9475 0.666016 12.3207 0.81134 12.6059C0.939171 12.8568 1.143 13.061 1.39388 13.1888C1.67882 13.334 2.05201 13.334 2.79729 13.334H9.20141C9.94668 13.334 10.3193 13.334 10.6043 13.1888C10.8552 13.061 11.0597 12.8568 11.1875 12.6059C11.3327 12.321 11.3327 11.9483 11.3327 11.203V5.33398M0.666016 5.33398V4.80078C0.666016 4.05404 0.666016 3.6804 0.81134 3.39518C0.939171 3.1443 1.143 2.94047 1.39388 2.81264C1.6791 2.66732 2.05274 2.66732 2.79948 2.66732H3.33268M11.3327 5.33398V4.79859C11.3327 4.05331 11.3327 3.68012 11.1875 3.39518C11.0597 3.1443 10.8552 2.94047 10.6043 2.81264C10.3191 2.66732 9.94622 2.66732 9.19948 2.66732H8.66602M8.66602 1.33398V2.66732M8.66602 2.66732H3.33268M3.33268 1.33398V2.66732"
            stroke="#71717A"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
);

const SearchIcon = () => (
    <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M11.5 11.5L16.5 16.5M7.33333 13.1667C4.11167 13.1667 1.5 10.555 1.5 7.33333C1.5 4.11167 4.11167 1.5 7.33333 1.5C10.555 1.5 13.1667 4.11167 13.1667 7.33333C13.1667 10.555 10.555 13.1667 7.33333 13.1667Z"
            stroke="#A1A1AA"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
);

const TopCard = ({
    groupName,
    groupDesc,
    createdOn,
    lastModified,
    noOfMembers,
}) => {
    const { security_group_id } = useParams();
    const [currentGroupName, setCurrentGroupName] = useState(groupName || "");
    const [currentGroupDesc, setCurrentGroupDesc] = useState(groupDesc || "");

    const navigate = useNavigate();

    // Update local state when props change
    useEffect(() => {
        setCurrentGroupName(groupName || "");
        setCurrentGroupDesc(groupDesc || "");
    }, [groupName, groupDesc]);

    const updateSecurityGroupMetadata = async () => {
        try {
            const response = await mainAPI.updateSecurityGroupMetadata(
                security_group_id,
                currentGroupName,
                currentGroupDesc || ""
            );
            console.log("Response : ", response);
        } catch {
            console.error("Error updating security group metadata");
        }
    };

    // Update security group metadata when currentGroupName changes
    useEffect(() => {
        if (currentGroupName !== groupName && currentGroupName.trim() !== "") {
            updateSecurityGroupMetadata();
        }
    }, [currentGroupName]);

    const handleDeleteSecurityGroup = async () => {
        try {
            const response =
                await mainAPI.deleteSecurityGroup(security_group_id);
            console.log("Delete Sec groups Response : ", response);
            if (response.success) {
                console.log(
                    "Security group deleted successfully, navigating to /Security"
                );
                showToast({
                    title: "Success",
                    description: "Security group deleted successfully",
                    color: "success",
                });
                navigate("/Security");
            } else {
                console.error(
                    "Failed to delete security group:",
                    response.message
                );
            }
        } catch (error) {
            console.error("Error deleting security group:", error);
        }
    };

    return (
        <Card className="p-4 w-full">
            <CardHeader>
                <div className="flex flex-row justify-between items-center gap-4 w-full">
                    <div className="flex items-center gap-2">
                        <span>Security Group - </span>
                        <input
                            className="truncate w-[180px] sm:w-auto text-black p-1 px-2 focus:outline-none focus:ring-0 focus:border-transparent hover:bg-gray-100 rounded-lg"
                            value={currentGroupName}
                            onChange={(e) =>
                                setCurrentGroupName(e.target.value)
                            }
                        />
                    </div>
                    <Button
                        className="bg-inherit focus:outline-none focus:ring-0 focus:border-transparent"
                        onPress={() => handleDeleteSecurityGroup()}
                        isIconOnly
                    >
                        <svg
                            width="16"
                            height="18"
                            viewBox="0 0 16 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M9.66732 7.33333V13.1667M6.33398 7.33333V13.1667M3.00065 4V13.8333C3.00065 14.7668 3.00065 15.2331 3.18231 15.5897C3.3421 15.9033 3.59688 16.1587 3.91048 16.3185C4.26665 16.5 4.73315 16.5 5.66474 16.5H10.3366C11.2682 16.5 11.734 16.5 12.0901 16.3185C12.4037 16.1587 12.6594 15.9033 12.8192 15.5897C13.0007 15.2335 13.0007 14.7675 13.0007 13.8359V4M3.00065 4H4.66732M3.00065 4H1.33398M4.66732 4H11.334M4.66732 4C4.66732 3.22343 4.66732 2.83534 4.79418 2.52905C4.96334 2.12067 5.28758 1.79602 5.69596 1.62687C6.00225 1.5 6.39075 1.5 7.16732 1.5H8.83398C9.61055 1.5 9.99884 1.5 10.3051 1.62687C10.7135 1.79602 11.0379 2.12067 11.207 2.52905C11.3339 2.83534 11.334 3.22343 11.334 4M11.334 4H13.0007M13.0007 4H14.6673"
                                stroke="#F31260"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </Button>
                </div>
            </CardHeader>
            <CardBody>
                <div className="flex flex-row justify-between items-center w-full">
                    <div className="flex flex-col justify-center items-start gap-4">
                        <div className="flex items-center gap-2">
                            <DateIcon />
                            <p className="text-[#71717A]">
                                Created on: {createdOn || "Date"}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <ModifiedTimeIcon />
                            <p className="text-[#71717A]">
                                Last Modified: {lastModified || "Date"}
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center items-center">
                        <h1>{noOfMembers || 0}</h1>
                        <p>members</p>
                    </div>
                </div>
            </CardBody>
        </Card>
    );
};

const MembersComponent = ({ groupId, setCurrentGroup }) => {
    const [membersData, setMembersData] = useState([]);
    const [csvFile, setCsvFile] = useState(null);
    const [searchMember, setSearchMember] = useState("");
    // useDisclosure must be called inside the component body
    const disclosure = useDisclosure();
    const isOpen = disclosure.isOpen;
    const onOpen = disclosure.onOpen;
    const onOpenChange = disclosure.onOpenChange;

    // New modal for 'check csv modal'
    const checkCsvModalDisclosure = useDisclosure();
    const isCheckCsvModalOpen = checkCsvModalDisclosure.isOpen;
    const onCheckCsvModalOpen = checkCsvModalDisclosure.onOpen;
    // When closing check CSV modal, re-open upload CSV modal and clear selected file
    const onCheckCsvModalClose = () => {
        checkCsvModalDisclosure.onClose();
        disclosure.onOpen();
        setCsvFile(null);
    };

    // CSV preview state
    const [csvPreviewRows, setCsvPreviewRows] = useState([]);
    const [csvColumns, setCsvColumns] = useState([]);
    const [csvMapping, setCsvMapping] = useState({
        name: "",
        email: "",
        mobile: "",
    });
    const [csvRawRows, setCsvRawRows] = useState([]); // store all rows for mapping

    // key selection for multiple delete
    const [selectedKeys, setSelectedKeys] = useState(new Set());
    useEffect(() => {
        const fetchMembersData = async () => {
            try {
                const response = await mainAPI.getSecurityGroupMembers(groupId);
                console.log("Members data fetched:", response);
                if (response.success) {
                    setMembersData(response.data || []);
                } else {
                    console.error("Failed to fetch members:", response.message);
                }
            } catch (error) {
                console.error("Error fetching members:", error);
            }
        };
        fetchMembersData();
    }, []);

    const handleAddMember = async (name, email, phone) => {
        try {
            const response = await mainAPI.addSecurityGroupMember(
                groupId,
                name,
                email,
                phone,
                "Manual Upload"
            );
            if (response.success) {
                const updatedMembers =
                    await mainAPI.getSecurityGroupMembers(groupId);
                setMembersData(updatedMembers.data || []);
                setCurrentGroup((prevGroup) => ({
                    ...prevGroup,
                    member_count: updatedMembers.data.length,
                }));
            } else {
                console.error("Failed to add member:", response.message);
            }
        } catch (error) {
            console.error("Error adding member:", error);
        }
    };

    const handleDeleteMember = async (email) => {
        try {
            const response = await mainAPI.removeSecurityGroupMember(
                groupId,
                email
            );
            if (response.success) {
                const updatedMembers =
                    await mainAPI.getSecurityGroupMembers(groupId);
                setMembersData(updatedMembers.data || []);
                setCurrentGroup((prevGroup) => ({
                    ...prevGroup,
                    member_count: updatedMembers.data.length,
                }));
            } else {
                console.error("Failed to delete member:", response.message);
            }
        } catch (error) {
            console.error("Error deleting member:", error);
        }
    };

    const rowsPerPage = 10;
    const [page, setPage] = React.useState(1);
    // Sorting state
    const [sortDescriptor, setSortDescriptor] = useState({
        column: "name",
        direction: "ascending",
    });

    // Filter members by searchMember (case-insensitive, matches name, email, or mobile)
    let filteredMembers = membersData.filter((member) => {
        const search = searchMember.trim().toLowerCase();
        if (!search) return true;
        return (
            (member.name && member.name.toLowerCase().includes(search)) ||
            (member.email && member.email.toLowerCase().includes(search)) ||
            (member.phone && member.phone.toLowerCase().includes(search))
        );
    });

    // Sort filteredMembers directly
    if (sortDescriptor.column) {
        filteredMembers = [...filteredMembers].sort((a, b) => {
            const first = a[sortDescriptor.column] || "";
            const second = b[sortDescriptor.column] || "";
            // For date columns, compare as dates
            if (sortDescriptor.column === "added_on") {
                const dateA = new Date(a.added_on);
                const dateB = new Date(b.added_on);
                if (dateA < dateB)
                    return sortDescriptor.direction === "descending" ? 1 : -1;
                if (dateA > dateB)
                    return sortDescriptor.direction === "descending" ? -1 : 1;
                return 0;
            }
            const cmp = first < second ? -1 : first > second ? 1 : 0;
            return sortDescriptor.direction === "descending" ? -cmp : cmp;
        });
    }

    const paginatedItems = filteredMembers.slice(
        (page - 1) * rowsPerPage,
        page * rowsPerPage
    );
    const pages = Math.ceil(filteredMembers.length / rowsPerPage);

    // State for new member inputs
    const [newMemberName, setNewMemberName] = useState("");
    const [newMemberEmail, setNewMemberEmail] = useState("");
    const [newMemberMobile, setNewMemberMobile] = useState("");

    // Basic email validation
    const isValidEmail = (email) => {
        if (!email) return false;
        const v = email.trim().toLowerCase();
        // simple RFC-5322-ish regex for common cases
        const re =
            /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
        return re.test(v);
    };

    // CSV parsing logic, used on file select
    const parseCsvFile = (file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target.result;
            const lines = text.split(/\r?\n/).filter(Boolean);
            if (lines.length === 0) return;
            const headers = lines[0].split(",").map((h) => h.trim());
            setCsvColumns(headers);
            setCsvMapping({ name: "", email: "", mobile: "" }); // don't auto-select
            // Parse all rows, but don't preview yet
            const rows = lines.slice(1).map((line) => {
                const values = line.split(",");
                const row = {};
                headers.forEach((h, i) => {
                    row[h] = values[i] || "";
                });
                return row;
            });
            setCsvRawRows(rows);
            setCsvPreviewRows([]); // clear preview until mapping is set
        };
        reader.readAsText(file);
    };

    // When mapping changes, update preview if all are set
    useEffect(() => {
        if (
            csvMapping.name &&
            csvMapping.email &&
            csvMapping.mobile &&
            csvRawRows.length > 0
        ) {
            setCsvPreviewRows(csvRawRows.slice(0, 5));
        } else {
            setCsvPreviewRows([]);
        }
    }, [csvMapping, csvRawRows]);

    // CSV upload handler (just closes modal, no longer parses)
    const handleCsvUpload = async () => {
        try {
            const mappingArr = [
                { name: csvMapping.name },
                { email: csvMapping.email },
                { number: csvMapping.mobile },
            ];
            // console.log("CSV Mapping", mappingArr);
            const response = await mainAPI.importSubscribersCsv(
                groupId,
                mappingArr,
                csvFile
            );
            console.log("Response from import subscribers CSV:", response);
            if (response.success) {
                // Refresh members data after successful upload
                const updatedMembers =
                    await mainAPI.getSecurityGroupMembers(groupId);
                setMembersData(updatedMembers.data || []);
                setCurrentGroup((prevGroup) => ({
                    ...prevGroup,
                    member_count: updatedMembers.data.length,
                }));
            } else {
                console.error("Failed to upload CSV:", response.message);
            }

            checkCsvModalDisclosure.onClose();
            disclosure.onClose();
        } catch (error) {
            console.error("Error uploading CSV:", error);
        }
    };

    // function to delete all selected rows
    const handleDeleteSelected = async () => {
        selectedKeys.forEach((email) => {
            handleDeleteMember(email);
        });
        setSelectedKeys(new Set());
    };

    return (
        <div>
            {/* Check CSV Modal */}
            <Modal
                isOpen={isCheckCsvModalOpen}
                onOpenChange={onCheckCsvModalClose}
                size="2xl"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>Upload CSV</ModalHeader>
                            <ModalBody className="flex flex-col items-center justify-center p-2 gap-10">
                                <div className="w-full flex justify-between items-center px-5">
                                    <div className="flex justify-center items-center gap-2">
                                        <img
                                            src="/assets/SecurityGroups/csv_image.png"
                                            alt=""
                                            className="w-10 h-10"
                                        />
                                        <div>
                                            <h4>Uploading CSV File</h4>
                                            <p className="text-gray-500 text-sm">
                                                {csvFile
                                                    ? `File size: ${(csvFile.size / 1024).toFixed(2)} KB`
                                                    : ""}
                                            </p>
                                        </div>
                                    </div>
                                    <Button
                                        className="focus:outline-none focus:ring-0 focus:border-transparent bg-inherit"
                                        onPress={onCheckCsvModalClose}
                                        aria-label="Close CSV Preview"
                                    >
                                        <svg
                                            width="16"
                                            height="18"
                                            viewBox="0 0 16 18"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M9.66732 7.33333V13.1667M6.33398 7.33333V13.1667M3.00065 4V13.8333C3.00065 14.7668 3.00065 15.2331 3.18231 15.5897C3.3421 15.9033 3.59688 16.1587 3.91048 16.3185C4.26665 16.5 4.73315 16.5 5.66474 16.5H10.3366C11.2682 16.5 11.734 16.5 12.0901 16.3185C12.4037 16.1587 12.6594 15.9033 12.8192 15.5897C13.0007 15.2335 13.0007 14.7675 13.0007 13.8359V4M3.00065 4H4.66732M3.00065 4H1.33398M4.66732 4H11.334M4.66732 4C4.66732 3.22343 4.66732 2.83534 4.79418 2.52905C4.96334 2.12067 5.28758 1.79602 5.69596 1.62687C6.00225 1.5 6.39075 1.5 7.16732 1.5H8.83398C9.61055 1.5 9.99884 1.5 10.3051 1.62687C10.7135 1.79602 11.0379 2.12067 11.207 2.52905C11.3339 2.83534 11.334 3.22343 11.334 4M11.334 4H13.0007M13.0007 4H14.6673"
                                                stroke="#F31260"
                                                stroke-width="1.5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </Button>
                                </div>

                                <div className="w-full px-5">
                                    <div className="w-full">
                                        <h4>Columns</h4>
                                        <p className="text-sm text-gray-500">
                                            Choose a column to extract and
                                            preview its content from your
                                            uploaded file.
                                        </p>
                                    </div>
                                    <div className="w-full flex flex-row justify-between items-center gap-4 mt-4">
                                        <div className="w-1/3">
                                            <label className="block text-sm font-medium mb-1">
                                                Name
                                            </label>
                                            <select
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-400"
                                                value={csvMapping.name}
                                                onChange={(e) =>
                                                    setCsvMapping(
                                                        (mapping) => ({
                                                            ...mapping,
                                                            name: e.target
                                                                .value,
                                                        })
                                                    )
                                                }
                                            >
                                                <option
                                                    value=""
                                                    className="text-gray-400"
                                                >
                                                    Select
                                                </option>
                                                {csvColumns.map((col) => (
                                                    <option
                                                        key={col}
                                                        value={col}
                                                    >
                                                        {col}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="w-1/3">
                                            <label className="block text-sm font-medium mb-1">
                                                Email
                                            </label>
                                            <select
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-400"
                                                value={csvMapping.email}
                                                onChange={(e) =>
                                                    setCsvMapping(
                                                        (mapping) => ({
                                                            ...mapping,
                                                            email: e.target
                                                                .value,
                                                        })
                                                    )
                                                }
                                            >
                                                <option
                                                    value=""
                                                    className="text-gray-400"
                                                >
                                                    Select
                                                </option>
                                                {csvColumns.map((col) => (
                                                    <option
                                                        key={col}
                                                        value={col}
                                                    >
                                                        {col}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="w-1/3">
                                            <label className="block text-sm font-medium mb-1">
                                                Mobile No.
                                            </label>
                                            <select
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-400"
                                                value={csvMapping.mobile}
                                                onChange={(e) =>
                                                    setCsvMapping(
                                                        (mapping) => ({
                                                            ...mapping,
                                                            mobile: e.target
                                                                .value,
                                                        })
                                                    )
                                                }
                                            >
                                                <option
                                                    value=""
                                                    className="text-gray-400"
                                                >
                                                    Select
                                                </option>
                                                {csvColumns.map((col) => (
                                                    <option
                                                        key={col}
                                                        value={col}
                                                    >
                                                        {col}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    {/* Table preview for first 5 rows */}
                                    {csvPreviewRows.length > 0 && (
                                        <div className="mt-6">
                                            <Table aria-label="CSV Preview Table">
                                                <TableHeader>
                                                    <TableColumn>
                                                        Name
                                                    </TableColumn>
                                                    <TableColumn>
                                                        Email
                                                    </TableColumn>
                                                    <TableColumn>
                                                        Mobile No.
                                                    </TableColumn>
                                                </TableHeader>
                                                <TableBody>
                                                    {csvPreviewRows.map(
                                                        (row, idx) => (
                                                            <TableRow key={idx}>
                                                                <TableCell>
                                                                    {
                                                                        row[
                                                                        csvMapping
                                                                            .name
                                                                        ]
                                                                    }
                                                                </TableCell>
                                                                <TableCell>
                                                                    {
                                                                        row[
                                                                        csvMapping
                                                                            .email
                                                                        ]
                                                                    }
                                                                </TableCell>
                                                                <TableCell>
                                                                    {
                                                                        row[
                                                                        csvMapping
                                                                            .mobile
                                                                        ]
                                                                    }
                                                                </TableCell>
                                                            </TableRow>
                                                        )
                                                    )}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    )}
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button
                                    color="primary"
                                    onPress={handleCsvUpload}
                                >
                                    Upload CSV
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Main Content */}
            <div className="flex flex-row justify-between items-center w-full p-4 bg-white">
                <Input
                    startContent={<SearchIcon />}
                    placeholder="Search"
                    className="w-1/2 md:w-1/4"
                    classNames={{
                        input: "focus:outline-none focus:ring-0 focus:border-transparent",
                    }}
                    value={searchMember}
                    onChange={(e) => {
                        setSearchMember(e.target.value);
                        setPage(1); // Reset to first page on search
                    }}
                />
                <Button
                    className="ml-4 text-sm sm:text-md text-center px-4 py-2"
                    color="primary"
                    onPress={onOpen}
                >
                    Import CSV
                </Button>
            </div>
            <div className="flex flex-col lg:flex-row justify-between items-center w-full p-4 bg-white gap-6">
                <Input
                    placeholder="Name"
                    className="w-full lg:w-1/4"
                    classNames={{
                        input: "focus:outline-none focus:ring-0 focus:border-transparent",
                    }}
                    label="Name"
                    labelPlacement="outside"
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                />
                <Input
                    placeholder="Email"
                    className="w-full lg:w-1/4"
                    classNames={{
                        input: "focus:outline-none focus:ring-0 focus:border-transparent",
                    }}
                    label="Email"
                    labelPlacement="outside"
                    type="email"
                    isRequired={true}
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                />
                <Input
                    placeholder="Mobile No."
                    className="w-full lg:w-1/4"
                    classNames={{
                        input: "focus:outline-none focus:ring-0 focus:border-transparent",
                    }}
                    label="Mobile No."
                    labelPlacement="outside"
                    value={newMemberMobile}
                    onChange={(e) => setNewMemberMobile(e.target.value)}
                />
                <Button
                    className="w-full lg:w-1/4 bg-[#F4F4F5] border border-[#D4D4D8] rounded-lg text-black mt-7 text-sm sm:text-md text-center px-4 py-2"
                    data-focus='border border-[#D4D4D8]'
                    onPress={() => {
                        // defensive guard: don't submit if invalid
                        if (
                            !newMemberName.trim() ||
                            !isValidEmail(newMemberEmail)
                        )
                            return;
                        handleAddMember(
                            newMemberName.trim(),
                            newMemberEmail.trim(),
                            newMemberMobile.trim()
                        );
                        setNewMemberName("");
                        setNewMemberEmail("");
                        setNewMemberMobile("");
                    }}
                    disabled={
                        !newMemberName.trim() || !isValidEmail(newMemberEmail)
                    }
                    aria-disabled={
                        !newMemberName.trim() || !isValidEmail(newMemberEmail)
                    }
                    title={
                        !newMemberName.trim() || !isValidEmail(newMemberEmail)
                            ? "Provide a valid name and email"
                            : "Add member"
                    }
                >
                    Add Member to List
                </Button>
            </div>
            <div className="w-full mt-8">
                <Table
                    aria-label="Members Table with client side pagination"
                    sortDescriptor={sortDescriptor}
                    onSortChange={setSortDescriptor}
                    bottomContent={
                        <div className="flex w-full justify-center">
                            <Pagination
                                showControls
                                showShadow
                                color="primary"
                                variant="solid"
                                page={page}
                                total={pages}
                                onChange={setPage}
                            />
                        </div>
                    }
                    classNames={{
                        wrapper: "min-h-[222px]",
                        th: "text-base font-semibold",
                    }}
                    color="danger"
                    selectionMode="multiple"
                    selectedKeys={selectedKeys}
                    onSelectionChange={setSelectedKeys}
                >
                    <TableHeader>
                        <TableColumn key="name" allowsSorting>
                            Name
                        </TableColumn>
                        <TableColumn key="email" allowsSorting>
                            Email
                        </TableColumn>
                        <TableColumn key="mobile">Mobile No.</TableColumn>
                        <TableColumn key="added_on" allowsSorting>
                            Added On
                        </TableColumn>
                        <TableColumn key="source">Source</TableColumn>
                        <TableColumn key="action">Action</TableColumn>
                    </TableHeader>
                    <TableBody
                        items={paginatedItems}
                        emptyContent={"No members found."}
                    >
                        {(item) => (
                            <TableRow key={item.email}>
                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.email}</TableCell>
                                <TableCell>{item.phone}</TableCell>
                                <TableCell>{item.added_on}</TableCell>
                                <TableCell>{item.source}</TableCell>
                                <TableCell>
                                    <DeleteButton
                                        emailToDelete={item.email}
                                        onClick={handleDeleteMember}
                                    />
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            {selectedKeys.size > 0 && (
                <div className="w-full flex justify-center items-center mt-5">
                    <Button
                        onPress={() => handleDeleteSelected()}
                        className="px-4 py-2"
                        color="danger"
                    >
                        {`Delete ${selectedKeys.size} selected member${selectedKeys.size > 1 ? "s" : ""}`}
                    </Button>
                </div>
            )}

            {/* CSV Upload Modal */}
            <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="3xl">
                <ModalContent>
                    {(onClose) => {
                        // Drag and drop logic
                        const fileInputRef = React.useRef(null);
                        const [dragActive, setDragActive] =
                            React.useState(false);

                        const handleDragOver = (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setDragActive(true);
                        };
                        const handleDragLeave = (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setDragActive(false);
                        };
                        const handleDrop = (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setDragActive(false);
                            if (
                                e.dataTransfer.files &&
                                e.dataTransfer.files[0]
                            ) {
                                const file = e.dataTransfer.files[0];
                                if (file.name.endsWith(".csv")) {
                                    setCsvFile(file);
                                    parseCsvFile(file);
                                    onClose();
                                    onCheckCsvModalOpen();
                                }
                            }
                        };
                        const handleBrowseClick = () => {
                            fileInputRef.current?.click();
                        };
                        const handleFileChange = (e) => {
                            const file = e.target.files[0];
                            if (file && file.name.endsWith(".csv")) {
                                setCsvFile(file);
                                parseCsvFile(file);
                                onClose();
                                onCheckCsvModalOpen();
                            }
                        };
                        return (
                            <>
                                <ModalHeader className="flex flex-col gap-1">
                                    Upload CSV
                                </ModalHeader>
                                <ModalBody>
                                    <div
                                        className={`w-full flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-8 text-center gap-4 relative transition-colors ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}`}
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        style={{ minHeight: 220 }}
                                    >
                                        <svg
                                            width="40"
                                            height="26"
                                            viewBox="0 0 40 26"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M19.9993 19.6673V9.66732M19.9993 9.66732L14.9993 13.0007M19.9993 9.66732L24.9993 13.0007M38.3327 18.0007C38.3327 14.3188 35.3479 11.334 31.666 11.334C31.6266 11.334 31.5881 11.3343 31.5488 11.335C30.7406 5.68069 25.8772 1.33398 19.9993 1.33398C15.3383 1.33398 11.3163 4.06738 9.44759 8.01868C5.10279 8.30306 1.66602 11.917 1.66602 16.3337C1.66602 20.9361 5.39698 24.6674 9.99935 24.6674L31.666 24.6673C35.3479 24.6673 38.3327 21.6826 38.3327 18.0007Z"
                                                stroke="#A1A1AA"
                                                stroke-width="1.5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>

                                        <p className="text-gray-700 font-medium mb-1">
                                            Choose a CSV file or drag and drop
                                            here
                                        </p>
                                        <p className="text-sm text-gray-500 mb-4">
                                            Upload CSV file up to 2MB
                                        </p>
                                        <Button
                                            onPress={handleBrowseClick}
                                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium"
                                        >
                                            Browse File
                                        </Button>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept=".csv"
                                            onChange={handleFileChange}
                                            className="hidden"
                                        />
                                        {csvFile && (
                                            <p className="mt-2 text-sm">
                                                Selected file: {csvFile.name}
                                            </p>
                                        )}
                                    </div>
                                </ModalBody>
                                <ModalFooter>
                                    <Button
                                        color="danger"
                                        variant="light"
                                        onPress={onClose}
                                    >
                                        Cancel
                                    </Button>
                                </ModalFooter>
                            </>
                        );
                    }}
                </ModalContent>
            </Modal>
        </div>
    );
};

const ExportButton = ({ contentType, asset }) => {
    const navigate = useNavigate();
    
    const handleExport = () => {
        const navigationState = {
            scrollToComponent: true,
            componentData: asset,
            componentType: contentType,
            fromSecurityGroups: true  // Add this flag to identify navigation source
        };

        if (contentType === "pix_image" || contentType === "pix_album" || contentType === "pix_video") {
            navigate("/Pix", { state: navigationState });
        } else {
            navigate("/Home", { state: navigationState });
        }
    };

    return (
        <Button
            className="bg-transparent p-0 min-w-0 h-auto hover:bg-gray-100 rounded-lg"
            onPress={handleExport}
        >
            <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M18.3328 14.1673H16.8328C15.8994 14.1673 15.4324 14.1673 15.0758 14.349C14.7622 14.5088 14.5075 14.7635 14.3477 15.0771C14.166 15.4337 14.166 15.9007 14.166 16.8341V23.1675C14.166 24.1009 14.166 24.5674 14.3477 24.9239C14.5075 25.2375 14.7622 25.4927 15.0758 25.6525C15.432 25.834 15.8985 25.834 16.8301 25.834H23.1686C24.1002 25.834 24.566 25.834 24.9222 25.6525C25.2358 25.4927 25.4914 25.2372 25.6512 24.9236C25.8327 24.5675 25.8327 24.1015 25.8327 23.1699V21.6673M26.666 17.5007V13.334M26.666 13.334H22.4993M26.666 13.334L20.8327 19.1673"
                    stroke="#605BFF"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </Button>
    );
};

const AssetCard = ({ asset }) => {
    console.log("Asset Card:", asset);
    switch (asset.component_type) {
        case "link":
            return (
                <Card className="px-4 py-2 w-full">
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div className="flex flex-row justify-start items-center gap-4">
                            <img
                                src="/assets/AddContentButton/Linkicon.svg"
                                alt="Link Icon"
                                srcset=""
                            />
                            <p>Link</p>
                        </div>
                        <ExportButton contentType={asset.component_type} asset={asset} />
                    </CardHeader>
                    <CardBody className="flex flex-row items-start justify-between">
                        <div className="flex flex-col justify-start items-start gap-2">
                            <h3 className="text-lg font-semibold p-0">
                                {asset.props.title}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {asset.props.caption}
                            </p>
                            <p className="text-sm text-gray-500">
                                {asset.props.link}
                            </p>
                        </div>

                        <div>
                            {asset.mediaUrl ? (
                                <img
                                    src={asset.mediaUrl}
                                    alt={asset.name}
                                    className="w-24 h-24 object-cover rounded-lg"
                                />
                            ) : (
                                <img
                                    src="/assets/AddContentButton/link_image_placeholder.png"
                                    alt=""
                                    className="w-24 h-24 object-cover rounded-lg"
                                />
                            )}
                        </div>
                    </CardBody>
                </Card>
            );
        case "image":
            return (
                <Card className="px-4 py-2 w-full">
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div className="flex flex-row justify-start items-center gap-4">
                            <img
                                src="/assets/AddContentButton/Imageicon.svg"
                                alt="Image Icon"
                                srcset=""
                                className="w-10 h-10"
                            />
                            <p>Image</p>
                        </div>
                        <ExportButton contentType={asset.component_type} asset={asset} />
                    </CardHeader>
                    <CardBody className="flex flex-row items-start gap-6">
                        <div>
                            {asset.mediaUrl !== null ? (
                                <img
                                    src={asset.mediaUrl}
                                    alt={asset.name}
                                    className="w-64 h-36 object-cover rounded-lg"
                                />
                            ) : (
                                <img
                                    src="/assets/AddContentButton/link_image_placeholder.png"
                                    alt=""
                                    className="w-24 h-24 object-cover rounded-lg"
                                />
                            )}
                        </div>
                        <div className="flex flex-col justify-start items-start gap-2">
                            <h3 className="text-lg font-semibold p-0">
                                {asset.props.imageTitle}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {asset.props.caption}
                            </p>
                        </div>
                    </CardBody>
                </Card>
            );

        case "video":
            return (
                <Card className="px-4 py-2 w-full">
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div className="flex flex-row justify-start items-center gap-4">
                            <img
                                src="/assets/AddContentButton/Vedioicon.svg"
                                alt="Video Icon"
                                srcset=""
                            />
                            <p>Video</p>
                        </div>
                        <ExportButton contentType={asset.component_type} asset={asset} />
                    </CardHeader>
                    <CardBody className="flex flex-row items-start gap-6">
                        <div className="flex flex-col justify-start items-start gap-2">
                            <h3 className="text-lg font-semibold p-0">
                                {asset.props.videoTitle}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {asset.props.caption}
                            </p>
                            <a href={asset.props.videoLink}></a>
                        </div>
                    </CardBody>
                </Card>
            );
        case "music":
            return (
                <Card className="px-4 py-2 w-full">
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div className="flex flex-row justify-start items-center gap-4">
                            <img
                                src="/assets/AddContentButton/MusicIcon.svg"
                                alt="Audio Icon"
                                srcset=""
                            />
                            <p>Audio</p>
                        </div>
                        <ExportButton contentType={asset.component_type} asset={asset} />
                    </CardHeader>
                    <CardBody className="flex flex-row items-start gap-6">
                        <div className="flex flex-col justify-start items-start gap-2">
                            <h3 className="text-lg font-semibold p-0">
                                {asset.props.audioTitle}
                            </h3>
                        </div>
                    </CardBody>
                </Card>
            );

        case "sawall":
            return (
                <Card className="px-4 py-2 w-full">
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div className="flex flex-row justify-start items-center gap-4">
                            <img
                                src="/assets/AddContentButton/SAwall.png"
                                alt="SA Wall Icon"
                                srcset=""
                            />
                            <p>SA Wall</p>
                        </div>
                        <ExportButton contentType={asset.component_type} asset={asset} />
                    </CardHeader>
                    <CardBody className="flex flex-row items-start gap-6">
                        <div className="flex flex-col justify-start items-start gap-2">
                            {/* here */}
                            <div
                                className=""
                                dangerouslySetInnerHTML={{
                                    __html: asset.props.content,
                                }}
                            />
                            <p className="text-gray-500 text-sm">
                                {asset.props.description}
                            </p>
                        </div>
                    </CardBody>
                </Card>
            );
        case "pix_image":
            return (
                <Card className="px-4 py-2 w-full">
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div className="flex flex-row justify-start items-center gap-4">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#F5A524] rounded-lg sm:rounded-xl flex items-center justify-center p-1">
                                <svg
                                    width="14"
                                    height="15"
                                    viewBox="0 0 14 15"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5"
                                >
                                    <path
                                        d="M1.00003 11.296C1 11.2529 1 11.2085 1 11.1627V3.42936C1 2.68263 1 2.30898 1.14532 2.02376C1.27316 1.77288 1.47698 1.56905 1.72786 1.44122C2.01308 1.2959 2.38673 1.2959 3.13346 1.2959H10.8668C11.6135 1.2959 11.9867 1.2959 12.2719 1.44122C12.5228 1.56905 12.727 1.77288 12.8548 2.02376C13 2.3087 13 2.68189 13 3.42717V11.1646C13 11.488 13 11.7412 12.9881 11.9475M1.00003 11.296C1.00055 11.9548 1.00891 12.2998 1.14532 12.5675C1.27316 12.8184 1.47698 13.0229 1.72786 13.1507C2.0128 13.2959 2.386 13.2959 3.13127 13.2959H10.8691C11.6143 13.2959 11.987 13.2959 12.2719 13.1507C12.5228 13.0229 12.727 12.8184 12.8548 12.5675C12.937 12.4062 12.9727 12.2167 12.9881 11.9475M1.00003 11.296L4.17865 7.58757L4.17959 7.58654C4.46151 7.25763 4.60271 7.0929 4.77018 7.03353C4.91729 6.98137 5.07791 6.98259 5.22428 7.03678C5.39109 7.09854 5.53004 7.26515 5.80794 7.59863L7.58872 9.73557C7.84597 10.0443 7.97534 10.1995 8.13242 10.2618C8.27097 10.3168 8.42377 10.323 8.56673 10.2808C8.72947 10.2328 8.87272 10.0895 9.15918 9.80306L9.49056 9.47168C9.78222 9.18002 9.92806 9.03429 10.0931 8.98665C10.2381 8.94482 10.3931 8.9538 10.5326 9.01139C10.6913 9.07697 10.8201 9.23748 11.0778 9.55957L12.9881 11.9475M12.9881 11.9475L13 11.9623M9 5.2959C8.63181 5.2959 8.33333 4.99742 8.33333 4.62923C8.33333 4.26104 8.63181 3.96257 9 3.96257C9.36819 3.96257 9.66667 4.26104 9.66667 4.62923C9.66667 4.99742 9.36819 5.2959 9 5.2959Z"
                                        stroke="white"
                                        stroke-width="1.5"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </div>
                            <p>Pix Image</p>
                        </div>
                        <ExportButton contentType={asset.component_type} asset={asset} />
                    </CardHeader>
                    <CardBody className="flex flex-row items-start gap-6">
                        <div>
                            {asset.data.url !== null ? (
                                <img
                                    src={asset.data.url}
                                    alt={asset.name}
                                    className="w-64 h-36 object-cover rounded-lg"
                                />
                            ) : (
                                <img
                                    src="/assets/AddContentButton/link_image_placeholder.png"
                                    alt=""
                                    className="w-24 h-24 object-cover rounded-lg"
                                />
                            )}
                        </div>
                        <div className="flex flex-col justify-start items-start gap-2">
                            <h3 className="text-lg font-semibold p-0">
                                {asset.data.title}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {asset.data.description}
                            </p>
                        </div>
                    </CardBody>
                </Card>
            );

        case "pix_album":
            return (
                <Card>
                    <Card className="px-4 py-2 w-full">
                        <CardHeader className="flex flex-row justify-between items-center">
                            <div className="flex flex-row justify-start items-center gap-4">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#605BFF] rounded-lg sm:rounded-xl flex items-center justify-center">
                                    <img
                                        src={PixIcons.AlbumWhite}
                                        alt=""
                                        srcset=""
                                        className="h-[22px] w-[22px]"
                                    />
                                </div>
                                <p>Album</p>
                            </div>
                            <ExportButton contentType={asset.component_type} asset={asset} />
                        </CardHeader>
                        <CardBody className="flex flex-row items-start gap-6">
                            <div className="md:w-56 xl:w-64 w-[170px] sm:w-48 h-32 sm:h-36 md:h-40 xl:h-44 rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden relative flex items-center justify-center bg-gray-100">
                                {/* AlbumThumbnail component replaces previous thumbnail logic */}
                                <AlbumThumbnail
                                    bannerUrls={asset.data.bannerImages.map(item => item.url)}
                                    className="w-full h-full"
                                    imageClassName="rounded-md"
                                    alt="Album thumbnail"
                                />

                            </div>
                            <div className="flex flex-col justify-start items-start gap-2">
                                <h3 className="text-lg font-semibold p-0">
                                    {asset.data.title}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {asset.data.description}
                                </p>
                            </div>
                        </CardBody>
                    </Card>
                </Card>
            );

        case "pix_video":
            return (
                <Card className="px-4 py-2 w-full">
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div className="flex flex-row justify-start items-center gap-4">
                            <img
                                src="/assets/AddContentButton/Vedioicon.svg"
                                alt="Video Icon"
                                srcset=""
                            />
                            <p>Video</p>
                        </div>
                        <ExportButton contentType={asset.component_type} asset={asset} />
                    </CardHeader>
                    <CardBody className="flex flex-row items-start gap-6">
                        <div className="flex flex-col justify-start items-start gap-2">
                            <h3 className="text-lg font-semibold p-0">
                                {asset.data.title}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {asset.data.caption}
                            </p>
                            {/* <a href={asset.data.link}>{asset.data.link}</a> */}
                        </div>
                    </CardBody>
                </Card>
            );

    }
};

const AssetsComponent = ({ groupId }) => {
    const [assetsData, setAssetsData] = useState([]);
    useEffect(() => {
        const fetchGroupAssets = async () => {
            try {
                const response = await mainAPI.getSecuredItemsByGroup(groupId);
                console.log("Assets Response:", response);
                if (response.success) {
                    console.log("Assets Fetched successfully:");
                    const components = response.data.components || [];
                    const pixContents = response.data.pixContent || [];
                    const pixAlbums = response.data.pixAlbums || [];
                    console.log("pix contents", response.data.pixContent);
                    const enrichedAssets = [];
                    for (const component of components) {
                        if (component.component_type !== "album") {
                            try {
                                const componentData =
                                    await editorApi.getComponentById(
                                        component.component_id
                                    );
                                console.log(
                                    `Component Data for ID ${component.component_id}:`,
                                    componentData
                                );
                                enrichedAssets.push({ ...componentData });
                            } catch (error) {
                                console.error(
                                    `Error fetching component data for ID ${component.component_id}:`,
                                    error
                                );
                                // enrichedAssets.push(component); // Add original component if fetching fails
                            }
                        } else {
                            // enrichedAssets.push(component); // Add original component for image and album types
                        }
                    }

                    // Fetch pix stuff
                    for (const pixContent of pixContents) {
                        try {
                            const pixData = await pixAPI.getPixById(
                                pixContent.content_id
                            );
                            console.log(
                                `Pix Content Data for ID ${pixContent.content_id}:`,
                                pixData
                            );
                            enrichedAssets.push({
                                component_type:
                                    "pix_" + pixData.data.contentType,
                                ...pixData,
                            });
                        } catch (error) {
                            console.error(
                                `Error fetching pix content data for ID ${pixContent.content_id}:`,
                                error
                            );
                        }
                    }

                    // Fetch pix albums
                    for (const pixAlbum of pixAlbums) {
                        try {
                            const pixAlbumData = await pixAPI.getAlbumById(
                                pixAlbum.album_id
                            );

                            if (pixAlbumData.success) {
                                enrichedAssets.push({ component_type: "pix_album", data: pixAlbumData.data });
                                console.log(
                                    `Pix Album Data for ID ${pixAlbum.album_id}:`,
                                    pixAlbumData.data
                                );
                            }
                        } catch (err) {
                            console.error(
                                `Error fetching pix album data for ID ${pixAlbum.album_id}:`,
                                err
                            );
                        }
                    }

                    setAssetsData(enrichedAssets);
                    console.log("Enriched Assets Data:", enrichedAssets);
                } else {
                    console.error("Failed to fetch assets:", response.message);
                }
            } catch (error) {
                console.error("Error fetching assets:", error);
            }
        };
        fetchGroupAssets();
    }, []);

    const rowsPerPage = 5;
    const [page, setPage] = React.useState(1);
    const pages = Math.ceil(assetsData.length / rowsPerPage);
    const paginatedAssets = assetsData.slice(
        (page - 1) * rowsPerPage,
        page * rowsPerPage
    );

    // console.log("Paginated Assets : ", paginatedAssets);

    // Ensure page is reset to 1 if assetsData changes and page is out of range
    useEffect(() => {
        if (page > pages) {
            setPage(1);
        }
    }, [assetsData, pages]);

    return (
        <Table
            aria-label="Assets Table"
            hideHeader
            classNames={{
                wrapper: "bg-transparent shadow-none px-0 scrollbar-hide",
            }}
            className=""
            bottomContent={
                <div className="flex w-full justify-center mt-4 z-10">
                    <Pagination
                        showControls
                        showShadow
                        color="primary"
                        isCompact
                        page={page}
                        total={pages}
                        onChange={setPage}
                    />
                </div>
            }
        >
            <TableHeader>
                <TableColumn key={`asset`}>Asset</TableColumn>
            </TableHeader>
            <TableBody items={paginatedAssets} className="bg-none">
                {paginatedAssets.map((asset, idx) => (
                    <TableRow key={asset.id || idx}>
                        <TableCell>
                            <AssetCard asset={asset} />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};

const DataComponent = ({
    groupId,
    setCurrentGroup,
    activeTab,
    setActiveTab,
}) => {
    return (
        <div className="w-full mt-10">
            <Tabs
                className="w-full bg-white overflow-x-hidden p-4"
                radius="full"
                variant="light"
                aria-label="Group Data Tabs"
                selectedKey={activeTab}
                onSelectionChange={setActiveTab}
            >
                <Tab key="members" title="Members" />
                <Tab key="assets" title="Assets" />
            </Tabs>

            <div className="bg-white overflow-x-hidden">
                {activeTab === "members" && (
                    <div className="p-4 w-full overflow-x-hidden">
                        <MembersComponent
                            groupId={groupId}
                            setCurrentGroup={setCurrentGroup}
                        />
                    </div>
                )}

                {activeTab === "assets" && (
                    <div className="scrollbar-hide p-4 overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                        <AssetsComponent groupId={groupId} />
                    </div>
                )}
            </div>
        </div>
    );
};

const GroupPage = () => {
    const [currentTab, setCurrentTab] = useState("Security Groups");
    const [activeTab, setActiveTab] = useState("members");
    const navigate = useNavigate();
    const { security_group_id } = useParams();
    const [currentGroup, setCurrentGroup] = useState({});

    useEffect(() => {
        const fetchSecurityGroupData = async () => {
            try {
                const response = await mainAPI.getSecurityGroups();
                if (response.success) {
                    console.log("Security Groups in Group Page:", response);
                    const foundGroup = response.data.results.find(
                        (group) =>
                            group.security_group_id ===
                            parseInt(security_group_id)
                    );
                    setCurrentGroup(foundGroup || {});
                    setCurrentTab(`Security Groups - ${foundGroup.name || ""}`);
                    console.log("Current Group:", foundGroup);
                    console.log("Security Group ID:", security_group_id);
                } else {
                    console.error(
                        "Failed to fetch security groups:",
                        response.message
                    );
                }
            } catch (error) {
                console.error("Error fetching security groups:", error);
            }
        };

        fetchSecurityGroupData();
    }, [security_group_id]);

    return (
        <main className="flex h-screen bg-[rgb(250,250,250)] overflow-x-hidden">
            <Sidebar
                currentTab={currentTab}
                setCurrentTab={setCurrentTab}
                navigate={navigate}
            />
            <div className="flex-1 flex flex-col overflow-x-hidden">
                <Header title={currentTab} />
                <div className="px-6 pt-4 pb-20 md:pb-8 overflow-y-auto scrollbar-hide overflow-x-hidden">
                    <TopCard
                        groupName={currentGroup.name}
                        groupDesc={currentGroup.description}
                        createdOn={new Date(
                            currentGroup.created_at
                        ).toLocaleDateString()}
                        lastModified={new Date(
                            currentGroup.updated_at
                        ).toLocaleDateString()}
                        noOfMembers={currentGroup.member_count}
                    />
                    <DataComponent
                        groupId={security_group_id}
                        setCurrentGroup={setCurrentGroup}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                    />
                </div>
            </div>
        </main>
    );
};

export default GroupPage;
