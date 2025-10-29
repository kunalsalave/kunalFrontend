import React, { useEffect, useState } from 'react';
import Sidebar from '../pix-editor-utils/Sidebar';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { current } from '@reduxjs/toolkit';
import Header from '../pix-editor-utils/Header';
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
    Textarea
} from '@heroui/react';
import { mainAPI } from '../../services/mainpage';
import { authAPI } from '../../services/auth';
import GroupPage from './GroupPage';
import { main } from 'framer-motion/client';
import UpgradeToPro from '../common/UpgradeToPro';
import { Shield, CheckCircle, Plus } from 'lucide-react';
import showToast from '../../utils/toast';

const Close = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 15L10 10M10 10L5 5M10 10L15 5M10 10L5 15" stroke="#A1A1AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

const SearchIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.5 11.5L16.5 16.5M7.33333 13.1667C4.11167 13.1667 1.5 10.555 1.5 7.33333C1.5 4.11167 4.11167 1.5 7.33333 1.5C10.555 1.5 13.1667 4.11167 13.1667 7.33333C13.1667 10.555 10.555 13.1667 7.33333 13.1667Z" stroke="#A1A1AA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

const PencilIcon = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.666016 11.3341H11.3327M0.666016 11.3341V8.66739L5.99935 3.33406M0.666016 11.3341L3.33268 11.334L8.66601 6.00072M5.99935 3.33406L7.91177 1.42163L7.91292 1.42049C8.17617 1.15724 8.30804 1.02538 8.46004 0.975988C8.59393 0.932483 8.73817 0.932483 8.87207 0.975988C9.02396 1.02534 9.15567 1.15705 9.41855 1.41993L10.5784 2.5798C10.8424 2.84381 10.9745 2.97588 11.024 3.1281C11.0675 3.26199 11.0674 3.40622 11.0239 3.54012C10.9745 3.69223 10.8427 3.82409 10.579 4.08773L10.5784 4.08829L8.66601 6.00072M5.99935 3.33406L8.66601 6.00072" stroke="#71717A" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

