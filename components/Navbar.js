import { useState, useEffect } from 'react'
import Link from 'next/link'

const links = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'SRDP Method',href: '#srdp' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Our Doctors',href: '#doctors' },
  { label: 'Reviews',    href: '#reviews' },
  { label: 'Tour',       href: '#office-tour' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${scrolled ? 'bg-navy-900/97 backdrop-blur-md shadow-xl shadow-navy-900/40' : 'bg-navy-900/90 backdrop-blur-sm'}`}>

      {/* Top info bar */}
      <div className="gold-gradient text-navy-900 text-xs py-2 px-4 text-center font-semibold hidden sm:block">
        📞 Book Appointment: <strong>+91-9082400043</strong>&nbsp;&nbsp;|&nbsp;&nbsp;
        📍 Warje, Pune&nbsp;&nbsp;|&nbsp;&nbsp;
        🕐 Mon–Sat: 9 AM – 7 PM
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 select-none group">
            <div className="w-11 h-11 gold-gradient rounded-xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-105 transition-transform">
              🌿
            </div>
            <div>
              <div className="text-white font-black text-lg leading-none tracking-wide">Parasnath Clinic</div>
              <div className="text-gold-400 text-[10px] font-semibold tracking-[0.2em] uppercase">Warje, Pune · Ayurveda Specialists</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-navy-100">
            {links.map(l => (
              <Link key={l.label} href={l.href}
                className="hover:text-gold-400 transition-colors relative group whitespace-nowrap">
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold-400 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          <Link href="#contact"
            className="hidden lg:inline-flex items-center gap-2 gold-gradient text-navy-900 font-black text-sm px-5 py-2.5 rounded-xl transition-all hover:scale-105 hover:shadow-lg hover:shadow-gold-500/30">
            📅 Book Now
          </Link>

          {/* Hamburger */}
          <button className="lg:hidden p-2 flex flex-col gap-1.5" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-navy-800 border-t border-white/10 px-4 pb-5 pt-3">
          {links.map(l => (
            <Link key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
              className="block py-3 text-navy-100 hover:text-gold-400 font-medium border-b border-white/5 transition-colors text-sm">
              {l.label}
            </Link>
          ))}
          <Link href="#contact" onClick={() => setMenuOpen(false)}
            className="mt-4 block text-center gold-gradient text-navy-900 font-black py-3 rounded-xl text-sm">
            📅 Book Appointment
          </Link>
        </div>
      )}
    </nav>
  )
}
