import React from 'react'

const Team = () => {
  return (
    <div className='my-20 px-20 w-full'>
      <h1 className='text-center font-medium text-2xl text-[#424242] pb-10'> Developer</h1>
      <div className='flex justify-center gap-8 w-full px-20 mx-5 '>
        <div className='w-[30%] flex flex-col justify-center items-center '>
          <img className='w-70 h-70 rounded-full object-cover' src="media/images/madan.jpg" alt="" />
          <h1 className=' text-lg pt-4 text-[#424242]'>Madan Yadav</h1>
          <p className=' text-sm pt-2  text-[#424242]'>React,dev</p>
        </div>
        <div className='w-[45%]  py-5'>
          <p className='pb-5 leading-6.5 text-[#424242]'>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
          <p className='pb-5 leading-6.5 text-[#424242]'>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
          <p className='pb-5 leading-6.5 text-[#424242]'>Playing basketball is his zen.</p >
          <p className='pb-5 leading-6.5 text-[#424242]'> Connect on <a className='text-blue-500' href=" ">Homepage</a> / <a className='text-blue-500' href="">TradingQnA</a> / <a className='text-blue-500' href="">Twitter</a></p >
        </div >
      </div >
    </div >
  )
}

export default Team