import React, { useState, useEffect, useRef, useCallback } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input } from "@heroui/react";
import ShareEditor from "./ShareEditor";
import { mainAPI } from "../../services/mainpage";
import showToast from "../../utils/showToast";
import { useSelector } from "react-redux";

const ShareTab = () => {
  const [content, setContent] = useState("<p>✨ Check out my SocialAddress profile – everything you need to connect with me, all in one place.</p><p>👉&nbsp;{{sa_link}}</p>");
  const [connectContent, setConnectContent] = useState("<p>Hey there!</p><p></p><p>This is <strong>{{name}}&nbsp;</strong>from SocialAddress! Let's stay connected effortlessly.</p><p></p><p><strong>Click the link below to save my contact instantly:</strong></p><p>{{connect_link}}</p><p></p><p>No need to type—just one tap and you're all set! Looking forward to staying in touch!</p><p></p><p>Best regards,</p><p>{{name}}</p>")

  const [isLoading, setIsLoading] = useState(true);
  const [isConnectLoading, setIsConnectLoading] = useState(true);

  const { username, fullName, profile_url } = useSelector(
    (state) => state.auth
  );

  const [shareText, setShareText] = useState({
    font: "Montserrat",
    title: "SA Wall",
    content: "",
    description: "Mobile Apps",
    lineThickness: 0,
    selectedColor: "#000000"
  });

  const [connectShareText, setConnectShareText] = useState({
    font: "Montserrat",
    title: "SA Wall",
    content: "",
    description: "Mobile Apps",
    lineThickness: 0,
    selectedColor: "#000000"
  });

  // Fetch existing share text when component mounts
  useEffect(() => {
    const fetchShareText = async () => {
      try {
        setIsLoading(true);
        const response = await mainAPI.getShareText(username);
        console.log("fetchsharetext", response);
        if (response.success && response.data) {
          const fetchedShareText = response.data;
          setShareText(fetchedShareText);

          if (fetchedShareText.share_text == null) {
            setContent(""); 
            console.warn("share_text is null");
          } else {
            setContent(fetchedShareText.share_text.content || "");
          }
        }
      } catch (error) {
        console.error("Error fetching share text:", error);
        showToast({
          title: "Error",
          description: "Failed to load saved content",
          color: "danger"
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchShareText();
  }, [username]);


  useEffect(() => {
    const fetchConnectShareText = async () => {
      try {
        setIsConnectLoading(true);
        const response = await mainAPI.getConnectShareText(username);
        console.log("fetchsharetext", response);
        if (response.success && response.data) {
          const fetchedShareText = response.data;
          setConnectShareText(fetchedShareText);

          if (fetchedShareText.connect_share_text == null) {
            setConnectContent(""); 
            console.warn("share_text is null");
          } else {
            setConnectContent(fetchedShareText.connect_share_text.content || "");
          }
        }
      } catch (error) {
        console.error("Error fetching share text:", error);
        showToast({
          title: "Error",
          description: "Failed to load saved content",
          color: "danger"
        });
      } finally {
        setIsConnectLoading(false);
      }
    };

    fetchConnectShareText();
  }, [username]);

  useEffect(() => {
    setConnectShareText((prev) => ({
      ...prev,
      content: connectContent
    }));
  }, [connectContent]);

  // Update shareText when content changes
  useEffect(() => {
    setShareText((prev) => ({
      ...prev,
      content: content
    }));
  }, [content]);

  const handleSaveShareText = async () => {
    if (shareText.content && shareText.content.trim() !== "") {
      const res = await mainAPI.updateShareText(shareText);
      console.log("sharemsginsettings", res);
      if(res.success){
        showToast ({title:"Message Saved", description:"Share message saved successfully", color:"success"})
      }
    } else {
      showToast({title:"Empty Field", description:"Description cannot be empty", color:"danger"})
    }
  }

  const handleSaveConnectShareText = async () => {
    if (connectShareText.content && connectShareText.content.trim() !== "") {
      const res = await mainAPI.updateConnectShareText(connectShareText);
      console.log("sharemsginsettings", res);
      if(res.success){
        showToast ({title:"Message Saved", description:"Connect Share message saved successfully", color:"success"})
      }
    } else {
      showToast({title:"Empty Field", description:"Description cannot be empty", color:"danger"})
    }
  }

  console.log("contentinconnectshare", shareText.content)

  return (
    <div className="p-4 sm:p-6 w-full flex flex-col justify-center space-y-8 sm:space-y-10 mb-20 sm:mb-0">

      {/* CLIENT SHARE TEXT */}
      <div className="w-full p-4 border border-gray-200 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div className="text-xl font-bold">Share Message</div>
        </div>
        
        <div className="flex flex-col gap-4">
          <div>
            <div className="text-xs font-medium text-gray-600 mb-2">Description</div>
            {isLoading ? (
              <div className="min-h-[200px] flex items-center justify-center border border-gray-300 rounded-lg bg-gray-50">
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="text-gray-600">Loading share text...</span>
                </div>
              </div>
            ) : (
              <ShareEditor content={content} onChange={setContent} />
            )}
          </div>

          {/* Save Button */}
          <div className="p-4 flex items-center justify-end">
            <Button
              className=" bg-[#605BFF] text-white text-sm rounded-xl px-4 py-2 transition-colors duration-200 flex items-center justify-center gap-2"
              onPress={handleSaveShareText}
            >
              Save
            </Button>
          </div>

        </div>
      </div>

      {/* CONNECT SHARE TEXT */}
      <div className="w-full p-4 border border-gray-200 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div className="text-xl font-bold">Connect Share Message</div>
        </div>
        
        <div className="flex flex-col gap-4">
          <div>
            <div className="text-xs font-medium text-gray-600 mb-2">Description</div>
            {isConnectLoading ? (
              <div className="min-h-[200px] flex items-center justify-center border border-gray-300 rounded-lg bg-gray-50">
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="text-gray-600">Loading connect share text...</span>
                </div>
              </div>
            ) : (
              <ShareEditor content={connectContent} onChange={setConnectContent} inConnect={true} />
            )}
          </div>

          {/* Save Button */}
          <div className="p-4 flex items-center justify-end">
            <Button
              className=" bg-[#605BFF] text-white text-sm rounded-xl px-4 py-2 transition-colors duration-200 flex items-center justify-center gap-2"
              onPress={handleSaveConnectShareText}
            >
              Save
            </Button>
          </div>

        </div>
      </div>

      
    </div>
  );
};

export default ShareTab;