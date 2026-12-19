import { API_BASE } from '../config'
import { useState, useEffect } from 'react'
import { useLang } from '../i18n'

export default function BookingModal({ item, type, onClose }) {
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '', nationality: '',
    check_in: '', check_out: '', guests: 1, special_requests: ''
  })
  const [status, setStatus] = useState(null)
  const { t } = useLang()

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async () => {
    if (!localStorage.getItem('access_token')) { setStatus('login'); return }
    if (!form.full_name || !form.email || !form.phone) {
      setStatus('missing')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch(API_BASE + '/api/bookings/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + localStorage.getItem('access_token') },
        body: JSON.stringify({
          booking_type: type,
          item_id: item.id,
          item_name: item.name,
          ...form
        })
      })
      if (res.ok) setStatus('success')
      else {
        const data = await res.json()
        console.error('Booking error:', data)
        setStatus('error')
      }
    } catch (err) {
      console.error('Network error:', err)
      setStatus('error')
    }
  }

  const providerDigits = (item.phone || '').replace(/\D/g, '')
  const whatsappMsg = `Hi! I'd like to book ${item.name} (${type}). Name: ${form.full_name}, Phone: ${form.phone}, Check-in: ${form.check_in}, Check-out: ${form.check_out}, Guests: ${form.guests}`
  const whatsappUrl = providerDigits
    ? `https://wa.me/${providerDigits}?text=${encodeURIComponent(whatsappMsg)}`
    : null

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999, padding: '20px'
    }}>
      <div role="dialog" aria-modal="true" aria-label={item.name} style={{
        background: '#1a1a2e', borderRadius: '16px', padding: '32px',
        width: '100%', maxWidth: '500px', maxHeight: '90vh',
        overflowY: 'auto', border: '1px solid rgba(233,69,96,0.3)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h2 style={{ color: '#fff', margin: 0, fontSize: '22px' }}>{t('bkBook')} {item.name}</h2>
            <p style={{ color: '#a8b2d8', margin: '4px 0 0', fontSize: '13px', textTransform: 'capitalize' }}>{t('type_' + type)}</p>
          </div>
          <button onClick={onClose} aria-label={t('close')} style={{
            background: 'none', border: 'none', color: '#a8b2d8',
            fontSize: '24px', cursor: 'pointer'
          }}>✕</button>
        </div>

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ fontSize: '48px' }}>✅</div>
            <h3 style={{ color: '#fff', marginTop: '16px' }}>{t('bkReceived')}</h3>
            <p style={{ color: '#a8b2d8' }}>{t('bkContact')}</p>
            <button onClick={onClose} style={{
              marginTop: '16px', padding: '12px 32px',
              background: 'linear-gradient(135deg, #e94560, #f5a623)',
              border: 'none', borderRadius: '25px', color: '#fff',
              fontWeight: '700', cursor: 'pointer'
            }}>{t('bkDone')}</button>
          </div>
        ) : (
          <>
            {[
              { label: t('bkFullName') + ' *', name: 'full_name', type: 'text' },
              { label: t('bkEmail') + ' *', name: 'email', type: 'email' },
              { label: t('bkPhone') + ' *', name: 'phone', type: 'tel' },
              { label: t('bkNationality'), name: 'nationality', type: 'text' },
              { label: t('bkCheckIn'), name: 'check_in', type: 'date' },
              { label: t('bkCheckOut'), name: 'check_out', type: 'date' },
            ].map(f => (
              <div key={f.name} style={{ marginBottom: '16px' }}>
                <label htmlFor={'bk-' + f.name} style={{ color: '#a8b2d8', fontSize: '13px', display: 'block', marginBottom: '6px' }}>{f.label}</label>
                <input
                  id={'bk-' + f.name} name={f.name} type={f.type} value={form[f.name]} aria-required={['full_name', 'email', 'phone'].includes(f.name)}
                  onChange={handle}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '8px',
                    background: '#0f0f23', border: status === 'missing' && !form[f.name] && ['full_name','email','phone'].includes(f.name)
                      ? '1px solid #e94560' : '1px solid rgba(255,255,255,0.1)',
                    color: '#fff', fontSize: '14px', boxSizing: 'border-box'
                  }}
                />
              </div>
            ))}

            <div style={{ marginBottom: '16px' }}>
              <label htmlFor="bk-guests" style={{ color: '#a8b2d8', fontSize: '13px', display: 'block', marginBottom: '6px' }}>{t('bkGuests')}</label>
              <input
                id="bk-guests" name="guests" type="number" min="1" max="20"
                value={form.guests} onChange={handle}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '8px',
                  background: '#0f0f23', border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff', fontSize: '14px', boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label htmlFor="bk-requests" style={{ color: '#a8b2d8', fontSize: '13px', display: 'block', marginBottom: '6px' }}>{t('bkRequests')}</label>
              <textarea
                id="bk-requests" name="special_requests" value={form.special_requests} onChange={handle}
                rows={3}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '8px',
                  background: '#0f0f23', border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff', fontSize: '14px', boxSizing: 'border-box', resize: 'vertical'
                }}
              />
            </div>

            <button
              onClick={submit}
              disabled={status === 'loading'}
              style={{
                width: '100%', padding: '14px',
                background: 'linear-gradient(135deg, #e94560, #f5a623)',
                border: 'none', borderRadius: '10px', color: '#fff',
                fontWeight: '700', fontSize: '16px', cursor: 'pointer', marginBottom: '12px'
              }}
            >
              {status === 'loading' ? t('bkSubmitting') : t('bkConfirm')}
            </button>

            {whatsappUrl ? (
              <a href={whatsappUrl} target="_blank" rel="noreferrer" style={{
                display: 'block', width: '100%', padding: '14px',
                background: '#25D366', border: 'none', borderRadius: '10px',
                color: '#fff', fontWeight: '700', fontSize: '16px',
                textAlign: 'center', textDecoration: 'none', boxSizing: 'border-box'
              }}>
                📱 {t('bkWhatsapp')}
              </a>
            ) : (
              <div style={{
                width: '100%', padding: '14px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.05)', color: '#a8b2d8',
                fontSize: '14px', textAlign: 'center', boxSizing: 'border-box'
              }}>
                📱 {t('bkNoWhatsapp')}
              </div>
            )}

            {status === 'login' && (
              <p style={{ color: '#f5a623', textAlign: 'center', marginTop: '12px' }}>{t('bkSignIn')}</p>
            )}
            {status === 'missing' && (
              <p style={{ color: '#f5a623', textAlign: 'center', marginTop: '12px' }}>
                ⚠️ {t('bkMissing')}
              </p>
            )}
            {status === 'error' && (
              <p style={{ color: '#e94560', textAlign: 'center', marginTop: '12px' }}>
                ❌ {t('bkError')}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
