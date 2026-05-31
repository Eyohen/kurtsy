import { Link } from "react-router-dom"
import { useState, useRef } from "react"
import { ArrowRight, ChevronLeft, ChevronRight, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import logo from '/logo.jpeg'

const services = [
  {
    title: "Sourcing & Procurement",
    description: "From request to reality — effortlessly.",
    href: "/services/sourcing-procurement",
  },
  {
    title: "Corporate & Individual Gifting",
    description: "Curating moments that last beyond the ribbon.",
    href: "/services/gifting",
  },
  {
    title: "Niche Experience Planning",
    description: "Designing memories with precision.",
    href: "/services/experience-planning",
  },
  {
    title: "Travel Arrangements",
    description: "Journeys made seamless.",
    href: "/services/travel",
  },
  {
    title: "Visa Processing",
    description: "Complex made simple, discreetly.",
    href: "/services/visa-processing",
  },
]

const featuredCurations = [
  {
    id: 1,
    category: "Gifting",
    title: "Bespoke Executive Gift Collections",
    image: "/luxury-gift-presentation-elegant-corporate-gifting.jpg",
    href: "/services/gifting",
  },
  {
    id: 2,
    category: "Procurement",
    title: "Rare Vintage Wine Sourcing",
    image: "/rare-luxury-product-exclusive-procurement.jpg",
    href: "/services/sourcing-procurement",
  },
  {
    id: 3,
    category: "Travel",
    title: "Private Jet Charter Services",
    image: "/private-jet-interior-luxury-travel-experience.jpg",
    href: "/services/travel",
  },
  {
    id: 4,
    category: "Experience",
    title: "Invitation-Only Cultural Events",
    image: "/exclusive-event-planning-elegant-celebration-luxur.jpg",
    href: "/services/experience-planning",
  },
]

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const sliderRef = useRef(null)

  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 400
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-sm border-b border-black/5">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <Link to="/" className="flex items-center">
                 <img src={logo}  className='w-12 object-cover' alt="kurtsylolia logo"/>
              <span className="font-serif text-2xl lg:text-3xl tracking-tight">
           
                <span className="text-foreground">Kurtsy</span>
                <span className="text-[#C5A25D]"> Lolia</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-12">
              <Link to="/" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">
                About
              </Link>
              <Link to="/services" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">
                Services
              </Link>
              <Link to="/gallery" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">
                Gallery
              </Link>
            </div>

            <button
              type="button"
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-8 border-t border-black/5">
              <div className="flex flex-col gap-6">
                <Link to="/" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                <Link to="/about" className="text-lg" onClick={() => setMobileMenuOpen(false)}>About</Link>
                <Link to="/services" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Services</Link>
                <Link to="/gallery" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
                <Link to="/contact" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Full Screen Cinematic */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/luxury-concierge-professional-serving-elite-client.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60" />

        <div className="relative z-10 container mx-auto px-6 lg:px-16 xl:px-24 text-center text-white">
          <p className="text-[#C5A25D] text-xs md:text-sm tracking-[0.4em] uppercase mb-8 font-light">
            Premium Concierge Services
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl xl:text-8xl mb-8 leading-[1.1] text-balance">
            Luxury, Perfected
            <br />
            <span className="text-white/90">Through Service</span>
          </h1>
          <p className="text-base md:text-lg text-white/70 mb-12 max-w-xl mx-auto font-light leading-relaxed">
            Seamless experiences for the discerning few
          </p>
          <Button
            asChild
            size="lg"
            className="bg-transparent border border-white/30 hover:bg-white hover:text-black text-white px-10 py-6 text-sm tracking-wider transition-all duration-300"
          >
            <Link to="/services" className="flex items-center gap-3">
              Explore Services
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="w-px h-16 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* Brand Pillars - More Editorial */}
      <section className="py-32 lg:py-40 bg-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid md:grid-cols-3 gap-16 lg:gap-24">
            {[
              { title: "Precision", description: "Every detail meticulously crafted to exceed expectations" },
              { title: "Discretion", description: "Your privacy is the foundation of our service" },
              { title: "Excellence", description: "Uncompromising standards in every interaction" },
            ].map((pillar) => (
              <div key={pillar.title} className="text-center group">
                <div className="w-12 h-px bg-[#C5A25D] mx-auto mb-8 group-hover:w-20 transition-all duration-500" />
                <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-4">{pillar.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview - Refined */}
      <section className="py-32 lg:py-40 bg-[#FDFBF7]">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-2xl mb-20">
            <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6">Our Services</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
              Curated services for those who expect the exceptional
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/5">
            {services.map((service) => (
              <Link
                key={service.title}
                to={service.href}
                className="group bg-[#FDFBF7] p-10 lg:p-12 hover:bg-white transition-colors duration-500"
              >
                <div className="flex flex-col h-full">
                  <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-4 group-hover:text-[#C5A25D] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <div className="mt-auto flex items-center gap-2 text-[#C5A25D] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Learn more</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Curations Slider */}
      <section className="py-32 lg:py-40 bg-white overflow-hidden">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6">Featured Curations</p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
                Selected Offerings
              </h2>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button
                type="button"
                onClick={() => scrollSlider("left")}
                className="w-12 h-12 border border-black/10 flex items-center justify-center hover:border-[#C5A25D] hover:text-[#C5A25D] transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider("right")}
                className="w-12 h-12 border border-black/10 flex items-center justify-center hover:border-[#C5A25D] hover:text-[#C5A25D] transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-6 px-6 lg:-mx-16 lg:px-16 xl:-mx-24 xl:px-24 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {featuredCurations.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="group flex-none w-[320px] md:w-[380px] lg:w-[420px] snap-start"
              >
                <div className="aspect-[4/5] relative overflow-hidden mb-6">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                </div>
                <p className="text-[#C5A25D] text-xs tracking-[0.2em] uppercase mb-3">{item.category}</p>
                <h3 className="font-serif text-xl text-foreground mb-4 group-hover:text-[#C5A25D] transition-colors">
                  {item.title}
                </h3>
                <span className="text-sm text-muted-foreground group-hover:text-[#C5A25D] transition-colors inline-flex items-center gap-2">
                  View Details
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Quote */}
      <section className="py-32 lg:py-40 bg-[#0D0D0D] text-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-px bg-[#C5A25D] mx-auto mb-12" />
            <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl italic leading-relaxed mb-10">
              &ldquo;True luxury is the absence of compromise.&rdquo;
            </blockquote>
            <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase">
              The Kurtsy Lolia Philosophy
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 lg:py-24 bg-[#0D0D0D] text-white border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid md:grid-cols-3 gap-16 lg:gap-24 mb-16">
            <div>
              <span className="font-serif text-2xl lg:text-3xl block mb-6">
                <span className="text-white">Kurtsy</span>
                <span className="text-[#C5A25D]"> Lolia</span>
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
            <p className="text-white/30 text-xs">
              © 2026 Kurtsy Lolia. All rights reserved.
            </p>
            <p className="text-white/30 text-xs tracking-wider">
              Luxury, Perfected.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
