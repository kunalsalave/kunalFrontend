import React from 'react';
import './accordion-overrides.css';
import Sidebar from '../pix-editor-utils/Sidebar';
import { useSelector } from "react-redux";
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../pix-editor-utils/Header';
import { Tabs, Tab, Alert } from '@heroui/react';

import ProfileTab from './ProfileTab';
import PlanAndBillingTab from './PlanAndBillingTab';
import QRCodeTab from './QRCodeTab';
import StorageTab from './StorageTab';
import ShareTab from './ShareTab';

const Settings = () => {
    const { client_id, username, plan, plan_end_date, subscription_status } = useSelector((state) => state.auth);
    const [currentTab, setCurrentTab] = useState('Settings');
    const navigate = useNavigate();
    const location = useLocation();
    const [activeTabKey, setActiveTabKey] = useState(location.state?.activeTab || 'profile');

    const isExpired = subscription_status === 'expired';

    const handleTabChange = (key) => {
        if (isExpired && (key !== 'plan'&&key!=='qrcode'&&key!=='profile')) return; 
        setActiveTabKey(key);
    };

    return (
        <main className='flex h-screen bg-[rgb(250,250,250)] w-full'>
            <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />
            <div className='flex-1 flex flex-col overflow-hidden w-full'>
                <Header title={currentTab} />

               {isExpired && (
                <div className='px-8 pt-4'>
                    <Alert
                        status="danger"  
                        title="Account Expired"
                        description="Your account has expired. Please renew your plan to continue."
                        closable={false} 
                        color='danger'
                    />
                    </div>
                )}

      
                <div className='pt-4 pb-20 md:pb-0'>
                    <Tabs 
                        selectedKey={activeTabKey} 
                        onSelectionChange={handleTabChange} 
                        className='w-full px-7'
                        radius="full"
                        variant="light"
                        classNames={{
                            tabList: 'flex space-x-0 py-4',
                            panel: 'h-[80vh] overflow-y-auto',
                        }}
                    >
                        <Tab title="Profile" key="profile" className='p-4' >
                            <ProfileTab />
                        </Tab>
                        <Tab title="Plan & Billing" key="plan" className='p-4'>
                            <PlanAndBillingTab plan={plan} plan_end_date={plan_end_date} />
                        </Tab>
                        <Tab title="QR Code" key="qrcode" className='p-4'>
                            <QRCodeTab />
                        </Tab>
                        <Tab title="Storage" key="storage" className='p-4' disabled={isExpired}>
                            <StorageTab />
                        </Tab>
                        <Tab title="Share" key="share" className='p-4' disabled={isExpired}>
                            <ShareTab />
                        </Tab>
                    </Tabs>
                </div>
            </div>
        </main>
    );
}

export default Settings;
