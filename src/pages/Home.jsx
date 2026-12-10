import React from 'react'
import Hero from '../components/Hero'
import About from './About'
import Skills from './Skills'
import Works from './Works'
import Contact from './Contact'
import Thread from '../components/ui/Thread'

function Home() {
  return (
    <div className='relative'>
        <Thread/>
        <Hero/>
        <About/>
        <Skills/>
        <Works/>
        <Contact/>
      
    </div>
  )
}

export default Home