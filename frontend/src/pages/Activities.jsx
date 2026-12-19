import { API_BASE } from '../config'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useLang } from '../i18n'
import BookingModal from '../components/BookingModal'
import CardImage from '../components/CardImage'
import AccessibilityBadge from '../components/AccessibilityBadge'
import ReviewsBar from '../components/ReviewsBar'
import { isRetired, isAccessible } from '../utils/accessibility'

const TYPE_ICONS = { all: '🌟', hiking: '🥾', water: '🌊', nightlife: '🌙', cultural: '🏛️', adventure: '🧗' }

function Activities() {
  const [activities, setActivities] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [activeType, setActiveType] = useState('all')
  const [search, setSearch] = useState('')
  const [accessibleOnly, setAccessibleOnly] = useState(false)
  const retired = isRetired()
  const { t, d } = useLang()
  const tabLabel = k => TYPE_ICONS[k] + ' ' + t('tab_' + k)

  useEffect(() => {
    axios.get(API_BASE + '/api/activities/')
      .then(res => { setActivities(res.data); setFiltered(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = activities
    if (activeType !== 'all') result = result.filter(a => a.type === activeType)
    if (accessibleOnly) result = result.filter(isAccessible)
    if (search) result = result.filter(a =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.location.toLowerCase().includes(search.toLowerCase()) ||
      a.governorate.toLowerCase().includes(search.toLowerCase())
    )
    setFiltered(result)
  }, [activeType, search, accessibleOnly, activities])

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a2e', padding: '100px 20px 40px', color: 'white' }}>
      <h2 style={{ textAlign: 'center', color: '#e94560', fontSize: '36px', marginBottom: '8px' }}>
        🎯 {t('actTitle')}
      </h2>
      <p style={{ textAlign: 'center', color: '#a8b2d8', marginBottom: '32px' }}>
        {t('actSub')}
      </p>

      {/* Search */}
      <div style={{ maxWidth: '500px', margin: '0 auto 24px' }}>
        <input
          placeholder={'🔍 ' + t('searchAct')}
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%', padding: '14px 20px', borderRadius: '30px',
            background: '#16213e', border: '1px solid rgba(255,255,255,0.1)',
            color: '#fff', fontSize: '15px', boxSizing: 'border-box', outline: 'none'
          }}
        />
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '36px' }}>
        {Object.keys(TYPE_ICONS).map(type => (
          <button key={type} onClick={() => setActiveType(type)} style={{
            padding: '10px 22px', borderRadius: '25px',
            cursor: 'pointer', fontWeight: '600', fontSize: '14px',
            background: activeType === type ? 'linear-gradient(135deg, #e94560, #f5a623)' : 'rgba(255,255,255,0.05)',
            color: activeType === type ? '#fff' : '#a8b2d8',
            border: activeType === type ? 'none' : '1px solid rgba(255,255,255,0.1)'
          }}>
            {tabLabel(type)}
          </button>
        ))}
        {retired && (
          <button onClick={() => setAccessibleOnly(!accessibleOnly)} style={{
            padding: '10px 22px', borderRadius: '25px',
            cursor: 'pointer', fontWeight: '600', fontSize: '14px', color: '#fff',
            background: accessibleOnly ? 'linear-gradient(135deg, #e94560, #f5a623)' : '#16213e',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            ♿ {t('accessibleOnly')}
          </button>
        )}
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', color: '#a8b2d8' }}>{t('loadingAct')}</p>
      ) : filtered.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#a8b2d8' }}>{t('noAct')}</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '25px', maxWidth: '1200px', margin: '0 auto'
        }}>
          {filtered.map(a => (
            <div key={a.id} style={{
              background: '#16213e', borderRadius: '16px', padding: '28px',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              display: 'flex', flexDirection: 'column', gap: '8px'
            }}>
              <CardImage src={a.image_url} alt={a.name} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{ color: '#e94560', margin: 0, fontSize: '18px' }}>{a.name}</h3>
                <span style={{
                  background: 'rgba(233,69,96,0.15)', color: '#e94560',
                  padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600',
                  whiteSpace: 'nowrap', marginLeft: '10px'
                }}>
                  {TYPE_ICONS[a.type] ? tabLabel(a.type) : a.type}
                </span>
              </div>
              <p style={{ color: '#a8b2d8', margin: 0, fontSize: '13px' }}>📍 {d(a.location)}, {d(a.governorate)}</p>
              {a.duration && <p style={{ color: '#a8b2d8', margin: 0, fontSize: '13px' }}>⏱️ {d(a.duration)}</p>}
              <p style={{ color: '#f5a623', margin: 0, fontSize: '14px', fontWeight: '600' }}>
                💰 {a.price === '0.00' ? t('fee_free') : '$' + a.price}
              </p>
              <AccessibilityBadge value={a.accessibility} />
              <ReviewsBar type="activity" item={a} />
              <p style={{ color: 'white', margin: '8px 0 0', lineHeight: '1.6', fontSize: '14px' }}>
                {d(a.description)}
              </p>
              <button
                onClick={() => setSelected(a)}
                style={{
                  marginTop: '12px', padding: '12px',
                  background: 'linear-gradient(135deg, #e94560, #f5a623)',
                  border: 'none', borderRadius: '10px', color: '#fff',
                  fontWeight: '700', fontSize: '14px', cursor: 'pointer'
                }}>
                🎯 {t('bookActivity')}
              </button>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <BookingModal
          item={selected}
          type="activity"
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}

export default Activities
