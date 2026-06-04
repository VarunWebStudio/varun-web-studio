import { GraduationCap, Code2, Rocket, Heart } from 'lucide-react'

export default function About() {
  const traits = [
    { icon: <GraduationCap size={20} />, title: 'B.Tech CSE Student', desc: 'Currently pursuing Computer Science Engineering — combining academic knowledge with real-world skills.' },
    { icon: <Code2 size={20} />, title: 'Web Developer', desc: 'Specializing in modern, fast websites using latest tools and AI-powered workflows.' },
    { icon: <Rocket size={20} />, title: 'Fast Delivery', desc: 'Your website delivered in 7 days or less, without compromising on quality.' },
    { icon: <Heart size={20} />, title: 'Passionate About Design', desc: 'Every website is crafted with care — to look great and convert visitors into customers.' },
  ]

  return (
    <section id="about" style={{ background: 'var(--bg-secondary)' }}>
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          {/* Left: Visual */}
          <div style={{ position: 'relative' }}>
            {/* Card with avatar */}
            <div className="card" style={{ padding: '40px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: 'linear-gradient(90deg, var(--blue), #8b5cf6)',
              }} />
              {/* Avatar */}
              <div style={{
                width: 120, height: 120, borderRadius: '50%',
                background: 'linear-gradient(135deg, #1e3a5f, #2d5a9e)',
                border: '3px solid var(--blue)',
                margin: '0 auto 20px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 48, boxShadow: '0 0 30px rgba(59,130,246,0.3)',
              }}>
                👨‍💻
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: 6 }}>Varun Kumar</h3>
              <p style={{ color: 'var(--blue-light)', fontSize: 14, fontWeight: 500, marginBottom: 20 }}>Web Developer & B.Tech CSE Student</p>
              
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                {['React', 'Vite', 'CSS', 'AI Tools', 'Vercel'].map(skill => (
                  <span key={skill} style={{
                    background: 'var(--blue-glow)', border: '1px solid var(--border)',
                    color: 'var(--blue-light)', fontSize: 12, padding: '4px 12px', borderRadius: 100,
                  }}>{skill}</span>
                ))}
              </div>

              {/* Status badge */}
              <div style={{
                marginTop: 24, display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)',
                color: '#4ade80', fontSize: 13, padding: '8px 16px', borderRadius: 100,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', display: 'block', boxShadow: '0 0 8px #4ade80' }} />
                Available for New Projects
              </div>
            </div>

            {/* Floating badges */}
            <div className="card" style={{
              position: 'absolute', top: -20, right: -20,
              padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10,
              animation: 'float 6s ease-in-out infinite',
            }}>
              <span style={{ fontSize: 22 }}>🚀</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Fast Delivery</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>7 Days Guarantee</div>
              </div>
            </div>
            <div className="card" style={{
              position: 'absolute', bottom: -20, left: -20,
              padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10,
              animation: 'float 7s ease-in-out infinite 1s',
            }}>
              <span style={{ fontSize: 22 }}>💯</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>100% Responsive</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>All Devices</div>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <div className="section-tag">About Me</div>
            <h2 className="section-title">
              Turning Business Ideas Into<br />
              <span className="gradient-text">Powerful Websites</span>
            </h2>
            <div className="divider" />
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32, fontSize: '1.05rem' }}>
              Hi, I'm Varun Kumar — a passionate web developer and B.Tech CSE student. I specialize in building fast, beautiful, and conversion-focused websites for local businesses across India.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 40 }}>
              I understand that your business deserves a professional online presence without breaking the bank. That's why I offer premium quality websites at prices that make sense for small businesses.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {traits.map(t => (
                <div key={t.title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: 'var(--blue-glow)', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--blue-light)',
                  }}>{t.icon}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{t.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #about .container > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  )
}
