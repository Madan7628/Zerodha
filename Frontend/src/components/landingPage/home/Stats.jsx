import React from 'react'
import { MoveRight } from 'lucide-react';

const Stats = () => {
  return (
    <div className='w-full flex justify-between px-40 '>
      <div className='w-[35%]'>
        <h1 className='text-3xl text-[#222222] mb-10 font-medium'>Trust with confidence</h1>
        <div className='pb-6'>
          <h2 className='text-xl text-[#222222] pb-2 font-semibold '>Customer-first always</h2>
          <p className='text-[#757575]'>That's why 1.3+ crore customers trust Zerodha with 3.5+ lakh crores worth of equity investments.</p>
        </div>
        <div className='pb-6'>
          <h2 className='text-xl text-[#222222] pb-2 font-semibold'>No spam or gimmicks</h2>
          <p className='text-[#757575]'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
        </div>
        <div className='pb-6'>
          <h2 className='text-xl text-[#222222] pb-2  font-semibold'>The Zerodha universe</h2>
          <p className='text-[#757575]'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
        </div>
        <div className='pb-6'>
          <h2 className='text-xl text-[#222222] pb-2 font-semibold'>Do better with money</h2>
          <p className='text-[#757575]'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
        </div>
      </div>
      <div className='w-[45%]'>
        <img src="media/images/ecosystem.png" alt="" />
        <div className='flex w-full justify-center gap-10'>
          <a className='text-blue-600 text-md flex gap-1' href="">Explore our products  <MoveRight className='pt-1' size={"23PX"}/></a>
          <a className='text-blue-600 text-md flex gap-1' href="">Try Kite demo <MoveRight className='pt-1' size={"23PX"}/></a>
        </div>

      </div>
    </div>
  )
}

export default Stats