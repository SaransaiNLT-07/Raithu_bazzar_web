import { useRef, useState } from 'react';
import { Link } from 'react-router';
import Icon from './Icon.jsx';

/** The app's "Get Started" button: a round arrow knob inside a pill. */
export function PillLink({ to, children }) {
  return (
    <Link to={to} className="pill-link">
      <span className="knob"><Icon name="arrow" /></span>{children}
    </Link>
  );
}

/** Page title beside three overlapping photos. */
export function PageHead({ title, text, images }) {
  return (
    <div className="page-head">
      <div><h1>{title}</h1><p className="lead">{text}</p></div>
      <div className="collage">{images.map((src) => <img key={src} src={src} alt="" width="500" height="500" />)}</div>
    </div>
  );
}

export const farmPhotos = (keys) => keys.map((key) => `/images/${key}.webp`);

export function SectionHead({ title, to, action, children }) {
  return (
    <div className="section-head">
      <div><h2>{title}</h2>{children && <p>{children}</p>}</div>
      {to && <Link to={to} className="see-all">{action}<Icon name="chevron" /></Link>}
    </div>
  );
}

export function Chips({ label, options, value, onChange }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map(([key, name]) => (
        <button key={key} type="button" className="chip" aria-pressed={key === value} onClick={() => onChange(key)}>{name}</button>
      ))}
    </div>
  );
}

/** Tab behaviour with arrow keys. Returns props for the tab list, each tab and each panel. */
export function useTabs(count, id) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const onKeyDown = (e) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const next = move ? (active + move + count) % count : { Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };
  return {
    active,
    setActive,
    list: { role: 'tablist', onKeyDown },
    tab: (i) => ({
      ref: (el) => { refs.current[i] = el; }, type: 'button', role: 'tab', id: `${id}-tab-${i}`, 'aria-controls': `${id}-panel-${i}`,
      'aria-selected': i === active, tabIndex: i === active ? 0 : -1, onClick: () => setActive(i),
    }),
    panel: (i) => ({ role: 'tabpanel', id: `${id}-panel-${i}`, 'aria-labelledby': `${id}-tab-${i}`, hidden: i !== active }),
  };
}

export function Loading() {
  return <p className="state" role="status">Bringing it from the farm…</p>;
}

export function Problem({ error, onRetry }) {
  return (
    <div className="state" role="alert">
      <p>{error.message}</p>
      <button className="btn" onClick={onRetry}>Try again</button>
    </div>
  );
}

/** Shows children once data has arrived, otherwise a loading or error message. */
export function Await({ result, children }) {
  if (result.data) return children(result.data);
  return result.error ? <Problem error={result.error} onRetry={result.reload} /> : <Loading />;
}

export function Breadcrumbs({ trail }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map(([name, path], i) => (
          <li key={path}>{i < trail.length - 1 ? <Link to={path}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
