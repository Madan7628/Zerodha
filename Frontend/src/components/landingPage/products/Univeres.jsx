import React from 'react'

const Univeres = () => {
  return (
    <div className='w-full '>
      <h1 className='text-center text-xl  text-[#424242] py-10'>Want to know more about our technology stack? Check out the <a className='text-blue-500 font-medium' href="">Zerodha.tech </a> blog.</h1>
      <div >
        <h1 className='text-center text-2xl font-medium text-[rgb(66,66,66)] pt-20 pb-5'>The Zerodha Universe</h1>
        <p className='text-center text-md text-[#424242]'>Extend your trading and investment experience even further with our partner platforms</p>
        <div className='w-full flex-wrap flex justify-between  gap-10 px-75 pt-15 '>
          <div className='w-[28%] flex flex-col   justify-between '>
            <div className='flex flex-col items-center justify-baseline'>
              <img className='w-50' src="media/images/zerodhaFundhouse.png" alt="" />
              <p className='text-xs text-[#9b9b9b] font-medium text-center py-5   '>Our asset management venture
                that is creating simple and transparent index
                funds to help you save for your goals.</p>
            </div>
            <div className='flex flex-col items-center justify-baseline'>
              <img className='w-40' src="media/images/streakLogo.png" alt="" />
              <p className='text-xs text-[#9b9b9b] font-medium text-center py-5 w-49  '>Systematic trading platform
                that allows you to create and backtest
                strategies without coding.</p>
            </div>
          </div>
          <div className='w-[30%]  flex flex-col gap-10 justify-between '>
            <div className='flex flex-col items-center justify-baseline'>
              <img className='w-60' src="media/images/sensibullLogo.svg " alt="" />
              <p className='text-xs text-[#9b9b9b] font-medium text-center py-8 '>Options trading platform that lets you
                create strategies, analyze positions, and examine
                data points like open interest, FII/DII, and more.</p>
            </div>
            <div className='flex flex-col items-center justify-baseline'>
              <img className='w-50' src="media/images/smallcaseLogo.png" alt="" />
              <p className='text-xs text-[#9b9b9b] font-medium text-center py-5 w-60 '>Thematic investing platform
                that helps you invest in diversified
                baskets of stocks on ETFs.
              </p>
            </div>
          </div>
          <div className='w-[26%]  flex flex-col gap-10 justify-between '>
            <div className='flex flex-col items-center justify-baseline'>
              <img className='w-40' src="media/images/tijoriLogo.svg  " alt="" />
              <p className='text-xs text-[#9b9b9b] font-medium text-center py-5 w-64 '>Investment research platform
                that offers detailed insights on stocks,
                sectors, supply chains, and more.
              </p>
            </div>
            <div className='flex flex-col items-center justify-baseline'>
              <img className='w-28' src="media/images/dittoLogo.png  " alt="" />
              <p className='text-xs text-[#9b9b9b] font-medium text-center py-5 w-49 '>Personalized advice on life
                and health insurance. No spam
                and no mis-selling.</p>
            </div>
          </div>
          <div className='flex justify-center w-full'>
            <button className='px-8 py-2 text-xl font-medium text-white text-center bg-[#387ED1] my-6 rounded'>Sign up for free</button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Univeres