import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/services/Hero'
import Ourservices from './components/services/Ourservices'
import Frequentlyasked from './components/about/Frequentlyasked'
import Footer from './components/Footer'

const Services = () => {
  return (
    <>
    <section className='bg-[#E0E4F0] '>
        <div>
            <Navbar/>
            <Hero/>
            <Ourservices/>
            <Frequentlyasked/>
            <Footer/>
        </div>
    </section>
    </>
  )
}

export default Services