import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reviewdata } from "../data";


const Feedback = () => {
    const [index, setIndex] = useState(0);

// Auto slide every 5 seconds
useEffect(() => {
const timer = setInterval(() => {
handleNext();
}, 5000);
return () => clearInterval(timer);
}, [index]);

const handleNext = () => {
setIndex((prev) => (prev + 1) % reviewdata.length);
};

const handlePrev = () => {
setIndex((prev) => (prev - 1 + reviewdata.length) % reviewdata.length);
};
  return (
    <>
    <section>
        <div className='w-full p-5 md:p-10 lg:p-15 lg:px-20 flex flex-col md:flex-row gap-5'>
            <div className='w-full md:w-1/2 flex flex-col gap-3'>
            <h1 className='font-bold text-lg md:text-2xl lg:text-3xl max-md:pt-5'>Feedback About Their Experience With Us</h1>
            <p className='text-sm md:text-base'>Read testimonials from our satisfied clients. See how our cleaning services have made a difference in their lives and homes</p></div>
            <div className='w-full md:w-1/2'>
            <AnimatePresence mode="wait">
            <motion.div
            key={reviewdata[index].id}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white flex flex-row rounded-xl  relative border-t-6 border-t-blue-500 border-r-6 p-4 border-r-blue-500"
            >
            <div className=''><img src={reviewdata[index].image} className='h-[170px] md:h-[195px]'/></div>
                                    <div className='w-2/3 flex flex-col max-md:px-3 md:p-3 relative'>
  <img src="/quote.png" alt="quote" className="absolute top-0 right-0 max-md:w-[68px] max-md:h-[57px] max-sm:hidden" />                                  <h1 className='font-semibold md:text-lg'>{reviewdata[index].name}</h1>
                                    <p className='text-sm font-light'>{reviewdata[index].occupation}</p>
                                    <div className="text-[#FF9800] md:text-lg">★ ★ ★ ★ ★</div>
                                    <div className='text-xs lg:text-sm text-[#666666]'>{reviewdata[index].comment}</div>
                                    </div>
            </motion.div>
            </AnimatePresence>
            
            {/* Buttons */}
            <div className="flex mt-4 gap-2 justify-end">
            <img src="/testimonyleft.png"
            onClick={handlePrev}
            className="w-9 md:w-12 h-9 md:h-12 cursor-pointer"
            />
            
            <img src="/testimonyright.png"
            onClick={handleNext}
            className="w-9 md:w-12 h-9 md:h-12 cursor-pointer"
            />
            
            </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Feedback