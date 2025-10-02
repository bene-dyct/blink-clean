import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/home/Hero'
import Smart from './components/home/Smart'
import Professional  from './components/home/Professional'
import Welcome from './components/home/Welcome'
import Findus from './components/home/Findus'
import Feedback from './components/home/Feedback'
import Footer from './components/Footer'
import Pricing from './components/home/Pricing'

const Home = () => {
  return (
    <>
    <section className='bg-[#E0E4F0] overflow-hidden'>
        <Navbar/>
        <Hero/>
        <Smart/>
        <Professional/>
        <Welcome/>
        <Pricing/>
        <Feedback/>
        <Findus/>
        <Footer/>
    </section>
    </>
  )
}

export default Home