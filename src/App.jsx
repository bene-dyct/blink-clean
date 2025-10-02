
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import './index.css'
import Home from './Home'
import ScrollToTop from './ScrollToTop'
import About from './About'
import Services from './Services'
import Contact from './Contact'
import Pricing from './Pricing'

function App() {

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/services' element={<Services/>}></Route>
      <Route path='/pricing' element={<Pricing/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='/pricing' element={<Pricing/>}></Route>
     </Routes>
     <ScrollToTop/>
     </BrowserRouter>
    </>
  )
}

export default App
