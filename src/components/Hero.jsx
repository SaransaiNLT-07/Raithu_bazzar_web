import { useEffect, useRef, useState } from 'react';
import { slides } from '../content/site.js';
import Icon from './Icon.jsx';
import { PillLink } from './ui.jsx';

/**
 * Photos that fill the screen. On phones and tablets they swipe one at a time;
 * on larger screens they stand side by side and the chosen one opens up.
 */
export default function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const track = useRef(null);

  const show = (i) => {
    setActive(i);
    const el = track.current;
    if (el.scrollWidth > el.clientWidth + 5) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };
  const choose = (i) => { setPlaying(false); show(i); };

  // Moves by itself only for visitors who have not asked for less motion.
  useEffect(() => { setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => show((active + 1) % slides.length), 6000);
    return () => clearTimeout(timer);
  }, [playing, active]);

  // Swiping by hand: follow whichever photo has settled on screen.
  useEffect(() => {
    const el = track.current;
    let timer;
    const settle = () => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (el.scrollWidth > el.clientWidth + 5) setActive(Math.round(el.scrollLeft / el.clientWidth)); }, 90);
    };
    el.addEventListener('scroll', settle, { passive: true });
    return () => { clearTimeout(timer); el.removeEventListener('scroll', settle); };
  }, []);

  return (
    <section className="hero" aria-label="Welcome">
      <ul ref={track} className="hero-track" onPointerDown={() => setPlaying(false)}>
        {slides.map((s, i) => {
          const on = i === active;
          const Title = i ? 'p' : 'h1';
          return (
            <li key={s.image} className={on ? 'on' : ''}>
              <img src={s.image} alt={s.alt} width="864" height="1536" fetchPriority={i ? 'low' : 'high'} style={{ objectPosition: s.focus }} />
              <button type="button" className="hero-open" aria-label={`Show: ${s.title} ${s.accent}`} hidden={on} onClick={() => choose(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && choose(i)}><span>{s.short}</span></button>
              <div className="hero-copy" inert={!on}>
                <Title className="hero-title">{s.title} <span>{s.accent}</span></Title>
                <p>{s.body}</p>
                <PillLink to={s.to}>{s.action}</PillLink>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="hero-controls">
        {slides.map((s, i) => (
          <button key={s.image} type="button" className="bar" aria-label={`Photo ${i + 1} of ${slides.length}: ${s.short}`} aria-current={i === active} onClick={() => choose(i)}><span /></button>
        ))}
        <button type="button" className="play" aria-label={playing ? 'Pause photos' : 'Play photos'} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} /></button>
      </div>
    </section>
  );
}
