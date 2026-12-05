import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../i18n.jsx'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { lang, setLang, t } = useLang()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const links = [
    { path: '/', label: t('home') },
    { path: '/hotels', label: '\u{1F3E8} ' + t('hotels') },
    { path: '/restaurants', label: '\u{1F37D}\uFE0F ' + t('restaurants') },
    { path: '/places', label: '\u{1F3DB}\uFE0F ' + t('places') },
    { path: '/map', label: '\u{1F5FA}\uFE0F ' + t('map') },
    { path: '/chat', label: '\u{1F916} ' + t('chat') },
    { path: '/dashboard', label: '\u{1F3DB}\uFE0F ' + t('dashboard') },
    { path: '/activities', label: '\u{1F3AF} ' + t('activities') },
    { path: '/routes', label: '\u{1F97E} ' + t('hiking') },
    { path: '/offers', label: '\u{1F3F7}\uFE0F ' + t('offers') },
    { path: '/for-you', label: '\u2B50 ' + t('forYou') },
  ]

  if (user) links.push({ path: '/my-bookings', label: t('myBookings') })

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    navigate('/')
    window.location.reload()
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: 'rgba(10, 10, 15, 0.95)', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(233, 69, 96, 0.2)',
      padding: '0 20px', height: '70px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '28px' }}>{'\u{1F1F1}\u{1F1E7}'}</span>
        <span style={{
          fontSize: '22px', fontWeight: '800',
          background: 'linear-gradient(135deg, #e94560, #f5a623)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
        }}>LebanonAI</span>
      </Link>

      <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
        {links.map(link => (
          <Link key={link.path} to={link.path} style={{
            color: location.pathname === link.path ? '#e94560' : '#a8b2d8',
            textDecoration: 'none', fontSize: '13px',
            fontWeight: location.pathname === link.path ? '700' : '500',
            padding: '8px 8px', borderRadius: '25px', whiteSpace: 'nowrap',
            background: location.pathname === link.path ? 'rgba(233,69,96,0.1)' : 'transparent',
            border: location.pathname === link.path ? '1px solid rgba(233,69,96,0.3)' : '1px solid transparent',
          }}>
            {link.label}
          </Link>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '4px' }}>
          {['en', 'fr', 'ar'].map(l => (
            <button key={l} onClick={() => setLang(l)} style={{
              background: lang === l ? 'rgba(233,69,96,0.2)' : 'transparent',
              color: lang === l ? '#e94560' : '#a8b2d8',
              border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px',
              padding: '4px 8px', fontSize: '12px', fontWeight: '700', cursor: 'pointer'
            }}>{l.toUpperCase()}</button>
          ))}
        </div>
        {user ? (
          <>
            <span style={{ color: '#a8b2d8', fontSize: '14px' }}>{'\u{1F464}'} {user.username}</span>
            <button onClick={logout} style={{
              background: 'rgba(233,69,96,0.1)', color: '#e94560',
              padding: '10px 20px', borderRadius: '25px',
              border: '1px solid rgba(233,69,96,0.3)',
              fontSize: '14px', fontWeight: '600', cursor: 'pointer'
            }}>{t('logout')}</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              color: '#a8b2d8', textDecoration: 'none',
              padding: '10px 20px', borderRadius: '25px',
              border: '1px solid rgba(255,255,255,0.1)',
              fontSize: '14px', fontWeight: '600'
            }}>{t('signIn')}</Link>
            <Link to="/register" style={{
              background: 'linear-gradient(135deg, #e94560, #f5a623)',
              color: 'white', padding: '10px 24px', borderRadius: '25px',
              textDecoration: 'none', fontSize: '14px', fontWeight: '700',
              boxShadow: '0 4px 15px rgba(233,69,96,0.4)'
            }}>{t('getStarted')}</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar