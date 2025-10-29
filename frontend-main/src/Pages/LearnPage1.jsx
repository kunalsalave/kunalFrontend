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
      <main className="flex-grow  ">
        {/* Hero Section with enhanced animation */}
        <section className="bg-hero-purple-radial py-[15.8%] px-[4.5%] overflow-hidden">
          <div className="max-w-7xl  3xl:max-w-none mx-auto px-6 md:px-12">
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
                  Reels, Shorts, and AI: Can Algorithms Predict What Goes Viral Next?

                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-white mb-6"
                >
                  Virality isn’t random anymore, AI is already writing the script.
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

                <motion.img 
                      src="/assets/BlogSection/blog images (1).svg" 
                      alt="Person looking at phone with notifications" 
                      className="mx-auto h-[50.42%] w-full"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                    />
                {/* <div className="bg-orange-100 rounded-2xl relative overflow-hidden transform transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl h-[28vw]">
                  <motion.div 
                    className="bg-orange-400 w-full h-48 rounded-full absolute -bottom-12 left-0"
                    animate={{ 
                      y: [0, 5, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                  ></motion.div>
                  <div className="relative p-8">
                    
                  </div>
                </div> */}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Content Section with scroll reveal and enhanced animations */}
        <section className=" max-w-7xl 3xl:max-w-none mx-auto px-6 md:px-12 py-12">
          <motion.div 
            className="prose max-w-none scroll-reveal opacity-0 transition-all duration-1000 transform translate-y-10"
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="bg-white p-8  mb-8 ">
              <div className=''>
                <p className='font-Causten text-justify'>Virality is the most overused, underexplained word in the digital age. Every creator, every brand, every business wants it but no one can truly define it. Some call it luck, some call it timing, others call it science. And now, in 2025, many are asking: Can AI predict what goes viral next?
It’s not a random question. Social media has become less of a platform and more of an ecosystem, one where Reels, Shorts are the dominant lifeforms. They’re fast, they’re addictive, and they decide what the world sees and talks about. If newspapers once set the public agenda, now it’s 15-second vertical clips.
AI is watching this ecosystem like a hawk. It tracks every pause, every replay, every share, every eye flicker. It doesn’t just measure what you say you like.. it measures what your behavior reveals you can’t resist. So the temptation is obvious: if AI can see all this data, then surely it can predict what’s about to blow up.
But here’s where diplomacy enters. AI can point out patterns, yes. It can show us what might take off, yes. But can it guarantee virality? That’s where things get murky. Because virality is not just data. It’s timing, culture, emotion, chaos.. things machines can approximate, but never fully own.
Let’s break this down.
</p>

<h3 className="font-Causten">The Rise of Reels, Shorts, and AI’s Grip on Attention</h3>
<p className="font-Causten">A decade ago, “viral” meant a video that got a million views on YouTube in a week. Now, on Instagram or Facebook, a video can rack up tens of millions in 24 hours. The speed of spread is dizzying.
Why? Because short-form vertical content aligns perfectly with both algorithms and human psychology. It’s bite-sized, endless, and scrollable. Each clip is an experiment, and the ones that grab attention are amplified instantly.
AI sits at the heart of this amplification. Instagram’s Reels algorithm, “For You” page, YouTube Shorts recommendations, all of them are powered by machine learning models that decide what’s worth boosting.
<br/> Here’s what they track:
</p>

<ul className='list-disc pl-[40px]'>
    <li className='mt-[7px]  font-[400] font-Causten'><b>Watch Time:</b>Did you linger or swipe fast?
</li>
    <li className='mt-[7px]   font-[400] font-Causten'><b>Replay Rate:</b> Did you like, comment, or just lurk?</li>
    <li className='mt-[7px]   font-[400] font-Causten'><b>Share Rate:</b> Did you send it to friends?
</li>
    <li className='mt-[7px]   font-[400] font-Causten'><b>Engagement Style:</b>Did you watch it again?</li>
    <li className='mt-[7px]   font-[400] font-Causten'><b>Scroll Behaviour:</b>Did you linger or swipe fast?
</li>
</ul>
<p className="font-Causten">From this, AI builds a profile of what you can’t ignore. And from millions of such profiles, it guesses what the wider world might want.
So the logic goes: if AI can track this much, why can’t it predict virality?
</p>
<h3 className='text-3xl'>Patterns vs. Promises</h3>

<p className="font-Causten">
        This is where the first paradox comes in. AI is brilliant at finding patterns, but patterns don’t equal promises.
      </p>
      <br/>
      <p className="font-Causten">
        Take trending audio. In 2023, TikTok noticed that sped-up pop songs were performing unusually well. That pattern spread like wildfire, and suddenly every creator was using the same formula. For a while, it worked. But by mid-2024, audiences grew tired. The same tactic that once triggered virality became invisible noise.
      </p>
      <br/>
      <p className="font-Causten">
        This shows the limitation: AI can identify what’s working now. But culture is slippery. People crave novelty as much as they crave familiarity. Once everyone applies the same “hack,” its magic evaporates.
      </p>
      <br/>
      <p className="font-Causten">
        So while AI can sketch outlines of probability, it cannot hand over certainty. It can tell you, “This looks like things that went viral before,” but it cannot say, “This will definitely go viral tomorrow.”

      
      </p>

      <h3 className="font-Causten">Algorithms as Mirrors and Puppet Masters</h3>


      <p className="font-Causten">Are algorithms simply reflecting human taste, or are they shaping it?</p>
      <br/>
    <p className="font-Causten">On one hand, algorithms are mirrors. They amplify what people already show interest in. If millions are engaging with a viral trend, AI boosts it because it sees attention growing.</p>
    <br/>
    <p className="font-Causten">On the other hand, algorithms are puppet masters. By prioritizing specific styles—fast edits, bold captions, gripping openers—they condition creators to conform. Over time, the line blurs: are people truly choosing this content, or are they shaped by the algorithm’s incentives?</p>
    <br/>
    <p className="font-Causten">The truth: it’s both. Algorithms don’t create trends from scratch, but by promoting certain patterns, they guide culture in subtle ways. Like a DJ who doesn’t make the music but chooses which tracks dominate the playlist.</p>
