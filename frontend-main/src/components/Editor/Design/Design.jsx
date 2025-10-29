import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useHeaderDesign } from "../../../contexts/HeaderDesignContext";
import Sidebar from "../../pix-editor-utils/Sidebar";
import Header from "../../pix-editor-utils/Header";
import MobilePreview from "../../pix-editor-utils/MobilePreview";
import DesignTemplate from "./DesignTemplate";
import HeaderTemplateSelector from "./HeaderTemplateSelector";
import ColorPaletteComponent from "./ColorPaletteComponent";
import AppearanceCustomizer from "./AppearanceCustomizer";
import DesignSystem from "./DesignSystem";
import TypefaceSelector from "./TypefaceSelector";

export default function Design({ userProfile = {}, collections = [] }) {
	const navigate = useNavigate();
	const {
		headerDesign,
		updateHeaderDesign,
		setSelectedTemplateDesign,
		getCurrentColors,
	} = useHeaderDesign();
	const [activeTab, setActiveTab] = useState("Design");
	const [socialIcons, setSocialIcons] = useState([
		{ type: "youtube", url: "https://www.youtube.com/", enabled: true },
		{ type: "facebook", url: "https://www.facebook.com/", enabled: true },
		{ type: "instagram", url: "https://www.instagram.com/", enabled: true },
	]);

	const socialIconTypes = [
		{ value: "facebook", icon: "/assets/Icons/Facebookicon.svg" },
		{ value: "instagram", icon: "/assets/Icons/Instagramicon.svg" },
		{ value: "x", icon: "/assets/Icons/twitter-icon.png" },
		{ value: "email", icon: "/assets/Icons/email-icon.png" },
		{ value: "youtube", icon: "/assets/Icons/Youtubeicon.svg" },
		{ value: "whatsapp", icon: "/assets/Icons/whatsapp-icon.png" },
		{ value: "mobile", icon: "/assets/Icons/phone-icon.png" },
	];

	const getIconImage = (type) => {
		const iconType = socialIconTypes.find((icon) => icon.value === type);
		return iconType ? iconType.icon : "/default-icon.png";
	};

	const handleTemplateChange = (template) => {
		setSelectedTemplateDesign(template);
		updateHeaderDesign({
			colors: {
				...headerDesign.colors,
				background: template.backgroundColor || headerDesign.colors.primary,
			},
		});
	};

	const handleLayoutChange = (layoutId) => {
		updateHeaderDesign({ layout: layoutId });
	};

	const handleIconStyleChange = (styleId) => {
		updateHeaderDesign({ iconStyle: styleId });
	};

	const handleColorChange = (colorSet) => {
		updateHeaderDesign({ colors: colorSet });
	};

	const handleAppearanceChange = (settings) => {
		updateHeaderDesign(settings);
	};

	const handleFontChange = (font) => {
		updateHeaderDesign({ font });
	};

	return (
		<div className="flex h-screen bg-[rgb(250,250,250)] overflow-hidden">
			<Sidebar currentTab="SA" setCurrentTab={() => {}} navigate={navigate} />
			<div className="flex-1 flex flex-col overflow-hidden bg-[rgb(250,250,250)]">
				<Header title="Design" />
				<div className="flex flex-1 overflow-hidden flex-col md:flex-row bg-[rgb(250,250,250)]">
					<div className="flex-1 overflow-y-auto border-r border-gray-200 bg-[rgb(250,250,250)] scrollbar-hide">
						<div className="pt-3 px-4 md:px-8 pb-8 bg-[rgb(250,250,250)]">
							<div className="flex pt-2 space-x-4 mt-4 md:mt-8 ml-4 md:ml-8">
								<span
									onClick={() => {
										setActiveTab("Content");
										navigate("/Home");
									}}
									className={`cursor-pointer text-sm font-medium px-4 py-1 rounded-lg flex items-center justify-center ${
										activeTab === "Content"
											? "bg-[rgba(212,212,216,1)] text-black"
											: "text-gray-500 hover:text-blue-600 transition-all duration-300"
									}`}
								>
									Content
								</span>
								<span
									className={`cursor-pointer text-sm font-medium px-4 py-1 rounded-lg flex items-center justify-center ${
										activeTab === "Design"
											? "bg-[rgba(212,212,216,1)] text-black"
											: "text-gray-500 hover:text-blue-600 transition-all duration-300"
									}`}
								>
									Design
								</span>
							</div>
							<div className="mt-6 space-y-6">
								<DesignTemplate onTemplateSelect={handleTemplateChange} />
								<HeaderTemplateSelector
									onLayoutChange={handleLayoutChange}
									onIconStyleChange={handleIconStyleChange}
								/>
								<ColorPaletteComponent onColorChange={handleColorChange} />
								<AppearanceCustomizer
									onAppearanceChange={handleAppearanceChange}
								/>
								<DesignSystem />
								<TypefaceSelector onFontChange={handleFontChange} />
							</div>
						</div>
					</div>
					<div className="hidden md:block w-[380px] bg-white border-l border-gray-200 overflow-y-auto">
						<MobilePreview
							userProfile={userProfile}
							socialIcons={socialIcons.map((icon) => ({
								...icon,
								image: getIconImage(icon.type),
							}))}
							collections={collections.map((collection) => ({
								...collection,
								selectedContent: collection.selectedContent,
								props: {
									...collection.props,
									image: collection.props.image || null,
								},
							}))}
							showPixTab={true} // Explicitly set to true
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
