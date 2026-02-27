import { Link } from "react-router-dom"
import { useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"

const services = [
  {
    title: "Sourcing & Procurement",
    description: "From rare collectibles to everyday luxuries, we source with precision and discretion.",
    href: "/services/sourcing-procurement",
    image: "/luxury-shopping-procurement-exclusive-products-ele.jpg",
  },
  {
    title: "Corporate & Individual Gifting",
    description: "Curating moments that last beyond the ribbon. Thoughtful gifts that speak volumes.",
    href: "/services/gifting",
    image: "/luxury-gift-presentation-elegant-corporate-gifting.jpg",
  },
  {
    title: "Niche Experience Planning",
    description: "Designing memories with precision. Access to the extraordinary.",
    href: "/services/experience-planning",
    image: "/exclusive-event-planning-elegant-celebration-luxur.jpg",
  },
  {
    title: "Travel Arrangements",
    description: "Journeys made seamless. From departure to arrival, every detail considered.",
    href: "/services/travel",
    image: "/private-jet-interior-luxury-travel-experience.jpg",
  },
  {
    title: "Visa Processing",
    description: "Complex made simple, discreetly. Navigate bureaucracy with ease.",
    href: "/services/visa-processing",
    image: "/professional-visa-processing-documentation-service.jpg",
  },
]

export default function ServicesPage() {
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
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-3xl">
            <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6">Our Services</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] mb-8">
              Curated excellence across every touchpoint
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
              From procurement to travel, gifting to experiences — we deliver with precision, discretion, and an unwavering commitment to your expectations.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-[#FDFBF7]">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid gap-px bg-black/5">
            {services.map((service, index) => (
              <Link
                key={service.title}
                to={service.href}
                className={`group grid md:grid-cols-2 bg-[#FDFBF7] hover:bg-white transition-colors duration-500 ${
                  index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div
                  className="aspect-[4/3] md:aspect-auto md:min-h-[400px] bg-cover bg-center"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
                <div className="p-10 lg:p-16 xl:p-20 flex flex-col justify-center">
                  <h2 className="font-serif text-2xl lg:text-3xl xl:text-4xl text-foreground mb-6 group-hover:text-[#C5A25D] transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
                    {service.description}
                  </p>
                  <span className="text-[#C5A25D] text-sm inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                    Explore Service
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 lg:py-24 bg-[#0D0D0D] text-white">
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
            <p className="text-white/30 text-xs">© 2026 SilahSami. All rights reserved.</p>
            <p className="text-white/30 text-xs tracking-wider">Luxury, Perfected.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
