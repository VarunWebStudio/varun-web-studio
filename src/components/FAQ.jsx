import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  const faqs = [
    {
      q: 'How long will it take to build my website?',
      a: 'Most websites are delivered within 5–7 business days. Landing pages can be done in 2–3 days. The timeline depends on how quickly you provide your content (logo, photos, text).',
    },
    {
      q: 'What do I need to provide for the website?',
      a: 'I\'ll need your business name, logo (if you have one), photos of your business/products, a list of your services, contact details and any reference websites you like. I\'ll guide you through everything step by step.',
    },
    {
      q: 'Will my website work on mobile phones?',
      a: 'Absolutely! Every website I build is 100% mobile-responsive. It will look great and work perfectly on all devices — smartphones, tablets and desktops.',
    },
    {
      q: 'How much does a website cost?',
      a: 'My plans start from ₹2,999 for a basic website, ₹5,999 for a business website, and ₹9,999 for a premium website. All plans include hosting setup guidance and deployment. Custom quotes are also available.',
    },
    {
      q: 'What hosting do you use? Will there be monthly charges?',
      a: 'I deploy websites on Vercel which is free for most small business websites. For WordPress sites, hosting typically costs ₹150–300/month. I\'ll recommend the best option based on your needs.',
    },
    {
      q: 'Can I update the website myself after it\'s built?',
      a: 'Yes! I\'ll provide a simple guide to make basic updates. For more complex changes, I offer affordable maintenance support. You can always WhatsApp me for help.',
    },
    {
      q: 'Do you provide SEO services with the website?',
      a: 'All plans include basic on-page SEO (meta titles, descriptions, headings). The Business and Premium plans include more complete SEO optimization. Full SEO campaigns are available as an add-on.',
    },
    {
      q: 'How do I pay? Is it safe?',
      a: 'I accept UPI (GPay, PhonePe, Paytm), bank transfer and other methods. I take 50% payment before starting and 50% on delivery. This protects both of us.',
    },
    {
      q: 'What if I\'m not happy with the design?',
      a: 'I offer revision rounds based on your plan. I won\'t rest until you\'re 100% satisfied. We\'ll discuss your requirements thoroughly before starting to ensure we\'re aligned.',
    },
    {
      q: 'Can you also make changes to my existing website?',
      a: 'Yes! I can update, redesign or add new sections to your existing website. Contact me on WhatsApp with details and I\'ll give you a quick quote.',
    },
  ]

  return (
    <section id="faq" style={{ background: 'var(--bg-secondary)' }}>
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: 800 }}>
        <div className="text-center" style={{ marginBottom: 60 }}>
          <div className="section-tag">FAQ</div>
          <h2 className="section-title">Frequently Asked<br /><span className="gradient-text">Questions</span></h2>
          <div className="divider divider-center" />
          <p className="section-subtitle">Everything you need to know before getting started.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {faqs.map((faq, i) => (
            <div key={i} className="card" style={{
              padding: 0, overflow: 'hidden', cursor: 'pointer',
              ...(open === i ? { borderColor: 'rgba(59,130,246,0.3)' } : {}),
            }} onClick={() => setOpen(open === i ? -1 : i)}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '20px 24px', gap: 16,
              }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.4 }}>{faq.q}</h3>
                <div style={{
                  width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                  background: open === i ? 'var(--blue-glow)' : 'transparent',
                  border: `1px solid ${open === i ? 'var(--blue)' : 'var(--border)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: open === i ? 'var(--blue)' : 'var(--text-muted)',
                  transition: 'all 0.2s',
                }}>
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </div>
              {open === i && (
                <div style={{
                  padding: '0 24px 20px',
                  borderTop: '1px solid var(--border)',
                }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.8, paddingTop: 16 }}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>Still have questions?</p>
          <a href="https://wa.me/918810230538?text=Hi%20Varun%2C%20I%20have%20a%20question%20about%20your%20services" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
