import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { how } from '../content/site.js';
import { useApi } from '../lib/data.jsx';
import { date } from '../lib/format.js';
import { FarmerPhoto } from './cards.jsx';
import Icon from './Icon.jsx';
import { Await, useTabs } from './ui.jsx';

/** Home page: pick a step, see its photo and explanation. */
export function JourneyTabs() {
  const tabs = useTabs(how.steps.length, 'journey');
  return (
    <div className="journey-tabs">
      <div className="step-list" aria-label="Steps" {...tabs.list}>
        {how.steps.map((s, i) => (
          <button key={s.short} {...tabs.tab(i)}><span className="well"><Icon name={s.icon} /></span>{s.short}</button>
        ))}
      </div>
      <div className="step-stage">
        {how.steps.map((s, i) => (
          <div key={s.short} className="step-panel" {...tabs.panel(i)}>
            <img src={s.image} alt={s.alt} width="900" height="700" loading="lazy" />
            <div><h3>{s.title}</h3><p>{s.text}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** How we work page: the photo changes as each step scrolls past. */
export function JourneyScroll() {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.dataset.step));
    }, { rootMargin: '-50% 0px -50% 0px' });
    for (const li of list.current.children) seen.observe(li);
    return () => seen.disconnect();
  }, []);
  return (
    <div className="journey-scroll">
      <div className="sticky-photo" aria-hidden="true">
        {how.steps.map((s, i) => <img key={s.short} src={s.image} alt="" className={i === active ? 'on' : ''} width="900" height="900" />)}
      </div>
      <ol ref={list} style={{ '--done': active / (how.steps.length - 1) }}>
        {how.steps.map((s, i) => (
          <li key={s.short} data-step={i} className={i <= active ? 'reached' : ''}>
            <span className="well"><Icon name={s.icon} /></span>
            <div>
              <img src={s.image} alt={s.alt} width="900" height="700" loading="lazy" />
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** What the backend knows about a product's path, as [icon, label, content]. */
export function productSteps(product) {
  const trace = product.traceability;
  const farmers = product.farmers ?? [];
  const lots = trace?.source_lots ?? [];
  const harvest = [...new Set(lots.map((l) => [l.variety || l.crop, l.season].filter(Boolean).join(', ')))].join('; ');
  const processed = trace?.milling?.process || product.processing_details;
  return [
    farmers.length > 0 && ['people', 'Grown by', farmers.map((f, i) => (
      <span key={f.slug}>{i > 0 && ', '}<Link to={`/farmers/${f.slug}`}>{f.display_name}</Link> in {f.region}</span>
    ))],
    harvest && ['sunny', 'Harvest', harvest],
    processed && ['settings', 'Prepared', processed],
    trace && ['cube', 'Packed', `${date(trace.packed_on)}, batch ${trace.batch_code}`],
  ].filter(Boolean);
}

/** Pick a product and watch its path appear. */
export function FollowProduct({ products }) {
  const choices = products.filter((p) => !p.is_in_field && p.farmer);
  const [slug, setSlug] = useState(choices.find((p) => p.slug === 'sona-masoori-raw-rice')?.slug ?? choices[0]?.slug);
  const result = useApi(slug ? `/products/${slug}/` : null);
  if (!slug) return null;
  return (
    <div className="follow">
      <div className="follow-picks" role="group" aria-label="Choose a product">
        {choices.map((p) => (
          <button key={p.slug} type="button" aria-pressed={p.slug === slug} onClick={() => setSlug(p.slug)}>
            {p.image && <img src={p.image} alt="" width="52" height="52" loading="lazy" />}{p.name}
          </button>
        ))}
      </div>
      <div className="follow-path" aria-live="polite">
        <Await result={result}>
          {(product) => (
            <div key={product.slug}>
              <div className="follow-ends">
                {product.farmers?.[0] && <FarmerPhoto farmer={product.farmers[0]} size={120} />}
                <span className="line" />
                {product.image && <img src={product.image} alt={product.name} width="120" height="120" />}
              </div>
              <ol className="path">
                {productSteps(product).map(([icon, label, body]) => (
                  <li key={label}><span className="well"><Icon name={icon} /></span><div><small>{label}</small><p>{body}</p></div></li>
                ))}
              </ol>
              <Link className="see-all" to={`/products/${product.slug}`}>More about {product.name}<Icon name="chevron" /></Link>
            </div>
          )}
        </Await>
      </div>
    </div>
  );
}
