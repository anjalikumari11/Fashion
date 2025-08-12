import React from 'react'
import Layout from '../../Layout/Layout'
import Banner from '../../component/Banner/Banner'
import Category from '../../component/category/Category'
import Ads from '../../component/ads/Ads'
import TrendingTshirt from '../../component/trendingTshirt/TrendingTshirt'
import Banner2 from '../../component/Banner/Banner2'
import Ads2 from '../../component/ads/Ads2'
import Banner3 from '../../component/Banner/Banner3'
import Discount from '../../component/discount/Discount'
import Banner4 from '../../component/Banner/Banner4'
import Contact from '../../component/contact/Contact'
function Home() {
  return (
    
    <Layout>
      <Banner />
      <Category />
      <Ads />
      <TrendingTshirt name={"Trending T-Shirt's"} motion={"zoom-in-up"} />
      <TrendingTshirt name={"Featured Product's"} motion={"zoom-out-up"} />
      <Banner2 />
      <Ads2 />
      <Banner3 />
      <Discount />
      <Banner4 />
      <Contact />
    </Layout>

  )
}

export default Home
