import { useState, useEffect } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(6,8,16,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(59,130,246,0.1)' : '1px solid transparent',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Code2 size={20} color="white" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--text-primary)' }}>
            Varun<span style={{ color: 'var(--blue)' }}>Web</span>
          </span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              color: 'var(--text-secondary)', textDecoration: 'none',
              fontSize: 14, fontWeight: 500, transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = 'var(--blue-light)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
            >{l.label}</a>
          ))}
          <a href="https://wa.me/918810230538?text=Hi%20Varun%2C%20I%20want%20a%20website%20for%20my%20business"
            target="_blank" rel="noopener noreferrer" className="btn btn-primary"
            style={{ padding: '10px 22px', fontSize: 13 }}>
            Get a Quote
          </a>
        </div>

        {/* Mobile menu button */}
        <button onClick={() => setOpen(!open)} style={{
          display: 'none', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer'
        }} className="mobile-menu-btn">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'absolute', top: 72, left: 0, right: 0,
          background: 'rgba(6,8,16,0.98)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)', padding: '20px 24px',
        }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: 'block', color: 'var(--text-secondary)', textDecoration: 'none',
              fontSize: 15, fontWeight: 500, padding: '12px 0',
              borderBottom: '1px solid var(--border)',
            }}>{l.label}</a>
          ))}
          <a href="https://wa.me/918810230538" target="_blank" rel="noopener noreferrer"
            className="btn btn-primary" style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}>
            Get a Quote
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
