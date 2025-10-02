import React from 'react'
import { motion } from 'framer-motion'

const Ourservices = () => {
  return (
    <>
    <section>
        <div className='flex flex-col p-5 md:p-10 lg:p-15 mt-7 md:mt-11'>
            <p className='text-sm  text-[#4D4D4D]'>Our Services</p>
            <div className='flex flex-col md:flex-row gap-5'>
        <h1 className='md:w-1/2 font-bold text-xl md:text-2xl lg:text-3xl'>Whether at home or at work, our team ensures every corner shines with detail.</h1>
        <p className='md:w-1/2 text-sm md:text-base font-light text-[#4D4D4D]'>We go beyond cleaning. Creating safe, fresh and comfortable spaces you can truly enjoy.</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 p-5 gap-5'>
        <motion.div
        initial={{ opacity:0, scale:0.9}}
                whileInView={{ opacity:1,  scale:1.0}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: 0.1,
                  damping: 20,
                }}
        className='flex flex-col gap-2'>
            <img src='/residential.png'/>
            <p>Residential Cleaning</p>
            <p className='font-bold text-xs'>Clean your spaces with our package</p>
            
        </motion.div>
        <motion.div
        initial={{ opacity:0, scale:0.9 }}
                whileInView={{ opacity:1, scale:1.0}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: 0.2,
                  damping: 20,
                }}
        className='flex flex-col gap-2'>
            <img src='/postcon.png'/>
            <p>Post-Constructions</p>
            <p className='font-bold text-xs'>Clean your spaces with our package</p>
            
        </motion.div>
        <motion.div
        initial={{ opacity:0, scale:0.9 }}
                whileInView={{ opacity:1, scale:1.0}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: 0.3,
                  damping: 20,
                }}
        className='flex flex-col gap-2'>
            <img src='/janitorial.png'/>
            <p>Janitorial</p>
            <p className='font-bold text-xs'>Clean your spaces with our package</p>
          
        </motion.div>
      </div>

      <img src='/video.png' className='mt-15'/>
        </div>
    </section>
    </>
  )
}

export default Ourservices