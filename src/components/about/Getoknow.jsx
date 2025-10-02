import React from "react";
import { motion } from "framer-motion";

const teamMembers = [
  {
    name: "Emeka Onyeiwu",
    role: "CEO",
    role1: "FOUNDER",
    img: "/emeka.png",
    fb: "",
    x: "",
    ig: "",
    in: "",
  },
  {
    name: "Iheoma Charles",
    role: "FINANCIAL MANAGER",
    role1: "CO-FOUNDER",
    img: "/iheoma.png",
    fb: "",
    x: "",
    ig: "",
    in: "",
  },
  {
    name: "Ali Chinonso",
    role: "GENERAL MANAGER",
    role1: "CO-FOUNDER",
    img: "/ali.png",
    fb: "",
    x: "",
    ig: "",
    in: "",
  },
  {
    name: "Blink Clean Team",
    role: "HOUSE CLEANER",
    role1: "CLEANING TEAM",
    img: "/blink.png",
    fb: "",
    x: "",
    ig: "",
    in: "",
  },
];

const Getoknow = () => {
  return (
    <section className='p-5 md:p-15'>
      <motion.div 
      initial={{ opacity:0, y:-20 }}
              whileInView={{ opacity:1, y:0}}
              transition={{
                type: "spring",
                stiffness: 100,
                delay: 0.2,
                damping: 20,
              }}
      className='flex flex-col md:flex-row gap-5'>
        <h1 className='md:w-1/2 font-bold text-xl md:text-2xl lg:text-3xl'>Get to know us a little more</h1>
        <p className='text-sm md:text-base text-[#4D4D4D]'>Our approach combines strategic thinking with innovative tactics to drive tangible results and achieve our client's goals.<br/>
We are dedicated to delivering exceptional values and helping businesses thrive in the ever evolving marketplace.</p>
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
      className="w-full flex-col md:flex-row mt-6 flex items-center gap-5">
          <img
              src="/getoknow.png"
              alt="Get to know"
              className="rounded-2xl w-full md:w-1/2 lg:w-[60%] md:h-[360px] object-cover mb-4 md:mb-0"
            />
          <div className="bg-[#0066CB] rounded-2xl p-6 w-full md:w-1/2 lg:w-[40%] md:h-[360px]">
            <h2 className="text-xl font-semibold mb-4 text-white">Our Mission</h2>
            <p className="mb-6 text-white xl:pr-12">
              We stand to create cleaner, healthier and more comfortable spaces by delivering reliable, eco-friendly, and detail-oriented cleaning services. We are committed to excellence, integrity and customer satisfaction, ensuring every environment we touch shines with care and professionalism
            </p>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-[#D9D9D9] mr-3"></div>
              <div>
                <div className="font-semibold text-white">John Chinonso</div>
                <div className="text-xs text-[#B0B5BE]">
                  Team member of Blink Clean agency
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      <div className="mt-12">
        <div className="text-[#0066CB] text-sm mb-1">Team Members</div>
        <h3 className="text-2xl font-semibold text-[#1A2B1B] mb-8">
          Our <span className="text-[#0C261A]">Expert members</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <motion.div
            initial={{ opacity:0, x:-50 }}
                    whileInView={{ opacity:1, x:0}}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      delay: 0.2,
                      damping: 20,
                    }}
              key={idx}
              className=" flex flex-col items-center"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-40 h-48 md:w-60 md:h-68 object-cover rounded-lg mb-4"
              />
              <div className="md:max-lg:text-sm font-semibold mb-1">{member.name}</div>
              <div className="text-[#69726C] text-xs xl:text-sm mb-3 text-center">{member.role} <br/>{member.role1}</div>
              <div className="flex space-x-3">
                <a href="#" className="text-[#0066CB]">
                  <img src="/fb.png"/>
                </a>
                <a href="#" className="text-[#0066CB]">
                  <img src="/tw.png"/>
                </a>
                <a href="#" className="text-[#0066CB]">
                  <img src="/ig.png"/>
                </a>
                <a href="#" className="text-[#0066CB]">
                  <img src="/in.png"/>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      </section>
  );
}

export default Getoknow