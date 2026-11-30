import React from 'react'
import SupportOption from './SupportOption'
import SupportLinks from './SupportLinks'

const SupportSection = () => {
  return (
    <div className=' full flex pt-10 gap-10 px-35'>
      <SupportOption/>
      <SupportLinks/>
    </div>
  )
}

export default SupportSection