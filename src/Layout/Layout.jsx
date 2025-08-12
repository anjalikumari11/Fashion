import React from 'react'
import Navbar from '../component/navbar/Navbar'
import Header from '../component/header/Header'
import Footer from '../component/footer/Footer'

function Layout({children}) {
  return (
    <div>
    <Header/>
      <Navbar/>
      {children}
      <Footer/>
    </div>
  )
}

export default Layout
