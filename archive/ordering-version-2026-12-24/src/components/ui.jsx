import { Link } from 'react-router';
import { money } from '../lib/format.js';
import Farmer from './Farmer.jsx';

/** The farmer with a speech bubble: a short greeting, then what he has to say. */
export function FarmerSays({ pose, lead, children }) {
  return (
    <div className="says">
      <Farmer pose={pose} bust />
      <div className="bubble">
        {lead && <strong>{lead}</strong>}
        <p>{children}</p>
      </div>
    </div>
  );
}

export function Loading({ label = 'Bringing it from the farm…' }) {
  return <p className="loading" role="status">{label}</p>;
}

export function Problem({ error, onRetry }) {
  return (
    <div className="problem" role="alert">
      <p>{error.message}</p>
      {onRetry && <button className="btn quiet" onClick={onRetry}>Try again</button>}
    </div>
  );
}

const STEPS = ['Cart', 'Address', 'Order summary', 'Payment', 'Confirmation'];
export function CheckoutProgress({ step }) {
  return (
    <ol className="progress" aria-label="Checkout progress">
      {STEPS.map((name, i) => (
        <li key={name} className={i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>
          <span>{name}</span>
        </li>
      ))}
    </ol>
  );
}

/** Subtotal, delivery and total. Delivery is only known once the server has a PIN code. */
export function Totals({ quote, children }) {
  const area = quote.service_area;
  return (
    <section className="totals" aria-label="Price details">
      <dl>
        <div><dt>Subtotal</dt><dd>{money(quote.subtotal)}</dd></div>
        {quote.discount > 0 && <div><dt>Discount</dt><dd>−{money(quote.discount)}</dd></div>}
        <div>
          <dt>Delivery</dt>
          <dd>{area ? (quote.delivery_fee > 0 ? money(quote.delivery_fee) : 'Free') : 'Shown after your address'}</dd>
        </div>
        <div className="grand"><dt>{!area ? 'Total before delivery' : quote.is_paid ? 'Total paid' : 'Total to pay'}</dt><dd>{money(quote.total)}</dd></div>
      </dl>
      {area?.free_delivery_above > quote.subtotal && quote.delivery_fee > 0 && (
        <p className="note">Free delivery on orders above {money(area.free_delivery_above)}.</p>
      )}
      {children}
    </section>
  );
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

export function Stepper({ value, max, onChange, label, disabled }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={disabled || value <= 1} aria-label="One less">−</button>
      <output>{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={disabled || value >= max} aria-label="One more">+</button>
    </div>
  );
}
