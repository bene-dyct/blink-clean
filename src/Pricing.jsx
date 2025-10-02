import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/pricing/Hero'
import Frequentlyasked from './components/about/Frequentlyasked'
import Footer from './components/Footer'

const Pricing = () => {
  return (
    <>
    <section className='bg-[#E0E4F0] overflow-hidden'>
      <div>
        <Navbar/>
        <Hero/>
        <Frequentlyasked/>
        <Footer/>
      </div>
    </section>
    </>
  )
}

export default Pricing