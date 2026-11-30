import React from 'react'

const Footer = () => {
  return (
    <div className='w-full bg-[#F9F9FB] mt-10 pt-15 border-t-2 border-gray-200  shadow-gray-200 px-32'>
      <div className='flex gap-30'>
        <div className='w-[20%] '>
          <img className='w-[60%] pt-2' src="media/images/logo.svg" alt="logo" />
          <p className='mb-5 mt-3 text-sm font-medium  text-[#444]'>©2010-2024, Not Zerodha Broking Ltd. All rights reserved.</p>
          <i className=" text-[#777] pr-3 text-md fa-brands fa-twitter"></i>
          <i className=" text-[#777] pr-3 text-md fa-brands fa-square-facebook"></i>
          <i className=" text-[#777] pr-3 text-md fa-brands fa-square-instagram"></i>
          <i className=" text-[#777] pr-3 text-md fa-brands fa-linkedin"></i>
          <i className=" text-[#777] pr-3 text-md fa-brands fa-telegram"></i>
        </div>
        <div className='w-[60%] flex gap-20'>
          <div className='w-1/3'>
            <h1 className='mb-2 text-lg font-medium text-[#424242]'>Company</h1>
            <div className='flex flex-col gap-3 '>
              <a className='text-sm  text-[#666]' href="">About</a>
              <a className='text-sm  text-[#666]' href="">Products</a>
              <a className='text-sm  text-[#666]' href="">Pricing</a>
              <a className='text-sm  text-[#666]' href="">Referral programme</a>
              <a className='text-sm  text-[#666]' href="">Careers</a>
              <a className='text-sm  text-[#666]' href="">Zerodha.tech</a>
              <a className='text-sm  text-[#666]' href="">Press & media</a>
              <a className='text-sm  text-[#666]' href="">Zerodha cares (CSR)</a>
            </div>
          </div>
          <div className='w-1/3'>
            <h1 className='mb-2 text-lg font-medium text-[#424242]'>Support</h1>
            <div className='flex flex-col gap-3 '>
              <a className='text-sm  text-[#666]' href="">Contact</a>
              <a className='text-sm  text-[#666]' href="">Support portal</a>
              <a className='text-sm  text-[#666]' href="">Z-Connect blog</a>
              <a className='text-sm  text-[#666]' href="">List of charges</a>
              <a className='text-sm  text-[#666]' href="">Downloads & resources</a>
            </div>
          </div>
          <div className='w-1/3'>
            <h1 className='mb-2 text-lg font-medium text-[#424242]'>Account</h1>
            <div className='flex flex-col gap-3 '>
              <a className='text-sm  text-[#666]' href="">Open an account</a>
              <a className='text-sm  text-[#666]' href="">Fund transfer</a>
              <a className='text-sm  text-[#666]' href="">80 day challenge</a>
            </div>
          </div>
        </div>
      </div>
      <div className='pt-10 '>
        <p className='text-xs text-[#666] py-3'>Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>
        <p className='text-xs text-[#666] py-3'>Procedure to file a complaint on SEBI SCORES/xs font-mediumARTODR: Register on SCORES portal & xs font-mediumARTODR. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of grievances</p>
        <p className='text-xs text-[#666] py-3'>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>
        <p className='text-xs text-[#666] py-3'>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>
      </div>
      <div className='flex gap-8 w-full justify-center py-5'>
        <a className='text-xs font-medium text-[#666]' href="">NSE</a>
        <a className='text-xs font-medium text-[#666]' href="">BSE</a>
        <a className='text-xs font-medium text-[#666]' href="">MCX</a>
        <a className='text-xs font-medium text-[#666]' href="">MSEI</a>
        <a className='text-xs font-medium text-[#666]' href="">Terms & conditions</a>
        <a className='text-xs font-medium text-[#666]' href="">Policies & procedures</a>
        <a className='text-xs font-medium text-[#666]' href="">Privacy policy</a>
        <a className='text-xs font-medium text-[#666]' href="">Disclosure</a>
        <a className='text-xs font-medium text-[#666]' href="">For investor's attention</a>
        <a className='text-xs font-medium text-[#666]' href="">Investor charter</a>
        <a className='text-xs font-medium text-[#666]' href="">Sitemap</a>
      </div>
    </div>
  )
}

export default Footer