// Entry SOLO para desarrollo standalone del MF2 (http://localhost:3002).
import { createRoot } from 'react-dom/client';
import History from './History';

document.documentElement.dataset.theme = document.documentElement.dataset.theme || 'light';

createRoot(document.getElementById('root')).render(
  <div style={{ maxWidth: 900, margin: '0 auto', padding: 24, fontFamily: 'Inter, system-ui, sans-serif' }}>
    <p style={{ color: '#5a6275', fontSize: 14 }}>
      <strong>MF2 — Historial</strong> en modo standalone. Lee el historial compartido de localStorage
      (clave <code>pokedex.history</code>); en la app real lo consume el Shell (puerto 3000).
    </p>
    <History onSelect={(name) => alert(`En el Shell esto navegaría a /pokemon/${name}`)} />
  </div>,
);
