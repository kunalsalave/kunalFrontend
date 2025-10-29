import { useState, useRef } from 'react';
import { Search, Bell, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import NavBar from '../components/NavBar.jsx';
import { useNavigate } from "react-router-dom";
import FAQ from '../components/Landingpage/FAQ.jsx';
import Footer from '../components/Landingpage/Footer';


export default function MergedTemplates() {
  const profile = {
    profileName: 'John Doe',
    profileImage: null,
    avatar: null
  };
  const navigate = useNavigate();

  // const navigate = (path) => {
  //   console.log('Navigating to:', path);
  //   alert(`Would navigate to: ${path}`);
  // };

  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPricingSelector, setShowPricingSelector] = useState(false);
  const [showError, setShowError] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollContainerRef = useRef(null);

  const categories = [
    'All', 'Education', 'Health and Wellness', 'Fashion', 'Influencer & creator',
    'Small Business', 'Music', 'Social media', 'Sports', 'E-commerce'
  ];

  const socialIcons = [
    { name: 'Facebook', src: '/assets/Icons/Facebookicon.svg', url: 'https://www.facebook.com' },
    { name: 'Instagram', src: '/assets/Icons/Instagramicon.svg', url: 'https://www.instagram.com' },
    { name: 'Twitch', src: '/assets/Icons/Twitchiconn.svg', url: 'https://www.twitch.tv' },
    { name: 'YouTube', src: '/assets/Icons/Youtubeicon.svg', url: 'https://www.youtube.com' }
  ];

  const templates = [
    {
      id: 1, name: 'Sports Dark', category: 'Sports', backgroundImage: '/assets/Backgrounds.svg',
      profileName: profile?.profileName || 'John Doe', profileTitle: 'Basketball player',
      profileImage: profile?.profileImage || profile?.avatar,
      sections: ['Basket academy', 'Upcoming championships', 'Subscribe YouTube'],
      featured: ['Gray and white Sneakers', 'Green and black sneakers']
    },
    {
      id: 2, name: 'Fashion Teal', category: 'Fashion', backgroundImage: '/assets/Background-1.svg',
      profileName: profile?.profileName || 'John Doe', profileTitle: 'A fashion model and Content Creator',
      profileImage: profile?.profileImage || profile?.avatar,
      sections: ['Meet ups', 'Instagram', 'Fashion Blog', 'Style Guide'],
      featured: ['Top 08 Fashion Tips']
    },
    {
      id: 3, name: 'Fashion Lavender', category: 'Fashion', backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      profileName: profile?.profileName || 'John Doe', profileTitle: 'A fashion model and Content Creator',
      profileImage: profile?.profileImage || profile?.avatar,
      sections: ['Meet ups', 'Instagram', 'Portfolio', 'Bookings'],
      featured: ['Top 08 Fashion Tips']
    },
    {
      id: 4, name: 'Music Vibrant', category: 'Music', backgroundImage: '/assets/Yellow_backgrnd.svg',
      profileName: profile?.profileName || 'John Doe', profileTitle: 'Music Producer & DJ',
      profileImage: profile?.profileImage || profile?.avatar,
      sections: ['Latest Tracks', 'Spotify', 'SoundCloud', 'Upcoming Shows'],
      featured: ['Featured Album']
    },
    {
      id: 5, name: 'Business Pro', category: 'Small Business', backgroundImage: '/assets/Black-backgnd.svg',
      profileName: profile?.profileName || 'John Doe', profileTitle: 'Business Consultant',
      profileImage: profile?.profileImage || profile?.avatar,
      sections: ['Services', 'Contact', 'LinkedIn', 'Book Consultation'],
      featured: ['Latest Projects']
    },
    {
      id: 6, name: 'Health & Wellness', category: 'Health and Wellness', backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      profileName: profile?.profileName || 'John Doe', profileTitle: 'Fitness Coach & Nutritionist',
      profileImage: profile?.profileImage || profile?.avatar,
      sections: ['Workout Plans', 'Nutrition Guide', 'Book Session', 'YouTube Channel'],
      featured: ['Student Success Stories']
    }
  ];

  const filteredTemplates = templates.filter(template =>
    (selectedCategory === 'All' || template.category === selectedCategory) &&
    (searchQuery === '' ||
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const containerWidth = scrollContainerRef.current.clientWidth;
      scrollContainerRef.current.scrollBy({ left: -containerWidth, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const containerWidth = scrollContainerRef.current.clientWidth;
      scrollContainerRef.current.scrollBy({ left: containerWidth, behavior: 'smooth' });
    }
  };

  const handleTemplateSelect = (templateId) => {
    setSelectedTemplate(templateId);
  };

  const handleNext = () => {
    if (!selectedTemplate) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }
    if (isProcessing) return;
    setIsProcessing(true);
    setShowError(false);
    try {
      navigate("/signup/SignupPricingSelector");
    } catch (error) {
      console.error('Navigation error:', error);
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setTimeout(() => setIsProcessing(false), 1000);
    }
  };

  if (showPricingSelector) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">SignupPricingSelector Component</h2>
          <p className="text-gray-600 mb-6">Your pricing selector component will be rendered here</p>
          <button
            onClick={() => setShowPricingSelector(false)}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to Templates
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative bg-purple-50 xl:mt-[40px]">
      <NavBar setMenuOpen={setIsMenuOpen} />
     

      <div
        // className="w-full flex 2xl:mt-[80px] items-center justify-center px-4 bg-hero-purple-radial max-sm:mt-[20px] pt-10 py-4 h-auto"
        className="w-full flex 2xl:mt-[80px] items-center justify-center  bg-hero-purple-radial max-sm:mt-[20px]  h-auto"
        style={{
          height: '528px',
          //  background: 'radial-gradient(45.66% 81.17% at 45.66% 55.86%, #F15A47 13.95%, #EF4965 70.04%)',
        }}
      > 
        <div
          className="flex flex-col font-Causten items-center justify-center text-center mx-auto max-w-8xl "
          style={{ gap: '1.5rem' }}
        >
          <h2 className="font-Causten text-white text-2xl sm:text-3xl md:text-[48px] font-bold px-4 pt-[50px] text-center 3xl:text-7xl">
            <span className="font-Causten block mb-4">Explore & Customize Your</span>
            <span className="font-Causten block">Perfect SocialAddress Template</span>
          </h2>
          {/* <p className="font-Causten text-white text-sm sm:text-base md:text-[18px] max-w-[55vw] opacity-95 leading-relaxed px-4 font-light 3xl:text-3xl"> */}
            <p className="w-[55%] text-white max-sm:w-[330px] text-sm sm:text-base md:text-[18px]  opacity-95 leading-relaxed px-4 font-light font-Causten 3xl:text-2xl  ">
            Browse a wide range of professionally crafted templates made for influencers, entrepreneurs, and businesses. Each template is fully customizable, allowing you to match your brand's colors, style, and tone. Just pick, personalize, and publish your stunning SocialAddress page in minutes—no coding, no hassle.

          </p>
          {/* <button onClick={() => navigate("/signup")} className="font-Causten bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors duration-200 flex items-center gap-2">
            Try Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button> */}
          <button onClick={() => navigate("/signup")} className= 'flex justify-between items-center  bg-black text-white  w-[135px] h-[48px]  3xl:w-[180px] 3xl:h-[68px] text-[16px] 3xl:text-[24px] font-[400] py-[12px] max-sm:py-[5px] px-[24px] max-sm:px-[15px] max-sm:w-[100px] max-sm:h-[30px] max-sm:text-[12px] rounded-[12px] onClick={() => navigate("/signup")}'>
                     Try Now
                     <svg  viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className=' 3xl:h-[24px] 3xl:w-[24px] w-[20px] h-[20px]'>
<path d="M4.66699 10H16.3337M16.3337 10L11.3337 5M16.3337 10L11.3337 15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


          </button>
        </div>
      </div>
      {/* Main content wrapper */}
      <div className="relative z-10 min-h-screen">
        {/* Improved background with natural fade gradient - starts from very top */}
        <div className="absolute  w-full overflow-hidden">
          {/* Main gradient background */}
          <div 
            className="absolute top-0 left-0 right-0 w-full ]"
            style={{
              // background: 'linear-gradient(to right, rgb(230,232,255), rgb(251,219,226))',
              height: '680px',
              zIndex: 0,
            }}
          />
          
          {/* Soft fade-out gradient overlay */}
          {/* <div 
            className="absolute top-0 left-0 right-0 w-full bg-purple-50"
            style={{
              // background: 'linear-gradient(to bottom, rgba(255,255,255,0) 60%, rgba(255,255,255,1) 100%)',
              // background:'#FFF6F6',
              height: '680px',
              zIndex: 1,
            }}
          />
          
          
          </div>*/} 
        </div> 

     
   
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 pt-16 max  pb-12 bg-purple-50">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-64 flex-shrink-0">
            <h2 className="font-Causten text-xl font-bold mb-4">Categories</h2>
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="Search template"
                className="font-Causten w-full pl-8 pr-3 py-2 text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-sm bg-gray-50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-2.5 top-2.5 text-gray-400 h-5 w-5" />
            </div>
            <div className="flex flex-wrap gap-2 mb-3 ">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`font-Causten px-3 py-1.5 rounded-full text-sm transition-all duration-300 3xl:text-xl ${
                    selectedCategory === category ? 'bg-black text-white scale-105' : 'bg-gray-50 text-gray-800 hover:bg-gray-100'
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="mt-6">
              <button className="text-black text-sm flex items-center hover:underline transition-all duration-300 hover:translate-x-1">
                See more <span className="ml-1">›</span>
              </button>
            </div>
          </div>
          <div className="flex-1">
            <div className="md:hidden relative">
              <button
                onClick={scrollLeft}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={scrollRight}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
              <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto scrollbar-hide pb-4 px-8 snap-x snap-mandatory"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitScrollbar: { display: 'none' } }}
              >
                {filteredTemplates.map((template) => (
                  <div
                    key={template.id}
                    className={`group relative cursor-pointer transition-all duration-300 flex-shrink-0 w-full flex justify-center snap-center ${
                      selectedTemplate === template.id ? 'transform scale-105 shadow-2xl' : 'hover:transform hover:scale-102 hover:shadow-lg'
                    }`}
                    onClick={() => handleTemplateSelect(template.id)}
                  >
                    {selectedTemplate === template.id && (
                      <div className="absolute -top-2 -right-2 z-20 bg-green-500 text-white rounded-full w-7 h-7 flex items-center justify-center shadow-lg border-2 border-white">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                    <div
                      className={`h-[450px] w-[250px] rounded-lg overflow-hidden shadow-md relative ${
                        selectedTemplate === template.id ? 'ring-4 ring-green-400 ring-opacity-60' : ''
                      }`}
                      style={{
                        background: template.backgroundImage.startsWith('linear-gradient') ? template.backgroundImage : `url(${template.backgroundImage})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                      }}
                    >
                      <div className="h-full w-full mx-auto relative flex flex-col items-center justify-start pt-8 pb-6 px-4 z-10">
                        <div className="absolute top-3 left-0 right-0 flex justify-between px-3">
                          <button className="bg-black bg-opacity-50 text-white rounded-full p-1.5 flex items-center transition-all duration-300 hover:bg-opacity-70">
                            <Bell size={12} />
                            <span className="ml-1 text-xs">Subscribe</span>
                          </button>
                          <button className="bg-black bg-opacity-50 text-white rounded-full p-1.5 transition-all duration-300 hover:bg-opacity-70">
                            <Share2 size={12} />
                          </button>
                        </div>
                        <div className="flex flex-col items-center mb-4">
                          <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden mb-3">
                            {template.profileImage ? (
                              <img src={template.profileImage} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                                <svg width="32" height="32" viewBox="0 0 60 60" fill="white">
                                  <circle cx="30" cy="20" r="16" fill="currentColor"/>
                                  <path d="M10 60 Q10 42.5 30 42.5 Q50 42.5 50 60 L10 60 Z" fill="currentColor"/>
                                </svg>
                              </div>
                            )}
                          </div>
                          <h3 className="text-white text-xs font-semibold text-center">{template.profileName}</h3>
                          <p className="text-white text-xs opacity-90 text-center px-2">{template.profileTitle}</p>
                        </div>
                        <div className="flex space-x-2 mb-4">
                          {socialIcons.map((icon, index) => (
                            <a
                              key={index}
                              href={icon.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:opacity-75 hover:scale-110 transition-all duration-200"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <img
                                src={icon.src}
                                alt={icon.name}
                                className="w-4 h-4 object-contain"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  const fallback = document.createElement('div');
                                  fallback.className = 'w-4 h-4 rounded-full bg-white bg-opacity-70 flex items-center justify-center text-xs font-bold text-gray-700';
                                  fallback.textContent = icon.name.charAt(0);
                                  e.target.parentNode.appendChild(fallback);
                                }}
                              />
                            </a>
                          ))}
                        </div>
                        <div className="flex space-x-1.5 mb-4">
                          <button className="bg-white rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 hover:scale-105 transform">Links</button>
                          <button className="bg-white bg-opacity-20 text-white rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 hover:bg-opacity-40 transform hover:scale-105">Shop</button>
                          <button className="bg-white bg-opacity-20 text-white rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 hover:bg-opacity-40 transform hover:scale-105">Pix</button>
                        </div>
                        <div className="w-full space-y-2 flex-1 flex flex-col justify-center">
                          {template.sections.map((section, idx) => (
                            <div key={idx} className="bg-white rounded-md py-2 text-center text-gray-800 text-xs font-medium transition-all duration-300 hover:shadow-md cursor-pointer">
                              {section}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className={`group relative cursor-pointer transition-all duration-300 ${
                    selectedTemplate === template.id ? 'transform scale-105 shadow-2xl' : 'hover:transform hover:scale-102 hover:shadow-lg'
                  }`}
                  onClick={() => handleTemplateSelect(template.id)}
                >
                  {selectedTemplate === template.id && (
                    <div className="absolute -top-2 -right-2 z-20 bg-green-500 text-white rounded-full w-7 h-7 flex items-center justify-center shadow-lg border-2 border-white">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                  <div
                    className={`h-[550px] w-full max-w-[280px] mx-auto rounded-lg overflow-hidden shadow-md relative ${
                      selectedTemplate === template.id ? 'ring-4 ring-green-400 ring-opacity-60' : ''
                    }`}
                    style={{
                      background: template.backgroundImage.startsWith('linear-gradient') ? template.backgroundImage : `url(${template.backgroundImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat'
                    }}
                  >
                    <div className="h-full w-full mx-auto relative flex flex-col items-center justify-start pt-12 pb-6 px-6 z-10">
                      <div className="absolute top-3 left-0 right-0 flex justify-between px-3">
                        <button className="bg-black bg-opacity-50 text-white rounded-full p-1.5 flex items-center transition-all duration-300 hover:bg-opacity-70">
                          <Bell size={12} className="sm:w-3.5 sm:h-3.5" />
                          <span className="ml-1 text-xs">Subscribe</span>
                        </button>
                        <button className="bg-black bg-opacity-50 text-white rounded-full p-1.5 transition-all duration-300 hover:bg-opacity-70">
                          <Share2 size={12} className="sm:w-3.5 sm:h-3.5" />
                        </button>
                      </div>
                      <div className="flex flex-col items-center mb-6">
                        <div className="w-20 h-20 rounded-full border-2 border-white overflow-hidden mb-3">
                          {template.profileImage ? (
                            <img src={template.profileImage} alt="Profile" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                              <svg width="40" height="40" viewBox="0 0 60 60" fill="white">
                                <circle cx="30" cy="20" r="16" fill="currentColor"/>
                                <path d="M10 60 Q10 42.5 30 42.5 Q50 42.5 50 60 L10 60 Z" fill="currentColor"/>
                              </svg>
                            </div>
                          )}
                        </div>
                        <h3 className="text-white text-sm font-semibold text-center">{template.profileName}</h3>
                        <p className="text-white text-xs opacity-90 text-center px-2">{template.profileTitle}</p>
                      </div>
                      <div className="flex space-x-3 mb-6">
                        {socialIcons.map((icon, index) => (
                          <a
                            key={index}
                            href={icon.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:opacity-75 hover:scale-110 transition-all duration-200"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <img
                              src={icon.src}
                              alt={icon.name}
                              className="w-5 h-5 object-contain"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                const fallback = document.createElement('div');
                                fallback.className = 'w-5 h-5 rounded-full bg-white bg-opacity-70 flex items-center justify-center text-xs font-bold text-gray-700';
                                fallback.textContent = icon.name.charAt(0);
                                e.target.parentNode.appendChild(fallback);
                              }}
                            />
                          </a>
                        ))}
                      </div>
                      <div className="flex space-x-2 mb-6">
                        <button className="bg-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:scale-105 transform">Links</button>
                        <button className="bg-white bg-opacity-20 text-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:bg-opacity-40 transform hover:scale-105">Shop</button>
                        <button className="bg-white bg-opacity-20 text-white rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:bg-opacity-40 transform hover:scale-105">Pix</button>
                      </div>
                      <div className="w-full space-y-2.5 mb-6 flex-1 flex flex-col justify-center">
                        {template.sections.map((section, idx) => (
                          <div key={idx} className="bg-white rounded-md py-3 text-center text-gray-800 text-xs font-medium transition-all duration-300 hover:shadow-md cursor-pointer">
                            {section}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No templates found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        </div>
        {/* <div className="text-center mt-12 px-4">
          {showError && (
            <div className="mb-4 p-3 bg-purple-100 border border-red-400 text-red-700 rounded-lg max-w-md mx-auto">
              <p className="text-sm font-medium">Please select a template to continue</p>
            </div>
          )}
          <button
            onClick={handleNext}
            disabled={!selectedTemplate || isProcessing}
            className={`px-20 py-5 rounded-full font-semibold text-xl shadow-lg transition-all duration-300 w-full sm:w-auto max-w-md ${
              selectedTemplate && !isProcessing
                ? 'bg-purple-600 text-white hover:bg-purple-700 hover:scale-105 transform cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
            }`}
          >
            {isProcessing ? 'Processing...' : 'Next'}
          </button>
          {!selectedTemplate && (
            <p className="text-gray-500 text-sm mt-2">Select a template above to continue</p>
          )}
        </div> */}
      </div>
      <div className="flex justify-center">
            <button className="font-Causten bg-gradient-to-r from-purple-500 to-pink-500 text-white text-base px-6 py-2 rounded-md hover:opacity-90 transition-opacity">
              See more Templates
            </button>
          </div>
      {/* <div className='max-sm:mt-[20px]'> */}
        <FAQ />
      {/* </div> */}
      <Footer />
    </div>
    </div>
  );
}