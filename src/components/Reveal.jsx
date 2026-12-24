import { useState } from 'react';
import { reveal } from '../content/site.js';

/** Drag across to turn harvested paddy into clean rice. */
export default function Reveal() {
  const [at, setAt] = useState(50);
  return (
    <div className="reveal" style={{ '--at': `${at}%` }}>
      <img src="/images/rice-wide.webp" alt="Clean white rice in a brass bowl" width="1024" height="578" loading="lazy" />
      <img className="top" src="/images/paddy-wide.webp" alt="A heap of freshly harvested paddy" width="1230" height="694" loading="lazy" />
      <span className="reveal-label">{reveal.before}</span><span className="reveal-label end">{reveal.after}</span>
      <span className="handle" aria-hidden="true" />
      <input type="range" min="0" max="100" value={at} aria-label={reveal.label} onChange={(e) => setAt(Number(e.target.value))} />
    </div>
  );
}
