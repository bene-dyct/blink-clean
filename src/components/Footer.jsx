import React from 'react'
import { motion } from 'framer-motion'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <motion.footer
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="bg-[#061019] text-white pt-10 pb-6 px-4 mt-15"
    >
      <div className="w-full mx-auto flex flex-col sm:flex-row p-5 gap-10 justify-center">
        {/* Left: Logo & Social */}
        <div className="flex flex-col gap-6 md:w-1/3 ustify-center items-center">
          <div className="text-2xl font-bold mb-2 flex flex-col"><img src='/navlogo.png' className='w-[78.88px] max-h-[36.19px]justify-center items-center mr-2'/></div>
          
          <div className="text-sm">Stay updated with our latest cleaning tips, service updates, and helpful articles on maintaining a spotless home.</div>
        </div>

        {/* Center: Nav Links */}
        <div className="flex flex-col gap-3 md:w-1/3 md:flex-row-reverse">
        <div className='md:w-[80%] lg:w-[60%] flex gap-3 flex-col '>
        <div className="md:text-lg font-semibold mb-2">Company</div>
          <span><Link to="/about" className="hover:text-[#006DBE] transition text-sm md:text-base">About Us</Link></span>
          <span><Link to="/services" className="hover:text-[#006DBE] transition text-sm md:text-base">Services</Link></span>
        </div>
        
        </div>

        {/* Right: Subscribe Form */}
        <div className="flex flex-col gap-3 md:w-1/3 lg:w-[30%] xl:w-[28%]">
          <div className="md:text-lg font-semibold mb-2">Know More</div>
          <span><Link to="" className="hover:text-[#006DBE] transition text-sm md:text-base">Privacy Policy</Link></span>
          <span><Link to="" className="hover:text-[#006DBE] transition text-sm md:text-base">Terms and Conditions</Link></span>
          <p className='mt-8 font-semibold md:text-lg'>Socials</p>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#154d77f3] transition">
              <img src='/fb.png'/>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#154d77f3] transition">
              <img src='/tw.png'/>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#154d77f3] transition">
             <img src='ig.png'/>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#154d77f3] transition">
              <img src='in.png'/>
            </a>
          </div>
          
        </div>
      </div>
      <div className="border-t border-[#D9D9D9] mt-8 pt-4 text-center text-sm text-green-100">
        &copy; {new Date().getFullYear() === 2025 ? 2025 : `${new Date().getFullYear()} / 2025`} Blink Clean. All rights reserved.
      </div>
    </motion.footer>
  )
}

export default Footer