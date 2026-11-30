import React from 'react'
import { MoveRight } from 'lucide-react';

const Pricing = () => {
  return (
    <div className='w-full  h-50 flex align-middle justify-between px-28 my-30' >
      <div className='w-[35%]'>
        <h1 className='font-medium text-[#222222] text-3xl py-10'>Unbeatable pricing</h1>
        <p className='text-[#444]'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
        <a className='text-blue-600 text-md pt-4 flex gap-1' href="">See pricing <MoveRight className='pt-1' size={"23PX"} /></a>

      </div>
      <div className='w-[50%] flex align-middle'>
        <div className='w-[50%]  border-2 border-r-0 border-gray-300'>
          <h1 className='text-center text-4xl py-8  font-medium'>₹0</h1>
          <p className='w-full px-14 text-sm text-[#333]  text-center'>Free equity delivery and direct mutual funds</p>
        </div>
        <div className='w-[50%]   border-2 border-gray-300'>
          <h1 className='text-center text-4xl py-8 font-medium'>₹20</h1>
          <p className='w-full text-sm text-[#333] text-center'>Intraday and F&O</p>
        </div>
      </div>
    </div>
  )
}

export default Pricing