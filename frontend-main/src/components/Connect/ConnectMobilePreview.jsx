import { useState, useEffect } from "react";
import { useHeaderDesign } from "../../contexts/HeaderDesignContext";
import ConnectUrlBar from "./ConnectUrlBar";
import { Switch } from "@heroui/react";

import Design1 from "./Designs/Design1";
import Design2 from "./Designs/Design2";
import Design3 from "./Designs/Design3";
import Design4 from "./Designs/Design4";
import Design5 from "./Designs/Design5";

import Design6 from "./Designs/Design6";
import Design7 from "./Designs/Design7";
import Design8 from "./Designs/Design8";
import Design9 from "./Designs/Design9";
import Design10 from "./Designs/Design10";
import { useSelector } from "react-redux";

const designComponentMap = {
  1: Design1,
  2: Design2,
  3: Design3,
  4: Design4,
  // 5: Design5,
  6: Design6,
  7: Design7,
  8: Design8,
  9: Design9,
  // 10: Design10,
};

const ConnectMobilePreview = ({
	profileUsername,
	handleCopyUrl,
	showCopyTooltip,
	design,
	formData,
	profileImage,
	bannerImage,
  brandName,
  tagLine,
  qrCodeUrl,
  designProps,
	card_id,
	variant,
	formMode,
}) => {

  console.log("all stuff", formData, profileImage);

	const {
		headerDesign,
    selectedTemplateDesign,
    getCurrentColors,
    getCurrentDesign,
	} = useHeaderDesign();

  const colors = getCurrentColors();

  const isUsingTemplate = selectedTemplateDesign !== null;

  const DesignComponent = designComponentMap[design?.design_id] || Design1;

  const [isLargeScreen, setIsLargeScreen] = useState(false);
  useEffect(() => {
    const checkScreenSize = () => setIsLargeScreen(window.innerWidth >= 868);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const { profile_url: logoImage, social_icons } = useSelector((state) => state.auth);

  return (
        <>
          {isLargeScreen ? (
            <div className={`hidden lg:flex flex-col ${variant === "preview" ? "" : "w-full"} h-screen`}>
              <div className="pb-2  flex flex-col items-center justify-center ">
                <div
                  className={` bg-transparent flex flex-col overflow-hidden ${
                    variant === "preview" ? "w-full max-w-[380px] h-full xl:h-[85vh] rounded-2xl xl:mr-1 px-4" : "w-full h-full"
                  }`}
                >
                  {variant === "preview" && (
                    <ConnectUrlBar
                      client_username={brandName}
                      employee_username={formData.user_name}
                      card_id={card_id}
                      disabled={formMode !== 'edit'}
                    />
                  )}

                  <div
                    className={`flex-grow overflow-y-auto rounded-2xl w-full`}
                    style={{
                      msOverflowStyle: "none",
                      scrollbarWidth: "none",
                    }}
                  >
                    <style jsx>{`
                      div::-webkit-scrollbar {
                        display: none;
                      }
                    `}</style>

                    <DesignComponent
                      formData={formData}
                      profileImage={profileImage}
                      bannerImage={bannerImage || `./Designs/banner.jpg`}
                      brandName={brandName}
                      tagLine={tagLine}
                      qrCodeUrl={qrCodeUrl}
                      logoImage={logoImage}
                      social_icons={social_icons}
                      designProps={designProps}
                      variant={variant}
                    />
                  </div>
                </div>
              </div>
            </div>

          ) : (
            <div className="flex flex-col w-full bg-[rgb(250,250,250)] sm:mt-16 min-h-screen">
                <div className="relative px-2 w-full max-h-full mx-auto md:rounded-2xl flex flex-col overflow-hidden">
                    {/* URL Bar */}
                    <ConnectUrlBar client_username={brandName} employee_username={formData.user_name} card_id={card_id} disabled={formMode !== 'edit'} />

                    {/* Scrollable design preview */}
                    <div
                        className="flex-grow overflow-y-auto rounded-2xl w-full flex justify-center"
                        style={{
                            msOverflowStyle: "none",
                            scrollbarWidth: "none",
                        }}
                    >
                        <style jsx>{`
                            div::-webkit-scrollbar {
                                display: none;
                            }
                        `}</style>
                        <DesignComponent
                            formData={formData}
                            profileImage={profileImage}
                            bannerImage={
                                bannerImage || `./Designs/banner.jpg`
                            }
                            brandName={brandName}
                            tagLine={tagLine}
                            qrCodeUrl={qrCodeUrl}
                            designProps={designProps}
                            social_icons={social_icons}
                            logoImage={logoImage}
                        />
                    </div>
                </div>
            </div>
            )}
        </>
    );
};

export default ConnectMobilePreview;
