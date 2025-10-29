import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import Footer from '../components/Landingpage/Footer';
import { motion } from 'framer-motion';
import NavBar from '../components/NavBar';
import { useNavigate } from "react-router-dom";
// import HeroSection from '../components/HeroSection';

// Mock blog article data with 15 entries
const allBlogArticles = [
  // Original 6 blogs
  {
    id: 1,
    title: "Personalize your social address to reflect your true identity!",
    description: "Showcase all your important links.",
    image: "/assets/BlogSection/image.png",
    category: "Social Media"
  },
  {
    id: 2,
    title: "Personalize your social address to reflect your true identity!",
    description: "Showcase all your important links.",
    image: "/assets/BlogSection/image (1).png",
    category: "Strategy"
  },
  {
    id: 3,
    title: "Personalize your social address to reflect your true identity!",
    description: "Showcase all your important links.",
    image: "/assets/BlogSection/image (2).png",
    category: "Social Media"
  },
  {
    id: 4,
    title: "Personalize your social address to reflect your true identity!",
    description: "Showcase all your important links.",
    image: "/assets/BlogSection/image (3).png",
    category: "Social Media"
  },
  {
    id: 5,
    title: "Personalize your social address to reflect your true identity!",
    description: "Showcase all your important links.",
    image: "/assets/BlogSection/image (1).png",
    category: "Strategy"
  },
  {
    id: 6,
    title: "Personalize your social address to reflect your true identity!",
    description: "Showcase all your important links.",
    image: "/assets/BlogSection/image.png",
    category: "Social Media"
  },
  // Additional 9 blogs
  {
    id: 7,
    title: "5 Ways to Optimize Your Link-in-Bio for Better Conversions",
    description: "Learn how to increase engagement with smart optimization strategies.",
    image: "/assets/BlogSection/image (2).png",
    category: "Marketing"
  },
  {
    id: 8,
    title: "Why Every Creator Needs a Centralized Social Hub",
    description: "Build your online presence with a professional link management solution.",
    image: "/assets/BlogSection/image (3).png",
    category: "Creator Economy"
  },
  {
    id: 9,
    title: "Analytics That Matter: Track Your SocialAddress Performance",
    description: "Use data to understand your audience and improve engagement rates.",
    image: "/assets/BlogSection/image.png",
    category: "Analytics"
  },
  {
    id: 10,
    title: "Design Tips for a Stunning SocialAddress Profile",
    description: "Create a visually appealing profile that captures your brand essence.",
    image: "/assets/BlogSection/image (1).png",
    category: "Design"
  },
  {
    id: 11,
    title: "Monetization Strategies for Your Social Links Page",
    description: "Turn your followers into customers with these proven techniques.",
    image: "/assets/BlogSection/image (2).png",
    category: "Revenue"
  },
  {
    id: 12,
    title: "SocialAddress for Business: Corporate Solutions Explained",
    description: "How companies can leverage SocialAddress for team and brand management.",
    image: "/assets/BlogSection/image (3).png",
    category: "Business"
  },
  {
    id: 13,
    title: "The Psychology of Link Placement: What Works Best",
    description: "Scientific insights on organizing your links for maximum engagement.",
    image: "/assets/BlogSection/image.png",
    category: "Strategy"
  },
  {
    id: 14,
    title: "Integration Guide: Connect Your SocialAddress with All Platforms",
    description: "Seamlessly link your social media accounts for a unified online presence.",
    image: "/assets/BlogSection/image (1).png",
    category: "Technical"
  },
  {
    id: 15,
    title: "Case Study: How Influencers Grew Their Audience by 200%",
    description: "Real success stories from creators who optimized their social links.",
    image: "/assets/BlogSection/image (2).png",
    category: "Success Stories"
  },
  {
    id: 16,
    title: "Indian Aiirforce",
    description: "This is article about Airforce",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDUyGDV4lCRpVDMH5FaDjhfn93WV72xSjxcQ&s",
    category: "Social Media"
  }
];

