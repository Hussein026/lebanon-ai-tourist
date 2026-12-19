// Backend address. To change it, set VITE_API_URL in frontend/.env (see .env.example).
export const API_BASE = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8001').replace(/\/$/, '')
