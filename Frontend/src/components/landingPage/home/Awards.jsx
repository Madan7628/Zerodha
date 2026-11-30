import React from 'react'

const Awards = () => {
  return (
    <div className='flex w-full align-middle justify-between px-40 my-20  '>
      <div className='w-[50%] pl-5  '>
        <img src="media/images/largestBroker.svg" alt="" />
      </div>
      <div className='w-[42%] py-4'>
        <h1 className='text-4xl py-4 font-medium'>Largest stock broker in India </h1>
        <p className='text-md'>2+ million Zeradha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
        <div className='py-8 px-4 flex  gap-x-24 '>
          <div>
            <li className='py-2'>Futures and Options</li>
            <li className='py-2'>Stocks & IPOS</li>
            <li className='py-2'>Commodity derivatives</li>
          </div>
          <div>
            <li className='py-2'>Direct mutual funds</li>
            <li className='py-2'>Currency derivatives</li>
            <li className='py-2'>Bonds and Govt. Securities</li>
          </div>
        </div>
        <img className='w-[90%]' src="media/images/pressLogos.png" alt="" />
      </div>
    </div>
  )
}

export default Awards