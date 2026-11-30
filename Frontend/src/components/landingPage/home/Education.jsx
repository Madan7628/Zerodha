import React from 'react'
import { MoveRight } from 'lucide-react'

const Education = () => {
  return (
    <div className='w-full flex justify-between px-40 my-35 '>
      <div className='w-[35%]'>
        <img src="media/images/education.svg" alt="" />
      </div>
      <div className='w-[50%] pr-30'>
        <h1 className='text-2xl text-[#222222] mb-10 font-medium'>Free and open market education</h1>
        <div className='pb-12'>
          <p className='text-[#757575] pb-4'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
          <a className='text-blue-600 text-md flex gap-1' href="">Versity<MoveRight className='pt-1' size={"23PX"} /></a>
        </div>
        <div className='pb-6'>
          <p className='text-[#757575] pb-4'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
          <a className='text-blue-600 text-md flex gap-1' href="">TradingQ&A<MoveRight className='pt-1' size={"23PX"} /></a>
        </div>
      </div>

    </div>
  )
}

export default Education