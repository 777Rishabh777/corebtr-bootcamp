import React from 'react'
import './Footer.css'

const FOOTER_LINKS = {
  Explore: [
    { label: 'Home', href: '#' },
    { label: 'Blogs', href: '#' },
    { label: 'Reviews', href: '#' },
    { label: 'Gallery', href: '#' },
    { label: 'Study Resources', href: '#' },
    { label: 'Workbooks & Notes', href: '#' },
    { label: "PYQ's Book", href: '#' },
    { label: 'CoreBTR Offline', href: '#' },
    { label: 'CoreBTR Bootcamp', href: '#bootcamp' },
  ],
  'Plans & Purchases': [
    { label: 'Solo Plans', href: '#' },
    { label: 'Group Plans', href: '#' },
    { label: 'Shipping & Delivery', href: '#' },
    { label: 'Cancellation & Refund', href: '#' },
  ],
  Support: [
    { label: 'Contact Us', href: '#' },
    { label: "FAQ's", href: '#' },
    { label: 'Device Policy', href: '#' },
  ],
  'Legal & Updates': [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Fair Usage Policy', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">

      {/* Top row — no container wrapper so it fills 100% */}
      <div className="footer__top">

        {/* Left: Brand + Newsletter */}
        <div className="footer__brand">
          <a href="#" className="footer__logo" aria-label="CoreBTR Home">
            <span className="footer__logo-text">
              core<strong>BTR</strong>
              <sup className="footer__logo-plus">+</sup>
            </span>
          </a>

          <p className="footer__newsletter-label">Newsletter</p>
          <div className="footer__newsletter">
            <input
              type="email"
              placeholder="Your email address"
              className="footer__newsletter-input"
              aria-label="Newsletter email input"
              id="newsletter-email"
            />
            <button
              className="footer__newsletter-btn btn btn-accent"
              id="newsletter-submit-btn"
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Right: 4-column link groups */}
        <div className="footer__links">
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group} className="footer__col">
              <h3 className="footer__col-title">{group}</h3>
              <ul>
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer__link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom copyright — no container, fills full width */}
      <div className="footer__bottom">
        <p className="footer__copy">
          © 2026 CoreBTR, All rights reserved. | Designed &amp; Managed By:{' '}
          <a href="#" className="footer__copy-link">
            Believers Destination Pvt Ltd
          </a>
        </p>
      </div>

    </footer>
  )
}
