import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// import Footer from '../components/Landingpage/Footer';
import { motion } from 'framer-motion';
import NavBar from '../components/NavBar';

const LearnPage = () => {
  // State for animation triggers
  const [isHovered, setIsHovered] = useState(null);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  // Add scroll reveal animation effect
  useEffect(() => {
    const scrollElements = document.querySelectorAll('.scroll-reveal');
    
    const elementInView = (el, scrollOffset = 100) => {
      const elementTop = el.getBoundingClientRect().top;
      return elementTop <= window.innerHeight - scrollOffset;
    };
    
    const displayScrollElement = element => {
      element.classList.add('scrolled');
    };
    
    const hideScrollElement = element => {
      element.classList.remove('scrolled');
    };
    
    const handleScrollAnimation = () => {
      scrollElements.forEach(el => {
        if (elementInView(el, 100)) {
          displayScrollElement(el);
        } else {
          hideScrollElement(el);
        }
      });
    };
    
    window.addEventListener('scroll', handleScrollAnimation);
    handleScrollAnimation();
    
    return () => window.removeEventListener('scroll', handleScrollAnimation);
  }, []);

  // Animation variants
  const cardVariants = {
    hover: {
      y: -10,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-purple-50">
      {/* Import and use Navbar component instead of inline nav */}
      <NavBar />

      {/* Main Content */}
      <main className="flex-grow pt- pb-16 ">
        {/* Hero Section with enhanced animation */}
        <section className="bg-hero-purple-radial py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="md:w-1/2 mb-8 md:mb-0 pr-0 md:pr-8"
              >
                <motion.h1 
                  className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-white"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
                  }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: '200% auto' }}
                >
                  The Death of the Link-in-Bio: How Digital Identity Is Collapsing Into One Doorway
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-white mb-6"
                >
                  Identity online is not puzzle pieces anymore, it’s collapsing into one single doorway.

                </motion.p>
                <motion.div 
                  className="flex items-center group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 transform transition-transform duration-300 group-hover:scale-110 border-2 border-transparent group-hover:border-purple-400">
                    <img src="/assets/default-image.jpg" alt="profile" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Shubham </p>
                    <p className="text-sm text-white">Blog Writer</p>
                  </div>
                  {/* <p className="ml-6 text-sm text-gray-500">06 November, 2024</p> */}
                </motion.div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ scale: 1.03 }}
                className="md:w-1/2"
              >
                <div className="bg-orange-100 rounded-2xl relative overflow-hidden transform transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl h-[28vw]">
                  <motion.div 
                    className="bg-orange-400 w-full h-48 rounded-full absolute -bottom-12 left-0"
                    animate={{ 
                      y: [0, 5, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                  ></motion.div>
                  <div className="relative p-8">
                    <motion.img 
                      src="/assets/BlogSection/blog images.svg" 
                      alt="Person looking at phone with notifications" 
                      className="mx-auto h-[50vh] w-full"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Content Section with scroll reveal and enhanced animations */}
        <section className="max-w-4xl mx-auto px-6 md:px-12 py-12">
          <motion.div 
            className="prose max-w-none scroll-reveal opacity-0 transition-all duration-1000 transform translate-y-10"
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="bg-white p-8  mb-8  ">
              <div>



                 <p className='font-Causten'>There’s something funny about the way the internet has trained us.</p>
                <br/>

                 <p className='font-Causten'>Everywhere you go, every profile you see.. there it is, sitting like a stubborn relic: “link in bio.”
</p>
<br/>
                 <p className='font-Causten'>It almost feels like a cultural reflex now. We don’t even question it anymore. You’re scrolling Instagram, the creator says “check my link in bio.” A business posts a reel, “link in bio.” It’s 2025 and somehow we’re still living with the same clunky ritual that was born over a decade ago.
</p>
<br/>
                 <p className='font-Causten'>But here’s the thing: the more the digital world expands, the more fractured we become. </p>
                <br/>
                 <p className='font-Causten'>Your portfolio is on Behance. Your store is on Shopify. Your newsletter lives somewhere else. Add to that a Spotify link, a YouTube channel, a booking form, a discount offer, and before you know it.. your identity is all across the table in ten different URLs, each one screaming for attention like neon signs in Times Square.
</p>
<br/>
<p className='font-Causten'>The result? Nobody actually sees you. They just see fragments. Jigsaws of a puzzle they’ll never put together.
</p>
<br/>
<p className='font-Causten'>And that’s the quiet death of the “link in bio.” in the near future</p>

<h3 className='font-Causten'>The Problem: Fragmented Identities in a Unified World</h3>
<p className='font-Causten'>Think about it. The internet was supposed to unify everything. Instead, it divided us.</p>
<br/>
<p className='font-Causten'>Creators, businesses, even everyday professionals are juggling identities: one for Instagram, another for LinkedIn, another for personal websites, another for side hustles. Customers, fans, collaborators…. they don’t have the patience to chase you across ten platforms. In a world of three-second attention spans which is almost similar to a goldfish, if they can’t find you in one click, they won’t find you at all.
</p>
<br/>
<p className='font-Causten'>And yet, most of us cling to the outdated idea that one “bio link” can hold the weight of an entire digital identity. But the cracks are showing:
</p>
<ul className='list-disc pl-[40px]'>
  







    <li className='mt-[7px]   font-[400] font-Causten'>Too many links = decision fatigue.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Constantly updating them = exhausting.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Different platforms needing different “versions” of you = inauthentic.</li>
 
</ul>

<p className='font-Causten'>It’s chaos dressed up as convenience.</p>

<h3 className='font-Causten'>The Shift: From Links to Doorways</h3>
<p className='font-Causten'>Here’s where things get interesting.</p>
<br/>
<p className='font-Causten'>Over the last few years, we’ve seen something quietly shift: people don’t want lists of links anymore. They want doorways. One doorway that opens into everything they need to know about you, your work, your offers, your story, your vibe.
</p>
<br/>
<p className='font-Causten'>It’s not about giving people 20 options. It’s about giving them one clear path</p>
<br/>
<p className='font-Causten'>This shift mirrors how we consume everything else today. Netflix gives us one interface for thousands of films. Spotify gives us one app for millions of songs. Your phone gives you one fingerprint to unlock your entire world.
</p>
<br/>
<p className='font-Causten'>So why are we still expecting people to chase us through a jungle of links?</p>

<h3 className='font-Causten'>The Use Case: Creators and Businesses Alike</h3>
<p className='font-Causten'>This isn’t just about convenience; it’s about survival in the attention economy.</p>
<ul className='list-disc pl-[40px]'>
  







    <li className='mt-[7px]   font-[400] font-Causten'><b>For creators,</b>one unified link means no more DM chaos. No more copy-paste spams of “here’s my YouTube, here’s my shop, here’s my podcast.” It becomes a single identity hub.</li>
    <li className='mt-[7px]   font-[400] font-Causten'><b>For businesses</b>it’s brand trust. Customers don’t want to guess if the link they’re clicking is real. They want one doorway they can bookmark, trust, and return to.


</li>
    <li className='mt-[7px]   font-[400] font-Causten'><b>For professionals,</b>it’s clarity. Imagine giving a client one link that holds your pricing, portfolio, testimonials, offers.. instead of sending them on a scavenger hunt.
</li>
 
</ul>
<br/>
<p className='font-Causten'>The use cases are endless, but they all point to one truth: people don’t want to search for you anymore. They want to find you once, and stay.</p>

<h3 className='font-Causten'>The Psychology: Simplicity = Trust</h3>
<p className='font-Causten'>Here’s the human side of it.</p>
<br/>
<p className='font-Causten'>Every click online is a psychological hurdle. When someone sees a list of ten links, they hesitate. Which one is important? Which one is current? Which one is safe? That hesitation kills momentum.
</p>
<br/>
<p className='font-Causten'>But when everything is collapsed into one clean, simple entry point, it feels different. It feels intentional. It feels human.
</p>
<br/>
<p className='font-Causten'>Simplicity builds trust. And in a digital economy where trust is currency, that simplicity is priceless.
</p>
<br/>

<h3 className='font-Causten'>The Bigger Picture: Digital Identity is Collapsing</h3>
<p className='font-Causten'>Let’s zoom out for a second.</p>
<br/>
<p className='font-Causten'>The old internet was about separation. Different usernames, different accounts, different identities. But the future internet… call it Web 3, call it digital minimalism, call it survival, it is about collapse. Collapsing complexity into clarity.
</p>
<br/>
<p className='font-Causten'>Think about how Apple markets itself: one ecosystem. Think about how Google sells itself: one login. Think about how creators will thrive in 2025: one link.
</p>
<br/>
<p className='font-Causten'>The death of the “link in bio” isn’t just about a feature. It’s about a mindset shift. It’s about realizing that you’re not your fragments , you’re your whole self. And the more directly you can show that to the world, the more people will actually connect.
</p>
<br/>

<h3 className='font-Causten'>Why This Matters</h3>
<p className='font-Causten'>Because the internet is suffocating us with options</p>
<br/>
<p className='font-Causten'>Every day, thousands of new links are born. New apps. New profiles. New platforms. It’s overwhelming. And in that overwhelm, most people will choose the simplest option available.
</p>
<br/>

<p className='font-Causten'>If your identity is scattered, you’ll lose to the one who’s unified. If your path is complicated, you’ll lose to the one who’s simple. If your digital self is hidden behind too many doors, you’ll lose to the one who stands behind just one.
</p>
<br/>

<p className='font-Causten'>And that’s the real truth: in 2025, survival isn’t about being everywhere. It’s about being accessible.
</p>

<br/>

<h3 className='font-Causten'>The Solution</h3>
<p className='font-Causten'>No, the solution isn’t “find a fancy tool” or “buy the next shiny feature.”</p>
<br/>
<p className='font-Causten'>The real solution is rethinking your digital identity.</p>
<br/>
<p className='font-Causten'>Stop fragmenting yourself. Stop scattering your audience. Stop expecting people to piece you together.
</p>
<br/>
<p className='font-Causten'>Give them one doorway. One link that carries your whole identity with dignity. One place where your portfolio, pricing, offers, content, socials all live in harmony.
</p>
<br/>
<p className='font-Causten'>Not because it’s convenient. But because it’s honest. Because it’s human. Because it says: “This is me. Whole. Clear. Accessible.”
</p>
<br/>

<h3 className='font-Causten'>
  Closing Thought
</h3>

<p className='font-Causten'>The “link in bio” once felt revolutionary. It gave us a way to share more than one thing. But today, it feels like a crutch. A compromise. A lazy patch on a problem that’s outgrown it.
</p>
<br/>
<p className='font-Causten'>The future doesn’t belong to scattered links. The future belongs to creators and businesses who choose simplicity over noise, clarity over clutter, wholeness over fragments.
</p>
<br/>

<p className='font-Causten'>Because in the end, people don’t remember the ten places you sent them.
 They remember the one place they found you.
</p>
<br/>


              </div>
             </div> 
          </motion.div>
        </section>

        {/* Featured Blogs Section with enhanced card hover effects */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 bg-gray-50">
          <motion.h2 
            className="text-3xl font-bold text-center mb-12 relative pb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Featured blogs
            <motion.span 
              className="absolute bottom-0 left-1/2 h-1 bg-purple-500 rounded-full"
              style={{ width: '6rem', x: '-50%' }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            ></motion.span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: "/assets/BlogSection/image (1).png",
                title: "Personalize your social address to reflect your true identity!",
                desc: "Showcase all your important links.",
                id: 1
              },
              {
                image: "/assets/BlogSection/image (3).png",
                title: "Personalize your social address to reflect your true identity!",
                desc: "Showcase all your important links.",
                id: 2
              },
              {
                image: "/assets/BlogSection/image (2).png",
                title: "Personalize your social address to reflect your true identity!",
                desc: "Showcase all your important links.",
                id: 3
              }
            ].map((blog, index) => (
              <motion.div 
                key={index}
                variants={cardVariants}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover="hover"
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setIsHovered(index)}
                onMouseLeave={() => setIsHovered(null)}
                className="bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 group cursor-pointer"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 relative z-10">
                  <motion.h3 
                    className="font-bold text-xl mb-3 group-hover:text-purple-600 transition-colors duration-300"
                    animate={isHovered === index ? { x: [0, 5, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {blog.title}
                  </motion.h3>
                  <p className="text-gray-600 mb-4">{blog.desc}</p>
                  <Link 
                    to={`/blog/${blog.id}`} 
                    className="text-purple-600 font-medium group-hover:text-purple-800 transition-colors duration-300 inline-flex items-center"
                  >
                    Read more
                    <motion.svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="h-4 w-4 ml-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                      animate={isHovered === index ? { x: [0, 5, 0] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </motion.svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* See More Blogs Button */}
          <div className="text-center mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/Blog" className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-md shadow-lg hover:shadow-xl transition-all duration-300 group">
                See more blogs
                <motion.svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 ml-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </motion.svg>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      {/* <Footer /> */}
      
      {/* Add custom CSS for scroll reveal animation */}
      <style jsx>{`
        .scroll-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: all 1s ease;
        }
        
        .scrolled {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

export default LearnPage;
