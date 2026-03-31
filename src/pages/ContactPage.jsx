import { useRef, useEffect, useState } from 'react'

function useFadeIn(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

const contactItems = [
  { icon: '📍', label: 'Alamat', value: 'Jl. Sudirman No. 88, Jakarta Selatan, 12190' },
  { icon: '📧', label: 'Email', value: 'hello@nexora.id' },
  { icon: '📞', label: 'Telepon', value: '+62 21 8888 0000' },
  { icon: '🕐', label: 'Jam Operasional', value: 'Senin – Jumat, 08.00 – 17.00 WIB' },
]

const initialForm = { name: '', email: '', company: '', service: '', message: '' }

export default function ContactPage() {
  const [heroRef, heroVisible] = useFadeIn(0.1)
  const [formRef, formVisible] = useFadeIn(0.08)
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <div className="page">

      {/* ── PAGE HERO ── */}
      <section
        ref={heroRef}
        style={{
          padding: 'calc(var(--nav-h) + 80px) 28px 80px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        <div className="hero-bg">
          <div className="orb orb-1" style={{ opacity: 0.1 }} />
          <div className="orb orb-2" style={{ opacity: 0.08 }} />
          <div className="grid-overlay" />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Kontak</span>
          <h1 className="hero-title" style={{ fontSize: 'clamp(40px,7vw,78px)' }}>
            Ayo Mulai<br />
            <span className="hero-highlight">Percakapan</span>
          </h1>
          <p className="hero-sub" style={{ maxWidth: 500, margin: '0 auto' }}>
            Ceritakan tantangan dan tujuan Anda. Tim kami siap memberikan solusi
            terbaik dalam waktu 1 hari kerja.
          </p>
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section
        className="contact-section"
        ref={formRef}
        style={{
          opacity: formVisible ? 1 : 0,
          transform: formVisible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <div className="contact-inner">

          {/* LEFT: Info */}
          <div>
            <span className="section-tag">Informasi Kontak</span>
            <h2 className="section-title" style={{ textAlign: 'left', fontSize: 36, margin: '12px 0 20px' }}>
              Kami Ada untuk Anda
            </h2>
            <p className="contact-desc">
              Tidak perlu menunggu lama. Kirimkan pesan Anda dan kami akan
              segera menghubungi Anda untuk mendiskusikan langkah selanjutnya.
            </p>

            <div className="contact-details">
              {contactItems.map(({ icon, label, value }) => (
                <div className="contact-item" key={label}>
                  <span className="ci-icon">{icon}</span>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 14, color: 'var(--text)' }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div style={{ marginTop: 48 }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>Ikuti Kami</div>
              <div style={{ display: 'flex', gap: 12 }}>
                {['LinkedIn', 'Twitter', 'Instagram'].map(s => (
                  <a
                    key={s}
                    href="#"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '8px 16px',
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                      color: 'var(--muted)',
                      fontSize: 13,
                      fontWeight: 500,
                      textDecoration: 'none',
                      transition: 'border-color 0.2s, color 0.2s',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)' }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="contact-form">
            <div style={{ marginBottom: 4 }}>
              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 28, fontWeight: 700,
                color: 'var(--white)', marginBottom: 6,
              }}>Kirim Pesan</h3>
              <p style={{ fontSize: 14, color: 'var(--muted)' }}>
                Semua field wajib diisi kecuali Perusahaan dan Layanan.
              </p>
            </div>

            {submitted && (
              <div className="success-msg">
                ✓ Pesan Anda telah terkirim! Kami akan menghubungi Anda segera.
              </div>
            )}

            <div className="form-group">
              <label>Nama Lengkap *</label>
              <input
                name="name" value={form.name} onChange={handleChange}
                placeholder="Budi Santoso"
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="budi@perusahaan.com"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label>Perusahaan</label>
                <input
                  name="company" value={form.company} onChange={handleChange}
                  placeholder="PT. Maju Jaya"
                />
              </div>
              <div className="form-group">
                <label>Layanan</label>
                <select
                  name="service" value={form.service} onChange={handleChange}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: form.service ? 'var(--text)' : 'var(--muted)',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: 15,
                    padding: '14px 16px',
                    outline: 'none',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                >
                  <option value="">Pilih layanan</option>
                  <option>Cloud Infrastructure</option>
                  <option>AI & Data Analytics</option>
                  <option>Cybersecurity</option>
                  <option>Software Development</option>
                  <option>Consulting</option>
                  <option>Managed IT</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Pesan *</label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                rows={5}
                placeholder="Ceritakan kebutuhan atau tantangan bisnis Anda..."
              />
            </div>

            <button
              className="btn-primary btn-full"
              onClick={handleSubmit}
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? 'Mengirim...' : 'Kirim Pesan →'}
            </button>
          </div>

        </div>
      </section>

      {/* ── MAP PLACEHOLDER ── */}
      <section style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        height: 240,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 12,
        color: 'var(--muted)',
      }}>
        <div style={{ fontSize: 36 }}>📍</div>
        <div style={{ fontSize: 14, fontWeight: 500 }}>Jl. Sudirman No. 88, Jakarta Selatan</div>
        <a
          href="https://maps.google.com"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 13,
            color: 'var(--accent)',
            textDecoration: 'none',
            borderBottom: '1px solid rgba(201,168,76,0.3)',
            paddingBottom: 2,
          }}
        >
          Buka di Google Maps →
        </a>
      </section>

    </div>
  )
}
