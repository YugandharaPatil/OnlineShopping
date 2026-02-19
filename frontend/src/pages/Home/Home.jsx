import React from 'react'
import Banner from './Banner'
import Categories from './categories'
import Herosecton from './Herosecton'
import TrendingProducts from '../Shops/TrendingProducts'
import DealsSection from './DealsSection'
import Footer from '../../components/Footer'
import PromoBanner from './PromoBanner'
import Blogs from '../Blogs/Blogs'
const Home = () => {
  return (
    <>
    <Banner />
    <Categories />
    <Herosecton />
    <TrendingProducts />
    <DealsSection />
    <PromoBanner />
    <Blogs />
    <Footer />
    </>
  )
}

export default Home
