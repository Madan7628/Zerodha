import React from 'react'

const Hero = () => {
  return (
    <div className='mt-30'>
      <div className=' text-center'>
        <div className='flex  justify-center'>
          <img className='w-[55%]  ' src="media/images/homeHero.png" alt="hero image"  />
        </div>
        <h1 className='text-3xl mt-14 mb-4 font-medium text-gray-600'>Invest in everything</h1>
        <p className='w-full text-lg text-[#444]'>Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
        <button className='px-8 py-2 text-xl font-medium text-white  bg-[#387ED1] my-10 rounded'>Sign up for free</button>
      </div>
    </div>
  )
}

export default Hero 