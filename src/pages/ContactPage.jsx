import { Link } from "react-router-dom"
import { useState } from "react"
import { ArrowRight, Menu, X, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function ContactPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    serviceType: "",
    message: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-sm border-b border-black/5">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <Link to="/" className="flex items-center">
              <span className="font-serif text-2xl lg:text-3xl tracking-tight">
                <span className="text-foreground">Kurtsy</span>
                <span className="text-[#C5A25D]"> Lolia</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-12">
              <Link to="/" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">Home</Link>
              <Link to="/about" className="text-sm tracking-wide text-foreground hover:text-[#C5A25D] transition-colors">About</Link>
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
                <Link to="/about" className="text-lg" onClick={() => setMobileMenuOpen(false)}>About</Link>
                <Link to="/services" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Services</Link>
                <Link to="/gallery" className="text-lg" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
                <Link to="/contact" className="text-lg text-[#C5A25D]" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-white">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="max-w-3xl">
            <p className="text-[#C5A25D] text-xs tracking-[0.3em] uppercase mb-6">Contact</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] mb-8">
              Begin your journey
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Share your vision with us, and we'll bring it to life with precision and care.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28 bg-[#FDFBF7]">
        <div className="container mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Form */}
            <div className="bg-white p-10 lg:p-14">
              <h2 className="font-serif text-2xl lg:text-3xl text-foreground mb-8">Request a Consultation</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm text-foreground">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="border-black/10 focus:border-[#C5A25D] focus:ring-[#C5A25D]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm text-foreground">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="border-black/10 focus:border-[#C5A25D] focus:ring-[#C5A25D]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serviceType" className="text-sm text-foreground">Service Type</Label>
                  <select
                    id="serviceType"
                    className="w-full px-4 py-3 border border-black/10 bg-white text-foreground focus:outline-none focus:border-[#C5A25D] text-sm"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="sourcing">Sourcing & Procurement</option>
                    <option value="gifting">Corporate & Individual Gifting</option>
                    <option value="experiences">Niche Experience Planning</option>
                    <option value="travel">Travel Arrangements</option>
                    <option value="visa">Visa Processing</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm text-foreground">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your needs..."
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="border-black/10 focus:border-[#C5A25D] focus:ring-[#C5A25D] resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#C5A25D] hover:bg-[#C5A25D]/90 text-white py-6"
                >
                  Submit Request
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="font-serif text-2xl lg:text-3xl text-foreground mb-6">Get in Touch</h2>
              <p className="text-muted-foreground leading-relaxed mb-12">
                Our team is available 24/7 to assist you with any inquiry. Whether you have a specific request or simply want to learn more about our services, we're here to help.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6"> 
                  <div className="w-12 h-12 border border-[#C5A25D]/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#C5A25D]" size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground text-sm">concierge@kurtsylolia.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 border border-[#C5A25D]/30 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#C5A25D]" size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-foreground mb-1">Phone</h3>
                    <p className="text-muted-foreground text-sm">+ 1 617 216 5170 ; + 234 810 693 2527</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 border border-[#C5A25D]/30 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#C5A25D]" size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-foreground mb-1">Location</h3>
                    <p className="text-muted-foreground text-sm">Available Globally</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-black/5">
                <h3 className="font-serif text-lg text-foreground mb-4">Office Hours</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  While our concierge team is available 24/7 for urgent requests, our main office operates Monday through Friday, 9:00 AM to 6:00PM GMT +1.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 lg:py-24 bg-[#0D0D0D] text-white">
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
            <p className="text-white/30 text-xs">© 2025 Kurtsy Lolia. All rights reserved.</p>
            <p className="text-white/30 text-xs tracking-wider">Luxury, Perfected.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
