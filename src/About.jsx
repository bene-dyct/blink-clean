import React from 'react'
import Hero from './components/about/Hero'
import Navbar from './components/Navbar'
import Getoknow from './components/about/Getoknow'
import Frequentlyasked from './components/about/Frequentlyasked'
import Footer from './components/Footer'
import Whychoose from './components/about/Whychoose'

const About = () => {
  return (
    <>
    <section className='bg-[#E0E4F0] '>
        <div>
            <Navbar/>
            <Hero/>
            <Whychoose/>
            <Getoknow/>
            <Frequentlyasked/>
            <Footer/>
        </div>
    </section>
    </>
  )
}

export default About