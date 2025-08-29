import About from '@/components/About'
import HeroSection from '@/components/Banner'
import Banner from '@/components/Banner'
import Carousel from '@/components/Carosel'
import Footer from '@/components/Footer'
import HowItWorks from '@/components/HIW'
import LeadForm from '@/components/LeadForm'
import MobileWhyChhooseUs from '@/components/MobileWhyChhooseUs'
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
        {/* <Carousel/> */}
        <HowItWorks/>
        <MobileWhyChhooseUs/>
        <ServiceArea/>
        <LeadForm/>
      
        <Footer/>
   
    </div>
  )
}
