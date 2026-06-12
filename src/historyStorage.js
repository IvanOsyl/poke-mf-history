// ------------------------------------------------------------------
// Lectura del historial compartido (contrato con el Shell).
// El Shell ESCRIBE; este MFE solo LEE — bajo acoplamiento por diseño.
// Claves y evento forman parte del contrato documentado en el README.
// ------------------------------------------------------------------
export const HISTORY_KEY = 'pokedex.history';
export const HISTORY_EVENT = 'pokedex:history-changed';

export function readHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Suscripción a cambios: evento custom (misma pestaña) + storage (otras pestañas). */
export function subscribe(callback) {
  const onStorage = (e) => { if (e.key === HISTORY_KEY) callback(); };
  window.addEventListener(HISTORY_EVENT, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(HISTORY_EVENT, callback);
    window.removeEventListener('storage', onStorage);
  };
}
