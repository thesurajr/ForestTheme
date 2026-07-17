import React from 'react'
import Topbar from '../components/Header/Topbar'
import Navbar from "../components/Header/Navbar"
import AboutTop from '../components/About/AboutTop'
import AboutStats from '../components/About/AboutStats'
import ExperiancedSection from '../components/About/ExperiancedSection'
import GlobSection from '../components/About/GlobSection'
import TeamSection from "../components/About/TeamSection"
import ClientSection from '../components/About/ClientSection'
import Footer from "../components/Footer/Footer"

function About() {
  return (
    <>
    <Topbar />
    <Navbar />
    <AboutTop />
    <AboutStats />
    <ExperiancedSection />
    <GlobSection />
    <TeamSection />
    <ClientSection />
    <Footer />
    </>
  )
}

export default About