const Blog = () => {
  const [visibleBlogs, setVisibleBlogs] = useState(6);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  // Extract unique categories from blog articles
  const categories = [
    'Education',
    'Health and Wellness',
    'Fashion',
    'Influencer & creator',
    'Small Business',
    'Music',
    'Social media',
    'Sports',
    'E-commerce',
    'See more >'
  ];

  // Filter blogs based on search query and category
  const filteredBlogs = allBlogArticles.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !activeCategory || activeCategory === 'See more >' ||
      blog.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
      (activeCategory.toLowerCase() === 'social media' && blog.category.toLowerCase().includes('social'));
    return matchesSearch && matchesCategory;
  });

  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate loading delay
    setTimeout(() => {
      setVisibleBlogs(16);
      setIsLoading(false);
    }, 800);
  };

  // This useEffect hook will scroll to the top when the component mounts
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  // Reset visible blogs when search/filter changes
  useEffect(() => {
    setVisibleBlogs(6);
  }, [searchQuery, activeCategory]);
  const navigate = useNavigate();
  return (
    <div
      className="min-h-screen flex flex-col bg-purple-50 font-Causten"
      style={{
        // background: 'linear-gradient(to right, rgb(230,232,255), rgb(251,219,226))',

        zIndex: 0
      }}
    >
      <div><NavBar /></div>



      <div
        className="w-full flex items-center justify-center px-4 bg-hero-purple-radial font-Causten "
        style={{
          height: '520px',
          //  background: 'radial-gradient(45.66% 81.17% at 45.66% 55.86%, #F15A47 13.95%, #EF4965 70.04%)',
        }}
      >
        <div
          className="flex flex-col items-center justify-center text-center mx-auto max-w-4xl font-Causten gap-[32px] max-sm:gap-[15px]"
          
        >


          <h2 className="text-white text-2xl sm:text-3xl md:text-[48px] font-bold px-4 pt-[50px] text-center font-Causten">
            <span className="block mb-1  font-Causten 2xl:text-[54px] ">Explore & Customize Your</span>
            <span className="block font-Causten 2xl:text-[54px] ">Perfect SocialAddress Template</span>
          </h2>
          <p className="text-white text-sm sm:text-base md:text-[18px] max-w-2xl opacity-95 leading-relaxed px-4 font-light font-Causten  ">
            Choose from a variety of professionally designed templates to create a stunning and personalized SocialAddress page. Whether you're an influencer, entrepreneur, or business, our templates are fully customizable to match your brand and style. Simply select a template, edit the content, and go live in minutes—no coding required!
          </p>
          {/* <button className="bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors duration-200 flex items-center gap-2">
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

      <div className="flex-grow">
        {/* Header Section with Animation */}
        <motion.header
          className="container mx-auto py-6 md:py-8 px-4"


          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

        </motion.header>

        {/* Search Functionality */}
        <motion.section
          className="container mx-auto px-4 mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="w-full max-w-[1312px] mx-auto">
            <div className="w-full flex flex-col gap-6 md:gap-8">
              {/* Search Input */}
              {/* <div className="flex justify-center">
                <div className="relative w-full max-w-[504px] ">
                  <input
                    type="text"
                    placeholder="Search template"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-12 pl-4 pr-20 sm:pr-32 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm text-sm sm:text-base"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-hero-purple-radial hover:from-purple-600 hover:to-purple-700 text-white px-3 sm:px-6 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
                    <Search size={16} />
                    <span className="hidden sm:inline">Search</span>
                  </button>
                </div>
              </div>  */}
         {/* <div className="w-full flex justify-center mt-6">
      <div className="flex items-center gap-[8px] w-full sm:w-1/2 max-w-xl">
        
        
        <input
          type="text"
          placeholder="Search template"
          className="w-full sm:w-[363px] px-4 py-2 rounded-xl border border-gray-300 focus:outline-none"
        />

        
        <button className="hidden sm:block px-6 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-purple-500 to-pink-500">
          Search
        </button>

        
        <button className="sm:hidden p-3 rounded-xl text-white bg-gradient-to-r from-purple-500 to-pink-500">
          <Search size={17} />
        </button>
      </div>
    </div> */}

<div className="w-full flex justify-center max-sm:mt-[-5px]">
  <div className="flex items-center gap-[8px] w-full sm:w-1/2 max-w-xl">
    
    {/* Input with SVG */}
    <div className="relative w-full sm:w-[363px]">
      <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
        {/* SVG icon */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z"
            stroke="#CCCCCC"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <input
        type="text"
        placeholder="Search template"
        className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:outline-none"
      />
    </div>

    {/* Desktop Button */}
    <button className="hidden sm:block px-6 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-purple-500 to-pink-500">
      Search
    </button>

    {/* Mobile Icon Button */}
    <button className="sm:hidden p-3 rounded-xl text-white bg-gradient-to-r from-purple-500 to-pink-500">
      <Search size={17} />
    </button>
  </div>
</div>


              {/* Category Filter Buttons */}
              <div className="font-Causten flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 min-h-[40px] items-start">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(activeCategory === category ? '' : category)}
                    className={`font-Causten px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-normal transition-all duration-200 border whitespace-nowrap ${activeCategory === category
                      ? 'bg-gray-900 text-white border-gray-900'
                      : 'bg-white/80 text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 backdrop-blur-sm'
                      }`}
                  // style={{ fontFamily: 'Roboto', lineHeight: '150%', letterSpacing: '0%' }}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Blog Articles Grid with Animation */}
        <section className="container mx-auto py-8 md:py-12 px-4 font-Causten">
          {filteredBlogs.length > 0 ? (
            <>
              <div className="font-Causten grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 ">
                {filteredBlogs.slice(0, visibleBlogs).map((article, index) => (
                  <Link to="/learn" key={article.id}>
                    <motion.div
                      className="bg-white font-Causten rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer "
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                      }}
                    >
                      <div className="h-48 sm:h-56 md:h-64 overflow-hidden font-Causten">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 font-Causten"
                        />
                      </div>
                      <div className="p-4 sm:p-6 font-Causten">
                        <h3 className="font-Causten text-lg sm:text-xl font-bold mb-2 hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-gray-600 mb-4 text-sm font-Causten sm:text-base line-clamp-3">
                          {article.description}
                        </p>
                        <div className="flex justify-between items-center flex-wrap gap-2 font-Causten">
                          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded font-Causten">
                            {article.category}
                          </span>
                          <span className="text-purple-600 hover:text-purple-600 hover:underline transition-colors duration-300 text-sm font-Causten">
                            Read more
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>

              {/* Load More Button */}
              {visibleBlogs < filteredBlogs.length && (
                <div className="flex justify-center mt-8 mb-[30px] md:mt-12">
                  <motion.button
                    onClick={handleLoadMore}
                    className="bg-hero-purple-radial text-white font-bold py-3 px-6 sm:px-8 rounded-full shadow-lg hover:shadow-xl disabled:opacity-70 font-Causten text-sm sm:text-base"
                    disabled={isLoading}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isLoading ? (
                      <div className="flex items-center font-Causten">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Loading more...
                      </div>
                    ) : (
                      "See More Blogs"
                    )}
                  </motion.button>
                </div>
              )}
            </>
          ) : (
            /* No Results Message */
            <motion.div
              className="text-center py-12 md:py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-gray-500 text-lg md:text-xl mb-4 font-Causten">No articles found</div>
              <p className="text-gray-400 text-sm md:text-base font-Causten">Try adjusting your search terms or category filters</p>
            </motion.div>
          )}
        </section>
      </div>

      {/* Footer Component */}
      <Footer />
    </div>
  );
};

