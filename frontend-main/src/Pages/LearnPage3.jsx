{/* <li className='mt-[7px]   font-[400] font-Causten'></li> */}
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
                  What Is SA Analytics? How to Use It to Grow Your Business
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-white mb-6"
                >
                  Growth isn’t luck, it’s analytics that read the game before you play it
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
                    <p className="font-medium text-white">Shubham Ghadiali</p>
                    <p className="text-sm text-white">Social media manager</p>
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
                <div className="bg-orange-100 rounded-2xl relative overflow-hidden transform transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                  <motion.div 
                    className="bg-orange-400 w-full h-48 rounded-full absolute -bottom-12 left-0"
                    animate={{ 
                      y: [0, 5, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                  ></motion.div>
                  <div className="relative p-8">
                    <motion.img 
                      src="/assets/image.png" 
                      alt="Person looking at phone with notifications" 
                      className="mx-auto"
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
                <h2>Introduction: The Blindfolded Hustle</h2>
                <p className='font-Causten'>Most creators and businesses today are hustling in the dark. They post a reel, share a link, promote an offer.. then sit back and wait, refreshing their phones every five minutes, hoping something takes off. If it works, they celebrate. If it doesn’t, they blame the algorithm.
</p>
                <br/>
                <p className='font-Causten'>But here’s the truth no one admits: most of us are throwing darts blindfolded. We don’t know where our audience comes from, which link actually works, or what piece of content really makes people click. We’re guessing. And guessing isn’t a growth strategy; it’s gambling.
</p>
                <br/>
                <p className='font-Causten'>That’s where SA Analytics comes in</p>
                <br/>
                <p className='font-Causten'>This isn’t just another dashboard or graph. It’s not numbers for numbers’ sake. It’s a way to take off the blindfold, to see the invisible threads that connect your audience to you. It’s clarity in a chaotic digital world.
</p>
                <br/>
                <p className='font-Causten'>And if you’re serious about growth whether as a creator, entrepreneur, or small business, clarity is everything.
</p>
                <br/>

                <h3 className='font-Causten'>The Hidden Problem Nobody Talks About</h3>
                <p className='font-Causten'>Here’s the biggest problem with the way most people use social media:</p>
                <br/>
                <ul className='list-disc pl-[40px]'>
  
















    <li className='mt-[7px]   font-[400] font-Causten'>You spend hours creating content.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>You put your link-in-bio, hoping people will “figure it out.”</li>
    <li className='mt-[7px]   font-[400] font-Causten'>You share updates everywhere, portfolio on Behance, pricing on Google Docs, shop on Shopify, socials scattered across five platforms.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>People keep DMing you: “Hey, where’s your portfolio?” “Where can I buy this?” “What’s your latest offer?”</li>
 
</ul>


                <p className='font-Causten'>And even when you put all your links in one place, there’s still one question left unanswered:</p>
                <br/>
                <h4>What’s actually working?</h4>
                  
                  






                  <p className='font-Causten'>Which link do people click the most?</p>
                  <br/>

                <p className='font-Causten'>Where is your audience coming from Instagram, Twitter, LinkedIn, or WhatsApp?</p>
                <br/>
                <p className='font-Causten'>Which photo, reel, or offer brings the most attention?</p>
                <br/>
                <p className='font-Causten'>Without this, you’re working hard but without direction. It’s like pouring water into a bucket full of holes.</p>
                <br/>
                <p className='font-Causten'>Now the reality is that the creators don’t fail because they lack talent. Businesses don’t fail because they lack ideas. They fail because they don’t track.</p>
                <br/>

                <h3 className='font-Causten'>Enter SA Analytics: More Than Just Numbers</h3>








                <p className='font-Causten'>So what exactly is SA Analytics?</p>
                <br/>
                <p className='font-Causten'>At its core, it’s a feature inside your Social Address OneLink, your single digital doorway that holds everything: portfolio, pricing, offers, socials, exclusive content.</p>
                <br/>
                <p className='font-Causten'>But here’s where it gets interesting: SA Analytics doesn’t just sit pretty with your links. It tells you what your audience is doing with them.</p>

                <br/>

                <ul className='list-disc pl-[40px]'>
  


























    <li className='mt-[7px]   font-[400] font-Causten'>Which link gets clicked the most.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Which photo or media inside your OneLink gets the highest attention.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Where your traffic comes from Instagram, Twitter, email, WhatsApp, or somewhere else.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>How people are actually moving through your digital identity.</li>
 
</ul>
<p className='font-Causten'>Think of it like this: if your OneLink is the house, SA Analytics is the CCTV camera and visitor log. You don’t just know people entered, you know which room they walked into, which wall they looked at, and which door they exited from.
That’s not vanity data. That’s power.
</p>
<br/>


<h3 className='font-Causten'>Breaking It Down: The Core Features</h3>
<h4>1.Traffic Sources</h4>

<br/>
<p className='font-Causten'>You finally know where your people are coming from. Instagram story swipe-ups? LinkedIn posts? Maybe even a WhatsApp group share? No more assumptions.
</p>
<br/>

<h4>Top Performing Links</h4>

<br/>
<p className='font-Causten'>You might think your “Shop Now” button is the star, but maybe your free resource link gets more clicks. Analytics doesn’t lie, it tells you what your audience values most.
</p>
<br/>

<h4>3.Content Engagement</h4>

<br/>
<p className='font-Causten'>If you upload photos, videos, or offers in your OneLink, you’ll know which ones get the most attention. It’s like Instagram insights, but across your whole identity, not just one platform.
</p>
<br/>

<h4>4.Behaviour Flow</h4>

<br/>
<p className='font-Causten'>The hidden gold: what people do after clicking. Do they bounce, or do they move deeper? This tells you if your digital home is welcoming or if people leave after peeking at the lobby.
</p>
<br/>

<h3 className='font-Causten'>Use Cases: From Creators to Cafés</h3>
<br/>
<p className='font-Causten'>The beauty of SA Analytics is that it’s not just for one type of user. It adapts</p>
<br/>









<h4>For Creators</h4>
<br/>
<p className='font-Causten'>Imagine you’re a YouTuber. You put your OneLink in your video description.</p>
 <ul className='list-disc pl-[40px]'>
    <li className='mt-[7px]   font-[400] font-Causten'>Analytics tells you 70% of clicks came from your “free preset pack” link, not your merch.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>That’s a clear signal: give your audience more of what they want.</li>
 </ul>









<h4>For Freelancers</h4>
<br/>
<p className='font-Causten'>You’re a designer with portfolio + pricing + contact form in your OneLink.</p>
 <ul className='list-disc pl-[40px]'>
    <li className='mt-[7px]   font-[400] font-Causten'>Analytics shows that potential clients check your “pricing” page more than your “portfolio.”</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Now you know: people trust your work already, they just want to know the cost upfront.</li>
 </ul>








<h4>For Small Businesses</h4>
<br/>
<p className='font-Causten'>Take a café running promos. You add menu + order link + event invites in OneLink.</p>
 <ul className='list-disc pl-[40px]'>
    <li className='mt-[7px]   font-[400] font-Causten'>Analytics shows “Event Invite” is clicked way more than “Menu.”</li>
    <li className='mt-[7px]   font-[400] font-Causten'>That’s a growth signal: your café isn’t just a place to eat, it’s a community spot.</li>
 </ul>


<h4>For Agencies & Startups</h4>
<br/>





<p className='font-Causten'>Pitch decks, service pages, case studies, everything in OneLink.</p>

 <ul className='list-disc pl-[40px]'>
    <li className='mt-[7px]   font-[400] font-Causten'>Analytics reveals which case study actually makes clients click “Contact Us.”</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Now you double down on that proof instead of wasting energy on less convincing ones.</li>
 </ul>
<br/>

<h3 className='font-Causten'>The Deeper Meaning: Analytics Isn’t About Numbers, It’s About Direction
</h3>
<br/>



 



<p className='font-Causten'>Here’s where many go wrong: they treat analytics like a scoreboard.</p>
<br/>
<p className='font-Causten'>“Oh wow, I got 1,000 clicks this week.”</p>
<br/>
<p className='font-Causten'>Cool. But what does that mean for your business?</p>
<br/>
<p className='font-Causten'>The point of analytics isn’t to feed your ego. It’s to <b>give direction.</b></p>

<br/>









<ul className='list-disc pl-[40px]'>
    <li className='mt-[7px]   font-[400] font-Causten'>If 80% of your traffic comes from Instagram, stop stressing about Twitter.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>If your audience clicks “Free Guide” more than “Buy Now,” maybe nurture them first before pushing sales.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>If people check your “Portfolio” but never your “Contact” button, maybe your call-to-action isn’t strong enough.
</li>
 </ul>

 <br/>
 <p className='font-Causten'>Analytics doesn’t tell you what you want to hear, it tells you what you need to act on</p>

<br/>
<h3 className='font-Causten'>Problem-Solution Scenarios</h3>
<br/>
<p className='font-Causten'>Let’s paint this out with real-life creator/business struggles:</p>
<br/>
<h4>Scenario 1: The Lost DMer</h4>
<br/>
<p className='font-Causten'>A potential client messages: “Hey, can you send me your portfolio?”
 But the link was already in your bio. They didn’t find it. You lose patience.
</p>
<br/>
<p className='font-Causten'><b>Solution:</b> With SA Analytics, you see people keep clicking your “About” photo but not the portfolio link. Now you reposition your portfolio to be the first thing they see. Problem solved.</p>


<br/>
<h4>Scenario 2: The Ghost Offer</h4>
<br/>
<p className='font-Causten'>You drop a “Limited-Time Discount” link in your OneLink. Days later, no one bites. You think it flopped.
</p>
<br/>
<p className='font-Causten'>But analytics shows 200 people clicked it—yet didn’t purchase. That’s not a content problem, that’s a pricing or trust issue. Now you tweak instead of abandoning.

</p>


<br/>
<h4>Scenario 3: The Multi-Link Overload</h4>
<br/>
<p className='font-Causten'>A potential client messages: “Hey, can you send me your portfolio?”
 But the link was already in your bio. They didn’t find it. You lose patience.
  </p>
<br/>
<p className='font-Causten'>Analytics shows only 2 links get 90% of the clicks. Now you trim the fat and let your audience breathe.
</p>

<h3 className='font-Causten'>Why This Matters in 2025</h3>
<br/>
<p className='font-Causten'>We’re living in the noisiest digital era ever. Attention spans are shorter than stories on Instagram. Algorithms keep changing. AI is flooding feeds with endless content.</p>
<p className='font-Causten'>The one thing that doesn’t change? Human behavior leaves data.</p>
<p className='font-Causten'>And whoever understands that data—wins.</p>
<p className='font-Causten'>That’s why SA Analytics matters. It’s not just another feature—it’s survival gear for anyone serious about growth.</p>
<br/>
<h3 className='font-Causten'>The Future of OneLink + Analytics</h3>
<br/>
<p className='font-Causten'>Here's the bigger picture</p>
<br/>

<ul className='list-disc pl-[40px]'>
    <li className='mt-[7px]   font-[400] font-Causten'> Digital identity is collapsing into one doorway. Nobody wants 10 scattered links anymore.
</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Data-driven decisions are replacing guesswork. The days of blind posting are over.
</li>
    <li className='mt-[7px]   font-[400] font-Causten'>If people check your “Portfolio” but never your “Contact” button, maybe your call-to-action isn’t strong enough.
</li>
 </ul>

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
