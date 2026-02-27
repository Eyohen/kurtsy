import { Link } from "react-router-dom"
import { useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"

const galleryItems = [
  {
    image: "/luxury-gift-presentation-elegant-corporate-gifting.jpg",
    title: "Corporate Gifting Excellence",
    category: "Gifting",
  },
  {
    image: "/private-jet-interior-luxury-travel-experience.jpg",
    title: "Private Aviation",
    category: "Travel",
  },
  {
    image: "/exclusive-event-planning-elegant-celebration-luxur.jpg",
    title: "Bespoke Event Planning",
    category: "Experiences",
  },
  {
    image: "/luxury-hotel-suite-five-star-accommodation.jpg",
    title: "Luxury Accommodations",
    category: "Travel",
  },
  {
    image: "/rare-luxury-product-exclusive-procurement.jpg",
    title: "Exclusive Procurement",
    category: "Sourcing",
  },
  {
    image: "/luxury-shopping-procurement-exclusive-products-ele.jpg",
    title: "Private Shopping",
    category: "Sourcing",
  },
  {
    image: "/luxury-gift-wrapping-elegant-presentation-corporat.jpg",
    title: "Luxury Packaging",
    category: "Gifting",
  },
  {
    image: "/luxury-event-planning-exclusive-experience-elegant.jpg",
    title: "Private Celebrations",
    category: "Experiences",
  },
  {
    image: "/luxury-travel-private-jet-exclusive-destination-el.jpg",
    title: "Destination Travel",
    category: "Travel",
  },
]

export default function GalleryPage() {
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
              <Link to="/services" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">Services</Link>
              <Link to="/gallery" className="text-sm tracking-wide text-[#C5A25D]">Gallery</Link>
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
                <Link to="/services" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Services</Link>
                <Link to="/gallery" className="text-lg text-[#C5A25D]" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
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
            <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6">Gallery</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] mb-8">
              Moments of excellence
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              A glimpse into the extraordinary experiences we create for our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 lg:py-28 bg-[#FDFBF7]">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={item.title}
                className={`group relative overflow-hidden cursor-pointer ${
                  index === 0 || index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-[#C5A25D] text-xs tracking-[0.2em] uppercase mb-2">{item.category}</p>
                    <h3 className="font-serif text-xl">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 lg:py-32 bg-[#0D0D0D] text-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-px bg-[#C5A25D] mx-auto mb-12" />
            <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl italic leading-relaxed mb-8">
              &ldquo;Every image tells a story of precision, dedication, and the pursuit of perfection.&rdquo;
            </blockquote>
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
            <p className="text-white/30 text-xs">© 2026 SilahSami. All rights reserved.</p>
            <p className="text-white/30 text-xs tracking-wider">Luxury, Perfected.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