export default Blog;


// ------------------------------------------------------------------------------------------------------------------------------------

// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { Search } from 'lucide-react';
// import Footer from '../components/Landingpage/Footer';
// import { motion } from 'framer-motion';
// import NavBar from '../components/NavBar';
// import { useNavigate } from "react-router-dom";

// // Fallback blog articles (keeping 5 as requested)
// const fallbackBlogArticles = [
//   {
//     id: 1,
//     title: "Personalize your social address to reflect your true identity!",
//     description: "Showcase all your important links.",
//     image: "/assets/BlogSection/image.png",
//     category: "Social Media"
//   },
//   {
//     id: 2,
//     title: "5 Ways to Optimize Your Link-in-Bio for Better Conversions",
//     description: "Learn how to increase engagement with smart optimization strategies.",
//     image: "/assets/BlogSection/image (1).png",
//     category: "Marketing"
//   },
//   {
//     id: 3,
//     title: "Why Every Creator Needs a Centralized Social Hub",
//     description: "Build your online presence with a professional link management solution.",
//     image: "/assets/BlogSection/image (2).png",
//     category: "Creator Economy"
//   },
//   {
//     id: 4,
//     title: "Analytics That Matter: Track Your SocialAddress Performance",
//     description: "Use data to understand your audience and improve engagement rates.",
//     image: "/assets/BlogSection/image (3).png",
//     category: "Analytics"
//   },
//   {
//     id: 5,
//     title: "Design Tips for a Stunning SocialAddress Profile",
//     description: "Create a visually appealing profile that captures your brand essence.",
//     image: "/assets/BlogSection/image.png",
//     category: "Design"
//   }
// ];

// const Blog = () => {
//   const [allBlogArticles, setAllBlogArticles] = useState(fallbackBlogArticles);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [visibleBlogs, setVisibleBlogs] = useState(6);
//   const [isLoading, setIsLoading] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [activeCategory, setActiveCategory] = useState('');

