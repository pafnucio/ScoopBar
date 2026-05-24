import { useState, useEffect } from 'react'
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import logo from '../Images/logo.png'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleContact = () => {
    setMenuOpen(false)
    if (location.pathname === '/about') {
      // Already on About page, just scroll
      document.getElementById('business-profile')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      // Navigate to About page then scroll
      navigate('/about')
      setTimeout(() => {
        document.getElementById('business-profile')?.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    }
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'About' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-scoop-dark shadow-lg' : 'bg-scoop-dark'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center">
              <img src={logo} alt="" />
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-white border-b border-white pb-0.5' : 'text-gray-300 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {/* Contact button */}
            <button
              onClick={handleContact}
              className="text-sm font-medium tracking-wide text-gray-300 hover:text-white transition-colors duration-200"
            >
              Contact
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden bg-scoop-dark overflow-hidden transition-all duration-300 ${
        menuOpen ? 'max-h-60 border-t border-gray-700' : 'max-h-0'
      }`}>
        <div className="px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block py-2 px-3 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'text-white bg-scoop-gray' : 'text-gray-300 hover:text-white hover:bg-scoop-gray'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {/* Mobile Contact button */}
          <button
            onClick={handleContact}
            className="block w-full text-left py-2 px-3 text-sm font-medium rounded-md text-gray-300 hover:text-white hover:bg-scoop-gray transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  )
}