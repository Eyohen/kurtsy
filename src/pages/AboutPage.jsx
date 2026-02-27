import { Link } from "react-router-dom"
import { useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"

export default function AboutPage() {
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
              <Link to="/about" className="text-sm tracking-wide text-[#C5A25D]">About</Link>
              <Link to="/services" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">Services</Link>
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
                <Link to="/about" className="text-lg text-[#C5A25D]" onClick={() => setMobileMenuOpen(false)}>About</Link>
                <Link to="/services" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Services</Link>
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
            <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6">About Us</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] mb-8">
              Redefining luxury through service
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Six years of trusted service, 2000+ fulfilled requests, and an elite client base served with absolute discretion.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32 bg-[#FDFBF7]">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl text-foreground mb-8">Our Story</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                 SilahSami was founded on a simple yet powerful principle: that true luxury lies not in excess, but in the seamless execution of every detail.
                </p>
                <p>
                  What began as a boutique service for a select group of discerning clients has evolved into a globally recognized concierge firm, trusted by corporate leaders and high-net-worth individuals across continents.
                </p>
                <p>
                  Every interaction is handled with the utmost discretion, every detail is meticulously crafted, and every client is treated as our only priority.
                </p>
              </div>
            </div>
            <div
              className="aspect-[4/5] bg-cover bg-center"
              style={{ backgroundImage: "url('/professional-diverse-concierge-team-in-elegant-off.jpg')" }}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {[
              { number: "6+", label: "Years of Excellence" },
              { number: "2000+", label: "Requests Fulfilled" },
              { number: "50+", label: "Countries Served" },
              { number: "100%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-serif text-4xl lg:text-5xl text-[#C5A25D] mb-3">{stat.number}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 lg:py-32 bg-[#FDFBF7]">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-2xl mb-16">
            <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6">Our Values</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-foreground">
              The principles that guide every decision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-black/5">
            {[
              { title: "Excellence", description: "We pursue perfection in every detail, no matter how small." },
              { title: "Discretion", description: "Your privacy and confidentiality are sacred to us." },
              { title: "Dedication", description: "Your needs become our mission, 24 hours a day." },
              { title: "Global Reach", description: "Worldwide connections to serve you anywhere, anytime." },
            ].map((value) => (
              <div key={value.title} className="bg-[#FDFBF7] p-10 lg:p-12">
                <div className="w-8 h-px bg-[#C5A25D] mb-6" />
                <h3 className="font-serif text-xl text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-2xl mb-16">
            <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6">Our Team</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-foreground">
              Experienced professionals dedicated to your satisfaction
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                image: "/professional-woman-concierge-manager-elegant-portr.jpg",
                name: "Sarah Mitchell",
                role: "Founder & CEO",
                bio: "15 years in luxury hospitality",
              },
              {
                image: "/professional-man-concierge-director-elegant-portra.jpg",
                name: "James Chen",
                role: "Director of Operations",
                bio: "Global logistics expert",
              },
              {
                image: "/professional-woman-concierge-specialist-elegant-po.jpg",
                name: "Amara Okafor",
                role: "Senior Concierge",
                bio: "Specialist in bespoke experiences",
              },
            ].map((member) => (
              <div key={member.name} className="group">
                <div
                  className="aspect-[3/4] bg-cover bg-center mb-6 grayscale group-hover:grayscale-0 transition-all duration-500"
                  style={{ backgroundImage: `url('${member.image}')` }}
                />
                <h3 className="font-serif text-xl text-foreground mb-1">{member.name}</h3>
                <p className="text-[#C5A25D] text-sm mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </div>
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
