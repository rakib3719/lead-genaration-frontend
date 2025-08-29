import About from '@/components/About'
import HeroSection from '@/components/Banner'
import Banner from '@/components/Banner'
import Footer from '@/components/Footer'
import HowItWorks from '@/components/HIW'
import LeadForm from '@/components/LeadForm'
import Navbar from '@/components/Navbar'
import ServiceArea from '@/components/ServiceArea'
import Sla from '@/components/Sla'
import WhyChooseUs from '@/components/WhyChooseUs'
import React from 'react'

export default function HomePage() {
  return (
    <div>


        <Navbar/>
        <Banner/>
        <WhyChooseUs/>
        <HowItWorks/>
        <ServiceArea/>
        <LeadForm/>
      
        <Footer/>
   
    </div>
  )
}
