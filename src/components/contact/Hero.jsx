import React, { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";

const subjects = [
  "General Inquiry",
  "Booking",
  "Pricing",
  "Complaint",
];

const socials = [
  { icon: "/contactfb.png", alt: "Facebook", link: "#" },
  { icon: "/contacttw.png", alt: "Twitter", link: "#" },
  { icon: "/contactig.png", alt: "Instagram", link: "#" },
  { icon: "/contactin.png", alt: "LinkedIn", link: "#" },
];

export default function Hero() {
  const emailform = useRef();
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selected, setSelected] = useState(0);

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
     // Submit logic here
    emailjs
              .sendForm('service_ta1ktyo', 'template_mql72vr', emailform.current, {
                publicKey: 'BcHwnjrpoWobEmcZh',
              })
              .then(
                () => {
                  console.log('SUCCESS!');
                  setIsSubmitted(true);
                  emailform.current.reset();
                  setForm({
          firstname: "",
    lastname: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
        });
        setIsSending(false);
                },
                (error) => {
                  console.log('FAILED...', error.text);
                },
              );

  };

  return (
    <motion.div
    initial={{ opacity:0, scale:0.9 }}
            whileInView={{ opacity:1, scale:1.0}}
            transition={{
              type: "spring",
              stiffness: 100,
              delay: 0.3,
              damping: 20,
            }}
    className="mt-[60px] min-h-screen py-10 px-4 flex flex-col items-center">
      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-[#0066CB] font-bold text-2xl md:text-3xl mb-2 md:pt-8">Contact Us</h2>
        <p className="text-[#69726C] text-base md:text-lg">
          Any question or remarks? Just write us a message!
        </p>
      </div>
      {/* Card */}
      <div className="w-full max-w-5xl bg-white rounded-lg shadow-md flex flex-col md:flex-row overflow-hidden">
        {/* Left: Contact Info */}
        <div className="bg-[#0066CB] w-full md:w-[40%] p-8 relative flex flex-col justify-between">
          {/* Decorative Circles */}
          <img src="/contactcircle1.png" alt="" className="absolute right-0 bottom-10 w-20 md:w-32 opacity-60 pointer-events-none" />
          <img src="/contactcircle2.png" alt="" className="absolute right-0 bottom-0 w-28 md:w-30 opacity-40 pointer-events-none" />
          <div>
            <h3 className="text-white font-semibold text-lg mb-2">Contact Information</h3>
            <p className="text-white text-sm mb-6">Say something to start a live chat!</p>
            {/* Call */}
            <div className="flex items-center mb-5">
              <img src="/contactcall.png" alt="Call" className="w-10 h-10 mr-4" />
              <div>
                <div className="text-white font-semibold">Call Us</div>
                <div className="text-white text-sm font-light">09019735780 OR 08107601570</div>
              </div>
            </div>
            {/* Email */}
            <div className="flex items-center mb-5">
              <img src="/contactemail.png" alt="Email" className="w-10 h-10 mr-4" />
              <div>
                <div className="text-white font-semibold">Email Now</div>
                <div className="text-white text-sm font-light">Blinkcleanservice@gmail.com</div>
              </div>
            </div>
            {/* Address */}
            <div className="flex items-center mb-5">
              <img src="/contactaddress.png" alt="Address" className="w-10 h-10 mr-4" />
              <div>
                <div className="text-white font-semibold">Address</div>
                <div className="text-white text-sm font-light">22 Akilo Street Shomolu Lagos.</div>
              </div>
            </div>
            {/* Socials */}
            <div className="mt-6">
              <div className="text-white font-semibold mb-2">Socials</div>
              <div className="flex space-x-4">
                {socials.map((s, i) => (
                  <a key={i} href={s.link}>
                    <img src={s.icon} alt={s.alt} className="w-5 md:w-8 h-5 md:h-8" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          {/* Touch Icon */}
          <img src="/contacttouch.png" alt="" className="w-5 md:w-[38px] h-8 md:h-[50px] pointer-events-none mt-5" />
        </div>
        {/* Right: Form */}
        <form ref={emailform} className="w-full md:w-[60%] p-8 flex flex-col justify-between" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div>
              <label className="block text-[#232B3A] text-sm font-medium mb-2">First Name</label>
              <input type="text" placeholder="firstname here" 
              value={form.firstname}
              onChange={handleInputChange}
              required
              name="firstname"
              className="w-full border-b border-[#B0B5BE] bg-transparent py-2 outline-none text-[#232B3A]"/>
            </div>
            <div>
              <label className="block text-[#232B3A] text-sm font-medium mb-2">Last Name</label>
              <input type="text"
               placeholder="lastname here"
               value={form.lastname}
               onChange={handleInputChange}
               required
               name="lastname"
               className="w-full border-b border-[#B0B5BE] bg-transparent py-2 outline-none text-[#232B3A]"/>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div>
              <label className="block text-[#232B3A] text-sm font-medium mb-2">Email</label>
              <input type="email" 
              placeholder="email here"
              value={form.email}
              onChange={handleInputChange}
              name="email"
              required
              className="w-full border-b border-[#B0B5BE] bg-transparent py-2 outline-none text-[#232B3A]"/>
            </div>
            <div>
              <label className="block text-[#232B3A] text-sm font-medium mb-2">Phone Number</label>
              <input type="tel"
               placeholder="+1 012 3456 789"
               name="phone"
               value={form.phone}
               onChange={handleInputChange}
               required
               className="w-full border-b border-[#B0B5BE] bg-transparent py-2 outline-none text-[#232B3A]"/>
            </div>
          </div>
          {/* Subject */}
          <div className="mb-4">
            <label className="block text-[#232B3A] text-sm font-medium mb-2">Select Subject?</label>
            <div className="flex flex-wrap gap-6">
              {subjects.map((subject, idx) => (
                <div
                  key={idx}
                  className="flex items-center cursor-pointer"
                  onClick={() => setSelected(idx)}
                >
                  <span className="relative flex items-center justify-center w-5 h-5 mr-2">
                    <span className={`w-5 h-5 rounded-full border border-[#B0B5BE] flex items-center justify-center bg-white`}>
                      {selected === idx && (
                        <img src="/contacttick.png" alt="Selected" className="w-3 h-3" />
                      )}
                    </span>
                  </span>
                  <span className="text-[#232B3A] text-sm">{subject}</span>
                  <input type="hidden"
                  name="subject"
                  value={subjects[selected]}
                  readOnly
                  />
                </div>
              ))}
            </div>
          </div>
          {/* Message */}
          <div className="mb-6">
            <label className="block text-[#232B3A] text-sm font-medium mb-2">Message</label>
            <textarea
              rows={3}
              placeholder="Write your message..."
              name="message"
              value={form.message}
              onChange={handleInputChange}
              required
              className="w-full border-b border-[#B0B5BE] bg-transparent py-2 outline-none text-[#232B3A] resize-none"
            />
          </div>
          {/* Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#0066CB] text-white font-semibold px-8 py-2 rounded-md hover:bg-[#005bb5] transition" disabled={isSending}>{isSending ? "Sending..." : "Send Message"}</button>
          </div>
        </form>
        {isSubmitted && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div className="flex flex-col items-center justify-center bg-white p-3 sm:p-6 rounded-lg">
              <div className='flex flex-row'><Link to="/"><img src='/navlogo.png' className='w-[78.88px] max-h-[36.19px] inline-block'/></Link></div>
                  <h2 className="sm:text-xl font-semibold mt-4 mb-4 text-[#006BDE]">We have received your message!</h2>
                  <p className="max-sm:text-sm text-gray-600 mb-4">We will get back to you shortly</p>
                 <button
                    onClick={() => setIsSubmitted(false)} // Close popup
                    className="bg-[#006BDE] text-white px-4 cursor-pointer py-2 rounded hover:bg-black max-md:text-sm"
                  >
                    Close
                  </button>
                </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}