import React, { useState, useEffect, useCallback, useRef } from "react";
import {
	Copy,
	Bell,
	Share2,
	Download,
	ChevronLeft,
	X,
	Instagram,
	MessageCircle,
	Facebook,
	Linkedin,
	Mail,
	ExternalLink,
	Link as LinkIcon,
} from "lucide-react";
import Masonry from "react-masonry-css";
import { clientpageAPI } from "../../services/clientpage";
import { clientpageHomeAPI } from "../../services/clientpagehome";
import { pixAPI } from "../../services/pix";
import { subscribersApi } from "../../services/subscribers";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
	setLoginSuccess,
	setLoginFailure,
	setUserData,
	setUserDetails,
} from "../../redux/actions/authActions";
import { authAPI } from "../../services/auth";
import AlbumThumbnail from "../common/AlbumThumbnail";
import UserProfileCarouselGroup from "../common/UserProfileCarouselGroup";
import {
	trackGAEvent,
	getDeviceType,
	getUserLocation,
} from "../../utils/analytics";
import LinkCard from "../common/LinkCard";
import ImageCard from "../common/ImageCard";
import { SocialIcons, ColoredSocialIcons } from "../common/SocialIcons";
import { Tabs, Tab, Button } from "@heroui/react";
import TabsSection from "../common/TabsSection";
import SAWallCard from "../common/SAWallCard";
import { logoutUser } from '../../redux/actions/authActions';
import { get } from "lodash";
import AnimatedActionButton from './AnimatedActionButton';
import { useGoogleOneTapLogin } from "@react-oauth/google";
import ProfilePageSkeleton from "./ProfilePageSkeleton";
import UserNotFound from "./UserNotFound";
import ComponentSkeleton from "./ComponentSkeleton";
import PixSkeleton from "./PixSkeleton";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/modal";
import { mainAPI } from "../../services/mainpage";
import useInfiniteScroll from "./useInfiniteScroll";
import SocialEmbed from "../common/SocialEmbed";
// import toast from "react-hot-toast";
import showToast from "../../utils/showToast";
import SEOMetadata from "../common/SEOMetadata";
import { useDesign } from "../../contexts/DesignContext";
import { ensureHttpsUrl } from "../common/urlHelpers";
import { DatePicker } from "@heroui/react";
import { parseDate } from "@internationalized/date";
import InactivePage from "./InactivePage";
import Watermark from "./WaterMark";

class ErrorBoundary extends React.Component {
	state = { hasError: false, error: null };

	static getDerivedStateFromError(error) {
		console.error("ErrorBoundary caught:", error);
		return { hasError: true, error };
	}

	render() {
		if (this.state.hasError) {
			return (
				<div className="text-center text-red-600 p-4">
					<h2>Something went wrong</h2>
					<p>{this.state.error?.message || "Unknown error"}</p>
					<button
						onClick={() => this.setState({ hasError: false, error: null })}
						className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
					>
						Try Again
					</button>
				</div>
			);
		}
		return this.props.children;
	}
}

const countryCodes = [
	{ code: "+91", label: "India" },
	{ code: "+1", label: "USA" },
	{ code: "+44", label: "UK" },
	{ code: "+61", label: "Australia" },
	{ code: "+81", label: "Japan" },
	{ code: "+49", label: "Germany" },
	{ code: "+33", label: "France" },
	{ code: "+86", label: "China" },
	{ code: "+7", label: "Russia" },
	{ code: "+55", label: "Brazil" },
	{ code: "+34", label: "Spain" },
	{ code: "+39", label: "Italy" },
	{ code: "+27", label: "South Africa" },
	// 👉 add rest of the countries here
];

