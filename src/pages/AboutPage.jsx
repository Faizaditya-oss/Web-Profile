import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function useFadeIn(threshold = 0.15) {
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

const timeline = [
  { year: '2016', title: 'Nexora Didirikan', desc: 'Berawal dari sebuah garasi dengan 3 orang engineer berambisi besar.' },
  { year: '2018', title: 'Ekspansi Layanan', desc: 'Meluncurkan layanan cloud dan berhasil meraih 30 klien pertama.' },
  { year: '2020', title: 'Penghargaan Nasional', desc: 'Memenangkan Indonesia Tech Innovation Award kategori startup terbaik.' },
  { year: '2022', title: 'Buka Kantor Kedua', desc: 'Membuka kantor di Jakarta dan Surabaya, tim berkembang 10x lipat.' },
  { year: '2024', title: 'AI Division Launch', desc: 'Meluncurkan divisi AI & Analytics, menjadi pemimpin pasar regional.' },
  { year: '2026', title: 'Kini', desc: '120+ klien aktif, 45 tim ahli, dan terus bertumbuh setiap hari.' },
]

const values = [
  { icon: '◆', title: 'Integritas', desc: 'Kami berkomitmen penuh pada kejujuran dan transparansi dalam setiap proyek.' },
  { icon: '◈', title: 'Inovasi', desc: 'Selalu mencari cara baru yang lebih baik, bukan sekadar mengikuti arus.' },
  { icon: '⬡', title: 'Kolaborasi', desc: 'Klien bukan hanya pelanggan — mereka adalah mitra yang kami jaga.' },
  { icon: '◎', title: 'Keunggulan', desc: 'Standar tinggi bukan pilihan, melainkan fondasi dari setiap karya kami.' },
]

export default function AboutPage() {
  const [heroRef, heroVisible] = useFadeIn(0.1)
  const [timeRef, timeVisible] = useFadeIn(0.1)
  const [valRef, valVisible] = useFadeIn(0.1)

  return (
    <div className="page">

      {/* ── PAGE HERO ── */}
      <section
        ref={heroRef}
        style={{
          padding: 'calc(var(--nav-h) + 80px) 28px 100px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        <div className="hero-bg">
          <div className="orb orb-1" style={{ opacity: 0.12 }} />
          <div className="grid-overlay" />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Tentang Kami</span>
          <h1 className="hero-title" style={{ fontSize: 'clamp(40px,7vw,78px)' }}>
            Teknologi yang<br />
            <span className="hero-highlight">Menggerakkan Bisnis</span>
          </h1>
          <p className="hero-sub" style={{ maxWidth: 600, margin: '0 auto' }}>
            Nexora lahir dari keyakinan bahwa teknologi seharusnya memberdayakan,
            bukan mempersulit. Kami hadir untuk menjembatani dunia bisnis dan inovasi digital.
          </p>
        </div>
      </section>

      {/* ── ABOUT DETAIL ── */}
      <section className="about-section">
        <div className="section-inner">
          <div className="about-text">
            <span className="section-tag">Siapa Kami</span>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '12px 0 24px' }}>
              Lebih dari Sekadar<br />Perusahaan Teknologi
            </h2>
            <p className="about-desc">
              Nexora adalah perusahaan teknologi berbasis di Indonesia yang berfokus pada
              transformasi digital untuk bisnis dari berbagai industri. Dengan pengalaman
              lebih dari 8 tahun, kami telah membantu ratusan perusahaan membangun fondasi
              digital yang kuat dan skalabel.
            </p>
            <p className="about-desc">
              Tim kami terdiri dari engineer, desainer, dan konsultan berpengalaman yang
              berdedikasi untuk memberikan solusi terbaik — bukan solusi yang paling cepat.
            </p>
            <div className="about-values">
              {['Berpengalaman 8+ tahun di industri teknologi', 'Melayani 120+ klien aktif di seluruh Indonesia', 'Tim bersertifikat internasional (AWS, Google Cloud)', 'Support 24/7 untuk semua klien'].map(v => (
                <div className="value-pill" key={v}>
                  <span className="pill-dot" />
                  {v}
                </div>
              ))}
            </div>
          </div>

          <div className="about-visual">
            <div className="visual-ring" />
            <div className="visual-card vc-1">
              <span className="vc-icon">🏆</span>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--white)', marginBottom: 2 }}>Award Winning</div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>Indonesia Tech Awards 2020</div>
              </div>
            </div>
            <div className="visual-card vc-2">
              <span className="vc-icon">☁️</span>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--white)', marginBottom: 2 }}>Cloud Certified</div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>AWS & Google Partner</div>
              </div>
            </div>
            <div className="visual-card vc-3">
              <span className="vc-icon">🌏</span>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--white)', marginBottom: 2 }}>Jangkauan Regional</div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>5 kota, 1 visi</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section
        className="services-section"
        ref={valRef}
        style={{
          opacity: valVisible ? 1 : 0,
          transform: valVisible ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <div className="section-center">
          <span className="section-tag">Nilai Kami</span>
          <h2 className="section-title">Prinsip yang Memandu<br />Setiap Langkah</h2>
        </div>
        <div className="services-grid">
          {values.map(({ icon, title, desc }) => (
            <div className="service-card" key={title}>
              <span className="service-icon">{icon}</span>
              <h3 className="service-title">{title}</h3>
              <p className="service-desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section
        className="team-section"
        ref={timeRef}
        style={{
          opacity: timeVisible ? 1 : 0,
          transform: timeVisible ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <div className="section-center">
          <span className="section-tag">Perjalanan Kami</span>
          <h2 className="section-title">Dari Garasi ke<br />Panggung Nasional</h2>
        </div>
        <div style={{ maxWidth: 700, margin: '60px auto 0', display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
          {/* vertical line */}
          <div style={{ position: 'absolute', left: 52, top: 0, bottom: 0, width: 1, background: 'var(--border)' }} />
          {timeline.map(({ year, title, desc }, i) => (
            <div
              key={year}
              style={{
                display: 'flex',
                gap: 28,
                paddingBottom: i < timeline.length - 1 ? 40 : 0,
                opacity: timeVisible ? 1 : 0,
                transform: timeVisible ? 'translateX(0)' : 'translateX(-20px)',
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div style={{ flexShrink: 0, width: 104, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingTop: 4 }}>
                <span style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 20,
                  fontWeight: 700,
                  color: 'var(--accent)',
                }}>{year}</span>
              </div>
              {/* dot */}
              <div style={{ flexShrink: 0, position: 'relative', display: 'flex', alignItems: 'flex-start', paddingTop: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', border: '2px solid var(--bg)', zIndex: 1 }} />
              </div>
              <div style={{ flex: 1, paddingBottom: 8 }}>
                <div style={{ fontWeight: 600, color: 'var(--white)', marginBottom: 6, fontSize: 16 }}>{title}</div>
                <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(76,94,201,0.07) 100%)',
        borderTop: '1px solid var(--border)',
        padding: '80px 28px',
        textAlign: 'center',
      }}>
        <span className="section-tag">Bergabunglah</span>
        <h2 className="section-title" style={{ marginBottom: 16 }}>Wujudkan Visi Digital Anda</h2>
        <p className="section-sub" style={{ marginBottom: 40 }}>
          Bersama Nexora, transformasi digital bukan hanya mimpi — itu rencana aksi.
        </p>
        <Link to="/contact" className="btn-primary">Mulai Sekarang</Link>
      </section>

    </div>
  )
}
