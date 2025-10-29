import React from 'react'
import FAQ from '../components/Landingpage/FAQ';
// import NavBar from '../components/NavBar';
import NavBar from '../components/NavBar';
import Footer from '../components/Landingpage/Footer';
import { motion } from 'framer-motion';
import './PrivacyPolicy.css';


const PrivacyPolicy = () => {
  return (
    <div>
      <NavBar/>
      <div


        className="w-full flex items-center justify-center pt-[80px] bg-hero-purple-radial "
        style={{
          height: '328px',
          // background: 'radial-gradient(45.66% 81.17% at 45.66% 55.86%, #F15A47 13.95%, #EF4965 70.04%)',
        }}


      >
        <div
          className="flex flex-col items-center justify-center text-center mx-auto"
          style={{ gap: '18px' }}
        >
          <h2 className="text-white text-[60px] md:text-[40px] font-semibold">
            Privacy Policy
          </h2>

        </div>
      </div>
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
      <section className="max-w-4xl mx-auto px-6 md:px-12 max-sm:px-[5px] py-1">
                <motion.div 
                  className="prose max-w-none scroll-reveal opacity-0 transition-all duration-1000 transform translate-y-10"
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="bg-white p-4  mb-8  ">
                     <div className='mt-[5px]'></div>
      <div className='ml-[25px] max-sm:ml-[5px] font-Causten'>
        
      <h4 className='text-[24px] font-[600]'>Effective Date:August 1,2025</h4>
      <p className='mt-[5px]  text-[24px] font-[400]'>SocialAddress ("Company", "we", "us" or "our") operates the website https://socialaddress.ai (the "Service"). This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit and use the Service. By accessing or using our Service, you agree to the practices described in this policy.
      </p>
      <h3 className='text-[24px] font-[600]'>1.Key Definitions</h3>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>Personal Data: </b>Information relating to an identified or identifiable natural person.</p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>Usage Data: </b>Information collected automatically when using the Service, including IP address, browser type, pages visited, and time stamps.
      </p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>Cookies</b>Small text files stored on your device to remember preferences and track usage.</p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>Data Controller: </b>The entity that determines the purposes and means of processing Personal Data. For this policy, SocialAddress is the Data Controller.
      </p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>Data Processor: </b>An entity that processes Personal Data on behalf of the Data Controller (e.g., third‑party service providers).
      </p>
      <h3 className='text-[24px] font-[600]'>2. Information We Collect</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We may collect the following types of information:
      </p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>a.Account and Registration Data</b></p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'>Name, email address, company name, mobile number and other information during signup.
        User-provided settings and preferences and responses to onboarding questions.

      </p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>b.Content and Links</b></p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'>Images, text, videos, URLs, and other content uploaded to your SocialAddress profile.
        Social media handles and embedded media shared via your page.
      </p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>c.Payment and Transaction Data</b></p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'>Billing/shipping details and transaction history.
        Payments are processed by third-party providers (e.g., Razorpay, Stripe); we do not store card details.
      </p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>d.Technical and Usage Data</b></p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'>IP address, browser type, OS, time zone, clickstream, and session behavior (via Google Analytics and server logs).</p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>e.Location Information </b></p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'>Approximate geolocation inferred from IP address (if enabled by your browser).</p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>f.AI Interaction Data</b></p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'>When using our AI assistant, we may log interactions to improve responses.
        LLMs (e.g., OpenAI, Anthropic) may temporarily process text to provide answers.
      </p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'><b>g. API-Linked Content and Permissions</b></p>
      <p className='mt-[7px] px-[22px] max-sm:px-[0px] text-[24px] font-[400]'>We may access and manage content posted to third-party platforms (e.g., Facebook, Instagram, WhatsApp Business API) with your explicit permission
      </p>

      <h3 className='text-[24px] font-[600]'>3. How We Use Your Information</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We use your information to:</p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Provide, maintain, and improve the <b>SocialAddress</b> service, including your public page and shop features.</li>

        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Deliver, customize, and optimize the overall <b>SocialAddress experience</b>.</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Process and fulfill <b>payments and transactions via Razorpay</b>  — we only receive the minimal data necessary to complete orders.
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Enable <b>payment confirmations and billing-related communication.</b>
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Power and optimize <b>SAM (AI-powered Agent)</b> to assist with automation, content suggestions, and chat support.</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Personalize your experience through <b>themes, layout suggestions</b> and relevant communications.
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Enable <b>scheduled or API-based social media posting</b> across connected platforms.
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Communicate with you about <b>updates, features, promotions</b>, and administrative notices (with the option to opt out of marketing emails).
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Analyze usage trends and <b>monitor for fraud or security threats</b>.


        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Detects, investigates, and prevents <b>security incidents, abuse, or fraud.</b></li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Contact you regarding <b>important updates, legal changes</b>, or product announcements.
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Comply with applicable <b>Comply with applicable legal obligations, resolve disputes, and enforce our agreements.


        </b>, resolve disputes, and enforce our agreements.


        </li>
      </ul>
      <h3 className='text-[24px] font-[600]'>4. Legal Basis for Processing</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>Under applicable laws (including India’s Digital Personal Data Protection Act, 2023; GDPR; CCPA), we process your Personal Data based on one or more of the following legal grounds:
      </p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Contractual necessity: </b>to perform our contract with you (e.g., account creation, payment processing).
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Consent: </b>when you agree to additional features (e.g., location data, marketing communications).
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Legitimate interests: </b>to operate, secure, and improve the Service, provided these do not override your rights.</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Legal obligation: </b>to comply with laws or respond to lawful requests.
        </li>
      </ul>
      <h3 className='text-[24px] font-[600]'>5. Third‑Party Services</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We use trusted service providers. Their privacy policies apply in relation to the data they process:
      </p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Razorpay</b>- <a href="https://razorpay.com/privacy" className="text-blue-600 underline">razorpay.com/privacy</a> </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Google Analytics</b>- <a href="https://policies.google.com/privacy" className="text-blue-600 underline">https://policies.google.com/privacy</a> </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>WhatsApp Business API</b>- <a href="https://www.whatsapp.com/privacy" className="text-blue-600 underline">whatsapp.com/privacy</a></li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>OpenAI</b>- <a href="https://openai.com/privacy" className="text-blue-600 underline">openai.com/privacy</a> </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Stripe</b>- <a href="https://stripe.com/us/privacy" className="text-blue-600 underline">stripe.com/privacy</a> </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>PayPal/BrainTree</b>- <a href="https://www.paypal.com/webapps/mpp/ua/privacy-full" className="text-blue-600 underline"></a> paypal.com/privacy</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Meta, X (Twitter), LinkedIn, Instagram, YouTube, etc</b>-If you authorize posting or data retrieval, their APIs and privacy terms apply.
        </li>


        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Multiple LLM Providers.</b>-While we currently leverage OpenAI’s models to power Sam Agent, SocialAddress may integrate any third-party large language model (LLM) provider now or in the future (e.g., Anthropic, Cohere, Meta AI). </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Client-Provided API Keys.</b>  You may supply your own API credentials for any supported LLM provider, so that requests for AI-powered features are billed directly to your account and governed by your chosen provider’s policies.


        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Other Integrations:</b>  Future partners (e.g., marketing, analytics) will be disclosed here as they are onboarded.
        </li>
      </ul>
      <h3 className='text-[24px] font-[600]'>6. Cookies and Tracking Technologies</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We use cookies and similar technologies to:
      </p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Enable core functionality (session management, login authentication).
        </li>
        



        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Track user behavior for analytics</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Remember your preferences and consent choices.-</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Analyze site performance and usage patterns.</li>
      </ul>
      <h3 className='text-[24px] font-[600]'>7. Payments</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We may provide paid products and/or services within the Service. In that case, we use third-party services for payment processing (e.g., payment processors). We will not store or collect your payment card details. That information is provided directly to our third-party payment processors whose use of your personal information is governed by their Privacy Policy. These payment processors adhere to the standards set by PCI-DSS as managed by the PCI Security Standards Council, which is a joint effort of brands like Visa, Mastercard, American Express and Discover. PCI-DSS requirements help ensure the secure handling of payment information. The payment processors we work with are:
      </p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Razorpay:</b>Processes payments for orders placed via SocialAddress Shop. Razorpay’s Privacy Policy:<a href="https://razorpay.com/privacy" className="text-blue-600 underline">razorpay.com/privacy</a></li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Google Pay</b>Their Privacy Policy:<a href="https://policies.google.com/privacy" className="text-blue-600 underline"> https://policies.google.com/privacy</a></li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Stripe</b>Their Privacy Policy:</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Paypal or Brainstree</b>Their Privacy Policy:<a href="https://www.paypal.com/webapps/mpp/ua/privacy-full" className="text-blue-600 underline">https://www.paypal.com/webapps/mpp/ua/privacy-full</a></li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Phonepe</b>Their Privacy Policy:<a href="https://www.phonepe.com/privacy-policy" className="text-blue-600 underline">https://www.phonepe.com/privacy-policy</a></li>
      </ul>
      <h3 className='text-[24px] font-[600]'>8. Data Retention</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We retain your Personal Data only as long as necessary:</p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Account and Transaction Data:</b>Retained to fulfill legal, tax, or accounting requirements and to provide ongoing Service</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Usage Data</b>Retained for up to 24 months for analytics and security; anonymized aggregates may be kept indefinitely.
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>AI interaction logs</b>pseudonymized and retained for system improvement


        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'><b>Deletion Requests</b> Upon account deletion, we erase Personal Data except where retention is required by law, dispute resolution, or security needs.


        </li>
      </ul>
      <h3 className='text-[24px] font-[600]'>9. Data Sharing</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We implement industry‑standard safeguards (encryption, secure servers, access controls) to protect your data:
      </p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Service providers under contract (e.g., hosting, analytics, LLM providers)</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Legal authorities, if legally required</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Buyers/investors in case of acquisition (subject to continued protection)
        </li>

      </ul>
      <h3 className='text-[24px] font-[600]'>10. Data Security</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We implement industry‑standard safeguards (encryption, secure servers, access controls) to protect your data:
      </p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>SSL encryption</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Access Control</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Secure cloud hosting
        </li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Regular security scans</li>

      </ul>

      <p className='mt-[10px] px-[22px] text-[24px] font-[400]'>However, no method of transmission is completely secure; you agree to promptly notify us of any suspected breach or unauthorized access.We recommend using strong passwords and reporting any unauthorized access immediately.
      </p>

      <h3 className='text-[24px] font-[600]'>11. Your Rights</h3>

      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>Subject to local law, you may:</p>
      <ul className='list-disc pl-[40px]'>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Access, update, or correct your Personal Data via your account settings.</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Request deletion or portability of your data.</li>
        <li className='mt-[7px] px-[26px] text-[24px] font-[400]'>Withdraw consent for optional processing (e.g., marketing communications) at any time.
        </li>

        <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>To exercise these rights, contact us at support@socialaddress.ai</p>
      </ul>
      <h3 className='text-[24px] font-[600]'>12. Children’s Privacy</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>Our Service is not directed to children under 18. We do not knowingly collect Personal Data from minors. If you believe we have inadvertently collected data from a child, please contact us to have it removed.
      </p>
      <h3 className='text-[24px] font-[600]'>13. International Data Transfers</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>Your data may be processed or stored in servers located outside your country. We ensure compliance with applicable cross‑border data transfer laws and implement appropriate safeguards.
      </p>
      <h3 className='text-[24px] font-[600]'>14. Changes to This Policy</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>We may update this Privacy Policy to reflect changes in our practices, technology, or legal requirements. Updates will be posted at https://socialaddress.ai/privacy with a revised effective date. Continued use of the Service after updates constitutes acceptance of the revised policy.
      </p>
      <h3 className='text-[24px] font-[600]'>15. Contact Us</h3>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>If you have any questions or concerns, please contact us:</p>

      
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'>SocialAddress</p>
      <p className='mt-[5px] px-[22px] text-[24px] font-[400]'><a
        href="mailto:support@socialaddress.ai"
        className="text-blue-600 underline"
      >
        support@socialaddress.ai
      </a></p>

                  </div>
                  </div>

                </motion.div>
              </section>      

              {/* <FAQ/> */}
              <div className='mt-[10px]'></div>
              <Footer/>
    </div>
  )
}

export default PrivacyPolicy


