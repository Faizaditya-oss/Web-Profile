import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function NotFoundPage() {
  const navigate = useNavigate()
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) { clearInterval(id); navigate('/'); return 0 }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [navigate])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      textAlign: 'center',
      padding: '40px 28px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <div className="hero-bg">
        <div className="orb orb-1" style={{ opacity: 0.08 }} />
        <div className="orb orb-2" style={{ opacity: 0.06 }} />
        <div className="grid-overlay" />
      </div>

      {/* 404 Giant Text */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          animation: 'heroFadeIn 0.8s ease both',
        }}
      >
        <div style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(120px, 22vw, 240px)',
          fontWeight: 700,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(201,168,76,0.3)',
          lineHeight: 1,
          letterSpacing: -8,
          marginBottom: -16,
          userSelect: 'none',
        }}>
          404
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          background: 'rgba(201,168,76,0.08)',
          border: '1px solid rgba(201,168,76,0.2)',
          borderRadius: 100,
          padding: '8px 22px',
          marginBottom: 28,
        }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444', display: 'inline-block', animation: 'scrollPulse 2s ease-in-out infinite' }} />
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--accent)' }}>
            Halaman Tidak Ditemukan
          </span>
        </div>

        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(32px, 5vw, 52px)',
          fontWeight: 700,
          color: 'var(--white)',
          lineHeight: 1.1,
          marginBottom: 20,
        }}>
          Anda Tersesat di<br />
          <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Ruang Kosong</span>
        </h1>

        <p style={{
          fontSize: 17,
          color: 'var(--muted)',
          fontWeight: 300,
          maxWidth: 440,
          margin: '0 auto 44px',
          lineHeight: 1.8,
        }}>
          Halaman yang Anda cari mungkin sudah dipindahkan, dihapus, atau tidak pernah ada.
          Jangan khawatir — kami antarkan Anda kembali.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          <Link to="/" className="btn-primary">← Kembali ke Beranda</Link>
          <Link to="/contact" className="btn-ghost">Hubungi Support</Link>
        </div>

        {/* Countdown */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          color: 'var(--muted)',
          fontSize: 14,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          Otomatis ke beranda dalam{' '}
          <span style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 22,
            fontWeight: 700,
            color: 'var(--accent)',
            minWidth: 24,
            display: 'inline-block',
          }}>{countdown}</span>
          detik
        </div>

        {/* Quick Links */}
        <div style={{ marginTop: 60, paddingTop: 40, borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 20, letterSpacing: 0.5 }}>
            Atau navigasi ke:
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { to: '/about', label: 'Tentang Kami' },
              { to: '/services', label: 'Layanan' },
              { to: '/team', label: 'Tim' },
              { to: '/contact', label: 'Kontak' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                style={{
                  display: 'inline-block',
                  padding: '8px 18px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  color: 'var(--text)',
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'border-color 0.2s, color 0.2s',
                  fontFamily: 'DM Sans, sans-serif',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
