import React from 'react'

const Brokerage = () => {
  return (
    <div className='mx-40 border-t-2 py-12  my-10 border-gray-100'>
      <div className='flex justify-center text-blue-600 gap-110 text-xl py-8'>
        <h1>Brokerage calculator</h1>
        <h1>List of charges</h1>
      </div>
      <div>
        <div className='text-sm leading-10 text-[#555] px-12'>
          <li>Call & Trade and RMS auto-squareoff Additional charges of 50+ GST per order.</li>
          <li>Digital contract notes will be sent via e-mail.</li>
          <li>Physical copies of contract notes, if required, shall be charged 20 per contract note. Courier charges apply.</li>
          <li>For NRI account (non-PIS), 0.5% or 100 per executed order for equity (whichever is lower).</li>
          <li>For NRI account (PIS), 0.55% or ₹200 per executest order for equity (whichever is lower).</li>
          <li>If the account is in debit balance, any order placed will be charged 40 per executed order instead of 20 per executed order.</li>
        </div>
      </div>
    </div>
  )
}

export default Brokerage