//   // Hardcoded JWT token
//   const JWT_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzU2OTkyMDE3LCJleHAiOjE3NTk1ODQwMTd9.XmNQJtIF5cW845Fvqc0IQ-QLf97NFbdNoq5oPvt-l74";

//   // Fetch blogs from Strapi
//   const fetchBlogsFromStrapi = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       const response = await fetch('http://localhost:1337/api/blogs', {
//         method: 'GET',
//         headers: {
//           'Authorization': `Bearer ${JWT_TOKEN}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const result = await response.json();
      
//       if (result.data && Array.isArray(result.data)) {
//         // Map Strapi data to our format
//         const strapiBlogArticles = result.data.map(item => ({
//           id: item.id,
//           title: item.title || "Untitled Blog",
//           description: item.description || "No description available",
//           image: item.image || "/assets/BlogSection/image.png", // fallback image
//           category: item.category || "General"
//         }));

//         // Merge Strapi data with fallback data
//         const mergedBlogs = [...strapiBlogArticles, ...fallbackBlogArticles];
//         setAllBlogArticles(mergedBlogs);
//       } else {
//         // Use fallback data if response structure is unexpected
//         setAllBlogArticles(fallbackBlogArticles);
//       }
//     } catch (err) {
//       console.error('Error fetching blogs from Strapi:', err);
//       setError(err.message);
//       // Use fallback data on error
//       setAllBlogArticles(fallbackBlogArticles);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Extract unique categories from blog articles
//   const categories = [
//     'Education',
//     'Health and Wellness',
//     'Fashion',
//     'Influencer & creator',
//     'Small Business',
//     'Music',
//     'Social media',
//     'Sports',
//     'E-commerce',
//     'See more >'
//   ];

//   // Filter blogs based on search query and category
//   const filteredBlogs = allBlogArticles.filter(blog => {
//     const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       blog.description.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesCategory = !activeCategory || activeCategory === 'See more >' ||
//       blog.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
//       (activeCategory.toLowerCase() === 'social media' && blog.category.toLowerCase().includes('social'));
//     return matchesSearch && matchesCategory;
//   });

//   const handleLoadMore = () => {
//     setIsLoading(true);
//     // Simulate loading delay
//     setTimeout(() => {
//       setVisibleBlogs(prev => Math.min(prev + 6, filteredBlogs.length));
//       setIsLoading(false);
//     }, 800);
//   };

//   // Fetch blogs on component mount
//   useEffect(() => {
//     fetchBlogsFromStrapi();
//   }, []);

//   // This useEffect hook will scroll to the top when the component mounts
//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth'
//     });
//   }, []);

//   // Reset visible blogs when search/filter changes
//   useEffect(() => {
//     setVisibleBlogs(6);
//   }, [searchQuery, activeCategory]);

//   const navigate = useNavigate();

//   return (
//     <div
//       className="min-h-screen flex flex-col bg-purple-50 font-Causten"
//       style={{
//         zIndex: 0
//       }}
//     >
//       <div><NavBar /></div>

//       <div
//         className="w-full flex items-center justify-center px-4 bg-hero-purple-radial font-Causten "
//         style={{
//           height: '520px',
//         }}
//       >
//         <div
//           className="flex flex-col items-center justify-center text-center mx-auto max-w-4xl font-Causten"
//           style={{ gap: '32px' }}
//         >
//           <h2 className="text-white text-2xl sm:text-3xl md:text-[48px] font-bold px-4 pt-[50px] text-center font-Causten">
//             <span className="block mb-4 font-Causten">Explore & Customize Your</span>
//             <span className="block font-Causten">Perfect SocialAddress Template</span>
//           </h2>
//           <p className="text-white text-sm sm:text-base md:text-[18px] max-w-2xl opacity-95 leading-relaxed px-4 font-light font-Causten">
//             Choose from a variety of professionally designed templates to create a stunning and personalized SocialAddress page. Whether you're an influencer, entrepreneur, or business, our templates are fully customizable to match your brand and style. Simply select a template, edit the content, and go live in minutes—no coding required!
//           </p>
//           <button onClick={() => navigate("/signup")} className="bg-black text-white px-[10px] py-4 rounded-[12px] hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 text-lg font-medium group max-sm:px-[7px] max-sm:py-[7px] max-sm:text-[15px] " >
//             Try Now
//             <svg
//               width="10"
//               height="10"
//               viewBox="0 0 16 16"
//               fill="none"
//               className="group-hover:translate-x-1 transition-transform duration-300"
//             >
//               <path
//                 d="M6 3L11 8L6 13"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>

