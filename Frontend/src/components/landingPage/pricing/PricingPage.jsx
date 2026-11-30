import React from 'react'
import Hero from './Hero'
import Brokerage from './Brokerage'
import Footer from '../Footer'
import OpenAccount from '../OpenAccount'
import AccountOpening from './AccountOpening'

const PricingPage = () => {
  return (
    <div>
      <Hero />
      <AccountOpening />
      <OpenAccount />
      <Brokerage />
    </div>
  )
}

export default PricingPage