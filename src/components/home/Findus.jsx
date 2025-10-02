import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'

const Findus = () => {
    const emailform = useRef();
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState({
      name: "",
      email: "",
      message: "",
    });
    const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }};
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    // Submit logic here
    emailjs
              .sendForm('', '', emailform.current, {
                publicKey: '',
              })
              .then(
                () => {
                  console.log('SUCCESS!');
                  setIsSubmitted(true);
                  emailform.current.reset();
                  setForm({
          name: "",
          email: "",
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
    <>
    <section className='flex flex-col md:flex-row w-full gap-5'>
        <motion.div 
        initial={{ opacity:0, x:-20 }}
                whileInView={{ opacity:1, x:0}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: 0.2,
                  damping: 20,
                }}
        className='w-full md:w-1/2 flex flex-col gap-5 p-5'>
            <h1 className='font-semibold text-lg lg:text-2xl mb-5'>Find Us</h1>
            <div className='flex flex-row p-3 bg-[#F4F5F8]'>
                <img src="/call.png" className='w-12 h-12' alt="call" />
                <span className='flex flex-col'>
                    <p className='text-sm md:text-base font-semibold mt-1'>Call Us</p>
                    <p className='font-normal text-[9px] md:text-sm text-[#666666]'>09163775870 OR 08107601570</p>
                </span>
            </div>
            <div className='flex flex-row p-3 bg-[#F4F5F8]'>
                <img src="/email.png" className='w-12 h-12' alt="email" />
                <span className='flex flex-col'>
                    <p className='text-sm md:text-base font-semibold mt-1'>Email Now</p>
                    <p className='font-normal text-[9px] md:text-sm text-[#666666]'>blinkcleanservice@gmail.com</p>
                </span>
            </div>
            <div className='flex flex-row p-3 bg-[#F4F5F8]'>
                <img src="/address.png" className='w-12 h-12' alt="address" />
                <span className='flex flex-col'>
                    <p className='text-sm md:text-base font-semibold mt-1'>Address</p>
                    <p className='font-normal text-[9px] md:text-sm text-[#666666]'>22 Akilo Street Shomolu, Lagos</p>
                </span>
            </div>
        </motion.div>
        <motion.div 
        initial={{ opacity:0, y:-20 }}
                whileInView={{ opacity:1, y:0}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: 0.4,
                  damping: 20,
                }}
        className='w-full md:w-1/2 flex flex-col gap-5 p-5'>
            <p className='text-sm text-[#111D15]'>Contact Info</p>
            <h1 className='font-semibold text-lg lg:text-2xl text-[#111D15]'>Keep In Touch</h1>
            <p className='text-sm text-[#666666]'>We prioritize responding to your inquiries promptly to ensure you
receive the assistance you need in a timely manner</p>
    <form action="submit" ref={emailform} onSubmit={handleSubmit}>
        <input type="text" placeholder='Full Name'
        value={form.name}
        name='name'
        onChange={handleInputChange}
        required
        className='w-full border border-[#D2DEFF] bg-[#F4F5F8] rounded-md p-2 text-sm mb-3'/>
        <input type="email" placeholder='Email Address'
        name='email'
        value={form.email}
        onChange={handleInputChange}
        required
        className='w-full border border-[#D2DEFF] bg-[#F4F5F8] rounded-md p-2 text-sm mb-3'/>
        <textarea name="message" id="message" cols="30" rows="3" placeholder='Your Message'
        onChange={handleInputChange}
        required
        value={form.message}
        className='w-full border border-[#D2DEFF] bg-[#F4F5F8] rounded-md p-2 text-sm mb-3'></textarea>
        <button type='submit' className='bg-[#006DBE] text-white px-6 md:px-12 py-2 md:py-4 cursor-pointer rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-[#2563EB] transition' disabled={isSending}>{isSending ? "Sending..." : "Send Message"}</button>
    </form>
        </motion.div>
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
    <div className="flex flex-col items-center justify-center bg-white p-3 md:p-6 rounded-lg">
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
    </section>
    </>
  )
}

export default Findus