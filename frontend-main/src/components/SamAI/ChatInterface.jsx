import React, { useState, useEffect } from 'react';
import {
  Button,
  Textarea
} from '@heroui/react';
import { samApi } from '../../services/sam';
import pixAPI from '../../services/pix';
import SamImageUpload from './SamImageUpload';
import { useSelector } from 'react-redux';
import { useDesign } from "../../contexts/DesignContext";

const ImageIcon = () => (
  <svg width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.50004 13.5001C1.5 13.4462 1.5 13.3908 1.5 13.3335V3.66683C1.5 2.73341 1.5 2.26635 1.68166 1.90983C1.84144 1.59623 2.09623 1.34144 2.40983 1.18166C2.76635 1 3.23341 1 4.16683 1H13.8335C14.7669 1 15.2334 1 15.5899 1.18166C15.9035 1.34144 16.1587 1.59623 16.3185 1.90983C16.5 2.266 16.5 2.73249 16.5 3.66409V13.3359C16.5 13.7401 16.5 14.0566 16.4852 14.3145M1.50004 13.5001C1.50068 14.3237 1.51114 14.7548 1.68166 15.0895C1.84144 15.4031 2.09623 15.6587 2.40983 15.8185C2.766 16 3.23249 16 4.16409 16H13.8363C14.7679 16 15.2337 16 15.5899 15.8185C15.9035 15.6587 16.1587 15.4031 16.3185 15.0895C16.4213 14.8879 16.4658 14.6511 16.4852 14.3145M1.50004 13.5001L5.47331 8.86458L5.47449 8.8633C5.82689 8.45216 6.00338 8.24625 6.21273 8.17204C6.39662 8.10684 6.59739 8.10836 6.78035 8.17611C6.98886 8.2533 7.16255 8.46156 7.50993 8.87842L9.7359 11.5496C10.0575 11.9355 10.2192 12.1295 10.4155 12.2074C10.5887 12.2761 10.7797 12.2838 10.9584 12.2311C11.1618 12.1711 11.3409 11.992 11.699 11.634L12.1132 11.2197C12.4778 10.8551 12.6601 10.673 12.8664 10.6134C13.0476 10.5611 13.2414 10.5724 13.4157 10.6444C13.6142 10.7263 13.7752 10.927 14.0972 11.3296L16.4852 14.3145M16.4852 14.3145L16.5 14.333M11.5 6C11.0398 6 10.6667 5.6269 10.6667 5.16667C10.6667 4.70643 11.0398 4.33333 11.5 4.33333C11.9602 4.33333 12.3333 4.70643 12.3333 5.16667C12.3333 5.6269 11.9602 6 11.5 6Z" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
);

const MicIcon = () => (
  <svg width="12" height="16" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.99966 0.916016C6.49747 0.916016 6.89701 1.08192 7.24088 1.42578C7.58452 1.76957 7.74966 2.16837 7.74966 2.66602V7.66602C7.74966 8.16366 7.58452 8.56246 7.24088 8.90625C6.89701 9.25011 6.49747 9.41602 5.99966 9.41602C5.50201 9.41594 5.10322 9.25004 4.75943 8.90625C4.41568 8.56243 4.24966 8.16374 4.24966 7.66602V2.66602C4.24966 2.16829 4.41568 1.76961 4.75943 1.42578C5.10322 1.08199 5.50201 0.916088 5.99966 0.916016ZM5.91666 12.7812L5.26627 12.6934C4.00263 12.5232 2.97569 11.9667 2.15201 11.0098C1.49159 10.2425 1.09792 9.38361 0.966461 8.41602H1.13638C1.2851 9.4547 1.74941 10.3718 2.52213 11.1445C3.47603 12.0984 4.64992 12.5837 6.00064 12.583C7.35071 12.5823 8.52404 12.0973 9.47818 11.1445C10.2516 10.3722 10.7158 9.45478 10.8639 8.41602H11.0329C10.9014 9.38351 10.5086 10.2426 9.8483 11.0098C9.02451 11.9668 7.99691 12.5232 6.73306 12.6934L6.08365 12.7812V15.249H5.91666V12.7812Z" stroke="#71717A" stroke-width="1.5" />
  </svg>
);

