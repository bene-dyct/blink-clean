import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Smart = () => {
  return (
    <>
    <motion.section
    initial={{ opacity:0, y:50 }}
        whileInView={{ opacity:1, y:0 }}
        transition={{
          type: "spring",
          stiffness: 100,
          delay: 0.2,
          damping: 20,
        }}
    >
        <div className='flex flex-col md:flex-row w-full gap-5 p-5 md:p-15 lg:p-20'>
            <div className='w-full md:w-1/2 flex flex-col justify-center p-5 pt-15 text-black gap-5'>
                        <p className='font-light text-[16px] lg:text-[20px]'>Smart Cleaning. Fair Pricing.</p>
                        <h1 className='font-bold text-[20px] md:text-[24px] xl:text-[42px] leading-tight'>High-quality, reliable cleaning services designed for homes and businesses.</h1>
                        <p className='font-light text-[16px] lg:text-[20px]'>From residential to commercial spaces, we deliver spotless results tailored to your needs.</p>
                        <Link to='/contact'><button className='bg-[#006DBE] text-white px-6 md:px-8 py-2 md:py-3 cursor-pointer rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-[#2563EB] transition'>Book Now</button></Link>
                    </div>
                    <div className='w-full md:w-1/2 md:pt-15'>
                    <img src="/smart.png" alt="smart" />
                    </div>
        </div>
    </motion.section>
    </>
  )
}

export default Smart