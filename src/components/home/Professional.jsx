import React from 'react'
import { professional } from '../data'
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Professional = () => {
  return (
    <>
    <section className='bg-[#D9E0E5] sm:p-5 pt-5'>
        <motion.h2
                           initial={{ opacity:0, y:-50 }}
        whileInView={{ opacity:1, y:0}}
        transition={{
          type: "spring",
          stiffness: 100,
          delay: 0.1,
          damping: 20,
        }}
                           className="text-center text-2xl md:text-3xl font-semibold mt-8 px-5 p-2">
                             Professional Care and Services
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
                           className="text-center italic font-light text-sm mb-8 px-5">Advancing Cleaning & Outsourced Staff Service through Skilled Management, Cleaning, Driving And Security Service.</motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-5">
                             {professional.map((profession, idx) => (
                               <motion.div
                               initial={{ opacity:0, y:-50 }}
        whileInView={{ opacity:1, y:0}}
        transition={{
          type: "spring",
          stiffness: 100,
          delay: 0.3,
          damping: 20,
        }}
                                 key={idx}
                                 className="bg-[#F4F5F8] border border-[#D2DEFF] rounded-xl p-6 flex flex-col items-start text-start min-h-[260px] hover:shadow-lg transition relative gap-4"
                               >
                                 <img src={profession.icon} className='w-10 h-10'/>
                                 <div className="font-semibold text-base md:text-base mb-1">{profession.title}</div>
                                 <div className="text-sm md:text-base text-[#6b7280] mb-16 md:mb-15">{profession.desc}</div>
                                 <Link to='/contact'>
                                   <button className='absolute bottom-8 md:bottom-6 rounded-sm border-1 px-4 py-1 border-[#006DBE] cursor-pointer hover:bg-[#006DBE] group'><span className='text-[#006DBE] group-hover:text-white'>Book Now</span>
                                   </button>
                                 </Link>
                               </motion.div>
                             ))}
                           </div>
    </section>
    </>
  )
}

export default Professional
