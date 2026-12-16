import React from 'react'

export const metadata = {
    title: 'Car Window Tinting & Protection Services',
    description: 'Explore car window tinting, paint protection film, ceramic coating, detailing and vehicle styling services at Lux Customs in Springvale, Melbourne.',
    alternates: { canonical: '/services' },
}
import Hero from '../components/serviceArea/SeviceHero'
import MarqueeStrip from '../components/utils/MarqueeStrip'
import ServicesSection from '../components/serviceArea/ServicesSection'
import HowItWorks from '../components/serviceArea/HowItWorks'

export default function page() {
    return (
        <>
            <Hero />
            <MarqueeStrip />
            <ServicesSection />
            <HowItWorks />
        </>
    )
}
