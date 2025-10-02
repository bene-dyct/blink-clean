import React, { useEffect, useRef, useState } from 'react'
import { MdMenu, MdMenuOpen } from 'react-icons/md';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
        const menuRef = useRef(null);
        // const dropRef = useRef(null);
        const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
   const handleScroll = () => {
     if (window.scrollY === 0) {
       setShowNavbar(true); 
     } else if (window.scrollY < lastScrollY) {
       setShowNavbar(true); 
     } else {
       setShowNavbar(false); 
     }
     setLastScrollY(window.scrollY);
   };
 
   window.addEventListener("scroll", handleScroll);
   return () => window.removeEventListener("scroll", handleScroll);
 }, [lastScrollY]);
  
        
  
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
          setIsOpen(false);
        }
      };
  
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

  return (
    <motion.nav
    initial={{ y: -100 }}
      animate={{ y: showNavbar ? 0 : -100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className='w-full h-[80px] fixed top-0 left-0 text-[#010080] p-4 z-9999 bg-[#E0E4F0]'
    >
      <div
      className="flex flex-row items-center justify-between"
      >
      <div className='inline-block'><Link to="/"><img src='/navlogo.png' className='w-[78.88px] max-h-[36.19px] md:ml-[10px] inline-block'/></Link></div>
        <ul
                   ref={menuRef} 
                   className={`flex max-lg:flex-col items-center absolute top-15 left-0 lg:static w-[60%] text-center gap-7 lg:gap-9 herobg min-lg:bg-none max-lg:text-black font-medium lg:w-auto  lg:flex-row z-9999 bg-[#E0E4F0] ${
                     isOpen ? 'min-h-[50svh] w-full' : 'h-[0px]'
                   }`}
                 >
                   <li className={`block ${isOpen ? "pt-10" : "max-lg:hidden"} pt-2 justify-between 
                          text-black active:text-indigo-900 hover:text-indigo-900 max-lg:text-black max-lg:hover:text-blue-700`} ><NavLink to="/" className={({ isActive }) => `text-black hover:text-indigo-900 ${isActive ? 'text-sky-700  font-semibold' : ''}`}>Home</NavLink></li>

                    <li className={`block ${isOpen ? "" : "max-lg:hidden"} pt-2 justify-between 
                          text-black active:text-indigo-900 hover:text-indigo-900 max-lg:text-black max-lg:hover:text-blue-700`} ><NavLink to="/services" className={({ isActive }) => `text-black hover:text-indigo-900 ${isActive ? 'text-sky-700  font-semibold' : ''}`}>Services</NavLink></li>

                   <li className={`block ${isOpen ? "" : "max-lg:hidden"} pt-2 justify-between 
  text-black active:text-indigo-900 lg:hover:text-indigo-900 max-lg:text-black `} 
  // ref={dropRef}
>
  <NavLink to="/pricing" className={({ isActive }) => `text-black hover:text-indigo-900 ${isActive ? 'text-sky-700  font-semibold' : ''}`}>Pricing</NavLink></li>
  
                   <li className={`block ${isOpen ? "" : "max-lg:hidden"} pt-2 justify-between 
                         text-black active:text-indigo-900 hover:text-indigo-900 max-lg:text-black max-lg:hover:text-blue-700`} ><NavLink to="/about" className={({ isActive }) => `text-black hover:text-indigo-900 ${isActive ? 'text-sky-700  font-semibold' : ''}`}>About Us</NavLink></li>
                   <li className={`block ${isOpen ? "" : "max-lg:hidden"} pt-2 justify-between 
                         text-black active:text-indigo-900 hover:text-indigo-900 max-lg:text-black max-lg:hover:text-blue-700`} ><NavLink to="/contact" className={({ isActive }) => `text-black hover:text-indigo-900 ${isActive ? 'text-sky-700  font-semibold' : ''}`}>Contact Us</NavLink></li>
                 </ul>
        <Link to='/contact'><button className='max-lg:hidden mr-5 h-[48px] w-[169px] rounded-lg inset-0 bg-[#1051FF] text-white hover:bg-white hover:text-[#1051FF] hover:ring-1 hover:ring-white text-center'>Book Now</button></Link>
        <button 
          className="block cursor-pointer lg:hidden"
          onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <MdMenuOpen className='text-3xl' /> : <MdMenu className='text-3xl' />}
        </button>
        </div>
        
    </motion.nav>
  )
}

export default Navbar