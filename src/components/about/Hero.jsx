import React from 'react'
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";

const services = [
"Janitorial",
"Office Cleaning",
"Fumigation",
"Post-event Cleaning",
"Resident Cleaning",
"Post Construction"
];

const Hero = () => {
  return (
    <>
    <section>
        <motion.div
        initial={{ opacity:0, scale:0.9 }}
                whileInView={{ opacity:1, scale:1.0}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: 0.3,
                  damping: 20,
                }}
        className='flex flex-col gap-5 text-center items-center  p-5 md:p-15 md:px-25 lg:px-40'>
        <h1 className='font-bold text-[24px] md:text-[32px] lg:text-[52px] leading-tight pt-20 md:pt-30'>We drive business growth to your business</h1>
        <p className='text-[16px] md:text-[20px]'>We go beyond cleaning. Creating safe, fresh and comfortable spaces you can truly enjoy.</p>
        <Link to='/contact'><button className='bg-[#006DBE] text-white px-6 md:px-12 py-2 md:py-4 cursor-pointer rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-[#2563EB] transition'>Contact Us</button></Link>
        </motion.div>
        
        <motion.div
        initial={{ opacity:0, y:-20 }}
                whileInView={{ opacity:1, y:0}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: 0.3,
                  damping: 20,
                }}
        className='w-full flex flex-col md:flex-row p-5 md:p-10 gap-5 lg:p-15 min-h-[350px]'>
            <div className='w-full md:w-1/3 flex justify-center items-center'>
            <div className="relative w-full h-[350px] md:h-[280px] bg-white rounded-xl shadow-lg p-4 overflow-hidden">
                <h2 className="font-bold text-gray-700 mb-4">Services</h2>
                {services.map((service, index) => (
<motion.div
key={index}
className="absolute left-1/2 -translate-x-1/2 px-12 py-2 rounded-full
bg-blue-600 text-white text-[10px] shadow-md"
initial={{ y: -100, opacity: 0 }}
animate={{ y: [0, 280], opacity: [0, 1, 1] }}
transition={{
delay: index * 1.3, // staggered falling effect
duration: 9,
repeat: Infinity,
repeatDelay: -1.3
}}
>
{service}
</motion.div>
))}
            </div>
            </div>
            <div className='flex flex-col w-full md:w-1/3 gap-2'>
            <div className='bg-[#006DBE] p-5 rounded-xl'>
                <p className='text-white'>100+</p>
                <p className='text-white text-sm md:text-base'>Our certified clients that has made use of our services. Industry cleaning we have worked with. </p>
            </div>
            <div className='bg-white p-5 rounded-xl'>
                <p className=''>100+</p>
                <p className=' text-sm md:text-base'> Industry cleaning we have worked with. </p>
            </div>
            </div>
            <div className='w-full md:w-1/3 p-5 bg-white gap-5 flex flex-col rounded-xl'>
            <p>"</p>
            <p className='text-sm md:text-base'>The final cleaning exceeded my expectations. Impressed with the results!</p>
            <img src="/ma.png" className='w-5 h-5' alt="ma" />
            </div>
        </motion.div>
    </section>
    </>
  )
}

export default Hero