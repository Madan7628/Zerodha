import React from 'react'
import Option from './Option'
import {CirclePlus,CircleUser,CircleChevronLeft,CircleDollarSign,CircleGauge, CircleLetterC} from 'lucide-react'

const SupportOption = () => {
  return (
    <div className=' w-full'>         
        <Option secOption='Account Opening' icon={ <CirclePlus size={20} strokeWidth={2}  /> } />
        <Option secOption='Your Zerodha Account' icon={ <CircleUser size={20} strokeWidth={2} /> } />
        <Option secOption='Kite' icon={ <CircleChevronLeft size={20} strokeWidth={2} /> } />
        <Option secOption='Funds' icon={ <CircleDollarSign size={20} strokeWidth={2} />} />
        <Option secOption='Console' icon={ <CircleGauge size={20} strokeWidth={2} /> } />
        <Option secOption='Coin' icon={ <CircleLetterC size={20} strokeWidth={2} /> } />

    </div>
  )
}

export default SupportOption