import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { path: '/', label: 'HOME' },
    { path: '/create', label: 'CREATE' },
    { path: '/gallery', label: 'GALLERY' },
  ]

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0 40px',
        height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(7,7,8,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <Link to="/">
        <motion.div whileHover={{ scale: 1.02 }} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 32, height: 32, background: 'var(--orange)',
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
            flexShrink: 0
          }} />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '22px',
            letterSpacing: '4px',
            color: 'var(--white)',
          }}>AUTOGEN</span>
        </motion.div>
      </Link>

      {/* Nav links */}
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
        {links.map(link => (
          <Link key={link.path} to={link.path}>
            <motion.div whileHover={{ y: -1 }} style={{ position: 'relative' }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '3px',
                color: location.pathname === link.path ? 'var(--orange)' : 'var(--white-dim)',
                transition: 'color 0.3s',
              }}>
                {link.label}
              </span>
              {location.pathname === link.path && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute', bottom: -4, left: 0, right: 0,
                    height: 1, background: 'var(--orange)'
                  }}
                />
              )}
            </motion.div>
          </Link>
        ))}
      </div>

      {/* CTA */}
      <Link to="/create">
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: '0 0 30px var(--orange-glow)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: '8px 24px',
            border: '1px solid var(--orange)',
            color: 'var(--orange)',
            background: 'transparent',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '3px',
            cursor: 'pointer',
            transition: 'background 0.3s',
          }}
        >
          NEW CONCEPT
        </motion.button>
      </Link>
    </motion.nav>
  )
}
