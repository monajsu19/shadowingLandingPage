import { useState } from 'react'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'FAQs', href: '#faqs' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cornsilk border-b border-black-forest/10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <span className="text-xl font-bold text-black-forest">shadowingWebApp</span>

        {/* Desktop links + CTA */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-black-forest hover:text-copper font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#waitlist"
            className="bg-copper text-white font-medium px-5 py-2 rounded-full hover:bg-copper/90 transition-colors"
            onClick={() => window.dispatchEvent(new Event('open-waitlist'))}
          >
            Join Waitlist
          </a>
        </div>

        {/* Hamburger button */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-black-forest transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 bg-black-forest transition-opacity ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 bg-black-forest transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cornsilk border-t border-black-forest/10 px-4 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 min-h-[44px] flex items-center text-black-forest hover:text-copper font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#waitlist"
            className="block mt-2 text-center bg-copper text-white font-medium px-5 py-3 min-h-[44px] rounded-full hover:bg-copper/90 transition-colors"
            onClick={() => {
              setMenuOpen(false)
              window.dispatchEvent(new Event('open-waitlist'))
            }}
          >
            Join Waitlist
          </a>
        </div>
      )}
    </nav>
  )
}

export default Navbar
