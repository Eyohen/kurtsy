import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import SourcingProcurementPage from './pages/SourcingProcurementPage'
import GiftingPage from './pages/GiftingPage'
import TravelPage from './pages/TravelPage'
import ExperiencePlanningPage from './pages/ExperiencePlanningPage'
import VisaProcessingPage from './pages/VisaProcessingPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services/sourcing-procurement" element={<SourcingProcurementPage />} />
        <Route path="/services/gifting" element={<GiftingPage />} />
        <Route path="/services/travel" element={<TravelPage />} />
        <Route path="/services/experience-planning" element={<ExperiencePlanningPage />} />
        <Route path="/services/visa-processing" element={<VisaProcessingPage />} />
      </Routes>
    </>
  )
}
