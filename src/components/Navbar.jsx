import React, { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'About Dr. ZV', href: '#mentors' },
  { label: 'CoreBTR Offline', href: '#' },
  { label: 'CoreBTR Bootcamp', href: '#bootcamp' },
  {
    label: 'CoreBTR Books',
    href: '#',
    dropdown: ['NEET PG Book', 'INI-CET Book', 'FMGE Book'],
  },
  {
    label: 'Buy New Plans',
    href: '#',
    dropdown: ['Solo Plans', 'Group Plans'],
  },
  {
    label: 'Schedules',
    href: '#schedule',
    dropdown: ['Bootcamp Schedule', 'Online Schedule'],
  },
  {
    label: 'Results',
    href: '#',
    dropdown: ['NEET PG Results', 'INI-CET Results'],
  },
  { label: 'Blogs', href: '#' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label))
  }

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__inner container">
        {/* Logo */}
        <a href="#" className="navbar__logo" aria-label="CoreBTR Home">
          <span className="navbar__logo-text">
            core<strong>BTR</strong>
            <sup className="navbar__logo-plus">+</sup>
          </span>
          <span className="navbar__logo-tagline">Believe. Trust. Revise</span>
        </a>

        {/* Desktop nav */}
        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="navbar__item navbar__item--has-dropdown"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  className="navbar__link navbar__link--btn"
                  aria-haspopup="true"
                  aria-expanded={openDropdown === link.label}
                  onClick={() => toggleDropdown(link.label)}
                >
                  {link.label}
                  <span className="navbar__caret" aria-hidden="true">▾</span>
                </button>
                {openDropdown === link.label && (
                  <ul className="navbar__dropdown" role="menu">
                    {link.dropdown.map((item) => (
                      <li key={item} role="menuitem">
                        <a href="#" className="navbar__dropdown-item">
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <a key={link.label} href={link.href} className="navbar__link">
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* CTA */}
        <a href="#" className="navbar__cta btn btn-primary" id="navbar-login-btn">
          Login | Signup
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? ' active' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="navbar__mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a href="#" className="btn btn-primary navbar__mobile-cta">
          Login | Signup
        </a>
      </div>
    </header>
  )
}
