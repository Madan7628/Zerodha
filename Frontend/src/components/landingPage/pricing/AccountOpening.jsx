import React from 'react'

const AccountOpening = () => {
    return (
        <div className='px-50 pt-10 pb-8'>
            <h1 className='text-2xl py-5 text-[#424242] font-medium '>Charges for account opening</h1>
            <div className='border-2 border-gray-100 w-full flex flex-col iteams-center shrink-0'>
                <div className='flex justify-baseline  gap-140 border-b-2  border-gray-100  '>
                    <h1 className='px-3 shrink-0 py-4 text-[#424242] text-sm font-medium'>Type of account</h1>
                    <h1 className='px-3 shrink-0 py-4 text-[#424242] text-sm font-medium'>Charges</h1>
                </div>
                <div className='flex justify-baseline  gap-137.5'>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'>Individual account</p>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'><span className='bg-[#4caf50] text-white text-xs  px-2 py-0.5 '>FREE</span></p>
                </div>
                <div className='flex justify-baseline  gap-144 bg-[#fbfbfb]'>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'> Minor account	</p>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'><span className='bg-[#4caf50] text-white text-xs  px-2 py-0.5'>FREE</span></p>
                </div>
                <div className='flex justify-baseline  gap-147'>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'>NRI account	</p>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'>₹ 500</p>
                </div>
                <div className='flex justify-baseline  gap-146 bg-[#fbfbfb]'>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'>HUF account</p>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'><span className='bg-[#4caf50] text-white text-xs  px-2 py-0.5'>FREE</span> (online) / ₹ 500 (offline)</p>
                </div>
                <div className='flex justify-baseline  gap-77'>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'>Partnership, LLP, and Corporate accounts (offline only)</p>
                    <p className='px-3 shrink-0 text-[#424242] py-4 text-sm'>₹ 500</p>
                </div>
            </div>
        </div>

    )
}

export default AccountOpening