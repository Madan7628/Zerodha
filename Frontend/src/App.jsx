import React from 'react'
import HomePage from './components/landingPage/home/HomePage'
import AboutPage from './components/landingPage/about/AboutPage'
import ProductPage from './components/landingPage/products/ProductPage'
import SignupPage from './components/landingPage/signup/SignupPage'
import SupportPage from './components/landingPage/support/SupportPage'
import PricingPage from './components/landingPage/pricing/PricingPage'
import Navbar from './components/landingPage/Navbar'
import { Routes, Route } from 'react-router-dom'
import Footer from './components/landingPage/Footer'
import NotFound from './components/landingPage/NotFound'
import LoginPage from './components/landingPage/signup/LoginPage'
import Home from "./components/landingPage/signup/Home";


const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/products' element={<ProductPage />} />
        <Route path='/pricing' element={<PricingPage />} />
        <Route path='/signup' element={<SignupPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/home' element={<Home/>} />
        <Route path='/support' element={<SupportPage />} />

        <Route path='*' element={<NotFound />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App