const SendIcon = () => (
  <svg width="17" height="17" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.58979 9.91013L11.6283 5.87166M15.7594 3.40707L12.3505 14.4859C12.045 15.4787 11.8922 15.9754 11.6287 16.14C11.4001 16.2828 11.1172 16.3067 10.8683 16.2034C10.5813 16.0843 10.3483 15.6193 9.88361 14.6898L7.72448 10.3716C7.65073 10.2241 7.61382 10.1507 7.56457 10.0868C7.52085 10.03 7.47041 9.97895 7.4137 9.93524C7.35125 9.8871 7.27904 9.85101 7.13813 9.78056L2.80993 7.61646C1.8805 7.15175 1.41575 6.91918 1.29666 6.63216C1.19338 6.38325 1.21693 6.10003 1.35973 5.87148C1.52439 5.60795 2.02102 5.45486 3.01419 5.14927L14.093 1.7404C14.8738 1.50015 15.2644 1.38012 15.5281 1.47695C15.7578 1.56128 15.9389 1.74221 16.0233 1.97193C16.12 2.23553 15.9999 2.62589 15.7599 3.40591L15.7594 3.40707Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
);

const ChatInterface = ({ onStartChat, selectedUploadFiles, setSelectedUploadFiles, selectedLibraryImages, setSelectedLibraryImages }) => {
  const [message, setMessage] = useState('');
  const [isImageUploadOpen, setIsImageUploadOpen] = useState(false);
  const [libraryImages, setLibraryImages] = useState([]);
  const { client_id, username } = useSelector((state) => state.auth);
  const { designConfig } = useDesign();
  const handleSendMessage = () => {
    if (message.trim() || selectedUploadFiles.length > 0 || (selectedLibraryImages && selectedLibraryImages.length > 0)) {
      console.log("Started chat in Chat Interface : ", message, selectedUploadFiles[0]);
      onStartChat(message);
      setMessage(''); // Clear the input after sending
      setSelectedUploadFiles([]); // Clear uploaded files after sending
      setSelectedLibraryImages([]); // Clear selected library images after sending
    } else {
      // onStartChat();
      setSelectedUploadFiles([]); // Also clear if sending empty
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    const fetchLibraryImages = async () => {
      if (!designConfig?.client_id) return;
      try {
        const response = await pixAPI.getLibrary(designConfig.client_id);
        if (response.success && response.data) {
          setLibraryImages(
            response.data
              .filter(item => item.type === "image")
              .map((item) => ({ id: item.libraryId, src: item.url, title: item.filename }))
          );
        }
      } catch (err) {
        console.error("Failed to fetch library images:", err);
      }
    };
    fetchLibraryImages();
  }, [client_id, username]);

  return (
    <div className="flex flex-col w-full justify-center items-center px-6 rounded-lg absolute bottom-[100px] md:bottom-10 right-0">
      <div className="flex flex-row items-center py-3 bg-white shadow-xl rounded-xl w-full border border-gray-200 p-3 gap-3">
        <img src="/assets/AISection/SamLogo.svg" alt="" className='w-7 h-7' draggable="false" />
        <div className='flex items-end w-full gap-4'>
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1"
            classNames={{
              base: "flex-1 focus:outline-none focus:ring-0 text-md",
              input: "text-sm sm:text-base",
              inputWrapper: "bg-white p-2" // Example height control
            }}
            minRows={1}
            placeholder="Describe your query here..."
          />
          <div className='flex flex-row justify-center items-center gap-3'>
            <button
              className='flex justify-center items-center bg-[#605BFF] p-3 rounded-full'
              onClick={() => setIsImageUploadOpen(true)}
              size='md'
            >
              <div className="flex items-center justify-center gap-2">
                <ImageIcon />
                {/* <span className="flex items-center">Add Image</span> */}
                {/* {selectedUploadFiles && selectedUploadFiles.length > 0 && (
                  <span className="text-gray-500 text-sm self-end ml-3">
                    Files: {selectedUploadFiles.length}
                  </span>
                )}
                {selectedLibraryImages && selectedLibraryImages.length > 0 && (
                  <span className="text-gray-500 text-sm self-end ml-3">
                    Library: {selectedLibraryImages.length}
                  </span>
                )} */}
              </div>
            </button>
            {/* <button className='flex justify-center items-center bg-transparent focus:outline-none focus:ring-0'>
              <MicIcon />
            </button> */}
            <button
              className='flex justify-center items-center bg-[#605BFF] p-3 rounded-full'
              onClick={handleSendMessage}
              // isIconOnly
            >
              <SendIcon />
            </button>
          </div>
        </div>
      </div>
      {
        isImageUploadOpen && (
          <>
            <SamImageUpload
              onClose={() => setIsImageUploadOpen(false)}
              libraryImages={libraryImages}
              setLibraryImages={setLibraryImages}
              isOpen={isImageUploadOpen}
              setIsOpen={setIsImageUploadOpen}
              selectedUploadFiles={selectedUploadFiles}
              setSelectedUploadFiles={setSelectedUploadFiles}
              selectedLibraryImages={selectedLibraryImages}
              setSelectedLibraryImages={setSelectedLibraryImages}
            />
          </>
        )
      }
    </div>
  );
}

export default ChatInterface;