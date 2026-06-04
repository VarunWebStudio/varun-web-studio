import { Phone, Mail, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const name = form.name.value
    const business = form.business.value
    const message = form.message.value
    const whatsappMsg = encodeURIComponent(`Hi Varun! 👋\n\nName: ${name}\nBusiness: ${business}\n\nMessage: ${message}`)
    window.open(`https://wa.me/918810230538?text=${whatsappMsg}`, '_blank')
  }

  return (
    <section id="contact">
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center" style={{ marginBottom: 60 }}>
          <div className="section-tag">Contact</div>
          <h2 className="section-title">Let's Build Your<br /><span className="gradient-text">Dream Website</span></h2>
          <div className="divider divider-center" />
          <p className="section-subtitle">Ready to get started? Reach out and I'll get back to you within a few hours.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, maxWidth: 960, margin: '0 auto' }}>
          {/* Left */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, marginBottom: 8 }}>Get In Touch</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7, marginBottom: 32 }}>
              The fastest way to reach me is WhatsApp. I usually reply within 1–2 hours.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
              {[
                { icon: <Phone size={18} />, label: 'Phone / WhatsApp', value: '+91 88102 30538', href: 'tel:+918810230538', color: '#25d366' },
                { icon: <Mail size={18} />, label: 'Email', value: 'varun@varunwebstudio.in', href: 'mailto:varun@varunwebstudio.in', color: '#3b82f6' },
                { icon: <MapPin size={18} />, label: 'Location', value: 'Delhi NCR, India', href: null, color: '#ef4444' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: `${item.color}15`, border: `1px solid ${item.color}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color,
                  }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: 14, textDecoration: 'none' }}>
                        {item.value}
                      </a>
                    ) : (
                      <div style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: 14 }}>{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp big CTA */}
            <a href="https://wa.me/918810230538?text=Hi%20Varun%2C%20I%20want%20a%20website%20for%20my%20business!%20%F0%9F%91%8B"
              target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp"
              style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '16px 28px' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat Now on WhatsApp
            </a>

            <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e' }} />
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Usually replies within 1–2 hours</span>
            </div>
          </div>

          {/* Right: Form */}
          <div className="card" style={{ padding: 32 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: 24 }}>Send a Message</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { id: 'name', label: 'Your Name', placeholder: 'Rajesh Sharma', type: 'text' },
                { id: 'business', label: 'Business Name', placeholder: 'My Business Pvt Ltd', type: 'text' },
                { id: 'phone', label: 'Phone Number', placeholder: '+91 98765 43210', type: 'tel' },
              ].map(field => (
                <div key={field.id}>
                  <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8, fontWeight: 500 }}>{field.label}</label>
                  <input
                    id={field.id} name={field.id} type={field.type} placeholder={field.placeholder}
                    style={{
                      width: '100%', padding: '12px 16px',
                      background: 'var(--bg-primary)', border: '1px solid var(--border)',
                      borderRadius: 10, color: 'var(--text-primary)',
                      fontSize: 14, outline: 'none', transition: 'border-color 0.2s',
                      fontFamily: 'var(--font-body)',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--blue)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8, fontWeight: 500 }}>What type of website do you need?</label>
                <textarea
                  id="message" name="message"
                  placeholder="I run a gym in Delhi and need a website with membership plans..."
                  rows={4}
                  style={{
                    width: '100%', padding: '12px 16px',
                    background: 'var(--bg-primary)', border: '1px solid var(--border)',
                    borderRadius: 10, color: 'var(--text-primary)',
                    fontSize: 14, outline: 'none', transition: 'border-color 0.2s',
                    fontFamily: 'var(--font-body)', resize: 'vertical',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--blue)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '14px' }}>
                <Send size={16} />
                Send via WhatsApp
              </button>
              <p style={{ fontSize: 11.5, color: 'var(--text-muted)', textAlign: 'center' }}>
                This will open WhatsApp with your message pre-filled
              </p>
            </form>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 700px) {
          #contact .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
