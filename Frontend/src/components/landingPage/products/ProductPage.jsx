import React from 'react'
import Hero from './Hero'
import LeftImage from './LeftImage'
import RightImage from './RightImage'
import Univeres from './Univeres'
import { MoveRight } from 'lucide-react'


const ProductPage = () => {
  return (
    <div>
      <Hero />
      <LeftImage
        productImg="media/images/kite.png"
        productName="Kite"
        productDetails="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tag1="Try demo"
        tag2="Learn more"
        icon={<MoveRight className='pt-1' size={"23PX"} />}
        icon1={<MoveRight className='pt-1' size={"23PX"} />}
      />
      <RightImage
        productImg="media/images/console.png"
        productName="Console"
        productDetails="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        tag1="Learn more"
        icon={<MoveRight className='pt-1' size={"23PX"} />}
      />

      <LeftImage
        productImg="media/images/coin.png"
        productName="Coin"
        productDetails="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices. "
        tag1="Coin"
        icon={<MoveRight className='pt-1' size={"23PX"} />}
      />
      <RightImage
        productImg="media/images/kiteconnect.svg"
        productName="Kite Connect API"
        productDetails="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        tag1="Kite Connect"
        icon={<MoveRight className='pt-1' size={"23PX"} />}
      />
      <LeftImage
        productImg="media/images/varsity.png"
        productName="Varsity mobile"
        productDetails="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
      />
      <Univeres />
    </div>
  )
}

export default ProductPage