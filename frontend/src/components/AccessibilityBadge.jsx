import { useLang } from '../i18n'

const LABELS = {
  accessible: { key: 'acc_accessible', color: '#4CAF50' },
  partial: { key: 'acc_partial', color: '#f5a623' },
  not_accessible: { key: 'acc_not', color: '#e94560' },
}

export default function AccessibilityBadge({ value }) {
  const { t } = useLang()
  const info = LABELS[value]
  if (!info) return null
  return (
    <p style={{ color: info.color, margin: '5px 0', fontSize: '14px', fontWeight: '600' }}>
      ♿ {t(info.key)}
    </p>
  )
}
