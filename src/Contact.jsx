import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/contact/Hero'
import Frequentlyasked from './components/about/Frequentlyasked'
import Footer from './components/Footer'

const Contact = () => {
  return (
    <>
    <section className='bg-[#E0E4F0] overflow-hidden'>
        <Navbar/>
        <Hero/>
        <Frequentlyasked/>
        <Footer/>
    </section>
    </>
  )
}

export default Contact