<br/>
    <h3 className="font-Causten">Case Studies in Unpredictability
</h3>
    <p className="font-Causten">To understand where AI stumbles, let’s look at moments when virality defied prediction.</p>
    <ul className='list-disc pl-[40px] '>
      <li className='mt-[7px]   font-[400] font-Causten'><b>The Ice Bucket Challenge (2014):</b> A child passionately describing corn became one of TikTok’s most beloved moments. It wasn’t scripted, branded, or planned. It was pure, joyful randomness.


</li>
      <li className='mt-[7px]   font-[400] font-Causten'><b>TikTok’s Sea Shanties (2021):</b>  Nobody expected 19th-century sailor songs to dominate Gen Z timelines. Yet they did, because they tapped into a collective feeling of togetherness during lockdowns. AI could measure engagement, but it couldn’t foresee that cultural mood would give sea shanties a renaissance.</li>
      <li className='mt-[7px]   font-[400] font-Causten'><b>The “Corn Kid” (2022):</b> A child passionately describing corn became one of TikTok’s most beloved moments. It wasn’t scripted, branded, or planned. It was pure, joyful randomness.


</li>
    </ul>

    <p className="font-Causten">Each of these cases highlights the gap: AI can amplify once momentum starts, but the spark  the cultural context, the human randomness often comes from places it can’t see.
</p>

<h3 className="font-Causten">Meaning vs. Metrics</h3>

<p className="font-Causten">Here’s the deepest limitation of AI prediction: it measures behavior but not meaning.</p>
<br/>
<p className="font-Causten">AI can see that a video was shared a million times. But I can't fully grasp why. Was it f
  unny? Relatable? Cathartic? Political?</p>
  <br/>
<p className="font-Causten">And meaning matters, because virality isn’t just numbers, it’s impact. A million meaningl
  ess views don’t carry the same cultural weight as a million views on something that sparks conversation or movement.</p>
<br/>
<p className="font-Causten">Virality lives at the intersection of metrics and meaning. And while AI can own the metri
  cs, meaning is still a human territory.</p>

<h3 className="font-Causten">The Creator’s Tightrope
</h3>

<p className="font-Causten">So where does this leave creators and businesses?</p>
<br/>
<p className="font-Causten">The danger of chasing only algorithmic signals is predictability. If everyone uses the same hooks, the same cuts, the same audio, feeds fill up with copy-paste content. That’s when audiences disengage.</p>
<br/>
<p className="font-Causten">But ignoring algorithms completely is also risky; visibility drops, discoverability shrinks.</p>
<br/>
<p className="font-Causten">The tightrope, then, is balance. Use AI’s insights as a compass, not a leash. Pay attention to what works, but let originality and instinct guide what you create. In practice, this means:</p>










<ul className='list-disc pl-[40px]'>
    <li className='mt-[7px]   font-[400] font-Causten'>Respect data, but don’t let it suffocate creativity.
</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Treat virality as possibility, not entitlement.</li>
    <li className='mt-[7px]   font-[400] font-Causten'>Follow trends, but add your own spin.
</li>

    
</ul>
<p className="font-Causten">The creators who master this balance don’t just chase waves, they build identities strong enough to ride any wave that comes</p>

<h3 className="font-Causten">Looking Ahead: The Future of AI and Virality</h3>

<p className="font-Causten">What about the years ahead?</p>
<br/>
<p className="font-Causten">AI will almost certainly become sharper at prediction. It will detect micro-trends before they hit mainstream. Platforms may even start nudging creators directly: “This sound has a 70% chance of trending, use it now.”
</p>
<br/>
<p className="font-Causten">This sounds powerful, but there’s a catch. The more AI predicts, the more people will rush to follow predictions. And the more people follow, the less unique those predictions become. It’s the paradox of foresight: if everyone knows the next big thing, it stops being surprising and without surprise, virality dies.
</p>
<br/>
<p className="font-Causten">That’s why virality will always retain an element of chaos. It needs that irrational, human spark.. the thing no machine could have suggested.
</p>

<h3 className="font-Causten">Closing Thought</h3>

<p className="font-Causten">So, can AI predict what goes viral next? Yes, but in fragments. It can measure patterns, amplify momentum, and even forecast possibilities. But virality isn’t just math. It’s timing, culture, mood, and accident.
</p>
<br/>
<p className="font-Causten">The truth sits in the middle: AI sharpens the science, but the art remains wild. And maybe that’s for the best. Because if everything could be predicted, nothing would feel alive.
</p>
<br/>
<p className="font-Causten">In the end, the creators who thrive won’t be those trying to outsmart AI, but those who know how to dance with it. To use its insights without losing their instinct. To see virality not as a formula to crack, but as a rhythm to join, half predictable, half chaotic, always human at its core.
</p>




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
