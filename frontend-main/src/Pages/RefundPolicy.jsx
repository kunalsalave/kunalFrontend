import React from 'react'
import FAQ from '../components/Landingpage/FAQ';
import NavBar from '../components/NavBar';
import Footer from '../components/Landingpage/Footer';
import { motion } from 'framer-motion'
const RefundPolicy = () => {
  return (
    <div>
      <NavBar />
      <div


        className="w-full flex items-center justify-center pt-[80px] bg-hero-purple-radial "
        style={{
          height: '328px',
          // background: 'radial-gradient(45.66% 81.17% at 45.66% 55.86%, #F15A47 13.95%, #EF4965 70.04%)',
        }}


      >
        <div
          className="flex flex-col items-center justify-center text-center mx-auto mb-[15px] "
          style={{ gap: '18px' }}
        >
          <h2 className="text-white text-[34px] md:text-[40px] font-Causten">
            Refund Policy
          </h2>
          {/* <p className="text-white text-base md:text-lg max-w-xl opacity-90 leading-relaxed">
            Select plan tha best suit your needs all plan include our feature with different level of capability
          </p> */}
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
            <div className='ml-[20px] font-Causten'>
              <h2 className='text-[34px]'>Refund Policy</h2>
              <p className='mt-[5px] text-[24px] font-[400]'>
                At <b>SocialAddress</b>, we offer digital software services through a subscription-based model. Before making a purchase, users are encouraged to carefully review the features and pricing of each plan.
              </p>

              <h3 className='text-[34px] '>No Refunds</h3>
              <p className='mt-[5px] text-[24px] font-[400]'>Once a payment is successfully processed through Razorpay for any of our subscription plans, <b>no refunds</b> will be issued—<b>under any circumstances.</b> This applies whether or not the services have been accessed, used, or activated by the user.
                By proceeding with the payment, you acknowledge and agree to this strict <b>no-refund policy</b></p>
              <h3 className='text-[34px]'>Additonal Information</h3>
              <p className='mt-[5px] text-[24px] font-[400]'>Before making a payment, we recommend reviewing our:</p>
              <ul class="list-disc pl-5">
                <li><a href="/terms" class="text-blue-600 underline hover:text-blue-800 text-[24px]">Terms and Conditions</a></li>
                <li><a href="/privacy" class="text-blue-600 underline hover:text-blue-800 text-[24px]">Privacy Policy</a></li>
              </ul>

              <h3 className='text-[34px]'>Contact</h3>
              <p className='mt-[5px] text-[24px] font-[400]'>For any concerns or queries regarding billing, please contact:</p>
              <a href="mailto:support@socialaddress.ai" class="text-blue-600 underline hover:text-blue-800 text-[24px]">support@socialaddress.ai</a>


            </div>
          </div>
        </motion.div>
      </section>
      {/* <FAQ /> */}
      <Footer />
    </div>
  )

}

export default RefundPolicy


