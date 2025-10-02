import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <>
    <motion.section 
    initial={{ opacity:0, scale:0.8 }}
        whileInView={{ opacity:1, scale:1.0}}
        transition={{
          type: "spring",
          stiffness: 100,
          delay: 0.1,
          damping: 20,
        }}
    className='w-full min-h-[100svh] relative'
    style={{
        backgroundImage: `url(/homehero.png)`,
                 backgroundSize: 'cover',
                 backgroundRepeat: 'no-repeat',
                backgroundPosition: '60% 50%',
    }}>
        <div className='w-full md:w-2/3 absolute inset-0 flex flex-col justify-center p-5 md:pl-10 lg:pl-15 xl:pl-20  pt-15 text-white gap-5'>
            <p className='font-light text-[16px] md:text-[20px]'>Cleaning Made Effortless</p>
            <h1 className='font-bold text-[24px] md:text-[32px] lg:text-[52px] leading-tight'>Fast, reliable, and detail-oriented cleaning services for homes and businesses.</h1>
            <p className='font-light text-[16px] md:text-[20px]'>We save you time, energy and stress while delivering spotless results</p>
            <Link to='/contact'><button className='bg-[#006DBE] text-white px-6 md:px-12 py-2 md:py-4 cursor-pointer rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-[#2563EB] transition'>Contact Us Now Today</button></Link>
        </div>
    </motion.section>
    </>
  )
}

export default Hero