//       <div className="flex-grow">
//         {/* Header Section with Animation */}
//         <motion.header
//           className="container mx-auto py-6 md:py-8 px-4"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//         </motion.header>

//         {/* Search Functionality */}
//         <motion.section
//           className="container mx-auto px-4 mb-8 md:mb-12"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.3 }}
//         >
//           <div className="w-full max-w-[1312px] mx-auto">
//             <div className="w-full flex flex-col gap-6 md:gap-8">
//               <div className="w-full flex justify-center max-sm:mt-[-5px]">
//                 <div className="flex items-center gap-[8px] w-full sm:w-1/2 max-w-xl">
//                   <div className="relative w-full sm:w-[363px]">
//                     <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
//                       <svg
//                         width="20"
//                         height="20"
//                         viewBox="0 0 20 20"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                       >
//                         <path
//                           d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z"
//                           stroke="#CCCCCC"
//                           strokeWidth="1.5"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         />
//                       </svg>
//                     </span>

//                     <input
//                       type="text"
//                       placeholder="Search template"
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:outline-none"
//                     />
//                   </div>

//                   <button className="hidden sm:block px-6 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-purple-500 to-pink-500">
//                     Search
//                   </button>

//                   <button className="sm:hidden p-3 rounded-xl text-white bg-gradient-to-r from-purple-500 to-pink-500">
//                     <Search size={17} />
//                   </button>
//                 </div>
//               </div>

//               {/* Category Filter Buttons */}
//               <div className="font-Causten flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 min-h-[40px] items-start">
//                 {categories.map((category) => (
//                   <button
//                     key={category}
//                     onClick={() => setActiveCategory(activeCategory === category ? '' : category)}
//                     className={`font-Causten px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-normal transition-all duration-200 border whitespace-nowrap ${activeCategory === category
//                       ? 'bg-gray-900 text-white border-gray-900'
//                       : 'bg-white/80 text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 backdrop-blur-sm'
//                       }`}
//                   >
//                     {category}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </motion.section>

//         {/* Loading State */}
//         {loading && (
//           <div className="container mx-auto px-4 py-8 text-center font-Causten">
//             <div className="flex items-center justify-center">
//               <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-purple-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//               </svg>
//               <span className="text-lg text-purple-500">Loading blogs...</span>
//             </div>
//           </div>
//         )}

//         {/* Error Message */}
//         {error && (
//           <div className="container mx-auto px-4 mb-4">
//             <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded font-Causten">
//               <p className="text-sm">Unable to load latest blogs. Showing available content.</p>
//             </div>
//           </div>
//         )}

//         {/* Blog Articles Grid with Animation */}
//         {!loading && (
//           <section className="container mx-auto py-8 md:py-12 px-4 font-Causten">
//             {filteredBlogs.length > 0 ? (
//               <>
//                 <div className="font-Causten grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 ">
//                   {filteredBlogs.slice(0, visibleBlogs).map((article, index) => (
//                     <Link to="/learn" key={article.id}>
//                       <motion.div
//                         className="bg-white font-Causten rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer "
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.5, delay: index * 0.1 }}
//                         whileHover={{
//                           scale: 1.03,
//                           boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
//                         }}
//                       >
//                         <div className="h-48 sm:h-56 md:h-64 overflow-hidden font-Causten">
//                           <img
//                             src={article.image}
//                             alt={article.title}
//                             className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 font-Causten"
//                           />
//                         </div>
//                         <div className="p-4 sm:p-6 font-Causten">
//                           <h3 className="font-Causten text-lg sm:text-xl font-bold mb-2 hover:text-blue-600 transition-colors duration-300 line-clamp-2">
//                             {article.title}
//                           </h3>
//                           <p className="text-gray-600 mb-4 text-sm font-Causten sm:text-base line-clamp-3">
//                             {article.description}
//                           </p>
//                           <div className="flex justify-between items-center flex-wrap gap-2 font-Causten">
//                             <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded font-Causten">
//                               {article.category}
//                             </span>
//                             <span className="text-purple-600 hover:text-purple-600 hover:underline transition-colors duration-300 text-sm font-Causten">
//                               Read more
//                             </span>
//                           </div>
//                         </div>
//                       </motion.div>
//                     </Link>
//                   ))}
//                 </div>

