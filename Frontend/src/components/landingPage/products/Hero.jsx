import React from 'react'
import {MoveRight} from 'lucide-react'

const Hero = () => {
  return (
    <div className='px-40 w-full  text-center '>
      <div className=' border-b-2 py-25 border-gray-100  '>
        <h1 className='text-3xl mt-14 mb-4 font-medium text-[#424242]'>Zerodha Products</h1>
        <p className='w-full text-xl text-[#424242]'>Sleek, modern, and intuitive trading platforms</p>
        <p className='flex justify-center gap-1 py-4 text-[#424242]'>Check out our<a className='text-blue-600 text-md flex justify-center  gap-1 font-medium' href=""> investment offerings  <MoveRight className='pt-1' size={"23PX"} /></a></p>
      </div>
    </div>
  )
}

export default Hero