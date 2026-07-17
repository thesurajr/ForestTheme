import React from 'react'
import Navbar from '../components/Header/Navbar'
import Topbar from '../components/Header/Topbar'
import HeroSection from '../components/HeroSection'
import AboutHome from '../components/About/AboutHome'
import Statistics from '../components/Statistics'
import DonationSection from '../components/DonationSection'
import OfferSection from '../components/OfferSection'
import EventSection from '../components/EventSection'
import TestimonialSection from '../components/TestimonialSection'
import NewsSection from '../components/NewsSection'
import Footer from '../components/Footer/Footer'

function Home() {
  return (
    <>
    <Topbar />
    <Navbar />
    <HeroSection />
    <AboutHome />
    <Statistics />
    <DonationSection />
    <OfferSection />
    <EventSection />
    <TestimonialSection />
    <NewsSection />
    <Footer />
    </>
  )
}

export default Home