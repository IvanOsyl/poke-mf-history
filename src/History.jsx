import { useSyncExternalStore } from 'react';
import { readHistory, subscribe } from './historyStorage';
import { injectStyles } from './styles';

injectStyles();

// useSyncExternalStore: el localStorage es la fuente de verdad
// externa; el snapshot se cachea por referencia para evitar
// re-renders innecesarios.
let cachedRaw = null;
let cachedValue = [];
function getSnapshot() {
  const raw = localStorage.getItem('pokedex.history') ?? '';
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = readHistory();
  }
  return cachedValue;
}

function timeAgo(ts) {
  if (!ts) return '';
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'hace instantes';
  if (min < 60) return `hace ${min} min`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `hace ${hrs} h`;
  const days = Math.floor(hrs / 24);
  return `hace ${days} d`;
}

/**
 * Componente expuesto por Module Federation (MF2 — Historial).
 * Contrato (props):
 *  - onSelect?: (name) => void  → abrir el detalle desde el host
 *  - onExplore?: () => void     → CTA del empty state hacia Home
 */
export default function History({ onSelect, onExplore }) {
  const history = useSyncExternalStore(subscribe, getSnapshot);
  const totalVisits = history.reduce((acc, e) => acc + e.visits, 0);

  if (history.length === 0) {
    return (
      <div className="mfh-root mfh-empty">
        <div className="big">🕒</div>
        <h2>Aún no hay visitas registradas</h2>
        <p>Abre el detalle de cualquier Pokémon y aparecerá aquí con su contador de visitas.</p>
        {onExplore && <button onClick={onExplore}>Explorar Pokémon</button>}
      </div>
    );
  }

  return (
    <section className="mfh-root" aria-label="Historial de Pokémon visitados">
      <div className="mfh-head">
        <h1>Historial de visitas</h1>
        <span className="mfh-count">
          {history.length} Pokémon · {totalVisits} {totalVisits === 1 ? 'visita' : 'visitas'} en total
        </span>
      </div>

      <ul className="mfh-list">
        {history.map((entry) => (
          <li key={entry.name}>
            <button className="mfh-item" onClick={() => onSelect?.(entry.name)}>
              <span className="mfh-thumb">
                {entry.image && <img src={entry.image} alt="" loading="lazy" />}
              </span>
              <span>
                <div className="mfh-name">{entry.name.replaceAll('-', ' ')}</div>
                <div className="mfh-sub">Última visita {timeAgo(entry.lastVisitedAt)}</div>
              </span>
              <span className="mfh-visits">
                👁 {entry.visits} {entry.visits === 1 ? 'visita' : 'visitas'}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
