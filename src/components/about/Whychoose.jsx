import React from 'react'
import { motion } from 'framer-motion'

const choose = [
    {
        title: "Expertise Specialization",
        info: "We go beyond cleaning — comfortable spaces you can truly enjoy."
    },
    {
        title: "Reliable 24/7 Support",
        info: "Real people, real help — anytime you need us, we’re just a call away."
    },
    {
        title: "Tailored Service Experience",
        info: "Every space is unique. We customize our approach to match your needs and style."
    },
    {
        title: "Trust & Transparency",
        info: "No hidden fees, no surprises — just honest service you can count on."
    }
]

const Whychoose = () => {
  return (
    <>
    <section className='bg-[#006DBE] text-[#E0E4F0] p-5 md:p-15 lg:p-25'>
        <div className='flex flex-col sm:flex-row gap-7'>
            <motion.div
            initial={{ opacity:0, scale:0.9 }}
                    whileInView={{ opacity:1, scale:1.0}}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      delay: 0.3,
                      damping: 20,
                    }}
            className='flex items-center'><h1 className='text-lg sm:text-xl md:text-2xl lg:text-3xl xl:tetx-4xl mb-8 font-semibold flex text-center'>Why Our Clients Choose Us.</h1></motion.div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-8'>
                {choose.map((choose, idx) => (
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
              className=" flex flex-col gap-2"
            >
                <span className='w-5 h-5 rounded-full bg-[#E0E4F0] animate-pulse'></span>
                <h2 className='text-lg font-semibold'>{choose.title}</h2>
                <p className='text-sm md:text-base font-light'>{choose.info}</p>
                </motion.div>
          ))}
            </div>
        </div>
    </section>
    </>
  )
}

export default Whychoose