import React from 'react'
import { ChevronDown } from 'lucide-react'

const Option = (props) => {
    return (
        <div className=' w-full flex flex-col'>
            <div className='flex border-2 rounded border-gray-200 my-3 scale-100 hover:scale-102  duration-200  ' >
                <div className='py-5 px-5 text-blue-600  bg-[#f7fbfe]'>
                    <span>{props.icon}</span>
                </div>
                <div className='flex justify-between px-4 w-full items-center'>
                    <h1 className='font-medium text-lg text-[#424242]'>{props.secOption}</h1>
                    <ChevronDown className='text-blue-600' size={20} strokeWidth={2} />
                </div>
            </div>
        </div>


    )
}

export default Option