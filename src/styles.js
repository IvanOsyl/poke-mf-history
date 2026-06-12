// Estilos del MF2 inyectados vía JS, prefijo "mfh-" (ver README).
const css = `
.mfh-root { animation: mfh-in 240ms ease-out; }
@keyframes mfh-in { from { opacity: 0; transform: translateY(10px); } }

.mfh-head { display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; margin-bottom: 20px; }
.mfh-head h1 {
  font-family: var(--font-display, 'Sora', sans-serif);
  font-size: clamp(1.4rem, 3.5vw, 1.9rem); letter-spacing: -0.02em;
  margin: 0; color: var(--text, #181d2c);
}
.mfh-count { color: var(--text-soft, #5a6275); font-size: 0.9rem; }

.mfh-list { display: grid; gap: 12px; list-style: none; margin: 0; padding: 0; }
.mfh-item {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: center;
  gap: 16px;
  background: var(--surface, #fff);
  border: 1px solid var(--border, #dde2ec);
  border-radius: 16px;
  padding: 12px 18px 12px 12px;
  cursor: pointer;
  text-align: left;
  width: 100%;
  font: inherit;
  color: inherit;
  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
}
.mfh-item:hover {
  transform: translateY(-2px);
  border-color: var(--accent, #e3350d);
  box-shadow: 0 6px 20px rgba(10,14,30,0.1);
}
.mfh-thumb {
  width: 64px; height: 64px; display: grid; place-items: center;
  background: var(--surface-2, #f4f6fa); border-radius: 12px;
}
.mfh-thumb img { width: 52px; height: 52px; object-fit: contain; }
.mfh-name { font-weight: 700; text-transform: capitalize; font-family: var(--font-display, 'Sora', sans-serif); color: var(--text, #181d2c); }
.mfh-sub { font-size: 0.8rem; color: var(--text-soft, #5a6275); margin-top: 2px; }
.mfh-visits {
  display: inline-flex; align-items: center; gap: 6px;
  background: color-mix(in srgb, var(--accent, #e3350d) 12%, var(--surface, #fff));
  color: var(--accent, #e3350d);
  border-radius: 999px; padding: 6px 14px;
  font-weight: 700; font-size: 0.85rem;
  font-family: var(--font-display, 'Sora', sans-serif);
  white-space: nowrap;
}

.mfh-empty {
  text-align: center; padding: 70px 20px;
  border: 1px dashed var(--border, #dde2ec); border-radius: 20px;
  color: var(--text-soft, #5a6275); background: var(--surface, #fff);
}
.mfh-empty .big { font-size: 2.4rem; margin-bottom: 10px; }
.mfh-empty h2 { color: var(--text, #181d2c); font-family: var(--font-display, 'Sora', sans-serif); margin: 0 0 6px; }
.mfh-empty button {
  margin-top: 16px; border: 0; border-radius: 999px; padding: 10px 22px;
  background: var(--accent, #e3350d); color: #fff; font: inherit; font-weight: 600; cursor: pointer;
}

@media (max-width: 560px) {
  .mfh-item { grid-template-columns: 52px 1fr; }
  .mfh-visits { grid-column: 2; justify-self: start; }
  .mfh-thumb { width: 52px; height: 52px; }
}
`;

export function injectStyles() {
  const ID = 'mfh-styles';
  if (document.getElementById(ID)) return;
  const tag = document.createElement('style');
  tag.id = ID;
  tag.textContent = css;
  document.head.appendChild(tag);
}
