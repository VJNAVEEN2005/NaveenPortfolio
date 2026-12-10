import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Page_Not_Found from './pages/Page_Not_Found'
import About from './pages/About'
import Skills from './pages/Skills'
import Works from './pages/Works'
import Contact from './pages/Contact'
import Resume from './pages/Resume'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/skills' element={<Skills/>} />
        <Route path='/works' element={<Works/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/resume' element={<Resume/>} />
        <Route path='*' element={<Page_Not_Found/>} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
