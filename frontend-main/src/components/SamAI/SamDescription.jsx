import React from 'react'
import {
    Card,
    CardBody,
    CardHeader,
    CardFooter

} from '@heroui/card';

const SuggestedPromptsCard = ({ content }) => {
    return (
        <div className='bg-[#F4F4F5] rounded-full px-4 py-2 text-sm md:text-base'>
            <p className='text-black'>"{content}"</p>
        </div>
    )
}

const SamDescription = () => {
    return (
        <main className='flex flex-col items-start justify-center text-start px-6 gap-4 w-full'>
            <h2 className='text-2xl sm:text-3xl p-0'>Hi, I am Sam !</h2>
            <p className='text-xs sm:text-sm text-gray-500'>Your AI-powered creative partner and business strategist. I help you design, refine, and elevate your online business page with ease.</p>
            <div className='flex flex-col lg:flex-row justify-center items-center w-full gap-8 py-5'>
                <div className='flex flex-col items-center gap-4'>
                    <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent('https://wa.me/15558232480')}`}
                        alt="WhatsApp QR Code"
                        className='w-24 h-24 sm:w-32 sm:h-32 border border-gray-300 rounded-lg'
                    />
                    <p className='text-gray-600 text-sm text-center p-0'>Scan to chat with us on WhatsApp</p>
                    <p className='text-gray-500 text-xs p-0'>+1 (555) 823-2480</p>
                </div>
            </div>
            {/* <div className='w-full flex flex-col gap-6'>
                <h4>Suggested Prompts</h4>
                <div className='flex flex-col md:flex-row gap-4 md:gap-6 w-full'>
                    <SuggestedPromptsCard content={"Improve the Layout for a clean, minimal look"} />
                    <SuggestedPromptsCard content={"Reorganize my links to highlight the most important ones."} />
                </div>
                <div className='flex flex-col md:flex-row gap-4 md:gap-6 w-full'>
                    <SuggestedPromptsCard content={"Add icons or thumbnails to each link for better visuals."} />
                    <SuggestedPromptsCard content={"Make my link in bio look more professional."} />
                </div>
            </div> */}
        </main>
    )
}

export default SamDescription