const UserProfilePage = () => {
	const baseUrl = window.location.origin;
	const { username } = useParams();
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const { user, isAuthenticated } = useSelector((state) => state.auth);

	console.log('userinfor', user)
	const { designConfig } = useDesign();
	const [pixContent, setPixContent] = useState([]);
	const [albumContent, setAlbumContent] = useState([]);
	const [currentView, setCurrentView] = useState("profile");
	const [currentAlbum, setCurrentAlbum] = useState({ description: "" });
	const [selectedItem, setSelectedItem] = useState(null);
	const [showShareModal, setShowShareModal] = useState(false);
	const [showCopyTooltip, setShowCopyTooltip] = useState(false);
	const [shareUrl, setShareUrl] = useState(null);
	const [shareError, setShareError] = useState(null);
	const [error, setError] = useState(null);
	const [userLocation, setUserLocation] = useState({});
	const [activeTab, setActiveTab] = useState("Home");
	const [design, setDesign] = useState(null);
	const [webPage, setWebPage] = useState(null);
	const [components, setComponents] = useState([]);
	const [manualEdits, setManualEdits] = useState({});
	const [showInfo, setShowInfo] = useState(null);
	const isInitialMount = useRef(true);
	const [subscriptionMethod, setSubscriptionMethod] = useState(null);
	const [showSubscribeModal, setShowSubscribeModal] = useState(false);
	const [formQuestions, setFormQuestions] = useState([]);
	const [formAnswers, setFormAnswers] = useState({});
	const [formErrors, setFormErrors] = useState({});
	const [isRedirecting, setIsRedirecting] = useState(false);
	const [redirectMessage, setRedirectMessage] = useState("");
	const [loading, setLoading] = useState(false);
	const hasFetchedPix = useRef(false)

	const [showInitialPopup, setShowInitialPopup] = useState(false);
	const [isPopupImageLoaded, setIsPopupImageLoaded] = useState(false);
	const [popupData, setPopupData] = useState(null);
	const [isSubscribed, setIsSubscribed] = useState(false);
	const [pageStatus, setPageStatus] = useState("loading");
	const [pixPage, setPixPage] = useState(1);
	const [pixHasMore, setPixHasMore] = useState(true);
	const [isPixLoadingMore, setIsPixLoadingMore] = useState(false);
	const [homePage, setHomePage] = useState(1);
	const [homeHasMore, setHomeHasMore] = useState(true);
	const [isHomeLoadingMore, setIsHomeLoadingMore] = useState(false);
	const [showLoginPromptModal, setShowLoginPromptModal] = useState(false);
	const observer = useRef(null);
	const [copied, setCopied] = useState(false);
	const lastFetchedHomePageRef = useRef(1);
	const lastFetchedPixPageRef = useRef(1);
	const loadMoreHomeRef = useInfiniteScroll(
		() => fetchHomeComponents(homePage + 1, true),
		homeHasMore,
		isHomeLoadingMore
	);

	const breakpointColumnsObj = {
		default: 1,
		600: 1,
		900: 2,
		1024: 3,
		1300: 4,
		1600: 5,
		1800: 6,
		2560: 7,
		3600: 8
	};
	const loadMorePixRef = useInfiniteScroll(
		() => fetchPixContent(pixPage + 1, true),
		pixHasMore,
		isPixLoadingMore
	);
	const lastFetchedPageRef = useRef(1);
	const homeHasMoreRef = useRef(homeHasMore);

	useEffect(() => {
		homeHasMoreRef.current = homeHasMore;
	}, [homeHasMore]);



	const [shareContent, setShareContent] = useState('');
	const [selectedCode, setSelectedCode] = useState(countryCodes[0]?.code || "");
	const [mobileNumber, setMobileNumber] = useState('');

	useEffect(() => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}, [currentView]);

	useEffect(() => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}, [activeTab]);


	const getFadeColor = () => {
		if (!design) return { backgroundColor: "" };

		const { appearance, page_props } = design;
		const backgroundType = appearance?.background || "solid";
		const backgroundColor = Array.isArray(page_props?.background)
			? page_props.background[0]
			: page_props?.background;
		const gradientType = page_props?.gradient_type || "linear";
		const colorCount = page_props?.color_count || 2;
		const background_media_url = design.background_mediaUrl;

		const colors = Array.isArray(page_props?.background)
			? page_props.background
			: Array(colorCount).fill(backgroundColor);

		switch (backgroundType) {
			case "solid":
				return { backgroundColor };
			// case "gradient":
			//     switch (gradientType) {
			//         case "linear":
			//             return {
			//                 backgroundImage: `linear-gradient(to bottom, ${colors.join(", ")})`,
			//             };
			//         case "radial":
			//             return {
			//                 backgroundImage: `radial-gradient(circle at center, ${colors.join(", ")})`,
			//             };
			//         case "diagonal":
			//             return {
			//                 backgroundImage: `linear-gradient(45deg, ${colors.join(", ")})`,
			//             };
			//         default:
			//             return { backgroundColor };
			//     }
			case "dual_color":
				return { backgroundColor };
			default:
				return { backgroundColor: "" };
		}
	}

	useEffect(() => {
		const getShareContent = async () => {
			try {
				const res = await mainAPI.getShareText(username);
				console.log('ressharetext', res);
				if (res.success && res.data) {
					const fetchedShareText = res.data;
					setShareContent(fetchedShareText.share_text.content || "");
				}
			} catch (error) {
				console.error("Error fetching share text:", error);
			}
		}

		getShareContent();
	}, [username])

	const htmlToWhatsappText = (htmlString) => {
		if (!htmlString) return '';

		const tempDiv = document.createElement('div');
		tempDiv.innerHTML = htmlString;

		// Wrap inline text safely
		const wrapInline = (text, marker) => {
			if (!text) return '';
			const m = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
			const leading = m?.[1] ?? '';
			const inner = m?.[2] ?? '';
			const trailing = m?.[3] ?? '';
			if (inner.trim() === '') return leading + trailing; // don't wrap pure spaces
			return `${leading}${marker}${inner}${marker}${trailing}`;
		};

		// Decode HTML entities like &#128514;
		const decodeHtmlEntities = (str) => {
			if (!/[&][^;]+;/.test(str)) return str;
			const textarea = document.createElement('textarea');
			textarea.innerHTML = str;
			return textarea.value;
		};

		const processText = (node) => {
			if (node.nodeType === Node.TEXT_NODE) {
				return decodeHtmlEntities(node.textContent);
			}

			if (node.nodeType === Node.ELEMENT_NODE) {
				const tag = node.tagName.toLowerCase();
				let result = '';

				for (const child of node.childNodes) {
					result += processText(child);
				}

				switch (tag) {
					case 'p':
						return result.replace(/[ \t]+$/, '') + '\n';
					case 'br':
						return '\n';
					case 'strong':
					case 'b':
						return wrapInline(result, '*');
					case 'em':
					case 'i':
						return wrapInline(result, '_');
					case 'a': {
						const href = node.getAttribute('href') || '';
						const text = result.trim();
						if (!href) return result;
						if (text === href) return href;
						const lead = result.match(/^\s*/)?.[0] ?? '';
						const trail = result.match(/\s*$/)?.[0] ?? '';
						return `${lead}${href}${trail}`;
					}
					case 'li': {
						const parent = node.parentElement?.tagName.toLowerCase();
						if (parent === 'ol') {
							const siblings = Array.from(node.parentElement.children)
								.filter(el => el.tagName.toLowerCase() === 'li');
							const index = siblings.indexOf(node) + 1;
							return `${index}. ${result}`;
						}
						return `• ${result}`;
					}
					case 'ul':
					case 'ol':
						return '\n' + result;
					case 'img': {
						// Handle emoji <img alt="🤣"> or <img data-emoji="😁">
						const alt = node.getAttribute('alt');
						const dataEmoji = node.getAttribute('data-emoji');
						if (alt) return decodeHtmlEntities(alt);
						if (dataEmoji) return decodeHtmlEntities(dataEmoji);
						return '';
					}
					default:
						return result;
				}
			}
			return '';
		};

		let result = processText(tempDiv);

		// Collapse 3+ newlines
		result = result.replace(/\n{3,}/g, '\n\n');

		// Remove accidental empty italic/bold markers like _   _ or *   *
		result = result.replace(/(\*|_)\s+(\*|_)/g, ' ');

		return result.trim();
	};

	const handleWhatsAppShare = () => {
		const phoneNumber = selectedCode.replace("+", "") + mobileNumber;
		let message = htmlToWhatsappText(shareContent);

		message = message
			.replace(/{{mobile}}/g, "")
			.replace(/{{email}}/g, user?.email)
			.replace(/{{sa_link}}/g, encodeURI(`${baseUrl}/${username}`))
			.replace(/{{tagline}}/g, webPage?.description)
			.replace(/{{title}}/g, webPage?.title)

		const url = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
		window.open(url, "_blank");
	};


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

	const handleDirectGoogleSubscribe = async () => {
		if (!isAuthenticated || !user?.user_id) {
			setError("You must be logged in to subscribe.");
			return;
		}
		setLoading(true);
		try {
			const subscriptionResponse = await subscribersApi.subscribeWithEasy(
				username
			);
			if (subscriptionResponse.success) {
				showToast({
					title: "Success",
					description: `Subscribed to ${username}`,
					color: "success",
				});
				setIsSubscribed(true);
			} else {
				showToast({
					title: "Error",
					description: subscriptionResponse.message || "Subscription failed",
					color: "danger",
				});
			}
		} catch (err) {
			console.error("Direct subscription error:", err);
			setError("An error occurred during subscription.");
			alert("An error occurred during subscription.");
		} finally {
			setLoading(false);
		}
	};


	const trackEventWithUser = useCallback((eventData) => {
		const augmentedParams = {
			...eventData.params,
			user_id: user?.user_id || null,
		};
		trackGAEvent({ ...eventData, params: augmentedParams });
	}, [user]);

	const handleSubscribeClick = () => {
		if (
			subscriptionMethod === "easy" &&
			isAuthenticated &&
			(user?.auth_provider === "Google" || user?.auth_provider === "google")
		) {
			handleDirectGoogleSubscribe();
		} else {
			setShowSubscribeModal(true);
		}
	};

	const renderLoginPromptModal = () => {
		if (!showLoginPromptModal) return null;

		const GoogleIcon = () => (
			<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M19.8252 10.2141C19.8252 9.54545 19.7684 8.88909 19.6548 8.25H10.1139V11.9182H15.5502C15.3411 13.2205 14.6548 14.3318 13.5957 15.0614V17.5841H16.4275C18.532 15.5455 19.8252 13.0818 19.8252 10.2141Z" fill="#4285F4" />
				<path d="M10.1139 19.9995C12.8275 19.9995 15.1184 19.1114 16.4275 17.5841L13.5957 15.0614C12.7275 15.6523 11.5548 16.0159 10.1139 16.0159C7.45252 16.0159 5.19569 14.2409 4.35478 11.9727H1.41846V14.5682C2.71387 17.1523 6.12751 19.9995 10.1139 19.9995Z" fill="#34A853" />
				<path d="M4.35479 11.9727C4.15478 11.3818 4.04114 10.75 4.04114 10.0005C4.04114 9.25091 4.15478 8.61818 4.34114 8.02727V5.43182H1.41846C0.522961 7.15 0 8.525 0 10.0005C0 11.4759 0.522961 12.8509 1.41846 14.5682L4.35479 11.9727Z" fill="#FBBC05" />
				<path d="M10.1139 3.98409C11.5048 3.98409 12.9093 4.49318 13.9548 5.49318L16.4957 3.03182C15.1139 1.70682 12.8275 0 10.1139 0C6.12751 0 2.71387 2.84773 1.41846 5.43182L4.34114 8.02727C5.19569 5.75909 7.45252 3.98409 10.1139 3.98409Z" fill="#EA4335" />
			</svg>
		);

		return (
			<div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-lg" onClick={() => setShowLoginPromptModal(false)}>
				<div className="relative bg-white/95 w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-6 pt-4 text-center" onClick={(e) => e.stopPropagation()}>
					<div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full sm:hidden" />
					<button onClick={() => setShowLoginPromptModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 hidden sm:block">
						<X size={20} />
					</button>

					<div className="mt-4 sm:mt-0">
						<img src={"/assets/Logos/symbol.svg"} alt="Logo" className="w-10 h-10 mx-auto mb-4" />
						<h3 className="text-xl font-bold text-black text-center break-words">Join {username} at SocialAddress</h3>
						<p className="text-sm text-gray-500 mb-6">Sign in to unlock content and subscribe to creators.</p>

						{loading ? (
							<div className="flex items-center justify-center h-12">
								<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
							</div>
						) : error ? (
							<div className="p-3 bg-red-100 border border-red-300 rounded-lg text-red-800 text-sm">
								{error}
							</div>
						) : (
							<button onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors">
								<GoogleIcon />
								<span className="font-semibold text-gray-800">Sign in with Google</span>
							</button>
						)}
					</div>
				</div>
			</div>
		);
	};


	useEffect(() => {
		(async () => {
			const loc = await getUserLocation();
			setUserLocation(loc || {});
			trackEventWithUser({
				event: "page_view",
				params: {
					device_type: getDeviceType(),
					username: GaUsername || displayUsername,
					...loc,
					source: getSource(),
				},
			});
		})();
	}, [username, trackEventWithUser]);

	function getSource() {
		const params = new URLSearchParams(window.location.search);
		if (params.get("utm_source")) return params.get("utm_source");
		if (document.referrer.includes("facebook.com")) return "facebook";
		if (document.referrer.includes("instagram.com")) return "instagram";
		return "direct";
	}

	const displayUsername = username || "username";
	const GaUsername = (username || "username").toLowerCase();

	const fetchHomeComponents = useCallback(
		async (pageNum = 1, append = false) => {
			if (append) {
				setIsHomeLoadingMore(true);
			}

			try {
				const response = await clientpageHomeAPI.getComponents(username, pageNum, 10);
				if (response?.data) {
					console.log("home components response", response);
					const newComponents = response.data.components || [];
					setComponents(prev => append ? [...prev, ...newComponents] : newComponents);
					setHomeHasMore(response.data.hasMore || false);
					setHomePage(pageNum);
					if (newComponents.length > 0) {
						newComponents.forEach(component => {
							if (!component) return;
							trackEventWithUser({
								event: "component_view",
								params: {
									component_details: component,
									device_type: getDeviceType(),
									username: GaUsername || displayUsername,
									...userLocation,
									source: getSource(),
								},
							});
						});
					}
				}
			} catch (err) {
				console.error("Error fetching home components:", err);
				setError("Failed to load more content");
				if (!append) setComponents([]);
				setHomeHasMore(false);
			} finally {
				if (append) {
					setIsHomeLoadingMore(false);
				}
				setLoading(false);
			}
		},
		[username]
	);


	const fetchPixContent = useCallback(
		async (pageNum = 1, append = false) => {
			if (append) {
				setIsPixLoadingMore(true);
			} else {
				setLoading(true);
			}

			try {
				const response = await clientpageAPI.getMainPixContent(
					username,
					pageNum,
					15
				);

				if (response?.status === 404 || response?.message?.includes("User not found")) {
					setError(`User not found with username: ${username}`);
					setPixContent([]);
					setPixHasMore(false);
				} else {
					const newContent = response?.data?.cards || [];
					setPixContent((prev) =>
						append ? [...prev, ...newContent] : newContent
					);
					setPixHasMore(response?.data?.hasMore || false); // Use hasMore from the response
					setPixPage(pageNum);
					if (newContent.length > 0) {
						newContent.forEach(item => {
							if (!item) return;
							trackEventWithUser({
								event: "pix_view",
								params: {
									pix_details: item,
									device_type: getDeviceType(),
									username: GaUsername || displayUsername,
									...userLocation,
									source: getSource(),
								},
							});
						});
					}
				}
			} catch (err) {
				console.error("Error fetching pix content:", err);
				setError("Failed to load pix content");
				if (!append) setPixContent([]);
				setPixHasMore(false);
			} finally {
				if (append) {
					setIsPixLoadingMore(false);
				} else {
					setLoading(false);
				}
			}
		},
		[username]
	);

	useEffect(() => {
		if (activeTab === "Pix" && !hasFetchedPix.current) {
			setPixContent([]);
			setPixPage(1);
			setPixHasMore(true);
			fetchPixContent(1, false);
			hasFetchedPix.current = true;
		}
	}, [activeTab, fetchPixContent]);


	useEffect(() => {



		const hasEnoughContent = activeTab === 'Home' ? components.length > 0 : pixContent.length > 0;
		if (activeTab === 'Home' && homeHasMore && !isHomeLoadingMore && hasEnoughContent) {
			const contentHeight = document.querySelector('.content-container')?.scrollHeight;
			const viewportHeight = window.innerHeight;
			if (contentHeight && contentHeight < viewportHeight) {
				fetchHomeComponents(homePage + 1, true);
			}
		}
		if (activeTab === 'Pix' && pixHasMore && !isPixLoadingMore && hasEnoughContent) {
			const contentHeight = document.querySelector('.content-container')?.scrollHeight;
			const viewportHeight = window.innerHeight;
			if (contentHeight && contentHeight < viewportHeight) {
				fetchPixContent(pixPage + 1, true);
			}
		}


	}, [activeTab, homeHasMore, isHomeLoadingMore, homePage, pixHasMore, isPixLoadingMore, pixPage, fetchHomeComponents, fetchPixContent, components.length, pixContent.length]);

	useEffect(() => {
		const initializePage = async () => {
			if (!username) {
				setPageStatus("not_found");
				return;
			}

			setPageStatus("loading");

			try {
				const usernameCheck = await authAPI.checkUsername(username);
				console.log("usernameCheck response:", usernameCheck);

				if (usernameCheck.success && usernameCheck.available === false) {
					if (usernameCheck.message === "Username is expired") {
						setPageStatus("inactive");
						return;
					}

					const [webPageRes, designRes, methodRes] = await Promise.all([
						clientpageHomeAPI.getClientWebPage(username),
						clientpageHomeAPI.getClientDesign(username),
						subscribersApi.checkSubscriptionMethod(username),
					]);

					if (webPageRes.success && webPageRes.data) {
						const pageData = webPageRes.data;
						console.log("webPageRes data", pageData);
						setWebPage(pageData);
						setIsSubscribed(pageData.isSubscribed || false);

						if (pageData.popupStatus && pageData.popupImageUrl) {
							setShowInitialPopup(true);
							setPopupData({
								imageUrl: pageData.popupImageUrl,
								popup_props: pageData.popupProps,
							});
							setIsPopupImageLoaded(false);
						}
					} else {
						throw new Error("Failed to load page data.");
					}

					setDesign(designRes.data);
					if (methodRes.success) {
						setSubscriptionMethod(methodRes.subscription_method);
					}
					await fetchHomeComponents(1, false);

					setPageStatus("found");

				} else {
					setPageStatus("not_found");
				}
			} catch (err) {
				console.error("Error initializing page:", err);
				setError("Failed to load page. Please try again later.");
				setPageStatus("not_found");
			}
		};

		initializePage();
	}, [username, fetchHomeComponents]);

	const renderInitialPopup = () => {
		if (!showInitialPopup || !popupData) return null;

		return (
			<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
				<div className="relative">
					<button
						onClick={() => setShowInitialPopup(false)}
						className="absolute -top-3 -right-3 z-20 bg-white rounded-full p-1.5 shadow-lg hover:bg-gray-200 transition"
					>
						<X className="w-6 h-6 text-black" />
					</button>

					<div className="flex flex-col items-start max-w-[90vw] max-h-[85vh]">

						{!isPopupImageLoaded && (
							<div className="w-full h-full min-w-[300px] min-h-[400px] md:min-w-[40vw] md:min-h-[70vh] max-w-[90vw] max-h-[85vh] bg-gray-700/50 rounded-lg shadow-2xl animate-pulse"></div>
						)}

						<img
							src={popupData.imageUrl}
							alt={popupData.popup_props?.title || "Popup"}
							className={`block w-auto h-auto max-w-[90vw] max-h-[85vh] rounded-lg shadow-2xl ${isPopupImageLoaded ? 'visible' : 'hidden'
								}`}
							onLoad={() => setIsPopupImageLoaded(true)}
							onError={(e) => {
								console.error("Popup image failed to load:", e);
								setIsPopupImageLoaded(true);
								setShowInitialPopup(false);
							}}
						/>
					</div>
				</div>
			</div>
		);
	};

	useEffect(() => {
		if (subscriptionMethod === "form") {
			const fetchFormQuestions = async () => {
				setLoading(true);
				try {
					const response = await subscribersApi.getClientFormQuestions(
						username
					);
					console.log("response for getclientquestions for form", response);
					if (response.success) setFormQuestions(response.questions || []);
				} catch (err) {
					console.error("Error fetching form questions:", err);
					setError("Failed to load form questions");
				} finally {
					setLoading(false);
				}
			};
			fetchFormQuestions();
		}
	}, [subscriptionMethod, username]);

	const handleInputChange = (subQuestionId, value) => {
		setFormAnswers((prev) => ({ ...prev, [subQuestionId]: value }));
	};

	const handleFormSubscribe = async () => {
		setFormErrors({});
		const errors = {};
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		const phoneRegex = /^\d{7,15}$/; // Simple numeric check for 7-15 digits


		// --- Validation Step ---
		formQuestions.forEach((q) => {
			const answer = formAnswers[q.sub_question_id]?.trim() || "";

			if (q.is_required && !answer) {
				if (q.field_type !== "email" || !isAuthenticated) {
					errors[q.sub_question_id] = "This field is required.";
				}
			} else if (answer) {
				if (q.field_type === "email" && !emailRegex.test(answer)) {
					errors[q.sub_question_id] = "Please enter a valid email address.";
				}
				if (q.field_type === "phone" && !phoneRegex.test(answer)) {
					errors[q.sub_question_id] = "Please enter a valid phone number.";
				}
			}
		});

		if (Object.keys(errors).length > 0) {
			setFormErrors(errors);
			return; // Stop submission if there are errors
		}

		// --- Submission Logic (if validation passes) ---
		setLoading(true);
		try {
			const siteKey = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
			await new Promise((resolve) => window.grecaptcha.ready(resolve));
			const token = await window.grecaptcha.execute(siteKey, { action: "subscribe_with_form_on_client_page" });
			const captchaResult = await authAPI.verifyCaptcha(token);

			if (!captchaResult.success) {
				showToast({
					title: 'Captcha Failed',
					description: captchaResult.message || "Captcha verification failed. Please try again.",
					color: 'danger',
				});
				setLoading(false);
				return;
			}

			const answers = formQuestions
				.filter((q) => formAnswers[q.sub_question_id])
				.map((q) => ({
					question_id: q.sub_question_id,
					answer_text: formAnswers[q.sub_question_id],
				}));

			const response = await subscribersApi.subscribeWithForm(username, answers);
			if (response.success) {
				showToast({ title: "Success", description: "Subscribed successfully!", color: "success" });
				setIsSubscribed(true);
				setShowSubscribeModal(false);
				setFormAnswers({});
			} else {
				setError(response.message || "Failed to subscribe with form");
			}
		} catch (err) {
			console.error("Subscription error:", err);
			setError("An unexpected error occurred during subscription.");
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleSignIn = async () => {
		try {
			setLoading(true);
			console.log("Initiating Google sign-in for username:", username);
			// sessionStorage.setItem('postAuthRedirect', `/profile/${username}`);
			authAPI.initiateSubsAuth(username);
		} catch (err) {
			dispatch(
				setLoginFailure(err.message || "Google sign-in error occurred.")
			);
			setLoading(false);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const handleGoogleCallback = async () => {
			if (window.location.pathname !== "/auth/google/callback") return;
			setLoading(true);
			try {
				const result = await authAPI.handleGoogleCallback();
				if (result.success && result.user) {
					dispatch(setLoginSuccess({ user: result.user }));
					const userResponse = await authAPI.getUserInfo();
					if (userResponse.success && userResponse.user) {
						dispatch(
							setUserData({
								user_id: userResponse.user.user_id || "",
								email: userResponse?.user?.email || "",
								role: userResponse.user.role || "",
								full_name: userResponse.user.full_name || "",
								profile_url:
									userResponse.user.profile_url || "/assets/default-image.jpg",
								client_id: userResponse.user.client_id || null,
								username: userResponse.user.username || "",
								client_type: userResponse.user.client_type || "",
							})
						);
						dispatch(
							setUserDetails({
								fullName: userResponse.user.full_name || "",
								email: userResponse?.user?.email || "",
							})
						);
						const subscriptionResponse =
							await clientpageAPI.subscribeWithGoogle(
								username,
								userResponse.user.user_id
							);
						if (subscriptionResponse.success) {
							alert("Subscribed successfully with Google!");
							setIsSubscribed(true);
							setShowSubscribeModal(false);
						} else {
							dispatch(
								setLoginFailure(
									subscriptionResponse.message || "Subscription failed"
								)
							);
						}
					} else {
						dispatch(
							setLoginFailure(
								userResponse.message || "Failed to fetch user info"
							)
						);
						navigate("/signin", { replace: true });
					}
				} else {
					dispatch(
						setLoginFailure(result.message || "Google authentication failed")
					);
					navigate("/signin", { replace: true });
				}
			} catch (err) {
				dispatch(setLoginFailure(err.message || "Google authentication error"));
				navigate("/signin", { replace: true });
			} finally {
				setLoading(false);
			}
		};
		handleGoogleCallback();
	}, [navigate, dispatch, username]);

	// const handleRedirect = (destination, state = {}) => {
	// 	const message =
	// 		destination === "/Home"
	// 			? "Redirecting to Dashboard..."
	// 			: destination === "/signup/SignupRoleForm"
	// 				? "Redirecting to Role Selection..."
	// 				: "Redirecting...";
	// 	setRedirectMessage(message);
	// 	setIsRedirecting(true);
	// 	setTimeout(() => {
	// 		setIsRedirecting(false);
	// 		navigate(destination, { state });
	// 	}, 1500);
	// };

	const isPexelsVideo = (url) =>
		url && typeof url === "string" && url.includes("pexels.com/video");
	const getYouTubeVideoId = (url) => {
		if (!url || typeof url !== "string") return null;
		const patterns = [
			/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/,
			/(?:youtube\.com\/shorts\/)([^"&?\/\s]{11})/,
			/(?:youtube\.com\/live\/)([^"&?\/\s]{11})/,
		];
		for (const pattern of patterns) {
			const match = url.match(pattern);
			if (match) return match[1];
		}
		return null;
	};
	const getVimeoVideoId = (url) =>
		(url && typeof url === "string"
			? url.match(/vimeo.com\/(?:video\/)?(\d+)/)?.[1]
			: "") || "";

	const getBackgroundStyle = () => {
		const backgroundType = design?.appearance?.background || "solid";
		const backgroundColor = Array.isArray(design?.page_props?.background)
			? design.page_props.background[0] || "#F4F4F5"
			: design?.page_props?.background[0] || "#F4F4F5";
		const secondaryColor = Array.isArray(design?.page_props?.background)
			? design.page_props.background[1] || backgroundColor
			: backgroundColor;
		const gradientType = design?.page_props?.gradient_type || "linear";
		const backgroundMediaUrl =
			design?.appearance?.media_source === "pexels" &&
				backgroundType === "image"
				? design.appearance.background_image_url
				: design?.background_mediaUrl || design?.bannerMediaUrl;
		const desktopBackground = design?.desktop_background?.background || [
			"#F4F4F5",
		];
		const desktopGradientType =
			design?.desktop_background?.gradient_type || "linear";
		const desktopBackgroundType =
			design?.desktop_background?.type || "gradient";
		const colorCount =
			design?.desktop_background?.color_count || desktopBackground.length;

		const baseStyle = {
			backgroundSize: "cover",
			backgroundPosition: "center",
			backgroundRepeat: "no-repeat",
			backgroundAttachment: "fixed",
		};

		switch (backgroundType) {
			case "solid":
				return { ...baseStyle, backgroundColor };
			case "gradient":
				switch (gradientType) {
					case "linear":
						return {
							...baseStyle,
							backgroundImage: `linear-gradient(to bottom, ${backgroundColor}, ${secondaryColor})`,
						};
					case "radial":
						return {
							...baseStyle,
							backgroundImage: `radial-gradient(circle at center, ${backgroundColor}, ${secondaryColor})`,
						};
					case "diagonal":
						return {
							...baseStyle,
							backgroundImage: `linear-gradient(45deg, ${backgroundColor}, ${secondaryColor})`,
						};
					default:
						return { ...baseStyle, backgroundColor };
				}
			case "image":
				return {
					...baseStyle,
					backgroundImage: backgroundMediaUrl
						? `url(${backgroundMediaUrl})`
						: "none",
					backgroundColor: "transparent",
				};
			case "video":
				return { ...baseStyle, backgroundColor };
			case "dual_color": {
				if (desktopBackgroundType === "solid") {
					return {
						...baseStyle,
						backgroundColor: desktopBackground[0] || "#F4F4F5",
					};
				}
				// Ensure desktopBackground is always an array before using slice/join
				const desktopColors = Array.isArray(desktopBackground)
					? desktopBackground
					: typeof desktopBackground === "string"
						? [desktopBackground]
						: ["#F4F4F5"];
				const limitedColors = desktopColors.slice(0, colorCount).join(", ");
				return {
					...baseStyle,
					backgroundImage:
						desktopGradientType === "linear"
							? `linear-gradient(to bottom, ${limitedColors})`
							: desktopGradientType === "radial"
								? `radial-gradient(circle at center, ${limitedColors})`
								: desktopGradientType === "diagonal"
									? `linear-gradient(45deg, ${limitedColors})`
									: `linear-gradient(to bottom, ${limitedColors})`,
				};
			}
			default:
				return { ...baseStyle, backgroundColor: "#F4F4F5" };
		}
	};

	const getBackgroundFilterStyle = () => {
		const filter = design?.page_props?.filter || "none";
		switch (filter) {
			case "light":
				return "brightness(1.25)";
			case "dark":
				return "brightness(0.75)";
			case "none":
			default:
				return "none";
		}
	};

	const getContentAreaStyle = (isPixView) => {
		const backgroundType = design?.appearance?.background || "solid";
		const linkBlockBackground = design?.page_props?.background || "#F4F4F5";

		return isPixView
			? { width: "100%", minHeight: "100vh", backgroundColor: "transparent" }
			: {
				// Intentionally do not set maxWidth here — allow Tailwind classes (e.g. max-w-[464px])
				// to control the container width. Inline maxWidth overrides Tailwind.
				margin: "0 auto",
				minHeight: "100vh",
				backgroundColor:
					backgroundType === "dual_color"
						? linkBlockBackground
						: "transparent",
			};
	};

	const getCardStyle = () => {
		const { link_block, card_block, card_design } = designConfig;
		const radius = card_design?.radius

		return {
			borderRadius: radius,
			backgroundColor:
				link_block?.background || card_block?.background || "#FF6B6B",
			color: link_block?.text || card_block?.text || "#383333",
			border:
				card_design?.style === "stroked" ? "2px solid #E4E4E7" : "none",
			boxShadow:
				card_design?.style === "soft-shadow"
					? "0 4px 6px rgba(0,0,0,0.1)"
					: card_design?.style === "hard-shadow"
						? "0 6px 12px rgba(0,0,0,0.2)"
						: "none",
		};
	};

	const getButtonStyle = () => ({
		backgroundColor: "white",
		color: "#374151",
		borderRadius: "30px",
		boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
		padding: "8px 16px",
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		border: "none",
		cursor: "pointer",
		fontSize: "14px",
		fontWeight: "500",
		transition: "all 0.2s ease",
	});

	const getTextStyle = (type) => ({
		fontFamily: design?.text_props?.[type] || "sans-serif"
	});

	const getBackgroundFilter = () => {
		const { page_props } = design;
		const filter = page_props?.filter || 'none';
		switch (filter) {
			case 'light':
				return 'brightness(1.30)';
			case 'dark':
				return 'brightness(0.70)';
			case 'none':
			default:
				return 'none';
		}
	};
	const renderBackground = () => {
		if (!design) return null;

		const { appearance, page_props } = design;
		const backgroundType = appearance?.background || "solid";
		const videoUrl = appearance?.background_video_url;
		const backgroundMediaUrl =
			(["pexels", "url"].includes(appearance?.media_source) && backgroundType === "image")
				? appearance?.background_image_url
				: design.background_mediaUrl || design.bannerMediaUrl;

		const filterStyle = getBackgroundFilter();
		const backgroundColor = Array.isArray(page_props?.background)
			? page_props.background[0]
			: page_props?.background || "#F4F4F5";
		const gradientType = page_props?.gradient_type || "linear";
		const colorCount = page_props?.color_count || 2;
		const colors = Array.isArray(page_props?.background)
			? page_props.background
			: Array(colorCount).fill(backgroundColor);

		// Style for the fixed background container to enable hardware acceleration
		const fixedBackgroundStyle = {
			willChange: 'transform',
		};

		if (backgroundType === "solid") {
			const solidColor = colors?.[0] || "#000000";
			return (
				<div
					className="fixed top-0 left-0 w-full h-full z-0"
					style={{ ...fixedBackgroundStyle, backgroundColor: solidColor }}
				></div>
			);
		}

		if (backgroundType === "gradient") {
			const activeColors =
				Array.isArray(colors) && colorCount
					? colors.slice(0, colorCount)
					: colors || [];

			let gradientStyle;
			switch (gradientType) {
				case "linear":
					gradientStyle = `linear-gradient(to bottom, ${activeColors.join(", ")})`;
					break;
				case "radial":
					gradientStyle = `radial-gradient(circle at center, ${activeColors.join(", ")})`;
					break;
				case "diagonal":
					gradientStyle = `linear-gradient(45deg, ${activeColors.join(", ")})`;
					break;
				default:
					gradientStyle = `linear-gradient(to bottom, ${activeColors.join(", ")})`;
			}

			return (
				<div
					className="fixed top-0 left-0 w-full h-full z-0"
					style={{ ...fixedBackgroundStyle, backgroundImage: gradientStyle }}
				></div>
			);
		}


		if (backgroundType === "image" && backgroundMediaUrl) {
			return (
				<div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden" style={fixedBackgroundStyle}>
					<img
						src={backgroundMediaUrl}
						alt="Background"
						className="w-full h-full object-cover"
						style={{ filter: filterStyle }}
						onError={(e) => {
							console.error("Background image load error:", backgroundMediaUrl);
							e.target.style.display = "none";
						}}
					/>
				</div>
			);
		}

		if (backgroundType === "video" && videoUrl) {
			const videoId = getYouTubeVideoId(videoUrl);
			const vimeoId = getVimeoVideoId(videoUrl);

			if (videoId) {
				return (
					<div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden" style={fixedBackgroundStyle}>
						<iframe
							src={`https://www.youtube.com/embed/${videoId}?rel=0&controls=0&showinfo=0&mute=1&autoplay=1&loop=1&playlist=${videoId}`}
							title="YouTube Background Video"
							frameBorder="0"
							allow="autoplay; encrypted-media"
							className="w-full h-full object-cover"
							style={{ filter: filterStyle }}
							onError={(e) => {
								console.error("YouTube video background load error:", videoUrl);
								e.target.style.display = "none";
							}}
						/>
					</div>
				);
			}

			if (vimeoId) {
				return (
					<div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden" style={fixedBackgroundStyle}>
						<iframe
							src={`https://player.vimeo.com/video/${vimeoId}?background=1&autoplay=1&loop=1&muted=1`}
							title="Vimeo Background Video"
							frameBorder="0"
							allow="autoplay; encrypted-media"
							className="w-full h-full object-cover"
							style={{ filter: filterStyle }}
							onError={(e) => {
								console.error("Vimeo video background load error:", videoUrl);
								e.target.style.display = "none";
							}}
						/>
					</div>
				);
			}

			if (isPexelsVideo(videoUrl)) {
				return (
					<video
						src={videoUrl}
						autoPlay
						muted
						loop
						playsInline
						className="fixed top-0 left-0 w-full h-full object-cover z-0"
						style={{ ...fixedBackgroundStyle, filter: filterStyle }}
						onError={(e) => {
							console.error("Video tag background load error:", videoUrl);
							e.target.style.display = "none";
						}}
					/>
				);
			}
		}

		return null;
	};

	const renderSocialIcon = (icon, idx) => {
		const iconStyle =
			design?.header_design?.["social-icon-style"] || "softShadow";
		const iconColor = design?.page_props?.["header-text-icons"] || "#374151";
		const isLightColor =
			/^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(iconColor) &&
			parseInt(iconColor.slice(1), 16) > 0xffffff / 2;
		const circleColor = isLightColor ? "#000000" : "#FFFFFF";
		const baseClasses = "transition-all duration-200";
		const safeUrl = ensureHttpsUrl(icon.url);
		const handleSocialIconClick = () => {
			trackEventWithUser({
				event: "social_icon_click",
				params: {
					platform: icon.platform || icon.type || "unknown",
					link: safeUrl || "",
					username: GaUsername,
					device_type: getDeviceType(),
					...userLocation,
					source: getSource(),
				},
			});
		};

		switch (iconStyle) {
			case "stroked":
				return (
					<a
						key={idx}
						href={safeUrl || "#"}
						target="_blank"
						rel="noopener noreferrer"
						onClick={handleSocialIconClick}
					>
						<div
							className={`w-9 h-9 p-2 border-1 rounded-full flex items-center justify-center ${baseClasses} hover:scale-110`}
							style={{ borderColor: iconColor, backgroundColor: circleColor }}
						>
							<SocialIcons
								type={icon.platform || icon.type || "default"}
								color={iconColor}
								size={24}
							/>
						</div>
					</a>
				);
			case "softShadow":
				return (
					<a
						key={idx}
						href={safeUrl || "#"}
						target="_blank"
						rel="noopener noreferrer"
						onClick={handleSocialIconClick}
					>
						<div
							className={`w-9 h-9 p-[6px] flex items-center justify-center rounded-lg ${baseClasses} hover:scale-110 hover:shadow-xl`}
						>
							<SocialIcons
								type={icon.platform || icon.type || "default"}
								color={iconColor}
								size={24}
							/>
						</div>
					</a>
				);
			default:
				return (
					<a
						key={idx}
						href={safeUrl || "#"}
						target="_blank"
						rel="noopener noreferrer"
						onClick={handleSocialIconClick}
					>
						<SocialIcons
							type={icon.platform || icon.type || "default"}
							color={iconColor}
							size={24}
						/>
					</a>
				);
		}
	};

	const isYouTubeLink = (url) =>
		url &&
		typeof url === "string" &&
		(url.includes("youtube.com") || url.includes("youtu.be"));
	const isVimeoLink = (url) =>
		url && typeof url === "string" && url.includes("vimeo.com");
	const getYouTubeEmbedUrl = (url) =>
		getYouTubeVideoId(url)
			? `https://www.youtube.com/embed/${getYouTubeVideoId(
				url
			)}?rel=0&controls=1&modestbranding=1&enablejsapi=1`
			: "";
	const getVimeoEmbedUrl = (url) =>
		getVimeoVideoId(url)
			? `https://player.vimeo.com/video/${getVimeoVideoId(url)}`
			: "";

	const getDownloadUrl = async (contentId) => {
		try {
			if (!contentId || isNaN(contentId))
				return { url: null, error: "Invalid content ID" };
			const response = await clientpageAPI.getDownloadUrl(contentId);
			const url = response?.url || response?.data?.url;
			return url
				? { url, error: null }
				: {
					url: null,
					error: response?.error || "Failed to generate download link",
				};
		} catch (error) {
			return { url: null, error: error.message || "Internal server error" };
		}
	};

	const handleCopyUrl = () => {
		const urlToCopy = `${baseUrl}/${displayUsername}`;
		navigator.clipboard.writeText(urlToCopy);
		setShowCopyTooltip(true);
		setTimeout(() => setShowCopyTooltip(false), 2000);
	};
	const handleAndShare = async (platform, item) => {
		await handleShare(item);
		await handleSocialShare(platform, item);
	};

	const handleShare = async (item = null) => {
		setShowShareModal(true);
		setShareError(null);
		setShareUrl(null);

		if (item) {
			// setSelectedItem(item);
			const contentId =
				item.contentId || item.id || item.comp?.contentId || item.comp?.id;
			if (!contentId) {
				setShareError("Cannot share: Invalid content ID");
				return;
			}
			try {
				const response = await clientpageAPI.generateShareLink(
					contentId,
					displayUsername
				);
				if (response.success) {
					console.log("Share link response:", response);
					setShareUrl(response.shareUrl);
				} else {
					setShareError(
						response.unauthorized
							? "Please log in to share this content"
							: response.message || "Failed to generate share link"
					);
				}
			} catch (error) {
				setShareError("Failed to generate share link");
			}
		} else {
			setShareUrl(`${baseUrl}/${displayUsername}`);
		}
	};


	const handleSocialShare = async (platform, item = null) => {
		const fallbackUrl = item
			? `${baseUrl}/${displayUsername}/${item.type}/${item.id}`
			: `${baseUrl}/${displayUsername}`;
		const finalShareUrl = shareUrl || fallbackUrl;
		const description =
			item?.description ||
			item?.comp?.props?.caption ||
			webPage?.description ||
			"Check out this page!";
		const shareText = `Check out this content from ${webPage?.title || displayUsername
			}!`;

		const trackEvent = () => {
			const baseParams = {
				platform,
				device_type: getDeviceType(),
				username: displayUsername,
				...userLocation,
				source: getSource(),
			};

			if (item) {
				const contentType = item.type || item.comp?.component_type || "profile";
				const source_url =
					item?.url &&
						typeof item.url === "string" &&
						item.url.includes("cloudfront")
						? null
						: item?.url ||
						item?.comp?.props?.videoLink ||
						item?.comp?.props?.image ||
						item?.comp?.mediaUrl;
				trackEventWithUser({
					event: "pix_share",
					params: {
						...baseParams,
						pix_id:
							item.id ||
							item.contentId ||
							item.comp?.id ||
							item.comp?.contentId ||
							"unknown",
						pix_type: contentType,
						pix_source_url: source_url,
					},
				});
			} else {
				trackEventWithUser({
					event: "profile_share",
					params: baseParams,
				});
			}
		};

		if (platform === "local_share") {
			trackEvent();
			if (navigator.share) {
				try {
					await navigator.share({
						title: item?.title || webPage?.title || "Socialaddress",
						text: shareText,
						url: finalShareUrl,
					});
				} catch (error) {
					console.log("User cancelled share or error:", error);
				}
			} else {
				// Fallback for browsers that don't support the Web Share API
				navigator.clipboard.writeText(finalShareUrl);
				setShowCopyTooltip(true);
				setTimeout(() => setShowCopyTooltip(false), 2000);
			}
			setShowShareModal(false);
			return;
		}

		if (platform === "copy") {
			trackEvent();
			navigator.clipboard.writeText(finalShareUrl);
			setShowCopyTooltip(true);
			setTimeout(() => setShowCopyTooltip(false), 2000);
			return;
		}

		if (platform === "instagram") {
			trackEvent();
			alert(
				"To share on Instagram, please copy the link and paste it in your post or story."
			);
			navigator.clipboard.writeText(finalShareUrl);
			setShowCopyTooltip(true);
			setTimeout(() => setShowCopyTooltip(false), 2000);
			return;
		}

		const urls = {
			facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
				finalShareUrl
			)}`,
			linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
				finalShareUrl
			)}&summary=${encodeURIComponent(description)}`,
			whatsapp: `https://wa.me/?text=${encodeURIComponent(
				shareText + " " + finalShareUrl
			)}`,
			mail: `mailto:?subject=${encodeURIComponent(
				webPage?.title || "Check this out!"
			)}&body=${encodeURIComponent(shareText + " " + finalShareUrl)}`,
			messenger: `https://www.facebook.com/dialog/send?link=${encodeURIComponent(
				finalShareUrl
			)}&app_id=YOUR_APP_ID&redirect_uri=${encodeURIComponent(finalShareUrl)}`, // NOTE: Requires a Facebook App ID
			x: `https://x.com/intent/tweet?url=${encodeURIComponent(
				finalShareUrl
			)}&text=${encodeURIComponent(shareText)}`,
		};

		if (urls[platform]) {
			trackEvent();
			window.open(urls[platform], "_blank", "noopener,noreferrer");
			setShowShareModal(false);
		} else {
			console.warn(`No share URL defined for platform: ${platform}`);
		}
	};

	const handleItemClick = async (item) => {
		if (!item) return;
		const source_url =
			item.url &&
				typeof item.url === "string" &&
				item.url.includes("cloudfront")
				? null
				: item.url;
		const isYouTube = isYouTubeLink(item.url);
		const isVimeo = isVimeoLink(item.url);
		const content_type =
			isYouTube || isVimeo
				? "video"
				: item.type === "album"
					? "album"
					: "image";

		if (item.type !== "album" && !isYouTube && !isVimeo) {
			trackEventWithUser({
				event: "pix_click",
				params: {
					pix_id: item.id || "unknown",
					pix_type: content_type,
					device_type: getDeviceType(),
					username: GaUsername || displayUsername,
					...userLocation,
					source: getSource(),
					pix_source_url: source_url,
				},
			});
			setSelectedItem(item);
		}

		if (item.type === "album") {
			trackEventWithUser({
				event: "album_click",
				params: {
					album_id: item.id || "unknown",
					device_type: getDeviceType(),
					username: GaUsername || displayUsername,
					...userLocation,
					source: getSource(),
				},
			});
			setCurrentView(`Album-${item.id}`);
			setCurrentAlbum({ description: item.description || "" });
			setLoading(true);
			try {
				const response = await clientpageAPI.getAlbumContent(username, item.id);
				if (response.success) {
					const albumItems = response.data || [];
					setAlbumContent(
						albumItems.map((content) => {
							const url = content.url || "";
							let type = "image";
							if (isYouTubeLink(url) || isVimeoLink(url)) {
								type = "video";
							}

							return {
								id: content.contentId || content.id || "",
								title: content.title || "",
								caption: content.caption || "",
								isvisible: content.isvisible || true,
								type: content.type || type,
								link: content.link || "",
								url: url,
								imageUrl: url,
								canDownload: content.canDownload || false,
							};
						}) || []
					);

					if (albumItems.length > 0) {
						albumItems.forEach(albumItem => {
							if (!albumItem) return;
							trackEventWithUser({
								event: "album_view",
								params: {
									album_id: item.id,
									album_item_details: albumItem,
									device_type: getDeviceType(),
									username: GaUsername || displayUsername,
									...userLocation,
									source: getSource(),
								},
							});
						});
					}
				} else {
					setAlbumContent([]);
				}
			} catch (error) {
				console.error("Error fetching album content:", error);
				setAlbumContent([]);
				setError("Failed to load album content");
			} finally {
				setLoading(false);
			}
		}
	};

	const handleBack = () => {
		setCurrentView("profile");
		setAlbumContent([]);
		setCurrentAlbum({ description: "" });
	};

	const closeFullScreen = () => {
		setSelectedItem(null);
		setShowShareModal(false);
		setShareUrl(null);
		setShareError(null);
	};

	const handleDownload = async (item) => {
		if (!item) return;
		trackEventWithUser({
			event: "pix_download",
			params: {
				pix_id: item.id || "unknown",
				device_type: getDeviceType(),
				username: GaUsername || displayUsername,
				...userLocation,
				source: getSource(),
			},
		});
		try {
			const response = await getDownloadUrl(item.contentId || item.id);
			const url = response?.url;
			if (!url) {
				alert(
					"Failed to generate download link: " +
					(response.error || "Unknown error")
				);
				return;
			}
			let filename = `content_${item.id}.jpg`;
			const dispositionMatch = decodeURIComponent(url).match(
				/filename="?([^"&]+)"?/
			);
			if (dispositionMatch) filename = dispositionMatch[1];
			const link = document.createElement("a");
			link.href = url;
			link.download = filename;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
		} catch (error) {
			alert("Error initiating download: " + (error.message || "Unknown error"));
		}
	};

	const handlePixTabClick = () => {
		setActiveTab("Pix");
		trackEventWithUser({
			event: "pix_tab_view",
			params: {
				device_type: getDeviceType(),
				username: GaUsername || displayUsername,
				...userLocation,
				source: getSource(),
			},
		});
	};

	const handleLinkClick = (comp) => {
		console.log("Triggered link click", comp.component_id || comp.id);
		if (!comp) return;
		const componentId = comp.component_id || comp.id || "unknown";
		const url = ensureHttpsUrl(comp.props?.link) || "";
		const image_url = comp.props?.image || comp.mediaUrl || "";
		const caption = comp.props?.caption || "";
		const title = comp.props?.title || "";

		trackEventWithUser({
			event: "link_click",
			params: {
				component_id: componentId,
				url,
				image_url,
				caption,
				title,
				device_type: getDeviceType(),
				username: GaUsername || displayUsername,
				...userLocation,
				source: getSource(),
			},
		});
	};

	const handlePixLinkClick = (item) => {
		if (!item?.link) return;
		const safeLink = ensureHttpsUrl(item.link);
		trackEventWithUser({
			event: "pix_link_click",
			params: {
				pix_id: item.id || "unknown",
				url: safeLink,
				device_type: getDeviceType(),
				username: GaUsername || displayUsername,
				...userLocation,
				source: getSource(),
			},
		});
		window.open(safeLink, "_blank", "noopener,noreferrer");
	};

	const handleMediaPlay = (comp, type) => {
		trackEventWithUser({
			event: `${type}_play`,
			params: {
				component_id: comp.component_id || comp.id || "unknown",
				media_url:
					comp.props?.videoLink || comp.props?.audioFile || comp.mediaUrl || "",
				device_type: getDeviceType(),
				username: GaUsername || displayUsername,
				...userLocation,
				source: getSource(),
			},
		});
	};

	const renderContentItem = useCallback(
		(item) => {
			if (!item) return null;

			const isYouTube = isYouTubeLink(item.url);
			const isVimeo = isVimeoLink(item.url);
			const isAlbum = item.type === "album";
			const isGoogleDrive = item.url?.includes('drive.google.com');

			const imageUrl = isAlbum
				? item.bannerUrls?.[0]
				: item.imageUrl || item.url;

			const isBlurred = item.blur || false;
			const defaultLockedImage = "/assets/picture.png";
			const headerTextColor = design?.page_props?.["header-text-icons"] || "#374151";

			return (
				<div
					key={`${item.type}-${item.contentId || item.id || Math.random()}`}
					className="relative rounded-[14px] overflow-hidden cursor-pointer mb-2 group transition-transform duration-300 ease-in-out hover:scale-105"
					onClick={() => !isBlurred && handleItemClick(item)}
				>
					{isBlurred ? (
						<div className="relative w-full h-48 rounded-lg overflow-hidden">
							<img
								src={defaultLockedImage}
								alt="Locked Content"
								className="w-full h-full object-cover rounded-lg"
								style={{ filter: "blur(20px)" }}
							/>
							<LockedContentOverlay
								componentType={item.type || "Content"}
								isPremium={item.isPremium || false}
							/>
						</div>
					) : isAlbum && item.bannerImages && item.bannerImages.length > 0 ? (
						<div className="w-full rounded-lg flex flex-col">
							<div className="relative w-full aspect-[3/2]">
								<AlbumThumbnail
									bannerUrls={
										item.bannerImages && item.bannerImages.length > 0
											? item.bannerImages.map(img => img.url)
											: ["/assets/default-album-thumbnail.jpg"]
									}
									className="absolute w-full h-full"
									imageClassName="rounded-lg"
									alt="Album thumbnail"
									item={item}
								/>
							</div>
							{/* 3. Title and Description are now always visible below */}
							<div className="w-full flex flex-col px-2 py-1 gap-1">
								{item.title && <h3 className="text-[16px] font-semibold p-0" style={{ color: headerTextColor }}>
									{item.title}
								</h3>}
								{item.description && <h5 className="text-[12px] p-0" style={{ color: headerTextColor }}>
									{item.description}
								</h5>}
							</div>
						</div>
					) : isYouTube ? (
						<div className="w-full rounded-lg flex flex-col">
							<div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
								<iframe
									src={getYouTubeEmbedUrl(item.url)}
									title="YouTube video"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
									allowFullScreen
									frameBorder="0"
									className="absolute top-0 left-0 w-full h-full rounded-lg"
									loading="lazy"
								/>
							</div>
							{item.description && (
								<p className="text-xs text-gray-600 p-2" style={getTextStyle("subtitles")}>
									{item.description}
								</p>
							)}
						</div>
					) : isVimeo ? (
						<div className="w-full rounded-lg flex flex-col">
							<div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
								<iframe
									src={getVimeoEmbedUrl(item.url)}
									title="Vimeo video"
									allow="autoplay; fullscreen; picture-in-picture"
									allowFullScreen
									frameBorder="0"
									className="absolute top-0 left-0 w-full h-full rounded-lg"
									loading="lazy"
								/>
							</div>
							{item.description && (
								<p className="text-xs text-gray-600 p-2" style={getTextStyle("subtitles")}>
									{item.description}
								</p>
							)}
						</div>
					) : isGoogleDrive ? (
						<div className="w-full rounded-lg flex flex-col">
							<SocialEmbed url={item.url} />
							{item.description && (
								<p className="text-xs text-gray-600 p-2" style={getTextStyle("subtitles")}>
									{item.description}
								</p>
							)}
						</div>
					) : (
						<div>
							{imageUrl && (
								<img
									src={imageUrl}
									alt="Content"
									// 2. Removed scaling from the image itself
									className="w-full rounded-lg object-contain"
									loading="lazy"
									onError={(e) => {
										console.error("Image load error:", imageUrl);
										e.target.src = "/assets/default-image.jpg";
									}}
								/>
							)}
							{/* 3. Title and Description are now always visible below */}
							{item.description && (
								<p className="text-xs text-gray-600 p-2" style={getTextStyle("subtitles")}>
									{item.description}
								</p>
							)}
						</div>
					)}
					{/* Share button still appears on hover */}
					{!isBlurred && <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
						<button
							onClick={(e) => {
								e.stopPropagation();
								handleShare(item);
							}}
							className="bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-1.5 shadow-md"
						>
							<Share2 size={14} className="text-gray-700" />
						</button>
					</div>}
				</div>
			);
		},
		[getTextStyle, handleShare, handleItemClick]
	);

	const renderFullScreenView = () => {
		if (!selectedItem) return null;

		const mediaUrl = selectedItem.url || selectedItem.imageUrl;
		const isYouTube = isYouTubeLink(mediaUrl);
		const isVimeo = isVimeoLink(mediaUrl);
		const hasLink = selectedItem.link && selectedItem.type !== "album";
		const canDownload = selectedItem.canDownload !== false;
		console.log("Rendering full screen for item:", selectedItem);
		const headerTextColor = design?.page_props?.["header-text-icons"] || "#374151";

		return (
			<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
				<div className="relative">
					{/* Close Button */}
					<button
						onClick={closeFullScreen}
						className="absolute -top-3 -right-3 z-20 bg-white rounded-full p-1.5 shadow-lg hover:bg-gray-200 transition"
					>
						<X className="w-6 h-6 text-black" />
					</button>

					{/* Media + Metadata Block */}
					<div className="flex flex-col items-start max-w-[90vw]">
						{/* Media */}
						<div className="w-full">
							{isYouTube ? (
								<div className="w-full max-w-screen-md aspect-video bg-black rounded-lg shadow-2xl">
									<iframe
										src={getYouTubeEmbedUrl(mediaUrl)}
										title="YouTube video"
										allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
										allowFullScreen
										frameBorder="0"
										className="w-full h-full rounded-lg"
									/>
								</div>
							) : isVimeo ? (
								<div className="w-full max-w-screen-md aspect-video bg-black rounded-lg shadow-2xl">
									<iframe
										src={getVimeoEmbedUrl(mediaUrl)}
										title="Vimeo video"
										allow="autoplay; fullscreen; picture-in-picture"
										allowFullScreen
										frameBorder="0"
										className="w-full h-full rounded-lg"
									/>
								</div>
							) : (
								<img
									src={mediaUrl || "/assets/default-image.jpg"}
									alt="Content"
									className="block w-auto h-auto max-w-[90vw] max-h-[65vh] rounded-lg shadow-2xl"
									onError={(e) => {
										console.error("Image load error:", mediaUrl);
										e.target.src = "/assets/default-image.jpg";
									}}
								/>
							)}
						</div>

						{/* Metadata + Actions */}
						<div className="w-full text-left mt-4">
							{selectedItem.title && (
								<h3 className="text-xl font-bold" style={{ color: headerTextColor }}>
									{selectedItem.title.length > 50
										? `${selectedItem.title.slice(0, 50)}...`
										: selectedItem.title || 'Content'}
								</h3>)}

							{selectedItem.caption && (
								<p className="text-bas mt-1 max-w-md truncate " style={{ color: headerTextColor }}>
									{selectedItem.caption.length > 50
										? `${selectedItem.caption.slice(0, 50)}...`
										: selectedItem.caption}
								</p>)}

							{/* Action Buttons */}
							<div className="flex items-center gap-3 mt-4">
								{canDownload && <button
									onClick={() => handleDownload(selectedItem)}
									className="p-3 bg-white hover:bg-white/50 rounded-full text-black transition"
									title="Download"
								>
									<Download className="w-5 h-5" />
								</button>}
								<button
									onClick={() => handleShare(selectedItem)}
									className="p-3 bg-white hover:bg-white/50 rounded-full text-black transition"
									title="Share"
								>
									<Share2 className="w-5 h-5" />
								</button>
								<button
									onClick={() => handleAndShare("whatsapp", selectedItem)}
									className="p-3 bg-white hover:bg-white/50 rounded-full text-black transition"
									title="WhatsApp"
								>
									<div className="w-5 h-5 flex items-center justify-center overflow-hidden">
										<SocialIcons type="whatsapp" size={20} />
									</div>
								</button>
								{hasLink && (
									<button
										onClick={() => handlePixLinkClick(selectedItem)}
										className="p-3 bg-white hover:bg-white/50 rounded-full text-black transition"
										title="Link"
									>
										<LinkIcon className="w-5 h-5" />
									</button>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	};





	const renderShareModal = () => {
		if (!showShareModal) return null;

		const displayUrl =
			shareUrl ||
			(selectedItem
				? `${baseUrl}/${displayUsername}/${selectedItem.type}/${selectedItem.id}`
				: `${baseUrl}/${displayUsername}`);

		const socialPlatforms = [
			// { platform: "instagram" },
			{ platform: "facebook" },
			// { platform: "snapchat" },
			{ platform: "linkedin" },
			{ platform: "x" },
			{ platform: "whatsapp" },
			{ platform: "messenger" },
			{ platform: "mail" },
		];

		const handleCopy = () => {
			navigator.clipboard.writeText(displayUrl);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		};

		return (
			<Modal
				isOpen={showShareModal}
				onOpenChange={setShowShareModal}
				backdrop="blur"
				classNames={{
					base: "z-50",
					backdrop: "bg-black/60 backdrop-blur-lg transition-opacity duration-300",
					closeButton: "hidden",
				}}
			>
				<ModalContent
					onClick={(e) => e.stopPropagation()}
					className="relative  w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-xl transform transition-transform duration-300 ease-out"
					style={{
						transform: showShareModal
							? "translateY(0)"
							: "translateY(100%) sm:translateY(0)",
					}}
				>
					{/* Mobile drag handle */}
					<div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full sm:hidden" />

					<ModalHeader className="relative text-xl font-semibold text-black text-center">
						<div>
							Share
						</div>
						<button
							onClick={() => setShowShareModal(false)}
							className="absolute top-4 right-10 text-gray-400 hover:text-gray-700"
						>
							<div class="absolute text-gray-400 hover:text-gray-700">
								<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>
								</svg>
							</div>
						</button>
					</ModalHeader>

					<ModalBody>
						{/* URL box with copy button */}
						<div className="flex items-center justify-between rounded-lg pb-2">
							<p className="text-sm text-gray-600 truncate">{displayUrl}</p>
							<div className="flex items-center gap-2 flex-shrink-0">
								{copied && (
									<span className="text-xs text-green-600 transition-opacity duration-300">
										Copied!
									</span>
								)}
								<button
									onClick={handleCopy}
									className="p-2 rounded-md hover:bg-gray-200 transition-colors"
									title="Copy link"
								>
									<Copy size={18} className="text-gray-700" />
								</button>
							</div>
						</div>

						{/* Share button */}
						<button
							onClick={() => handleSocialShare("local_share", selectedItem)}
							className="w-full bg-[#605BFF] text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors mb-2 text-base font-semibold flex items-center justify-center gap-2"
						>
							<Share2 size={18} />
							Share
						</button>

						<div className="w-full flex flex-wrap sm:flex-nowrap items-center gap-2  rounded-lg">
							{/* Country Code Dropdown */}
							<select
								className="rounded-lg px-2 py-2.5 text-black min-w-[100px] border border-[#D4D4D8]"
								value={selectedCode}
								onChange={(e) => setSelectedCode(e.target.value)}
							>
								{countryCodes.map((country, idx) => (
									<option key={idx} value={country.code}>
										{country.label} {country.code}
									</option>
								))}
							</select>

							{/* Mobile Number Input */}
							<div className="flex justify-center items-center gap-2">
								<input
									type="text"
									name="mobileNumber"
									value={mobileNumber}
									onChange={(e) => setMobileNumber(e.target.value)}
									className="flex-1 bg-[#F4F4F5] rounded-lg px-2 py-2 text-black border border-[#D4D4D8]"
									placeholder="Enter Mobile Number"
								/>
								{/* WhatsApp Share Button */}
								<Button
									className="bg-[#605BFF] text-white rounded-xl p-3"
									onPress={handleWhatsAppShare}
									disabled={!mobileNumber}
									isIconOnly
								>
									<svg
										width="20"
										height="20"
										viewBox="0 0 15 15"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											fillRule="evenodd"
											clipRule="evenodd"
											d="M0.00938504 6.83378C0.194809 3.12772 3.25822 0.124094 6.9667 0.00390058H6.9673C11.1535 -0.131996 14.5703 3.30106 14.4084 7.49273C14.2653 11.194 11.252 14.2338 7.55197 14.4053C6.22561 14.467 4.97596 14.1722 3.88697 13.6033H3.88456L0.278761 14.4084C0.115684 14.4422 -0.0286629 14.2978 0.00516038 14.1348L0.810272 10.529C0.237088 9.43273 -0.0576574 8.16979 0.00938504 6.83378ZM4.33151 12.1446C5.17589 12.6393 6.15797 12.9226 7.20649 12.9226V12.922C10.3575 12.922 12.922 10.3574 12.922 7.20644C12.922 4.05544 10.3575 1.49091 7.20649 1.49091C4.05549 1.49091 1.49097 4.05544 1.49097 7.20644C1.49097 8.3522 1.82859 9.41823 2.41023 10.3127L1.79658 12.6163L4.10018 12.0027C4.17508 12.0528 4.25179 12.0999 4.33151 12.1446ZM10.2253 10.1787C10.3926 10.012 10.4971 9.87251 10.5968 9.72272C10.7858 9.4461 10.6614 9.06981 10.3473 8.96532L9.21125 8.58662C8.90019 8.48213 8.7033 8.52924 8.57102 8.66393L8.26661 8.96532C8.11743 9.11511 7.8855 9.13987 7.70612 9.02511C7.44459 8.85841 7.02602 8.54434 6.44801 7.96632C5.86999 7.38831 5.55592 6.96975 5.38922 6.70822C5.27446 6.52884 5.29923 6.29751 5.44902 6.14772L5.75041 5.84331C5.8851 5.71164 5.9322 5.51474 5.82771 5.20309L5.44902 4.06699C5.34453 3.75292 4.96825 3.6285 4.69162 3.81513C4.54183 3.9172 4.40231 4.0223 4.23561 4.189C3.86959 4.55562 3.68477 5.06356 3.73732 5.57937C3.82973 6.50347 4.3401 7.81654 5.46895 8.94539C6.5978 10.0718 7.91086 10.5822 8.83496 10.677C9.35077 10.7296 9.85933 10.5447 10.2253 10.1787Z"
											fill="white"
										/>
									</svg>
								</Button>
							</div>
						</div>

						{/* Social icons */}
						<div className="flex items-center justify-center gap-4 overflow-x-auto py-2 -mx-6 px-6">
							{socialPlatforms.map((social) => (
								<div
									key={social.platform}
									className="flex flex-col items-center gap-1.5 flex-shrink-0 text-center w-14"
								>
									<button
										onClick={() => handleSocialShare(social.platform, selectedItem)}
										className="w-11 h-11 flex items-center justify-center rounded-full"
									>
										<ColoredSocialIcons type={social.platform} size={44} />
									</button>
									{/* <span className="text-xs capitalize text-gray-600">
										{social.platform}
									</span> */}
								</div>
							))}
						</div>
					</ModalBody>

				</ModalContent>
			</Modal>
		);
	};

	// MODIFIED: This function now handles pre-filling the user's email if they are logged in.
	const renderSubscribeModal = () => {
		if (!showSubscribeModal) return null;
		const profileImage = webPage.profile_url || "/assets/default-image.jpg";

		const GoogleIcon = () => (
			<svg
				width="20"
				height="20"
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M19.8252 10.2141C19.8252 9.54545 19.7684 8.88909 19.6548 8.25H10.1139V11.9182H15.5502C15.3411 13.2205 14.6548 14.3318 13.5957 15.0614V17.5841H16.4275C18.532 15.5455 19.8252 13.0818 19.8252 10.2141Z"
					fill="#4285F4"
				/>
				<path
					d="M10.1139 19.9995C12.8275 19.9995 15.1184 19.1114 16.4275 17.5841L13.5957 15.0614C12.7275 15.6523 11.5548 16.0159 10.1139 16.0159C7.45252 16.0159 5.19569 14.2409 4.35478 11.9727H1.41846V14.5682C2.71387 17.1523 6.12751 19.9995 10.1139 19.9995Z"
					fill="#34A853"
				/>
				<path
					d="M4.35479 11.9727C4.15478 11.3818 4.04114 10.75 4.04114 10.0005C4.04114 9.25091 4.15478 8.61818 4.34114 8.02727V5.43182H1.41846C0.522961 7.15 0 8.525 0 10.0005C0 11.4759 0.522961 12.8509 1.41846 14.5682L4.35479 11.9727Z"
					fill="#FBBC05"
				/>
				<path
					d="M10.1139 3.98409C11.5048 3.98409 12.9093 4.49318 13.9548 5.49318L16.4957 3.03182C15.1139 1.70682 12.8275 0 10.1139 0C6.12751 0 2.71387 2.84773 1.41846 5.43182L4.34114 8.02727C5.19569 5.75909 7.45252 3.98409 10.1139 3.98409Z"
					fill="#EA4335"
				/>
			</svg>
		);

		return (
			<div
				className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-lg transition-opacity duration-300"
				onClick={() => setShowSubscribeModal(false)}
			>
				<div
					className="relative bg-white/95 backdrop-blur-2xl w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-xl p-6 pt-4 text-center transform transition-transform duration-300 ease-out sm:ease-in-out"
					style={{
						transform: showSubscribeModal
							? "translateY(0)"
							: "translateY(100%) sm:translateY(-20px)",
					}}
					onClick={(e) => e.stopPropagation()}
				>
					<div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full sm:hidden" />
					<button
						onClick={() => setShowSubscribeModal(false)}
						className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 hidden sm:block"
					>
						<X size={20} />
					</button>

					<div className="mt-4 sm:mt-0">
						<img
							src={profileImage}
							alt="Profile"
							className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-white shadow-md"
						/>
						<h3 className="text-xl font-bold text-black text-center break-words">
							Subscribe to {webPage?.title || displayUsername}
						</h3>
						<p className="text-sm text-gray-500 mb-6">
							Stay up to date with important updates
						</p>

						{isRedirecting || loading ? (
							<div className="flex items-center justify-center h-24">
								<div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
							</div>
						) : error ? (
							<div className="p-3 bg-red-100 border border-red-300 rounded-lg text-red-800 text-sm">
								{error}
							</div>
						) : subscriptionMethod === "easy" ? (
							<button
								onClick={handleGoogleSignIn}
								className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors"
							>
								<GoogleIcon />
								<span className="font-semibold text-gray-800">
									Sign in with Google
								</span>
							</button>
						) : subscriptionMethod === "form" && formQuestions.length > 0 ? (
							<form
								onSubmit={(e) => {
									e.preventDefault();
									handleFormSubscribe();
								}}
								noValidate
							>
								<div className="max-h-[40vh] overflow-y-auto pr-2 space-y-4 mb-4 text-left">
									{formQuestions.map((question) => {
										const isEmailField =
											question.field_type === "email" ||
											(question.label && question.label.toLowerCase().includes("email"));
										const isPrefilled = isAuthenticated && isEmailField;
										const error = formErrors[question.sub_question_id];

										const isRequired = question.is_required;

										// PascalCase label
										const labelText = question.label
											? question.label
												.split(" ")
												.map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
												.join(" ")
											: "Field";

										return (
											<div key={question.sub_question_id || Math.random()} className="flex flex-col items-start">
												{/* Label */}
												<label
													htmlFor={question.sub_question_id}
													className="block text-sm font-medium text-gray-700 mb-1"
												>
													{labelText} {isRequired && <span className="text-red-600">*</span>}
												</label>

												{question.field_type === "date" ? (
													<DatePicker
														id={question.sub_question_id}
														aria-label={labelText}
														value={
															formAnswers[question.sub_question_id]
																? parseDate(formAnswers[question.sub_question_id])
																: null
														}
														onChange={(dateValue) =>
															handleInputChange(
																question.sub_question_id,
																dateValue ? dateValue.toString() : ""
															)
														}
														isDisabled={isPrefilled}
														className="w-full"
													/>
												) : (
													<input
														id={question.sub_question_id}
														type={
															question.field_type === "phone"
																? "tel"
																: question.field_type === "email"
																	? "email"
																	: "text"
														}
														value={
															isPrefilled
																? user?.email || ""
																: formAnswers[question.sub_question_id] || ""
														}
														onChange={(e) => {
															if (!isPrefilled) {
																handleInputChange(question.sub_question_id, e.target.value);
															}
														}}
														className={`w-full p-3 bg-gray-100 border rounded-xl placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:ring-0 transition disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed ${error ? "border-red-500" : "border-transparent"
															}`}
														placeholder={`Enter ${question.label || "answer"}`}
														readOnly={isPrefilled}
														disabled={isPrefilled}
														required={!isPrefilled && isRequired}
													/>
												)}

												{/* Error */}
												{error && (
													<p className="text-red-600 text-xs text-left mt-1 ml-1">{error}</p>
												)}
											</div>
										);
									})}
								</div>
								<br></br>
								<button
									type="submit"
									className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition-colors font-semibold disabled:opacity-50"
									disabled={loading}
								>
									{loading ? 'Subscribing...' : 'Subscribe'}
								</button>


							</form>


						)
							: (
								<div className="text-center text-gray-500 py-8">
									No subscription method configured.
								</div>
							)}

						<p className="text-xs text-gray-400 mt-6 px-4">
							By Subscribing, you agree to our{" "}
							<br />
							<a
								href="/Terms"
								className="underline"
								target="_blank"
								rel="noopener noreferrer"
							>
								Terms of Service
							</a>{" "}
							and{" "}
							<a
								href="/Privacy"
								className="underline"
								target="_blank"
								rel="noopener noreferrer"
							>
								Privacy Policy
							</a>
							.
						</p>
					</div>
				</div>
			</div>
		);
	};

	/**
 * Renders the lock SVG icon.
 */
	const LockIcon = () => (
		<svg width="24" height="28" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M8.07585 9.75H5.19963C3.61281 9.75 2.81881 9.75 2.21273 10.0588C1.6796 10.3305 1.24647 10.7636 0.97483 11.2967C0.666016 11.9028 0.666016 12.6968 0.666016 14.2836V22.2169C0.666016 23.8038 0.666016 24.5967 0.974831 25.2028C1.24647 25.736 1.6796 26.1698 2.21273 26.4415C2.81822 26.75 3.61129 26.75 5.19501 26.75H18.8037C20.3874 26.75 21.1793 26.75 21.7848 26.4415C22.318 26.1698 22.7525 25.736 23.0242 25.2028C23.3327 24.5973 23.3327 23.8054 23.3327 22.2217V14.279C23.3327 12.6952 23.3327 11.9022 23.0242 11.2967C22.7525 10.7636 22.318 10.3305 21.7848 10.0588C21.1787 9.75 20.3864 9.75 18.7996 9.75H15.922M8.07585 9.75H15.922M8.07585 9.75C7.89529 9.75 7.74935 9.60363 7.74935 9.42308V5.5C7.74935 3.15279 9.65214 1.25 11.9993 1.25C14.3466 1.25 16.2493 3.15279 16.2493 5.5V9.42308C16.2493 9.60363 16.1026 9.75 15.922 9.75" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
	const LockIconi = ({ color }) => (
		<svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M3 31.5C2.175 31.5 1.469 31.2065 0.882 30.6195C0.295 30.0325 0.001 29.326 0 28.5V13.5C0 12.675 0.294 11.969 0.882 11.382C1.47 10.795 2.176 10.501 3 10.5H4.5V7.5C4.5 5.425 5.2315 3.6565 6.6945 2.1945C8.1575 0.732501 9.926 0.00100102 12 1.02389e-06C14.074 -0.000998976 15.843 0.730501 17.307 2.1945C18.771 3.6585 19.502 5.427 19.5 7.5V10.5H21C21.825 10.5 22.5315 10.794 23.1195 11.382C23.7075 11.97 24.001 12.676 24 13.5V28.5C24 29.325 23.7065 30.0315 23.1195 30.6195C22.5325 31.2075 21.826 31.501 21 31.5H3ZM3 28.5H21V13.5H3V28.5ZM12 24C12.825 24 13.5315 23.7065 14.1195 23.1195C14.7075 22.5325 15.001 21.826 15 21C14.999 20.174 14.7055 19.468 14.1195 18.882C13.5335 18.296 12.827 18.002 12 18C11.173 17.998 10.467 18.292 9.882 18.882C9.297 19.472 9.003 20.178 9 21C8.997 21.822 9.291 22.5285 9.882 23.1195C10.473 23.7105 11.179 24.004 12 24ZM7.5 10.5H16.5V7.5C16.5 6.25 16.0625 5.1875 15.1875 4.3125C14.3125 3.4375 13.25 3 12 3C10.75 3 9.6875 3.4375 8.8125 4.3125C7.9375 5.1875 7.5 6.25 7.5 7.5V10.5Z" fill={color} />
		</svg>

	);

	const isColorLight = (color) => {
		if (!color || !color.startsWith('#')) {
			return false;
		}

		let hex = color.slice(1);

		if (hex.length === 3) {
			hex = hex.split('').map(char => char + char).join('');
		}

		const r = parseInt(hex.substring(0, 2), 16);
		const g = parseInt(hex.substring(2, 4), 16);
		const b = parseInt(hex.substring(4, 6), 16);

		const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b);

		return luminance > 150;
	};
	const LockedContentOverlay = ({ componentType, isPremium }) => {
		const textColor = design?.page_props?.["header-text-icons"] || 'white';

		const isTextColorLight = isColorLight(textColor);

		const backgroundClass = isTextColorLight
			? 'bg-black/70'
			: 'bg-white/70';
		const handleClick = () => {
			if (!isAuthenticated) {
				setShowLoginPromptModal(true);
			} else if (!isPremium && !isSubscribed) {
				setShowSubscribeModal(true);
			}
		};

		return (
			<div
				className={`absolute inset-0 flex flex-col items-center justify-center text-center rounded-lg ${backgroundClass} ${!isPremium ? 'cursor-pointer' : 'cursor-not-allowed'}`}
				onClick={handleClick}
			>
				<LockIconi color={textColor} />

				<p
					className="mt-2 text-lg font-semibold capitalize"
					style={{ color: textColor }}
				>
					{componentType} is locked
				</p>
				<p
					className="text-sm font-light"
					style={{ color: textColor }}
				>
					{isPremium ? "Premium Content" : "Subscribe to Unlock"}
				</p>
			</div>
		);
	};
	const renderHomeContent = () => {
		if (error)
			return <div className="text-center text-red-600 py-4">{error}</div>;

		const groupedComponents = [];
		let currentCarouselGroup = [];
		const headerTextColor = design?.page_props?.["header-text-icons"] || "#374151";

		const visibleComponents = components;

		visibleComponents.forEach((comp, idx) => {
			if (!comp) return;
			const isManual = comp.manual_edit || false;
			const manualProps = manualEdits[comp.component_id] || comp.manual_props || {};
			const layoutProps = comp.layout_props || {};
			const layoutType = comp.layout || "classic";

			// If the item is blurred, it should not be in a carousel
			if (layoutType === "carousel" && !comp.blur) {
				currentCarouselGroup.push({ comp, isManual, manualProps, layoutProps, layoutType, collection: comp });
			} else {
				if (currentCarouselGroup.length > 0) {
					groupedComponents.push({ type: "carouselGroup", items: currentCarouselGroup });
					currentCarouselGroup = [];
				}
				groupedComponents.push({ type: "single", item: { comp, isManual, manualProps, layoutProps, layoutType, collection: comp } });
			}

			if (idx === visibleComponents.length - 1 && currentCarouselGroup.length > 0) {
				groupedComponents.push({ type: "carouselGroup", items: currentCarouselGroup });
				currentCarouselGroup = [];
			}
		});

		return (
			<>
				<style>{`
					.prose a {
						text-decoration: underline !important;
						color: #605bff !important;
					}
				`}</style>
				<div className="py-4 flex flex-col justify-center ">
					{groupedComponents.map((group, groupIdx) =>
						group.type === "single" ? (
							<div key={group.item.comp.component_id || `single-${groupIdx}`} className="py-3" style={group.item.comp.component_type === "space" ? { background: "transparent" } : {}}>
								{group.item.comp.component_type === "link" && (
									<div onClick={() => { if (!group.item.comp.blur) handleLinkClick(group.item.comp) }} className="relative">
										{group.item.comp.blur ? (
											group.item.layoutType === 'classic' ? (
												<LinkCard
													key={group.item.comp.component_id}
													type={group.item.layoutType === 'classic' ? 'normal' : group.item.layoutProps.cardType || 'bordered'}
													orientation={group.item.layoutProps.cardOrientation || 'vertical'}
													textAlign={group.item.layoutProps.textAlignment || 'left'}
													textColor={group.item.isManual ? group.item.manualProps.textColor || '#000000' : (design?.link_block?.text || '#FFFFFF')}
													fontFamily={group.item.isManual ? group.item.manualProps.font || 'Montserrat' : 'Montserrat'}
													cardColor={group.item.isManual ? group.item.manualProps.cardColor || '#ffffff' : (design?.link_block?.background || '#605BFF')}
													boxStyle={group.item.isManual ? group.item.manualProps.style || 'solid' : 'solid'}
													cardRadius={group.item.isManual ? group.item.manualProps.radius || 'no-radius' : design?.card_design?.radius || 'md'}
													designStyle={!group.item.isManual ? getCardStyle() : undefined}
													href={""}
													title={group.item.comp.title || group.item.comp.props?.title}
													caption={group.item.comp.caption || group.item.comp.props?.caption}
													image={group.item.comp.props?.image || group.item.comp.mediaUrl || group.item.collection.source_url}
													isManual={group.item.isManual}
													imageRadius={group.item.isManual ? group.item.manualProps.radius || 'no-radius' : design?.card_design?.radius || 'md'}
													cardHeight={(group.item.layoutProps.cardOrientation) === 'vertical' ? '300px' : '270px'}
													item={group.item}
													isBlur={true}
													isPremium={!group.item.comp.allow_all_subscribers}
													onClick={() => {
														if (!isAuthenticated) {
															setShowLoginPromptModal(true);
														} else if (!group.item.comp.allow_all_subscribers && !isSubscribed) {
															setShowSubscribeModal(true);
														}
													}}
												/>
											) : (
												<div className="relative w-full h-48 rounded-lg overflow-hidden">
													<img src={group.item.comp.mediaUrl || "/assets/picture.png"} alt="Locked Content" className="w-full h-full object-cover rounded-lg" style={{ filter: "blur(5px)" }} />
													<LockedContentOverlay componentType="Link" isPremium={group.item.comp.isPremium} />
													{group.item.layoutType !== 'classic' && (
														<div className="absolute bottom-3 left-3" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}>
															<p className="font-bold truncate" style={{ color: headerTextColor }}>{group.item.comp.title}</p>
															<p className="text-sm truncate" style={{ color: headerTextColor }}>{group.item.comp.caption}</p>
														</div>
													)}
												</div>
											)
										) : group.item.layoutType === "image-grid" ? (
											<a href={ensureHttpsUrl(group.item.comp.props?.link)} className="w-full h-auto" target="_blank" rel="noopener noreferrer" onClick={(e) => window.open(group.item.comp.props?.link, '_blank')}>
												<ImageCard
													key={group.item.comp.component_id}
													filterType={group.item.layoutProps.filter || 'black'}
													textAlign={group.item.layoutProps.textAlignment || 'left'}
													aspectRatio={group.item.layoutProps.aspectRatio || '16:9'}
													boxStyle={group.item.isManual ? group.item.manualProps.style || 'solid' : 'solid'}
													Radius={group.item.isManual ? group.item.manualProps.radius : 'md'}
													designStyle={!group.item.isManual ? getCardStyle() : undefined}
													imageUrl={group.item.comp.props?.image || group.item.comp.mediaUrl}
													title={group.item.comp.title || group.item.comp.props?.title}
													caption={group.item.comp.props?.caption}
													isManual={group.item.isManual}
													props={group.item}
													textColor={group.item.isManual ? group.item.manualProps.textColor || '#000000' : '#FFFFFF'}
													fontFamily={group.item.isManual ? group.item.manualProps.font || 'Montserrat' : 'Montserrat'}
												/>
											</a>
										) : (
											<LinkCard
												key={group.item.comp.component_id}
												type={group.item.layoutType === 'classic' ? 'normal' : group.item.layoutProps.cardType || 'bordered'}
												orientation={group.item.layoutProps.cardOrientation || 'vertical'}
												textAlign={group.item.layoutProps.textAlignment || 'left'}
												textColor={group.item.isManual ? group.item.manualProps.textColor || '#000000' : (design?.link_block?.text || '#FFFFFF')}
												fontFamily={group.item.isManual ? group.item.manualProps.font || 'Montserrat' : 'Montserrat'}
												cardColor={group.item.isManual ? group.item.manualProps.cardColor || '#ffffff' : (design?.link_block?.background || '#605BFF')}
												boxStyle={group.item.isManual ? group.item.manualProps.style || 'solid' : 'solid'}
												cardRadius={group.item.isManual ? group.item.manualProps.radius || 'no-radius' : design?.card_design?.radius || 'md'}
												designStyle={!group.item.isManual ? getCardStyle() : undefined}
												href={ensureHttpsUrl(group.item.comp.props?.link)}
												title={group.item.comp.title || group.item.comp.props?.title}
												caption={group.item.comp.caption || group.item.comp.props?.caption}
												image={group.item.comp.props?.image || group.item.comp.mediaUrl || group.item.collection.source_url}
												isManual={group.item.isManual}
												imageRadius={group.item.isManual ? group.item.manualProps.radius || 'no-radius' : design?.card_design?.radius || 'md'}
												cardHeight={(group.item.layoutProps.cardOrientation) === 'vertical' ? '300px' : '270px'}
												item={group.item}
											/>
										)}
									</div>
								)}
								{["image", "video", "audio", "feed", "sawall"].includes(group.item.comp.component_type) && (
									<div className="relative">
										{group.item.comp.blur ? (
											<div className="relative w-full h-48 rounded-lg overflow-hidden">
												<img src={"/assets/picture.png"} alt="Locked Content" className="w-full h-full object-cover rounded-lg" style={{ filter: "blur(20px)" }} />
												<LockedContentOverlay componentType={group.item.comp.component_type || "Link"} isPremium={group.item.comp.isPremium} />
											</div>
										) : (
											<>
												{group.item.comp.component_type === "image" && (
													<ImageCard key={group.item.comp.component_id} filterType={group.item.layoutProps.filter || 'black'} textAlign={group.item.layoutProps.textAlignment || 'left'} aspectRatio={group.item.layoutProps.aspectRatio || '16:9'} boxStyle={group.item.isManual ? group.item.manualProps.style || 'solid' : 'solid'} Radius={group.item.isManual ? group.item.manualProps.radius : 'md'} designStyle={!group.item.isManual ? getCardStyle() : undefined} imageUrl={group.item.comp.props?.image || group.item.comp.mediaUrl || group.item.collection.source_url} title={group.item.comp.props?.imageTitle} caption={group.item.comp.props?.caption} isManual={group.item.isManual} props={group.item} textColor={group.item.isManual ? group.item.manualProps.textColor || '#000000' : '#FFFFFF'} fontFamily={group.item.isManual ? group.item.manualProps.font || 'Montserrat' : 'Montserrat'} />
												)}
												{group.item.comp.component_type === "video" && (
													<div>
														{group.item.comp.props.videoTitle && <div className="font-medium text-center text-m mt-4" style={{ ...getTextStyle("titles"), color: design?.link_block?.text }}>{group.item.comp.props.videoTitle}</div>}
														{group.item.comp.props.caption && <div className="font-medium text-center text-sm" style={{ ...getTextStyle("titles"), color: design?.link_block?.text }}>{group.item.comp.props.caption}</div>}
														{group.item.comp.props?.videoLink && (
															<div className="relative w-full h-56">
																{group.item.comp.props.videoLink?.includes("drive.google.com") ? (
																	(() => {
																		const toPreviewLink = (driveUrl) => {
																			const match = driveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
																			if (match && match[1]) { return `https://drive.google.com/file/d/${match[1]}/preview`; }
																			return null;
																		};
																		const previewUrl = toPreviewLink(group.item.comp.props.videoLink);
																		return previewUrl ? (
																			<iframe src={previewUrl} title="Google Drive Preview" width="100%" height="100%" frameBorder="0" scrolling="no" allow="autoplay; encrypted-media" allowTransparency="true" className="w-full h-full rounded-lg" style={{ border: "none", visibility: "visible" }} onError={() => console.error("Failed to load Google Drive preview iframe")} />
																		) : (
																			<div className="text-xs text-center text-gray-500 p-4">Invalid Google Drive video link.</div>
																		);
																	})()
																) : isYouTubeLink(group.item.comp.props.videoLink) ? (
																	<iframe src={getYouTubeEmbedUrl(group.item.comp.props.videoLink)} title="Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen frameBorder="0" className="w-full h-full rounded-lg" onPlay={() => handleMediaPlay(group.item.comp, "video")} />
																) : isVimeoLink(group.item.comp.props.videoLink) ? (
																	<iframe src={getVimeoEmbedUrl(group.item.comp.props.videoLink)} title="Video" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen frameBorder="0" className="w-full h-full rounded-lg" onPlay={() => handleMediaPlay(group.item.comp, "video")} />
																) : (
																	<video controls src={group.item.comp.props.videoLink} className="w-full h-full rounded-lg object-cover" onPlay={() => handleMediaPlay(group.item.comp, "video")} />
																)}
															</div>
														)}
													</div>
												)}
												{group.item.comp.component_type === "audio" && (
													<>
														{group.item.comp.props.audioTitle && (<div className="font-medium text-center text-m mt-4" style={{ ...getTextStyle("titles"), color: design?.link_block?.text, }}>{group.item.comp.props.audioTitle}</div>)}
														{(group.item.comp.props?.audioFile || group.item.comp.mediaUrl) && (<audio controls src={group.item.comp.props?.audioFile || group.item.comp.mediaUrl} className="w-full mt-2" onPlay={() => handleMediaPlay(group.item.comp, "audio")} />)}
													</>
												)}
												{group.item.comp.component_type === 'sawall' && (
													<SAWallCard
														content={
															group.item.comp.props.content
														}
														designStyle={
															group.item.comp.props.designStyle
														}
														cardType={group.item.comp.layout || "solid"}
														bgColor={
															group.item.comp.layout_props?.solidColor ||
															"#ffffff"
														}
														gradientType={
															group.item.comp.layout_props?.gradientType ||
															"linear"
														}
														gradientColors={
															group.item.comp.layout_props
																?.gradientColors || [
																"#ffffff",
																"#000000",
															]
														}
														imageSrc={
															group.item.comp.mediaUrl ||
															"public/assets/Backgrounds.svg"
														}
														borderRadius={getCardStyle().borderRadius}
														frameColor={
															group.item.comp.layout_props
																?.boardFrameColor || "#ffffff"
														}
														boardColor={
															group.item.comp.layout_props?.boardColor ||
															"#000000"
														}
													/>
												)}
												{group.item.comp.component_type === "feed" && (
													<>
														{(group.item.comp.props?.feedLink || group.item.comp.mediaUrl) ? (
															<div className="w-full mt-2 rounded-lg overflow-hidden border border-gray-200">
																<SocialEmbed url={group.item.comp.props.feedLink || group.item.comp.mediaUrl} />
															</div>
														) : (
															<div className="text-xs text-center text-gray-500 p-4">No feed URL provided.</div>
														)}
													</>
												)}
											</>
										)}
									</div>
								)}
								{group.item.comp.component_type === "space" && (
									<div style={{ height: `${group.item.comp.props?.lineThickness || 32}px`, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", }}>
										{group.item.comp.props?.lineType !== "none" && (
											<div style={{ width: "100%", height: group.item.comp.props?.lineType === "thin" ? "1px" : group.item.comp.props?.lineType === "thick" ? "3px" : "2px", background: group.item.comp.props?.lineType === "dash" ? "transparent" : design?.page_props?.["header-text-icons"] || "#374151", borderStyle: group.item.comp.props?.lineType === "dash" ? "dashed" : "solid", borderColor: design?.page_props?.["header-text-icons"] || "#374151", borderWidth: group.item.comp.props?.lineType === "dash" ? "2px" : "0", }} />
										)}
									</div>
								)}
							</div>
						) : (
							<UserProfileCarouselGroup key={`carousel-${groupIdx}`} items={group.items} groupIdx={groupIdx} showInfo={showInfo} setShowInfo={setShowInfo} designStyle={getCardStyle()} />
						)
					)}
				</div>
				{homeHasMore && (
					<div ref={loadMoreHomeRef} className="py-4">
						{isHomeLoadingMore && (
							<div >
								<ComponentSkeleton />
								<br></br>
								<ComponentSkeleton />
								<br></br>
								<ComponentSkeleton />
								<br></br>
								<ComponentSkeleton />
							</div>
						)}
					</div>
				)}
			</>
		);
	};

	const layoutStyles = {
		classic: {
			profileSize: "w-32 h-32",
			titleSize: "text-lg",
			buttonPadding: "px-6 py-2",
			maxHeight: "max-h-full",
			usernameOffset: "",
		},
		compact: {
			profileSize: "w-28 h-28",
			titleSize: "text-sm",
			buttonPadding: "px-4 py-1",
			maxHeight: "max-h-full",
			usernameOffset: "",
		},
		banner: {
			profileSize: "w-32 h-32",
			titleSize: "text-lg",
			buttonPadding: "px-6 py-2",
			maxHeight: "max-h-full",
			usernameOffset: "mt-4",
		},
		imaged: {
			profileSize: "w-20 h-20",
			titleSize: "text-lg",
			buttonPadding: "px-6 py-2",
			maxHeight: "max-h-full",
			usernameOffset: "mt-4",
		},
	};
	const GoogleIcon = () => (
		<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M19.8252 10.2141C19.8252 9.54545 19.7684 8.88909 19.6548 8.25H10.1139V11.9182H15.5502C15.3411 13.2205 14.6548 14.3318 13.5957 15.0614V17.5841H16.4275C18.532 15.5455 19.8252 13.0818 19.8252 10.2141Z" fill="#4285F4" />
			<path d="M10.1139 19.9995C12.8275 19.9995 15.1184 19.1114 16.4275 17.5841L13.5957 15.0614C12.7275 15.6523 11.5548 16.0159 10.1139 16.0159C7.45252 16.0159 5.19569 14.2409 4.35478 11.9727H1.41846V14.5682C2.71387 17.1523 6.12751 19.9995 10.1139 19.9995Z" fill="#34A853" />
			<path d="M4.35479 11.9727C4.15478 11.3818 4.04114 10.75 4.04114 10.0005C4.04114 9.25091 4.15478 8.61818 4.34114 8.02727V5.43182H1.41846C0.522961 7.15 0 8.525 0 10.0005C0 11.4759 0.522961 12.8509 1.41846 14.5682L4.35479 11.9727Z" fill="#FBBC05" />
			<path d="M10.1139 3.98409C11.5048 3.98409 12.9093 4.49318 13.9548 5.49318L16.4957 3.03182C15.1139 1.70682 12.8275 0 10.1139 0C6.12751 0 2.71387 2.84773 1.41846 5.43182L4.34114 8.02727C5.19569 5.75909 7.45252 3.98409 10.1139 3.98409Z" fill="#EA4335" />
		</svg>
	);
	const ProfileIcon = () => (
		<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M12.3327 13C12.3327 11.1591 9.94487 9.66667 6.99935 9.66667C4.05383 9.66667 1.66602 11.1591 1.66602 13M6.99935 7.66667C5.1584 7.66667 3.66602 6.17428 3.66602 4.33333C3.66602 2.49238 5.1584 1 6.99935 1C8.8403 1 10.3327 2.49238 10.3327 4.33333C10.3327 6.17428 8.8403 7.66667 6.99935 7.66667Z" stroke="#71717A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);

	const LogoutIcon = () => (
		<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M6.99935 9.0013L8.99935 7.0013M8.99935 7.0013L6.99935 5.0013M8.99935 7.0013H1.66602M4.99935 3.83369V3.80143C4.99935 3.05469 4.99935 2.68105 5.14467 2.39583C5.2725 2.14495 5.47633 1.94112 5.72721 1.81329C6.01243 1.66797 6.38608 1.66797 7.13281 1.66797H10.1995C10.9462 1.66797 11.3191 1.66797 11.6043 1.81329C11.8552 1.94112 12.0597 2.14495 12.1875 2.39583C12.3327 2.68077 12.3327 3.05396 12.3327 3.79924V10.2037C12.3327 10.949 12.3327 11.3216 12.1875 11.6066C12.0597 11.8574 11.8552 12.0616 11.6043 12.1895C11.3193 12.3346 10.9467 12.3346 10.2014 12.3346H7.13062C6.38534 12.3346 6.01215 12.3346 5.72721 12.1895C5.47633 12.0616 5.2725 11.8572 5.14467 11.6064C4.99935 11.3211 4.99935 10.948 4.99935 10.2013V10.168" stroke="#71717A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);


	const OneTapAuth = ({ username }) => {
		const dispatch = useDispatch();

		useGoogleOneTapLogin({
			onSuccess: async (credentialResponse) => {
				console.log("Google One Tap credential received:", credentialResponse);

				try {
					const backendResponse = await authAPI.googleOneTapSignin(
						credentialResponse.credential,
						username
					);

					if (backendResponse.success && backendResponse.user) {
						dispatch(setLoginSuccess({ user: backendResponse.user }));
						dispatch(
							setUserData({
								user_id: backendResponse.user.user_id || "",
								email: backendResponse?.user?.email || "",
								role: backendResponse.user.role || "",
								full_name: backendResponse.user.full_name || "",
								profile_url:
									backendResponse.user.profile_url ||
									"/assets/default-image.jpg",
								username: backendResponse.user.username || "",
								auth_provider:
									backendResponse.user.auth_provider || "Google",
							})
						);
						dispatch(
							setUserDetails({
								fullName: backendResponse.user.full_name || "",
								email: backendResponse?.user?.email || "",
							})
						);
					} else {
						dispatch(
							setLoginFailure(
								backendResponse.message || "One Tap Sign-In failed."
							)
						);
					}
				} catch (error) {
					console.error("Error during One Tap sign in:", error);
					dispatch(
						setLoginFailure(
							error.message || "An error occurred during sign-in."
						)
					);
				}
			},
			onError: () => {
				console.warn("Google One Tap failed");
				dispatch(setLoginFailure("Google One Tap failed"));
			},
			promptMomentNotification: (notification) => {
				console.log("One Tap prompt moment:", notification);
				if (notification.getNotDisplayedReason()) {
					console.warn(
						"Prompt not displayed:",
						notification.getNotDisplayedReason()
					);
				}
				if (notification.getSkippedReason()) {
					console.log("Prompt skipped:", notification.getSkippedReason());
				}
				if (notification.getDismissedReason()) {
					console.log("Prompt dismissed:", notification.getDismissedReason());
				}
			},
		});

		return null;
	};


	const AuthDropdown = () => {
		const dispatch = useDispatch();
		const { isAuthenticated, profile_url, auth_provider } = useSelector((state) => state.auth);
		const [isOpen, setIsOpen] = useState(false);

		const profileImage = profile_url || '/assets/default-image.jpg';

		const handleLogout = () => {
			dispatch(logoutUser());
			setIsOpen(false);
			// When user logs out, disable auto-select for the next visit
			if (window.google) {
				window.google.accounts.id.disableAutoSelect();
			}
		};

		if (!isAuthenticated || auth_provider !== 'Google') {
			return <OneTapAuth username={username} />;
		}

		return (
			<div className="relative flex items-center justify-center">
				<button onClick={() => setIsOpen(!isOpen)}>
					<img
						src={profileImage}
						alt="User Profile"
						className="w-8 h-8 rounded-full object-cover ring-2 ring-offset-1 ring-black/10"
						style={{ boxShadow: "0px 0px 0px 2px #00000040" }}
					/>
				</button>

				{isOpen && (
					<div className="absolute top-full right-0 mt-3 w-[111px] bg-white rounded-[14px] shadow-lg p-2 z-20">
						<ul className="space-y-1">
							{/* <li>
                            <a href="/profile" className="flex items-center gap-2 p-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
                                <ProfileIcon /> Profile
                            </a>
                        </li> */}
							<li>
								<button onClick={handleLogout} className="flex items-center w-full gap-2 p-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
									<LogoutIcon /> Log out
								</button>
							</li>
						</ul>
					</div>
				)}
			</div>
		);
	};


	const renderHeaderContent = () => {
		if (!design || !webPage)
			return <div className="text-center py-4">Loading...</div>;

		const bannerImageUrl = design?.banner_mediaUrl || design?.banner_source_url || "";
		const profileImage = webPage.profile_url || "/assets/default-image.jpg";

		let layout = design?.header_design?.Layout || "classic";
		if (layout === "banner" && !bannerImageUrl) {
			layout = "classic";
		}
		if (layout === "imaged" && (!profileImage || profileImage.includes("default-image"))) {
			layout = "classic";
		}

		const headerTextColor = design?.page_props?.["header-text-icons"] || "#374151";
		const textShadow = "0 1px 3px rgba(0,0,0,0.4)";

		// Calculate optimal social icons layout
		const calculateSocialIconsLayout = (icons) => {
			if (!Array.isArray(icons) || icons.length === 0) return { firstRow: [], secondRow: [] };

			const enabledIcons = icons.filter(icon => icon?.enabled);
			const n = enabledIcons.length;

			// If 4 or fewer icons, put them all in one row
			if (n <= 4) {
				return { firstRow: enabledIcons, secondRow: [] };
			}

			// If more than 4 icons, split into two rows
			if (n % 2 === 0) {
				// Even number: n/2 on each row
				const half = n / 2;
				return {
					firstRow: enabledIcons.slice(0, half),
					secondRow: enabledIcons.slice(half)
				};
			} else {
				// Odd number: (n/2 + 1) on first row, n/2 on second row
				const firstRowCount = Math.ceil(n / 2);
				return {
					firstRow: enabledIcons.slice(0, firstRowCount),
					secondRow: enabledIcons.slice(firstRowCount)
				};
			}
		};

		const { firstRow, secondRow } = calculateSocialIconsLayout(webPage?.social_icons);

		const socialIconsDisplay = (
			<div className={`flex flex-col items-center gap-2 my-4 ${layout === "compact" ? "items-start" : "items-center"}`}>
				{/* First row */}
				{firstRow.length > 0 && (
					<div className="flex items-center gap-3 justify-center">
						{firstRow.map((icon, idx) => renderSocialIcon(icon, idx))}
					</div>
				)}
				{/* Second row */}
				{secondRow.length > 0 && (
					<div className="flex items-center gap-3 justify-center">
						{secondRow.map((icon, idx) => renderSocialIcon(icon, idx + firstRow.length))}
					</div>
				)}
			</div>
		);

		return (
			<>
				<div className="relative w-full max-w-[520px] mx-auto">
					{/* --- START OF CHANGES --- */}

					{/* MODIFIED: Banner container is now relative to position the profile image */}
					{layout === "banner" && (
						<div className="relative">
							<div className="w-full aspect-[16/6] min-h-[120px] max-h-[200px]">
								<img src={bannerImageUrl} alt="Banner" className="w-full h-full object-cover" />
							</div>
							{/* ADDED: Absolutely positioned profile image that overlaps the banner bottom */}
							<div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-20">
								<img
									src={profileImage}
									alt="Profile"
									className="w-24 h-24 rounded-full object-cover ring-2 ring-white"
									style={{ boxShadow: "0px 0px 0px 6px rgba(0,0,0,0.25)" }}
								/>
							</div>
						</div>
					)}

					{/* NO CHANGE: Imaged layout is untouched */}
					{layout === "imaged" && (
						<div className="absolute top-0 left-0 w-full h-[500px]">
							<img
								src={profileImage}
								alt="Profile"
								className="w-full h-full object-cover"
								style={{
									WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
									WebkitMaskRepeat: "no-repeat",
									WebkitMaskSize: "100% 100%",
									maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
									maskRepeat: "no-repeat",
									maskSize: "100% 100%",
								}}
							/>
						</div>
					)}

					<div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-4">
						<div>
							{webPage?.page_settings?.showSubscribe && (
								isSubscribed ? (
									<AnimatedActionButton text="Subscribed" isDisabled={true} style={getButtonStyle()} padding="px-6 py-2" />
								) : (
									<AnimatedActionButton text="Subscribe" onClick={handleSubscribeClick} isDisabled={false} style={getButtonStyle()} padding="px-6 py-2" />
								)
							)}
						</div>
						<div className="flex gap-2">
							{/* {webPage?.page_settings?.showPWA && (
									<button className={`flex items-center justify-center w-8 h-8 `}
										style={{
											backgroundColor: 'white',
											borderRadius: '16px',
											color: getButtonStyle().color,
										}}
									>
										<Download size={18} />
									</button>
								)} */}
							{webPage?.page_settings?.showShareButton && (
								<button className="flex items-center justify-center w-10 h-10 md:w-8 md:h-8" onClick={() => handleShare()} style={{ backgroundColor: "#FFFFFF", borderRadius: "16px" }}>
									<Share2 size={18} />
								</button>
							)}
							<AuthDropdown />
						</div>
					</div>

					<div
						className={`relative z-10 flex flex-col items-center w-full ${layout === 'banner' ? 'pt-8' : layout === 'imaged' ? 'pt-[300px]' : 'pt-16'}`}
					>
						{layout === 'compact' ? (
							<div className="rounded-2xl w-full px-4">
								<div className="flex items-start gap-4 pl-3">
									<div className="flex-shrink-0">
										<img src={profileImage} alt="Profile" className="w-20 h-20 rounded-full object-cover" />
									</div>
									<div className="flex flex-col items-start text-left flex-1 min-w-0 mt-1 px-8">
										{webPage?.title && (<h1 className="font-semibold break-words w-full" style={{ fontSize: "18px", color: headerTextColor, fontFamily: getTextStyle("titles").fontFamily }}>{webPage?.title || displayUsername}</h1>)}
										{webPage?.description && (<p className="font-medium break-words w-full text-sm mt-1" style={{ color: headerTextColor, fontFamily: getTextStyle("subtitles").fontFamily }}>{webPage.description}</p>)}
									</div>
								</div>
								<div className="w-full mt-2">{socialIconsDisplay}</div>
							</div>
						) : (
							<>
								<div className="flex flex-col items-center text-center">
									{layout !== "imaged" && layout !== "banner" && (
										<img src={profileImage} alt="Profile" className="w-24 h-24 rounded-full object-cover ring-2 ring-white" style={{ boxShadow: "0px 0px 0px 6px rgba(0,0,0,0.25)" }} />
									)}
									<div className={`${layout === 'classic' ? 'mt-4' : 'mt-10'} flex flex-col items-center justify-center`}>
										<h1
											className="font-semibold z-10 text-center break-words break-all px-4 w-full max-w-full overflow-hidden"
											style={{
												fontSize: "18px",
												color: headerTextColor,
												fontFamily: getTextStyle("titles").fontFamily,
											}}
										>
											{webPage?.title || displayUsername}
										</h1>

										{webPage?.description && (
											<p
												className="font-medium z-10 text-center break-words break-all px-4 text-sm mt-1 w-full max-w-full overflow-hidden"
												style={{
													color: headerTextColor,
													fontFamily: getTextStyle("subtitles").fontFamily,
												}}
											>
												{webPage.description}
											</p>
										)}

									</div>
								</div>
								{socialIconsDisplay}
							</>
						)}

						{!currentView.startsWith("Album-") && webPage?.page_settings?.showPixtab && (
							<TabsSection activeTab={activeTab} setActiveTab={(key) => { setActiveTab(key); if (key === "Pix") handlePixTabClick(); }} design={design} />
						)}
					</div>
					{/* --- END OF CHANGES --- */}
				</div>
				{currentView.startsWith("Album-") && (
					<div className="p-2">
						<button onClick={handleBack} className="flex items-start gap-2 text-sm" style={getButtonStyle()}>
							<ChevronLeft className="w-4 h-4" /> Back to Pix
						</button>
					</div>
				)}
			</>
		);
	};
	if (pageStatus === "loading") {
		return <ProfilePageSkeleton />;
	}

	if (pageStatus === "not_found") {
		return <UserNotFound username={username} />;
	}
	if (pageStatus === "inactive") {
		return <InactivePage username={username} />;
	}


	return (
		<ErrorBoundary>
			{webPage && (
				<SEOMetadata
					title={webPage.title || username}
					description={webPage.description || `Check out ${username}'s profile on Social Address.`}
					imageUrl={webPage.profile_url}
					url={window.location.href}
				/>
			)}
			<div className="min-h-screen relative" style={getBackgroundStyle()}>
				{renderInitialPopup()}
				{renderBackground()}
				<div className="relative z-10 ">
					{design?.appearance?.background === "dual_color" &&
						!currentView.startsWith("Album-") &&
						activeTab !== "Pix" ? (
						<div
							className="min-h-screen relative md:py-10"
							style={
								window.innerWidth >= 520
									? getBackgroundStyle()
									: { backgroundColor: "transparent" }
							}
						>
							<div
								className="max-w-[520px] mx-auto relative inset-x-0 z-40 rounded-none sm:rounded-[20px] overflow-hidden"
								style={{
									backgroundColor: Array.isArray(design?.page_props?.background)
										? design.page_props.background[0]
										: design.page_props.background
								}}
							>
								<header className="mb-4 relative z-20">
									{renderHeaderContent()}
								</header>
								<div className="">
									<main className="flex-1 ">
										<div
											style={getContentAreaStyle(
												currentView.startsWith("Album-") || activeTab === "Pix"
											)}
											className="px-8"
										>
											{currentView.startsWith("Album-") ? (
												loading ? (
													<div className="text-center py-4">Loading album...</div>
												) : albumContent.length === 0 ? (
													<div className="text-center py-4">
														No content in this album
													</div>
												) : (
													<Masonry
														key={albumContent.length}
														breakpointCols={breakpointColumnsObj}
														className="flex w-auto -ml-4"
														columnClassName="pl-2 bg-clip-padding"
													>
														{albumContent.map((item) => renderContentItem(item))}
													</Masonry>
												)
											) : activeTab === "Pix" ? (
												<>
													{error ? (
														<div className="text-center text-red-600 py-4">
															{error}
														</div>
													) : pixContent.length === 0 && (loading || isPixLoadingMore) ? (
														<div className="px-10">
															<Masonry
																key={pixContent.length}
																breakpointCols={breakpointColumnsObj}
																className="flex w-auto -ml-4"
																columnClassName="pl-2 bg-clip-padding"
															>
																<PixSkeleton />
															</Masonry>
														</div>
													) : pixContent.length === 0 ? (
														<div className="text-center py-4">
															No content available
														</div>
													) : (
														<Masonry
															key={pixContent.length}
															breakpointCols={breakpointColumnsObj}
															className="flex w-auto -ml-4"
															columnClassName="pl-2 bg-clip-padding"
														>
															{pixContent.map((item) => renderContentItem(item))}
														</Masonry>
													)}
													{pixHasMore && (
														<div ref={loadMorePixRef} className="text-center py-4">
															{isPixLoadingMore && (
																<div className="px-10">
																	<Masonry
																		breakpointCols={breakpointColumnsObj}
																		className="flex w-auto -ml-4"
																		columnClassName="pl-2 bg-clip-padding"
																	>
																		<PixSkeleton />
																	</Masonry>
																</div>
															)}
														</div>
													)}
												</>
											) : (
												<div className="content-container">{renderHomeContent()}</div>
											)}
										</div>
									</main>
								</div>
							</div>
						</div>
					) : (
						<>
							<header className="mb-4 relative z-20 ">
								{renderHeaderContent()}
							</header>
							<div className="px-10">
								<main className="flex-1">
									<div
										style={getContentAreaStyle(
											currentView.startsWith("Album-") || activeTab === "Pix"
										)}
										className={`
																	${currentView.startsWith("Album-") || activeTab === "Pix"
												? "w-full"
												: "max-w-[464px]"}
																`}
									>
										{currentView.startsWith("Album-") ? (
											loading ? (
												<div className="text-center py-4">Loading album...</div>
											) : albumContent.length === 0 ? (
												<div className="text-center py-4">
													No content in this album
												</div>
											) : (
												<>
													<Masonry
														key={albumContent.length}
														breakpointCols={breakpointColumnsObj}
														className="flex w-auto -ml-4"
														columnClassName="pl-2 bg-clip-padding"
													>
														{albumContent.map((item) => renderContentItem(item))}
													</Masonry>
												</>
											)
										) : activeTab === "Pix" ? (
											<>
												{error ? (
													<div className="text-center text-red-600 py-4">
														{error}
													</div>
												) : pixContent.length === 0 && (loading || isPixLoadingMore) ? (
													<div className="px-10">
														<Masonry
															breakpointCols={breakpointColumnsObj}
															className="flex w-auto -ml-4"
															columnClassName="pl-2 bg-clip-padding"
														>
															<PixSkeleton />
														</Masonry>
													</div>
												) : pixContent.length === 0 ? (
													<div className="text-center py-4">
														No content available
													</div>
												) : (
													<Masonry
														key={pixContent.length}
														breakpointCols={breakpointColumnsObj}
														className="flex w-auto -ml-4"
														columnClassName="pl-2 bg-clip-padding"
													>
														{pixContent.map((item) => renderContentItem(item))}
													</Masonry>
												)}
												{/* IMPORTANT: This is the ref-assigned div for the observer. */}
												{/* We only render a loading indicator inside it if hasMore is true. */}
												{/* The div itself is always there to be observed, but it's empty when not loading. */}
												{pixHasMore && (
													<div ref={loadMorePixRef} className="text-center py-4">
														{isPixLoadingMore && (
															<div className="px-10">
																<Masonry
																	breakpointCols={breakpointColumnsObj}
																	className="flex w-auto -ml-4"
																	columnClassName="pl-2 bg-clip-padding"
																>
																	<PixSkeleton />
																</Masonry>
															</div>
														)}
													</div>
												)}
											</>
										) : (
											<>
												{renderHomeContent()}
											</>
										)}
									</div>
								</main>
							</div>
						</>
					)}
				</div>
				{renderFullScreenView()}
				{renderShareModal()}
				{renderLoginPromptModal()}
				{!webPage?.page_settings?.HideSocialIcon && <Watermark displayUsername={displayUsername} isModalOpen={showShareModal || showSubscribeModal || !!selectedItem} />}
				{renderSubscribeModal()}
				{showCopyTooltip && (
					<div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-sm px-4 py-2 rounded shadow-lg">
						Link copied to clipboard!
					</div>
				)}
			</div>
		</ErrorBoundary>
	);
};

export default UserProfilePage;