const CogWheelIcon = () => (
    <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.33382 16.5626L13.884 13.9355C14.3698 13.6551 14.6122 13.5148 14.7888 13.3186C14.9451 13.1451 15.0632 12.9406 15.1354 12.7185C15.2168 12.468 15.2168 12.1881 15.2168 11.6299V6.36808C15.2168 5.80983 15.2168 5.52997 15.1354 5.2795C15.0632 5.05737 14.9451 4.85276 14.7888 4.67918C14.6129 4.48386 14.3711 4.34423 13.8895 4.06621L9.33301 1.43551C8.84727 1.15507 8.60489 1.01513 8.34668 0.960249C8.11822 0.911688 7.88202 0.911688 7.65356 0.960249C7.39536 1.01513 7.15216 1.15507 6.66642 1.43551L2.11536 4.06307C1.63019 4.34318 1.38779 4.48313 1.21126 4.67918C1.05498 4.85276 0.936951 5.05737 0.864776 5.2795C0.783203 5.53056 0.783203 5.81115 0.783203 6.37203V11.6262C0.783203 12.187 0.783203 12.4674 0.864776 12.7185C0.936951 12.9406 1.05498 13.1451 1.21126 13.3186C1.3879 13.5148 1.63047 13.6551 2.11621 13.9355L6.66642 16.5626C7.15215 16.843 7.39536 16.983 7.65356 17.0379C7.88202 17.0865 8.11822 17.0865 8.34668 17.0379C8.60488 16.983 8.84809 16.843 9.33382 16.5626Z" stroke="#605BFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M5.5 8.99899C5.5 10.3797 6.61929 11.499 8 11.499C9.38071 11.499 10.5 10.3797 10.5 8.99899C10.5 7.61827 9.38071 6.49899 8 6.49899C6.61929 6.49899 5.5 7.61827 5.5 8.99899Z" stroke="#605BFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

const MembersIcon = () => (
    <svg width="14" height="12" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.3333 11.334C10.3333 10.2294 8.84095 9.33398 7 9.33398C5.15905 9.33398 3.66667 10.2294 3.66667 11.334M13 9.33423C13 8.51411 12.1773 7.80927 11 7.50065M1 9.33423C1 8.51411 1.82273 7.80927 3 7.50065M11 4.82472C11.4092 4.45851 11.6667 3.92632 11.6667 3.33398C11.6667 2.22941 10.7712 1.33398 9.66667 1.33398C9.15443 1.33398 8.68717 1.52655 8.33333 1.84325M3 4.82472C2.59083 4.45851 2.33333 3.92632 2.33333 3.33398C2.33333 2.22941 3.22876 1.33398 4.33333 1.33398C4.84557 1.33398 5.31283 1.52655 5.66667 1.84325M7 7.33398C5.89543 7.33398 5 6.43855 5 5.33398C5 4.22941 5.89543 3.33398 7 3.33398C8.10457 3.33398 9 4.22941 9 5.33398C9 6.43855 8.10457 7.33398 7 7.33398Z" stroke="#71717A" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

const DateIcon = () => (
    <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.666016 5.33398H11.3327M0.666016 5.33398V11.2008C0.666016 11.9475 0.666016 12.3207 0.81134 12.6059C0.939171 12.8568 1.143 13.061 1.39388 13.1888C1.67882 13.334 2.05201 13.334 2.79729 13.334H9.20141C9.94668 13.334 10.3193 13.334 10.6043 13.1888C10.8552 13.061 11.0597 12.8568 11.1875 12.6059C11.3327 12.321 11.3327 11.9483 11.3327 11.203V5.33398M0.666016 5.33398V4.80078C0.666016 4.05404 0.666016 3.6804 0.81134 3.39518C0.939171 3.1443 1.143 2.94047 1.39388 2.81264C1.6791 2.66732 2.05274 2.66732 2.79948 2.66732H3.33268M11.3327 5.33398V4.79859C11.3327 4.05331 11.3327 3.68012 11.1875 3.39518C11.0597 3.1443 10.8552 2.94047 10.6043 2.81264C10.3191 2.66732 9.94622 2.66732 9.19948 2.66732H8.66602M8.66602 1.33398V2.66732M8.66602 2.66732H3.33268M3.33268 1.33398V2.66732" stroke="#71717A" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

const AssetsLinkIcon = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.11453 7.88618L7.88577 4.11494M2.70057 5.529L1.75776 6.47181C0.716364 7.51321 0.716062 9.20177 1.75746 10.2432C2.79886 11.2846 4.4878 11.2843 5.5292 10.2429L6.471 9.30016M5.5286 2.70033L6.47141 1.75752C7.5128 0.71612 9.20104 0.716306 10.2424 1.7577C11.2838 2.7991 11.2838 4.48756 10.2424 5.52896L9.30008 6.47173" stroke="#71717A" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

const ModifiedTimeIcon = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 3.66667V7H10.3333M7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7C13 10.3137 10.3137 13 7 13Z" stroke="#71717A" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
);

const GroupCard = ({ groupName, groupDesc, noOfMembers, createdOn, noOfAssets, lastModified, groupId, securityGroups, setSecurityGroups }) => {

    // console.log("group Name ", groupName)
    // console.log("group Desc ", groupDesc)
    // console.log("group ID ", groupId)
    const navigate = useNavigate();
    const [currentGroupName, setCurrentGroupName] = useState(groupName);
    const [currentGroupDesc, setCurrentGroupDesc] = useState(groupDesc);
    const handleManageGroup = () => {
        if (typeof window !== 'undefined' && groupName) {
            // Use groupId if available, fallback to groupName
            navigate(`/Security/${typeof groupId !== 'undefined' ? groupId : groupName}`);
        }
    };

    const updateSecurityGroupMetadata = async () => {
        try {
            const response = await mainAPI.updateSecurityGroupMetadata(groupId, currentGroupName, currentGroupDesc || "");
            console.log("Response : ", response);
        }
        catch {
            console.error("Error updating security group metadata");
        }
    }

    // Update security group metadata when currentGroupName changes
    useEffect(() => {
        if (currentGroupName !== groupName && currentGroupName.trim() !== '') {
            updateSecurityGroupMetadata();
        }
    }, [currentGroupName]);

    const handleDeleteSecurityGroup = async () => {
        try {
            const response = await mainAPI.deleteSecurityGroup(groupId);
            console.log("Response : ", response);
            if (response.success) {
                // Optionally, you can add logic to remove the deleted group from the UI
                const fetchSecurityGroups = async () => {
                    try {
                        const response = await mainAPI.getSecurityGroups();
                        if (response.success) {
                            console.log('Security Groups:', response);
                            setSecurityGroups(response.data.results);
                        }
                        else {
                            console.error('Failed to fetch security groups:', response.message);
                        }
                    }
                    catch (error) {
                        console.error('Error fetching security groups:', error);
                    }
                }

                fetchSecurityGroups();
            }
            showToast({ title: 'Success', description: 'Security group deleted successfully', color: 'success' });
        }
        catch {
            console.error("Error deleting security group");
        }
    }

    return (
        <Card className="p-4 w-full mx-auto">
            <CardHeader>
                <div className="flex items-center justify-between gap-4 w-full">
                    <input className="truncate w-[180px] sm:w-auto text-black p-1 px-2 focus:outline-none focus:ring-0 focus:border-transparent hover:bg-gray-100 rounded-lg"
                        value={currentGroupName}
                        onChange={(e) => setCurrentGroupName(e.target.value)}
                    />
                    <Button 
                    isIconOnly
                    className='bg-inherit focus:outline-none focus:ring-0 focus:border-transparent' onClick={() => handleDeleteSecurityGroup(groupId)}>
                        <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.66732 7.33333V13.1667M6.33398 7.33333V13.1667M3.00065 4V13.8333C3.00065 14.7668 3.00065 15.2331 3.18231 15.5897C3.3421 15.9033 3.59688 16.1587 3.91048 16.3185C4.26665 16.5 4.73315 16.5 5.66474 16.5H10.3366C11.2682 16.5 11.734 16.5 12.0901 16.3185C12.4037 16.1587 12.6594 15.9033 12.8192 15.5897C13.0007 15.2335 13.0007 14.7675 13.0007 13.8359V4M3.00065 4H4.66732M3.00065 4H1.33398M4.66732 4H11.334M4.66732 4C4.66732 3.22343 4.66732 2.83534 4.79418 2.52905C4.96334 2.12067 5.28758 1.79602 5.69596 1.62687C6.00225 1.5 6.39075 1.5 7.16732 1.5H8.83398C9.61055 1.5 9.99884 1.5 10.3051 1.62687C10.7135 1.79602 11.0379 2.12067 11.207 2.52905C11.3339 2.83534 11.334 3.22343 11.334 4M11.334 4H13.0007M13.0007 4H14.6673" stroke="#F31260" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </Button>
                </div>
            </CardHeader>
            <CardBody>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full sm:w-4/5 gap-4 sm:gap-0">
                    <div className="flex flex-col justify-center items-start gap-4 w-full sm:w-auto">
                        <div className="flex items-center gap-2">
                            <MembersIcon />
                            <p className="text-[#71717A] text-sm sm:text-base">No. of Members : {noOfMembers}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <DateIcon />
                            <p className="text-[#71717A] text-sm sm:text-base">Created on: {createdOn}</p>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center items-start gap-4 w-full sm:w-auto sm:mt-4 md:mt-0">
                        <div className="flex items-center gap-2">
                            <AssetsLinkIcon />
                            <p className="text-[#71717A] text-sm sm:text-base">No. of Assets : {noOfAssets}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <ModifiedTimeIcon />
                            <p className="text-[#71717A] text-sm sm:text-base">Last Modified: {lastModified}</p>
                        </div>
                    </div>
                </div>
            </CardBody>
            <CardFooter>
                <Button 
                    className="bg-inherit flex flex-row items-center gap-3 focus:outline-none focus:ring-0 w-full sm:w-auto justify-center sm:justify-start" 
                    onPress={handleManageGroup}
                    size='sm'    
                >
                    <CogWheelIcon />
                    <p className="text-[#605BFF]">Manage Group</p>
                </Button>
            </CardFooter>
        </Card>
    );

}
const EmptyState = ({ onCreateClick }) => (
    <div className="text-center max-w-lg mx-auto py-16 px-4">
        <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
            <svg width="22" height="22" viewBox="0 0 18 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.92578 19.2564C12.0319 18.3031 17 15.3583 17 8.79005V4.82191C17 3.70399 17 3.1442 16.7822 2.7168C16.5905 2.34047 16.2837 2.03473 15.9074 1.84299C15.4796 1.625 14.9203 1.625 13.8002 1.625H4.2002C3.08009 1.625 2.51962 1.625 2.0918 1.84299C1.71547 2.03473 1.40973 2.34047 1.21799 2.7168C1 3.14462 1 3.70509 1 4.8252V8.79004C1 15.3583 5.9678 18.3031 8.07395 19.2564C8.29723 19.3575 8.40942 19.4079 8.66214 19.4513C8.82154 19.4787 9.17946 19.4787 9.33887 19.4513C9.59071 19.4081 9.70173 19.3578 9.92348 19.2574L9.92578 19.2564Z"
                    stroke="#71717A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round" />
            </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Organize Access with Security Groups
        </h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Create groups to manage who can view or edit your assets, pages, and content. Security Groups let you control access for team members, collaborators, or external partners—all in one place.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-4 text-left mb-8">
            <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Assign members to specific groups</span>
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Control access to components & pages</span>
            </div>
        </div>
        <p className="text-gray-600 mb-8">
            Start by creating your first group to secure your content.
        </p>
        <Button
            className="bg-[#605BFF] rounded-lg text-white text-md text-center px-6 py-3"
            onPress={onCreateClick}
        >
            <Plus className="mr-2" />
            Create New Group
        </Button>
    </div>
);


const SecurityGroups = () => {
    const [currentTab, setCurrentTab] = useState('Security Groups');
    const navigate = useNavigate();
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [modalSize, setModalSize] = useState('md');
    const [securityGroups, setSecurityGroups] = useState([]);
    const [newGroupTitle, setNewGroupTitle] = useState('');
    const [newGroupDescription, setNewGroupDescription] = useState('');
    const userSettings = useSelector((state) => state.auth.userSettings);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const canAccessSecurityGroups = userSettings?.navbar?.security_groups || false;
    useEffect(() => {
  const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
  if (!siteKey) {
    console.error("reCAPTCHA site key is missing!");
    return;
  }
  const script = document.createElement("script");
  script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
  script.async = true;
  document.body.appendChild(script);

  return () => {
    document.body.removeChild(script);
  };
}, []);


    useEffect(() => {
        const fetchSecurityGroups = async () => {
            try {
                const response = await mainAPI.getSecurityGroups();
                if (response.success) {
                    console.log('Security Groups:', response);
                    setSecurityGroups(response.data.results);
                }
                else {
                    console.error('Failed to fetch security groups:', response.message);
                }
            }
            catch (error) {
                console.error('Error fetching security groups:', error);
            }
        }
        if(canAccessSecurityGroups){
        fetchSecurityGroups();
        }
    }, []);

    const handleOpen = (size = 'md') => {
        if (canAccessSecurityGroups) {
            setModalSize(size);
            onOpen();
        } else {
            setShowUpgradeModal(true);
        }
    };

    const handleCreateSecurityGroup = async (name, description) => {
        console.log('Creating security group');
        try {

            const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

            await new Promise((resolve) => {
                window.grecaptcha.ready(resolve);
            });

            const token = await window.grecaptcha.execute(siteKey, { action: "security_group_creation" });

            const captchaResult = await authAPI.verifyCaptcha(token);

            if (!captchaResult.success) {
                toast.error(captchaResult.message || "Captcha verification failed. Please try again.");
                return;
            }
            const response = await mainAPI.createSecurityGroup(name, description);
            console.log('Response from createSecurityGroup:', response);
            if (response.success) {
                // Optionally update the list immediately
                setSecurityGroups(prev => [...prev, response.data]);
                onClose();
                setNewGroupTitle('');
                setNewGroupDescription('');
            } else {
                console.error('Failed to create security group:', response.message);
                showToast({
                    title: "Error",
                    description: response.message
                        ? response.message.charAt(0).toUpperCase() + response.message.slice(1)
                        : "Failed to create security group. Please try again.",
                    color: "danger"
                })
            }
        } catch (error) {
            console.error('Error creating security group:', error);
        }
    }

    return (
        <main className="flex flex-col md:flex-row bg-[rgb(250,250,250)] min-h-screen overflow-hidden">
            <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header title={currentTab} />
                <div className='w-full h-full overflow-y-auto overflow-x-hidden max-h-[90vh] pb-10'>
                    <div className="pt-6 sm:pt-10 px-2 sm:px-8 flex flex-col justify-center items-center w-full">
                        <div className="flex flex-row justify-between items-center w-full p-2 sm:p-4 gap-2 sm:gap-0">
                            <Input
                                startContent={<SearchIcon />}
                                placeholder="Search"
                                type="text"
                                className="w-full sm:w-3/5 focus:outline-none focus:ring-0 focus:border-transparent"
                                classNames={{
                                    input: "focus:outline-none focus:ring-0 focus:border-transparent",
                                    mainWrapper:"hover:bg-gray-100"
                                }}
                                disabled={!canAccessSecurityGroups}
                            />
                            <Button className="bg-[#605BFF] rounded-lg text-white sm:mt-0 sm:ml-4 text-sm sm:text-md text-center px-4 py-2" onPress={() => handleOpen('lg')}>
                                Add Group
                            </Button>
                        </div>
                        <div className="w-full flex flex-col items-center gap-4 pb-16 sm:pb-0">
                            {
                                securityGroups.length > 0 ? (
                                    securityGroups.map((group) => (
                                        <GroupCard
                                            key={group.security_group_id}
                                            groupId={group.security_group_id}
                                            groupName={group.name}
                                            groupDesc={group.description}
                                            noOfMembers={group.member_count}
                                            noOfAssets={group.item_count}
                                            createdOn={new Date(group.created_at).toLocaleDateString()}
                                            lastModified={new Date(group.updated_at).toLocaleDateString()}
                                            securityGroups={securityGroups}
                                            setSecurityGroups={setSecurityGroups}
                                        />
                                    ))
                                ) : (
                                    <EmptyState onCreateClick={handleOpen} />
                                )
                            }
                        </div>
                    </div>
                    <Modal isOpen={isOpen} size={modalSize} onClose={onClose}>
                        <ModalContent>
                            {(onClose) => (
                                <>
                                    <ModalHeader className="flex flex-col gap-1">Add New Group</ModalHeader>
                                    <ModalBody>
                                        <Input
                                            placeholder="Enter Group Title"
                                            className="w-full"
                                            classNames={{
                                                input: "focus:outline-none focus:ring-0 focus:border-transparent",
                                            }}
                                            label="Title"
                                            labelPlacement="outside"
                                            value={newGroupTitle}
                                            onChange={e => setNewGroupTitle(e.target.value)}
                                            isRequired={true}
                                        />

                                        <Textarea
                                            label="Description"
                                            labelPlacement="outside"
                                            placeholder="Enter group description"
                                            className="w-full"
                                            value={newGroupDescription}
                                            onChange={e => setNewGroupDescription(e.target.value)}
                                            isRequired={true}
                                        />
                                    </ModalBody>
                                    <ModalFooter>
                                        <Button color="danger" variant="light" onPress={onClose}>
                                            Close
                                        </Button>
                                        <Button
                                            color="primary"
                                            onPress={() => handleCreateSecurityGroup(newGroupTitle, newGroupDescription)}
                                            isDisabled={!newGroupTitle.trim()}
                                        >
                                            Create
                                        </Button>
                                    </ModalFooter>
                                </>
                            )}
                        </ModalContent>
                    </Modal>
                    <UpgradeToPro
                        show={showUpgradeModal}
                        onClose={() => setShowUpgradeModal(false)}
                        description="Upgrade to Pro to create Security Groups and manage who can access your components, pages, and content"
                    />
                </div>
            </div>
        </main>
    );
}

export default SecurityGroups