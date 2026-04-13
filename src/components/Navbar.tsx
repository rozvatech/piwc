import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const navItems = [
  { label: 'HOME', href: '/' },
  {
    label: 'ABOUT US',
    children: [
      { label: 'Evolution Of PIWC-Atomic', href: '/evolution' },
      { label: 'Mission & Vision', href: '/mission-vision' },
      { label: 'Our Target', href: '/our-target' },
      { label: 'Ministers', href: '/ministers' },
      { label: 'Executive Committee', href: '#' },
    ],
  },
  {
    label: 'MINISTRIES',
    children: [
      { label: 'Children Ministry', href: '/children-ministry' },
      { label: 'Youth Ministry', href: '/youth-ministry' },
      { label: "Women's Ministry", href: '/women-ministry' },
      { label: "Men's Ministry", href: '/men-ministry' },
      { label: 'Evangelism Ministry', href: '/evangelism-ministry' },
      { label: 'Departments & Committees', href: '/departments' },
    ],
  },
  {
    label: 'CELL ACTIVITIES',
    children: [
      { label: 'Home Cell System', href: '/home-cell' },
    ],
  },
  { label: 'SERMON', href: '/sermons' },
  {
    label: 'MEDIA CENTRE',
    children: [
      { label: 'Announcements', href: '#' },
      { label: 'Photo Gallery', href: '#' },
      { label: 'PIWC Atomic News', href: '/news' },
    ],
  },
  { label: 'CONTACT US', href: '/contact' },
]

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  const toggle = (label: string) =>
    setOpenMenu(prev => (prev === label ? null : label))

  return (
    <nav className="navbar">
      <a href="/" className="nav-logo">
        <span className="logo-top">PIWC</span>
        <span className="logo-bottom">ATOMIC</span>
      </a>

      <button
        className="nav-hamburger"
        onClick={() => setMobileOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      <ul className={`nav-links${mobileOpen ? ' open' : ''}`}>
        {navItems.map(item => (
          <li
            key={item.label}
            className={item.children ? 'has-dropdown' : ''}
            onMouseEnter={() => item.children && setOpenMenu(item.label)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            {item.children ? (
              <>
                <button
                  className={`nav-link-btn${
                    item.children.some(c => c.href !== '#' && pathname.startsWith(c.href))
                      ? ' active'
                      : ''
                  }`}
                  onClick={() => toggle(item.label)}
                  aria-expanded={openMenu === item.label}
                >
                  {item.label}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor">
                    <path d="M0 0l5 6 5-6z" />
                  </svg>
                </button>
                <ul className={`dropdown${openMenu === item.label ? ' visible' : ''}`}>
                  {item.children.map(child => (
                    <li key={child.label}>
                      {child.href !== '#' ? (
                        <Link
                          to={child.href}
                          className={pathname.startsWith(child.href) ? 'active' : ''}
                          onClick={() => setOpenMenu(null)}
                        >
                          {child.label}
                        </Link>
                      ) : (
                        <a href={child.href}>{child.label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <Link
                to={item.href!}
                className={
                  item.href === '/'
                    ? pathname === '/' ? 'active' : ''
                    : pathname.startsWith(item.href!) ? 'active' : ''
                }
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <a href="#" aria-label="Facebook">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
        </a>
        <a href="#" aria-label="Instagram">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a href="#" aria-label="Search">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </a>
        <a href="#" className="give-btn">GIVE!</a>
      </div>
    </nav>
  )
}
