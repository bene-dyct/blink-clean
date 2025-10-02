import React from 'react'
import { motion } from 'framer-motion'
import { propertytypes } from '../data'
import { Link } from 'react-router-dom'
import { schedule } from '../data'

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
                className='flex flex-col gap-5 text-center items-center lg:w-[80%] mx-auto p-5 md:p-15 pt-10 md:px-10 lg:px-20'>
                <h1 className='font-bold text-[24px] md:text-[32px] lg:text-[52px] leading-tight pt-15'>Make teamwork more productive.</h1>
                <p className='text-[16px] md:text-[20px]'>We go beyond cleaning. Creating safe, fresh and comfortable spaces you can truly enjoy.</p>
                </motion.div>

                <motion.div
                        initial={{ opacity:0, y:50 }}
                        whileInView={{ opacity:1, y:0}}
                        transition={{
                          type: "spring",
                          stiffness: 100,
                          delay: 0.3,
                          damping: 20,
                        }}
                        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto p-5 md:px-10 lg:px-4 xl:px-18'>
                            <div className='min-w-[320px] p-3 md:p-5 bg-white flex flex-col gap-3 rounded-xl relative'>
                                <h1 className='text-center text-[#0367B2] font-bold mb-5'>RESIDENTIAL CLEANING SECTION</h1>
                                <div className='flex flex-row justify-between font-medium'>
                                    <p>Property Type</p>
                                    <p>Price (₦)</p>
                                </div>
                                <div className='mb-15'>{propertytypes.map((property, idx) => (
                                    <div key={idx} className='flex flex-row justify-between border-b  border-gray-300 py-2'>
                                    <p className='text-sm md:text-base'>{property.type}</p>
                                    <p className='text-sm md:text-base'>{property.price}</p>
                                    </div>
                                ))}
                                </div>
                                <Link to='/contact'>
                                 <button className=' absolute bottom-8 md:bottom-6 rounded-sm border-1 py-1 md:py-2 border-[#006DBE] hover:bg-[#006DBE] left-3 right-3 group cursor-pointer'><span className='text-[#006DBE] group-hover:text-white'>Book Now</span></button>
                                 </Link>
                            </div>
                
                            <div className='min-w-[320px] p-3 md:p-5 bg-white flex flex-col gap-3 rounded-xl relative'>
                                <h1 className='text-center text-[#0367B2] font-bold mb-5'>OFFICE CLEANING SECTION</h1>
                                <div className='flex flex-row justify-between font-medium'>
                                    <p>Schedule</p>
                                    <p>Price (₦)</p>
                                </div>
                                {schedule.map((sch, id) => (
                                    <div key={id} className='flex flex-row justify-between border-b border-gray-300 pb-2'>
                                    <p className='text-sm md:text-base'>{sch.day}</p>
                                    <p className='text-sm md:text-base'>{sch.price}</p>
                                    </div>
                                ))}
                                <p className='text-lg md:text-xl mb-15'><span className='font-bold'>Note:</span><br/>Cleaning Hours: 8:00AM - 5:00PM (Flexible)</p>
                                <Link to='/contact'>
                                 <button className='absolute left-3 right-3 bottom-8 md:bottom-6 rounded-sm border-1 px-4 py-1 md:py-2 border-[#006DBE] hover:bg-[#006DBE] cursor-pointer group'><span className='text-[#006DBE] group-hover:text-white'>Book Now</span></button>
                                 </Link>
                            </div>
                
                            <div className='min-w-[320px] p-3 md:p-5 bg-white flex flex-col gap-3 rounded-xl relative'>
                                <h1 className='text-center text-[#0367B2] font-bold mb-5'>POST-CONSTRUCTION & BASIC CLEANING</h1>
                                <p>Post-Construction Cleaning</p>
                                <p className='text-lg md:text-xl mb-15'><span className='font-bold'>Note:</span><br/>Prices may vary based on floor type (laminate, vinyl, terrazo, etc) and location. Request a personalized quote.</p>
                                <Link to='/contact'>
                                 <button className='absolute left-3 right-3 bottom-8 md:bottom-6 rounded-sm border-1 px-4 py-1 md:py-2 border-[#006DBE] hover:bg-[#006DBE] cursor-pointer group'><span className='text-[#006DBE] group-hover:text-white'>Book Now</span></button>
                                 </Link>
                            </div>
                        </motion.div>
    </section>
    </>
  )
}

export default Hero