//                 {/* Load More Button */}
//                 {visibleBlogs < filteredBlogs.length && (
//                   <div className="flex justify-center mt-8 mb-[30px] md:mt-12">
//                     <motion.button
//                       onClick={handleLoadMore}
//                       className="bg-hero-purple-radial text-white font-bold py-3 px-6 sm:px-8 rounded-full shadow-lg hover:shadow-xl disabled:opacity-70 font-Causten text-sm sm:text-base"
//                       disabled={isLoading}
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       {isLoading ? (
//                         <div className="flex items-center font-Causten">
//                           <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                           </svg>
//                           Loading more...
//                         </div>
//                       ) : (
//                         "See More Blogs"
//                       )}
//                     </motion.button>
//                   </div>
//                 )}
//               </>
//             ) : (
//               /* No Results Message */
//               <motion.div
//                 className="text-center py-12 md:py-16"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <div className="text-gray-500 text-lg md:text-xl mb-4 font-Causten">No articles found</div>
//                 <p className="text-gray-400 text-sm md:text-base font-Causten">Try adjusting your search terms or category filters</p>
//               </motion.div>
//             )}
//           </section>
//         )}
//       </div>

//       {/* Footer Component */}
//       <Footer />
//     </div>
//   );
// };

// export default Blog;


// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// FINAL WITH STRAPI INTEGRATED
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { Search } from 'lucide-react';
// // import Footer from '../components/Landingpage/Footer';
// import Footer from '../components/Landingpage/Footer';
// import { motion } from 'framer-motion';
// import NavBar from '../components/NavBar';
// import { useNavigate } from "react-router-dom";

// // Fallback blog articles (keeping 5 as requested)
// const fallbackBlogArticles = [
//   {
//     id: 1,
//     title: "Personalize your social address to reflect your true identity!",
//     description: "Showcase all your important links.",
//     image: "/assets/BlogSection/image.png",
//     category: "Social Media"
//   },
//   {
//     id: 2,
//     title: "5 Ways to Optimize Your Link-in-Bio for Better Conversions",
//     description: "Learn how to increase engagement with smart optimization strategies.",
//     image: "/assets/BlogSection/image (1).png",
//     category: "Marketing"
//   },
//   {
//     id: 3,
//     title: "Why Every Creator Needs a Centralized Social Hub",
//     description: "Build your online presence with a professional link management solution.",
//     image: "/assets/BlogSection/image (2).png",
//     category: "Creator Economy"
//   },
//   {
//     id: 4,
//     title: "Analytics That Matter: Track Your SocialAddress Performance",
//     description: "Use data to understand your audience and improve engagement rates.",
//     image: "/assets/BlogSection/image (3).png",
//     category: "Analytics"
//   },
//   {
//     id: 5,
//     title: "Design Tips for a Stunning SocialAddress Profile",
//     description: "Create a visually appealing profile that captures your brand essence.",
//     image: "/assets/BlogSection/image.png",
//     category: "Design"
//   }
// ];

// const Blog = () => {
//   const [allBlogArticles, setAllBlogArticles] = useState(fallbackBlogArticles);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [visibleBlogs, setVisibleBlogs] = useState(6);
//   const [isLoading, setIsLoading] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [activeCategory, setActiveCategory] = useState('');

//   // Hardcoded JWT token
//   const JWT_TOKEN = "your-jwt-token-here";

//   // Fetch blogs from Strapi
//   const fetchBlogsFromStrapi = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       const response = await fetch('http://localhost:1337/api/blogs', {
//         method: 'GET',
//         headers: {
//           'Authorization': `Bearer ${JWT_TOKEN}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const result = await response.json();
      
//       if (result.data && Array.isArray(result.data)) {
//         // Map Strapi data to our format
//         const strapiBlogArticles = result.data.map(item => ({
//           id: item.id,
//           title: item.title || "Untitled Blog",
//           description: item.description || "No description available",
//           image: item.image || "/assets/BlogSection/image.png", // fallback image
//           category: item.category || "General"
//         }));

//         // Merge Strapi data with fallback data
//         const mergedBlogs = [...strapiBlogArticles, ...fallbackBlogArticles];
//         setAllBlogArticles(mergedBlogs);
//       } else {
//         // Use fallback data if response structure is unexpected
//         setAllBlogArticles(fallbackBlogArticles);
//       }
//     } catch (err) {
//       console.error('Error fetching blogs from Strapi:', err);
//       setError(err.message);
//       // Use fallback data on error
//       setAllBlogArticles(fallbackBlogArticles);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Extract unique categories from blog articles
//   const categories = [
//     'Education',
//     'Health and Wellness',
//     'Fashion',
//     'Influencer & creator',
//     'Small Business',
//     'Music',
//     'Social media',
//     'Sports',
//     'E-commerce',
//     'See more >'
//   ];

//   // Filter blogs based on search query and category
//   const filteredBlogs = allBlogArticles.filter(blog => {
//     const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       blog.description.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesCategory = !activeCategory || activeCategory === 'See more >' ||
//       blog.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
//       (activeCategory.toLowerCase() === 'social media' && blog.category.toLowerCase().includes('social'));
//     return matchesSearch && matchesCategory;
//   });

//   const handleLoadMore = () => {
//     setIsLoading(true);
//     // Simulate loading delay
//     setTimeout(() => {
//       setVisibleBlogs(prev => Math.min(prev + 6, filteredBlogs.length));
//       setIsLoading(false);
//     }, 800);
//   };

//   // Fetch blogs on component mount
//   useEffect(() => {
//     fetchBlogsFromStrapi();
//   }, []);

//   // This useEffect hook will scroll to the top when the component mounts
//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth'
//     });
//   }, []);

//   // Reset visible blogs when search/filter changes
//   useEffect(() => {
//     setVisibleBlogs(6);
//   }, [searchQuery, activeCategory]);

//   const navigate = useNavigate();

//   return (
//     <div
//       className="min-h-auto flex flex-col bg-purple-50 font-Causten"
//       style={{
//         zIndex: 0
//       }}
//     >
//       <div><NavBar /></div>

//       <div
//         className="w-full h-auto flex items-center justify-center px-4 py-4 bg-hero-purple-radial font-Causten pt-[1px] max-sm:mt-[50px] sm:mt-[65px] 2xl:mt-[80px] "
//         // style={{
//         //   height: '520px',
//         // }}
//       >
//         <div
//           className="flex flex-col items-center justify-center text-center mx-auto max-w-4xl font-Causten"
//           style={{ gap: '32px' }}
//         >
//           <h2 className="text-white text-2xl sm:text-3xl md:text-[48px] font-bold px-4 pt-[40px] text-center font-Causten 3xl:text-7xl">
//             <span className="block mb-4 font-Causten">Explore & Customize Your</span>
//             <span className="block font-Causten">Perfect SocialAddress Template</span>
//           </h2>
//           <p className="text-white text-sm sm:text-base md:text-[18px]  opacity-95 leading-relaxed px-4 font-light font-Causten 3xl:text-2xl">
//             Choose from a variety of professionally designed templates to create a stunning and personalized SocialAddress page. Whether you're an influencer, entrepreneur, or business, our templates are fully customizable to match your brand and style. Simply select a template, edit the content, and go live in minutes—no coding required!
//           </p>
//           <button onClick={() => navigate("/signup")} className="bg-black text-white px-[5px] py-[8px] rounded-[12px] hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 text-lg font-medium group max-sm:px-[5px] max-sm:py-[5px] max-sm:text-[15px] " >
//             Try Now
//             <svg
//               width="10"
//               height="10"
//               viewBox="0 0 16 16"
//               fill="none"
//               className="group-hover:translate-x-1 transition-transform duration-300"
//             >
//               <path
//                 d="M6 3L11 8L6 13"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>

//       <div className="flex-grow">
//         {/* Header Section with Animation */}
//         <motion.header
//           className="container mx-auto py-6 md:py-8 px-4"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//         </motion.header>

//         {/* Search Functionality */}
//         <motion.section
//           className="container mx-auto px-4 mb-8 md:mb-12"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.3 }}
//         >
//           <div className="w-full max-w-[1312px] mx-auto">
//             <div className="w-full flex flex-col gap-6 md:gap-8">
//               <div className="w-full flex justify-center max-sm:mt-[-5px]">
//                 <div className="flex items-center gap-[8px] w-full sm:w-1/2 max-w-xl">
//                   <div className="relative w-full sm:w-[363px]">
//                     <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
//                       <svg
//                         width="20"
//                         height="20"
//                         viewBox="0 0 20 20"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                       >
//                         <path
//                           d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z"
//                           stroke="#CCCCCC"
//                           strokeWidth="1.5"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         />
//                       </svg>
//                     </span>

//                     <input
//                       type="text"
//                       placeholder="Search template"
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:outline-none 3xl:text-2xl"
//                     />
//                   </div>

//                   <button className="hidden sm:block px-6 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-purple-500 to-pink-500 2xl:w-[128px] 2xl:h-[54px]">
//                     Search
//                   </button>

//                   <button className="sm:hidden p-3 rounded-xl text-white bg-gradient-to-r from-purple-500 to-pink-500">
//                     <Search size={17} />
//                   </button>
//                 </div>
//               </div>

//               {/* Category Filter Buttons */}
//               <div className="font-Causten flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 min-h-[40px] items-start">
//                 {categories.map((category) => (
//                   <button
//                     key={category}
//                     onClick={() => setActiveCategory(activeCategory === category ? '' : category)}
//                     className={`font-Causten px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-normal transition-all duration-200 border whitespace-nowrap ${activeCategory === category
//                       ? 'bg-gray-900 text-white border-gray-900'
//                       : 'bg-white/80 text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 backdrop-blur-sm 3xl:text-xl'
//                       }`}
//                   >
//                     {category}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </motion.section>

//         {/* Loading State */}
//         {loading && (
//           <div className="container mx-auto px-4 py-8 text-center font-Causten">
//             <div className="flex items-center justify-center">
//               <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-purple-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//               </svg>
//               <span className="text-lg text-purple-500">Loading blogs...</span>
//             </div>
//           </div>
//         )}

//         {/* Error Message */}
//         {error && (
//           <div className="container mx-auto px-4 mb-4">
//             <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded font-Causten">
//               <p className="text-sm">Unable to load latest blogs. Showing available content.</p>
//             </div>
//           </div>
//         )}

//         {/* Blog Articles Grid with Animation */}
//         {!loading && (
//           <section className="container mx-auto py-8 md:py-12 px-4 font-Causten">
//             {filteredBlogs.length > 0 ? (
//               <>
//                 <div className="font-Causten grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 ">
//                   {filteredBlogs.slice(0, visibleBlogs).map((article, index) => (
//                     <Link to="/learn" state={{ blog: article }} key={article.id}>
//                       <motion.div
//                         className="bg-white font-Causten rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer "
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.5, delay: index * 0.1 }}
//                         whileHover={{
//                           scale: 1.03,
//                           boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
//                         }}
//                       >
//                         <div className="h-48 sm:h-56 md:h-64 overflow-hidden font-Causten">
//                           <img
//                             src={article.image}
//                             alt={article.title}
//                             className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 font-Causten"
//                           />
//                         </div>
//                         <div className="p-4 sm:p-6 font-Causten">
//                           <h3 className="font-Causten text-lg sm:text-xl font-bold mb-2 hover:text-blue-600 transition-colors duration-300 line-clamp-2 ">
//                             {article.title}
//                           </h3>
//                           <p className="text-gray-600 mb-4 text-sm font-Causten sm:text-base line-clamp-3">
//                             {article.description}
//                           </p>
//                           <div className="flex justify-between items-center flex-wrap gap-2 font-Causten">
//                             <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded font-Causten">
//                               {article.category}
//                             </span>
//                             <span className="text-purple-600 hover:text-purple-600 hover:underline transition-colors duration-300 text-sm font-Causten">
//                               Read more
//                             </span>
//                           </div>
//                         </div>
//                       </motion.div>
//                     </Link>
//                   ))}
//                 </div>

