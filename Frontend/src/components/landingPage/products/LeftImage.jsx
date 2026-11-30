import React from 'react'

const LeftImage = (props) => {
  
  return (
    <div className='flex w-full justify-center items-center  gap-30 my-15'>
      <div className='w-[40%]'>
        <img className='' src={props.productImg} alt="" />
      </div>
      <div className='w-[22%]  '>
        <h1 className='text-2xl font-medium text-[#424242] py-5'>{props.productName}</h1>
        <p className='text-[#424242] tracking-normal leading-7'>{props.productDetails}</p>
        <div className='flex w-full  gap-20 py-3'>
          <a className='text-blue-600 text-md font-medium gap-1 flex justify-center ' href="">{props.tag1} {props.icon}</a> 
          <a className='text-blue-600 text-md font-medium gap-1  flex justify-center ' href="">{props.tag2} {props.icon1} </a>
        </div>
        <div className='flex gap-10 py-2'>
          <img src="media/images/appstoreBadge.svg" alt="" />
          <img src="media/images/googlePlayBadge.svg" alt="" />
        </div>

      </div>
    </div>
  )
}

export default LeftImage