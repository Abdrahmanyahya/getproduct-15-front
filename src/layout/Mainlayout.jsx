import React from 'react'
import Navbar from '../component/navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../component/footer/Footer'

function Mainlayout() {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    
    </div>
  )
}

export default Mainlayout
