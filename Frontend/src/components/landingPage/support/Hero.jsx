import React from 'react'
import {Search} from 'lucide-react'

const Hero = () => {
  return (
    <div className='w-full bg-[#f6f6f6] pt-18  pb-10'>
      <div className=' px-35'>
        <div className='flex justify-between items-center py-8'>
          <h1 className='text-4xl font-semibold text-[#424242]'>Support Portal</h1>
          <button className='px-6 py-2 text-md text-white  bg-[#387ED1] rounded'>My tickets</button>
        </div>
        <div className=' bg-white border-2 rounded-md  border-gray-200 gap-3  flex  items-center justify-baseline'>
          <Search className='pl-5 text-[#666]' size={40} strokeWidth={2} />
        <input className='w-full py-4 ' type="text" placeholder=' Eg: How do I open my account, How do i activate F&O... ' />
        </div>
      </div>
    </div>
  )
}

export default Hero