//                 {/* Load More Button */}
//                 {visibleBlogs < filteredBlogs.length && (
//                   <div className="flex justify-center mt-8 mb-[30px] md:mt-12">
//                     <motion.button
//                       onClick={handleLoadMore}
//                       className="bg-hero-purple-radial text-white font-bold py-3 px-6 sm:px-8 rounded-full shadow-lg hover:shadow-xl disabled:opacity-70 font-Causten text-sm sm:text-base"
//                       disabled={isLoading}
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       {isLoading ? (
//                         <div className="flex items-center font-Causten">
//                           <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                           </svg>
//                           Loading more...
//                         </div>
//                       ) : (
//                         "See More Blogs"
//                       )}
//                     </motion.button>
//                   </div>
//                 )}
//               </>
//             ) : (
//               /* No Results Message */
//               <motion.div
//                 className="text-center py-12 md:py-16"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <div className="text-gray-500 text-lg md:text-xl mb-4 font-Causten">No articles found</div>
//                 <p className="text-gray-400 text-sm md:text-base font-Causten">Try adjusting your search terms or category filters</p>
//               </motion.div>
//             )}
//           </section>
//         )}
//       </div>

//       {/* Footer Component */}
//       <div className='mt-[30px]'>
//         <Footer />
//       </div>
//     </div>
//   );
// };

// export default Blog;