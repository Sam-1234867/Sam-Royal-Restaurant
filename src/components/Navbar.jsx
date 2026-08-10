import { useEffect, useState } from 'react'

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'chefs', label: 'Chefs' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = navLinks
        .map((link) => document.getElementById(link.id))
        .filter(Boolean)

      let currentSection = 'home'
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) {
          currentSection = section.id
        }
      })

      setActiveSection(currentSection)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (id) => {
    setActiveSection(id)
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#home" onClick={(event) => {
        event.preventDefault()
        handleNavClick('home')
      }}>
        <span className="brand-mark">SR</span>
        <span>Sam Royal Restaurant</span>
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Primary navigation">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
            onClick={(event) => {
              event.preventDefault()
              handleNavClick(link.id)
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#reservation"
          className="nav-cta"
          onClick={(event) => {
            event.preventDefault()
            handleNavClick('reservation')
          }}
        >
          Reserve a Table
        </a>
      </nav>
    </header>
  )
}

export default Navbar
