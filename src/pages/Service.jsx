import React from 'react'
import Topbar from "../components/Header/Topbar"
import Navbar from "../components/Header/Navbar"
import ServiceTop from '../components/Service/ServiceTop'
import ServiceCard from '../components/Service/ServiceCard'
import Footer from "../components/Footer/Footer"

function Service() {
  return (
    <>
    <Topbar />
    <Navbar />
    <ServiceTop />
    <ServiceCard />
    <Footer />
    </>
  )
}

export default Service