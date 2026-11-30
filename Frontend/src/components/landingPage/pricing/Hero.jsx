import React from 'react'

const Hero = () => {
  return (
    <div className='mt-35 flex flex-col items-center'>
      <div className='text-center'>
        <h1 className='text-3xl font-medium text-[#424242] py-4'>Charges</h1>
        <p className='text-xl  text-[#9b9b9b] '>List of all charges and taxes</p>
      </div>
      <div className=' w-full flex  justify-center  pt-20  '>
        <div className='w-[25%] px-4 flex flex-col items-center'>
          <img className='w-60 h-60 ' src="media/images/pricingEquity.svg" alt="" />
          <h1 className='text-[28px] font-medium py-2 text-[#424242]'>Free equity delivery</h1>
          <p className='text-center text-[#666] py-2 leading-7'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>
        <div className='w-[25%] px-4 flex flex-col items-center' >
          <img className='w-60 h-60 ' src="media/images/intradayTrades.svg" alt="" />
          <h1 className='text-[28px] font-medium py-2 text-[#424242]'>Intraday and F&O trades</h1>
          <p className='text-center text-[#666] py-2 leading-7'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>
        <div className='w-[25%] px-4 flex flex-col items-center' >
          <img className='w-60 h-60 ' src="media/images/pricingEquity.svg" alt="" />
          <h1 className='text-[28px] font-medium py-2 text-[#424242]'>Free direct MF</h1>
          <p className='text-center text-[#666] py-2 leading-7'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
      <h1 className='text-center text-xl  text-[#424242] py-15'><a className='text-blue-500 ' href="">Calculate your costs upfront</a> using our brokerage calculator</h1>

    </div>
  )
}

export default Hero