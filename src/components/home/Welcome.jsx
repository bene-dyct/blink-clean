import React from 'react'
import { welcome } from '../data'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Welcome = () => {
  return (
    <>
    <section>
        <div className='flex flex-col lg:flex-row w-full gap-5 p-5 md:p-15 xl:p-20'>
            <motion.div
            initial={{ opacity:0, x:-50 }}
                    whileInView={{ opacity:1, x:0}}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      delay: 0.3,
                      damping: 20,
                    }}
            className='w-full lg:w-1/2 '>
            <img src="/welcome.png" alt="smart" />
            </motion.div>
            <div className='w-full lg:w-1/2 flex flex-col justify-center text-black gap-3'>
                <motion.h2
                  initial={{ opacity:0, y:-50 }}
                whileInView={{ opacity:1, y:0}}
                transition={{
                type: "spring",
                stiffness: 100,
                 delay: 0.1,
                damping: 20,
            }}
                className="text-2xl md:text-3xl font-semibold">
                 Welcome To Our Pro-Cleaning Company
                </motion.h2>
                <motion.div
                 initial={{ opacity:0, y:-50 }}
        whileInView={{ opacity:1, y:0}}
        transition={{
            type: "spring",
            stiffness: 100,
            delay: 0.2,
            damping: 20,
         }}
    className="italic font-light text-sm mb-3">We make your space shine! Professional and reliable cleaning service company providing top-notch solutions for homes and businesses. Satisfaction guaranteed!</motion.div>
                                
    <motion.div
     initial={{ opacity:0, y:-20 }}
    whileInView={{ opacity:1, y:0}}
    transition={{
        type: "spring",
        stiffness: 100,
        delay: 0.3,
        damping: 20,
    }}
     className="grid grid-cols-2 gap-2">
    {welcome.map((wel, idx) => (
        <div
    key={idx}
    className="bg-[#F4F5F8] border border-[#D2DEFF] rounded-sm p-2 flex flex-row items-start text-start hover:shadow-lg transition relative gap-4">
    <img src={wel.icon} className='w-4 h-4 inline-block sm:mt-1'/>
    <div className="font-semibold text-[8px] sm:text-sm mb-1 inline-block max-sm:mt-1">{wel.desc}</div>
    </div>
    ))}
</motion.div>
<Link to='/contact'>
    <button className='rounded-sm px-4 md:px-6 lg:px-8 py-1 lg:py-2 bg-[#006DBE] lg:mt-2 cursor-pointer'><span className='text-white'>Book Now</span></button>
    </Link>
</div>
</div>
    </section>
    </>
  )
}

export default Welcome