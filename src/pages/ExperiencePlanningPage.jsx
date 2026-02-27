import { Link } from "react-router-dom"
import { useState } from "react"
import { ArrowRight, Menu, X, UtensilsCrossed, Ticket, PartyPopper, Heart, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const subServices = [
  {
    icon: UtensilsCrossed,
    title: "Private Dining & Chef-Led Experiences",
    description: "Exclusive culinary journeys with world-renowned chefs in intimate settings.",
  },
  {
    icon: Ticket,
    title: "Invitation-Only Events & Cultural Access",
    description: "Entry to the world's most exclusive gatherings, premieres, and cultural moments.",
  },
  {
    icon: PartyPopper,
    title: "Celebrations & Private Milestones",
    description: "Flawlessly orchestrated occasions for life's most significant moments.",
  },
  {
    icon: Heart,
    title: "Lifestyle & Wellness Experiences",
    description: "Curated wellness retreats, spa experiences, and personal enrichment programs.",
  },
  {
    icon: Sparkles,
    title: "Fully Bespoke Experiences",
    description: "When imagination is the only limit, we bring the extraordinary to life.",
  },
]

export default function ExperiencePlanningPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-sm border-b border-black/5">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <Link to="/" className="flex items-center">
              <span className="font-serif text-2xl lg:text-3xl tracking-tight">
                <span className="text-foreground">SilahSami</span>
                {/* <span className="text-[#C5A25D]"> Lolia</span> */}
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-12">
              <Link to="/" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">Home</Link>
              <Link to="/about" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">About</Link>
              <Link to="/services" className="text-sm tracking-wide text-[#C5A25D]">Services</Link>
              <Link to="/gallery" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">Gallery</Link>
            </div>

            <button type="button" className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden py-8 border-t border-black/5">
              <div className="flex flex-col gap-6">
                <Link to="/" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                <Link to="/about" className="text-lg" onClick={() => setMobileMenuOpen(false)}>About</Link>
                <Link to="/services" className="text-lg text-[#C5A25D]" onClick={() => setMobileMenuOpen(false)}>Services</Link>
                <Link to="/gallery" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
                <Link to="/contact" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section
        className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 bg-cover bg-center"
        style={{ backgroundImage: "url('/exclusive-event-planning-elegant-celebration-luxur.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-3xl text-white">
            <Link to="/services" className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6 inline-flex items-center gap-2 hover:gap-4 transition-all">
              <ArrowRight size={12} className="rotate-180" />
              Back to Services
            </Link>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] mt-6 mb-6">
              Niche Experience Planning
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-xl">
              Designing memories with precision. Access to the extraordinary, orchestrated with impeccable attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-3xl">
            <p className="text-muted-foreground text-lg leading-relaxed">
              The most precious moments are never left to chance. From intimate gatherings to milestone celebrations, we orchestrate experiences that transcend the ordinary — creating memories that linger long after the moment has passed.
            </p>
          </div>
        </div>
      </section>

      {/* Sub-services Grid */}
      <section className="py-20 lg:py-28 bg-[#FDFBF7]">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/5">
            {subServices.map((service) => {
              const Icon = service.icon
              return (
                <div key={service.title} className="group bg-[#FDFBF7] p-10 lg:p-12 hover:bg-white transition-colors duration-500">
                  <div className="w-12 h-12 border border-[#C5A25D]/30 flex items-center justify-center mb-8 group-hover:border-[#C5A25D] transition-colors">
                    <Icon size={20} className="text-[#C5A25D]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-[#0D0D0D] text-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl lg:text-4xl mb-6">
              Envision something extraordinary?
            </h2>
            <p className="text-white/60 mb-10 leading-relaxed">
              Let us bring your vision to life with precision and creativity.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-[#C5A25D] hover:bg-[#C5A25D]/90 text-white px-10 py-6"
            >
              <Link to="/contact">Design a Custom Experience</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 lg:py-24 bg-[#0D0D0D] text-white border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid md:grid-cols-3 gap-16 lg:gap-24 mb-16">
            <div>
              <span className="font-serif text-2xl lg:text-3xl block mb-6">
                <span className="text-white">SilahSami</span>
                {/* <span className="text-[#C5A25D]"> Lolia</span> */}
              </span>
              <p className="text-white/50 text-sm leading-relaxed">
                Premium full-service concierge for corporate and high-net-worth clients.
              </p>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-white/30 mb-6">Navigation</p>
              <div className="flex flex-col gap-4">
                <Link to="/about" className="text-white/60 hover:text-[#C5A25D] transition-colors text-sm">About</Link>
                <Link to="/services" className="text-white/60 hover:text-[#C5A25D] transition-colors text-sm">Services</Link>
                <Link to="/gallery" className="text-white/60 hover:text-[#C5A25D] transition-colors text-sm">Gallery</Link>
                <Link to="/contact" className="text-white/60 hover:text-[#C5A25D] transition-colors text-sm">Contact</Link>
              </div>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-white/30 mb-6">Connect</p>
              <p className="text-white/60 text-sm mb-4">For inquiries and consultations</p>
              <Link to="/contact" className="text-[#C5A25D] text-sm hover:text-[#C5A25D]/80 transition-colors inline-flex items-center gap-2">
                Get in Touch
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/30 text-xs">© 2026 SilahSami . All rights reserved.</p>
            <p className="text-white/30 text-xs tracking-wider">Luxury, Perfected.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
