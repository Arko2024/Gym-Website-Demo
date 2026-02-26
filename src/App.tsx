import { useState, useCallback } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Facilities } from './components/Facilities'
import { WhyUs } from './components/WhyUs'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'
import { LeadModal } from './components/LeadModal'

function App() {
  const [leadModalOpen, setLeadModalOpen] = useState(false)

  const openLeadModal = useCallback(() => setLeadModalOpen(true), [])
  const closeLeadModal = useCallback(() => setLeadModalOpen(false), [])

  return (
    <div className="bg-background-dark font-display text-slate-100 antialiased overflow-x-hidden min-h-screen flex flex-col">
      <Header onOpenLeadModal={openLeadModal} />
      <main className="flex-grow pt-20">
        <Hero onOpenLeadModal={openLeadModal} />
        <Facilities onOpenLeadModal={openLeadModal} />
        <WhyUs />
        <Testimonials />
        <Pricing onOpenLeadModal={openLeadModal} />
        <CTA onOpenLeadModal={openLeadModal} />
      </main>
      <Footer />
      <LeadModal isOpen={leadModalOpen} onClose={closeLeadModal} />
    </div>
  )
}

export default App
