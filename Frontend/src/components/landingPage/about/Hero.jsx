import React from 'react'

const Hero = () => {
  return (
    <div className='mt-30 w-full'>
      <div className='flex justify-center items-center text-2xl  text-[#424242] border-b-2 border-gray-100 mx-40   font-medium  py-20 '>
        <h1 className='shrink-0 w-150' >We pioneered the discount broking model in India.
          Now, we are breaking ground with our technology.</h1>
      </div>
      <div className='flex w-full  justify-center gap-10 mt-20  px-50'>
        <div className='w-[40%] '>
          <p className='pb-5 leading-7.5 text-[#424242]'>We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.</p>
          <p className='pb-5 leading-7.5 text-[#424242]'>Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>
          <p className='pb-5 leading-7.5 text-[#424242]'>Over 1.8+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.</p>
        </div>
        <div className='w-[40%] '>
          <p className='pb-5 leading-7.5 text-[#424242]'>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.</p>
          <p className='pb-5 leading-7.5 text-[#424242]'><a className='text-blue-500' href=" ">Rainmatter</a>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>
          <p className=' leading-7.5 text-[#424242]'>And yet, we are always up to something new every day. Catch up on the latest updates on our <a className='text-blue-500' href=" ">blog</a> or see what the media is <a className='text-blue-500' href=" ">saying about us</a> or learn more about our business and product <a className='text-blue-500' href=" ">philosophies.</a> </p>
        </div>
      </div>
    </div>
  )
}

export default Hero