import React from 'react'
import Card from '../../components/card/Card'
import Footer from '../../components/footer/Footer'
import Marquee from '../../components/marquee/Marquee'
import Navbar from '../../components/navbar/Navbar'
import Services from '../../components/services/Services'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Card/>
      <Marquee/>
      <Services/>
      <Footer/>
    </div>
  )
}

export default Home
