import React, { useState } from 'react'
import { questions } from '../data'
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdKeyboardArrowDown } from "react-icons/md";
import { motion } from 'framer-motion'

export default function Frequentlyasked() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = idx => {
    setOpenIndex(openIndex === idx ? null : idx)
  }
  return (
    <>
    <section>
        <div className='flex flex-col justify-center items-center'>
            <motion.h1
            initial={{ opacity:0, y:100 }}
    whileInView={{ opacity:1, y:0}}
    transition={{
      type: "spring",
      stiffness: 100,
      delay: 0.2,
      damping: 20,
    }}
            className='font-semibold text-4xl max-md:text-2xl p-9'>FAQs</motion.h1>
            <motion.p
            initial={{ opacity:0, y:100 }}
    whileInView={{ opacity:1, y:0}}
    transition={{
      type: "spring",
      stiffness: 100,
      delay: 0.3,
      damping: 20,
    }}
            className='text-[#4D4D4D] px-5  text-center md:w-1/2 mx-auto'>“Everything you need to know about our services, policies, and how we keep your space spotless.”</motion.p>
            <motion.div
            initial={{ opacity:0, y:100 }}
    whileInView={{ opacity:1, y:0}}
    transition={{
      type: "spring",
      stiffness: 100,
      delay: 0.4,
      damping: 20,
    }}
            className="w-[90%] lg:w-[80%]">
              {questions.map((item, idx) => (
                <div key={idx} className="overflow-hidden mt-6">
                  <button
                    className="w-full flex justify-between items-center px-6 py-4  hover:bg-[#ABA7B3] font-semibold transition text-left text-[12px] md:text-base"
                    onClick={() => toggle(idx)}
                  >
                    <span className='text-[#313030]'>{item.q}</span>
                    <span className="ml-4 text-[#D1001F]">{openIndex === idx ? <MdKeyboardArrowRight/> : <MdKeyboardArrowDown/>}</span>
                  </button>
                  <div
                    className="transition-all duration-900 ease-in-out"
                    style={{
                      maxHeight: openIndex === idx ? '500px' : '0px',
                      opacity: openIndex === idx ? 1 : 0,
                      overflow: 'hidden',
                    }}
                  >
                    <div className="px-6 bg-amber-50/40 py-4 ">
                      {item.a}
                    </div>
                    </div>
                </div>
              ))}
            </motion.div>
      </div>
    </section>
    </>
  )
}