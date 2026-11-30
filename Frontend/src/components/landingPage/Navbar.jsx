import React from 'react'
import {Menu} from 'lucide-react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex w-full h-17 fixed top-0 left-0 z-50 bg-white shadow-xs  shadow-gray-200 items-center justify-between px-35 '>
      <div className='w-35'>
        <Link to="/"><img src="media/images/logo.svg" alt="logo" /></Link>
      </div>
      <div className='flex gap-11  '>
        <Link className='text-[#555] text-[14px]' to="/signup">Signup</Link>
        <Link className='text-[#555] text-[14px]' to="/about">About</Link>
        <Link className='text-[#555] text-[14px]' to="/products">Products</Link>
        <Link className='text-[#555] text-[14px]' to="/pricing">Pricing</Link>
        <Link className='text-[#555] text-[14px]' to="/support">Support</Link>
        <Menu className='pt-1 font-bold'  size={"25px"}/>
      </div>
    </div>
  )
}

export default Navbar