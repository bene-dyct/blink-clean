import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <>
    <motion.section
    initial={{ opacity:0, y:-50 }}
            whileInView={{ opacity:1, y:0}}
            transition={{
              type: "spring",
              stiffness: 100,
              delay: 0.3,
              damping: 20,
            }}
    >
        <div className='w-full flex flex-col md:flex-row gap-5 p-5 md:px-10 lg:px-15 mt-[60px]'>
        <h1 className='md:w-1/2 font-bold text-xl md:text-2xl lg:text-3xl  pt-[60px] max-md:text-center'>All We Do is Clean; Explore What We Do Best</h1>
        <p className=' md:w-1/2 md:pt-[60px] text-sm md:text-base font-light text-[#4D4D4D] xl:px-15 max-md:text-center'>With proven expertise and attention to detail, we make every space shine.</p>
      </div>
      <div className="w-full flex-col md:flex-row mt-6 flex items-center gap-5 px-5 md:px-10 lg:px-15">
          <img
              src="/getoknow.png"
              alt="Get to know"
              className="rounded-2xl w-full md:w-1/2 md:h-[250px] lg:h-[360px] object-cover mb-4 md:mb-0"
            />
          <img
              src="/cleaners.png"
              alt="Get to know"
              className="rounded-2xl w-full md:w-1/2 lg:h-[360px] md:h-[250px] mb-4 md:mb-0"
            />
        </div>
        <div className='mt-5 md:mt-10 lg:mt-15 flex flex-col gap-5 px-5 md:px-20 lg:px-25'>
            <p className='text-center text-sm md:text-base text-[#4D4D4D]'>Our Capabilities</p>
            <h1 className='md:w-2/3 xl:w-1/2 mx-auto text-center font-medium text-xl md:text-2xl lg:text-3xl'>From deep detail work to <span className='text-[#006DBE] text-center'>long-lasting shine</span>, out expertise guarantees a cleaner, <span className='text-[#006DBE]'>fresher space every time.</span></h1>
        </div>
    </motion.section>
    </>
  )
}

export default Hero