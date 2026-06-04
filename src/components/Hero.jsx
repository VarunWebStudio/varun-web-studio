import { MessageCircle, ArrowDown, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 72 }}>
      {/* Background effects */}
      <div className="grid-bg" />
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '10%', right: '10%',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
        animation: 'float 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', left: '5%',
        width: '200px', height: '200px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
        animation: 'float 10s ease-in-out infinite 2s',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', paddingTop: 60, paddingBottom: 60 }}>
        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 32, animation: 'fadeUp 0.6s ease forwards' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
            color: '#93c5fd', fontSize: 12, fontWeight: 600,
            letterSpacing: '0.08em', padding: '8px 20px', borderRadius: 100,
          }}>
            <Sparkles size={14} />
            Available for New Projects
          </span>
        </div>

        {/* Main headline */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.6rem, 6vw, 5rem)',
          fontWeight: 800, lineHeight: 1.1,
          marginBottom: 24,
          animation: 'fadeUp 0.7s ease 0.1s both forwards',
          opacity: 0,
        }}>
          Professional Websites<br />
          <span className="gradient-text">for Local Businesses</span>
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          color: 'var(--text-secondary)', maxWidth: 620, margin: '0 auto 40px',
          lineHeight: 1.75,
          animation: 'fadeUp 0.7s ease 0.2s both forwards',
          opacity: 0,
        }}>
          I help gyms, salons, restaurants, coaching centers and local businesses get more customers with modern, fast & mobile-friendly websites.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center',
          animation: 'fadeUp 0.7s ease 0.3s both forwards',
          opacity: 0,
        }}>
          <a href="https://wa.me/918810230538?text=Hi%20Varun%2C%20I%20want%20a%20website%20for%20my%20business%20%F0%9F%91%8B"
            target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp
          </a>
          <a href="#portfolio" className="btn btn-outline">
            View Portfolio
            <ArrowDown size={18} />
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 40, justifyContent: 'center',
          marginTop: 80,
          animation: 'fadeUp 0.7s ease 0.5s both forwards',
          opacity: 0,
        }}>
          {[
            { value: '10+', label: 'Projects Built' },
            { value: '7 Days', label: 'Delivery Time' },
            { value: '100%', label: 'Mobile Responsive' },
            { value: '₹2,999', label: 'Starting Price' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--blue-light)' }}>{stat.value}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div style={{ marginTop: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>SCROLL DOWN</div>
          <div style={{
            width: 1, height: 50, background: 'linear-gradient(to bottom, var(--blue), transparent)',
          }} />
        </div>
      </div>
    </section>
  )
}
