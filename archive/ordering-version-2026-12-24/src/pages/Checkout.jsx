import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router';
import { CheckoutProgress, FarmerSays, Loading, Problem, Totals } from '../components/ui.jsx';
import { address as addressCopy, payment as paymentCopy, summary as summaryCopy } from '../content/journey.js';
import { api } from '../lib/api.js';
import { useApi } from '../lib/data.jsx';
import { money } from '../lib/format.js';
import { useStore } from '../lib/store.jsx';
import Seo from '../seo/Seo.jsx';

const CHOSEN = 'rb.address';

/** Loads something for the signed-in customer (never kept in the shared page cache). */
export function usePrivate(load, deps) {
  const [state, setState] = useState({ data: null, error: null });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(load, deps);
  const reload = useCallback(() => {
    run().then((data) => setState({ data, error: null }), (error) => setState({ data: null, error }));
  }, [run]);
  useEffect(reload, [reload]);
  return { ...state, reload };
}

export function RequireUser({ children }) {
  const { ready, user } = useStore();
  const { pathname, search } = useLocation();
  if (!ready) return <Loading label="One moment…" />;
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(pathname + search)}`} replace />;
  return children;
}

function Step({ step, title, path, children }) {
  return (
    <div className="wrap page">
      <Seo title={`${title} | Raithu Bazar`} path={path} noindex />
      <CheckoutProgress step={step} />
      <RequireUser>{children}</RequireUser>
    </div>
  );
}

// ------------------------------------------------------------------ Address
export const AddressStep = () => <Step step={1} title="Delivery Address" path="/checkout/address"><Address /></Step>;

const FIELDS = [
  { name: 'recipient', label: 'Full name', autoComplete: 'name', required: true },
  { name: 'phone', label: 'Mobile', autoComplete: 'tel-national', inputMode: 'numeric', maxLength: 10, required: true, pattern: /^[6-9]\d{9}$/, hint: 'Enter a 10-digit mobile number.' },
  { name: 'email', label: 'Email (optional)', type: 'email', autoComplete: 'email', pattern: /^\S+@\S+\.\S+$/, hint: 'Check this email address.' },
  { name: 'pincode', label: 'PIN code', autoComplete: 'postal-code', inputMode: 'numeric', maxLength: 6, required: true, pattern: /^\d{6}$/, hint: 'Enter a 6-digit PIN code.' },
  { name: 'line1', label: 'House/flat number', autoComplete: 'address-line1', required: true },
  { name: 'line2', label: 'Street/locality', autoComplete: 'address-line2', required: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2', required: true },
  { name: 'state', label: 'State', autoComplete: 'address-level1', required: true },
];

function Address() {
  const { user } = useStore();
  const navigate = useNavigate();
  const { data: saved, error, reload } = usePrivate(() => api.get('/addresses/'), []);
  const [adding, setAdding] = useState(false);
  const [chosen, setChosen] = useState(null);
  if (!saved) return error ? <Problem error={error} onRetry={reload} /> : <Loading />;

  const go = (id) => {
    sessionStorage.setItem(CHOSEN, id);
    navigate('/checkout/summary');
  };
  const selected = saved.find((a) => a.id === chosen) ?? saved.find((a) => a.is_default) ?? saved[0];
  return (
    <>
      <h1>{addressCopy.title}</h1>
      <FarmerSays pose="namaste" lead={addressCopy.lead}>{addressCopy.says}</FarmerSays>
      {saved.length > 0 && !adding ? (
        <div className="form">
          <fieldset className="choices">
            <legend>Your saved addresses</legend>
            {saved.map((a) => (
              <label key={a.id}>
                <input type="radio" name="address" checked={a.id === selected.id} disabled={!a.is_serviceable} onChange={() => setChosen(a.id)} />
                <span><strong>{a.recipient}</strong>, {a.phone}<br />{a.full_text}{!a.is_serviceable && <em> We don’t deliver to this PIN code yet.</em>}</span>
              </label>
            ))}
          </fieldset>
          <div className="actions">
            <button className="btn" disabled={!selected.is_serviceable} onClick={() => go(selected.id)}>Deliver here</button>
            <button className="btn quiet" onClick={() => setAdding(true)}>Add a new address</button>
          </div>
        </div>
      ) : <AddressForm user={user} first={!saved.length} onSaved={go} onCancel={saved.length ? () => setAdding(false) : null} />}
      <p className="happy">{addressCopy.happy}</p>
    </>
  );
}

function AddressForm({ user, first, onSaved, onCancel }) {
  const { updateUser } = useStore();
  const [values, setValues] = useState({
    recipient: user.name ?? '', phone: user.mobile ?? '', email: user.email ?? '', pincode: '', line1: '', line2: '', city: '', state: '', instructions: '',
  });
  const [errors, setErrors] = useState({});
  const [area, setArea] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setArea(null);
    if (!/^\d{6}$/.test(values.pincode)) return undefined;
    let live = true;
    api.get(`/serviceability/?pincode=${values.pincode}`).then((r) => {
      if (!live) return;
      setArea(r);
      if (r.area) setValues((v) => ({ ...v, city: v.city || r.area.city, state: v.state || r.area.state }));
    }).catch(() => {}); // the server checks the PIN again when saving the order
    return () => { live = false; };
  }, [values.pincode]);

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    for (const f of FIELDS) {
      const v = values[f.name].trim();
      if (f.required && !v) found[f.name] = 'Please fill this in.';
      else if (v && f.pattern && !f.pattern.test(v)) found[f.name] = f.hint;
    }
    if (area && !area.serviceable) found.pincode = area.message;
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${FIELDS.find((f) => found[f.name]).name}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const { email, ...address } = values;
      const profile = {};
      if (email.trim() && email.trim() !== user.email) profile.email = email.trim();
      if (!user.name) profile.name = address.recipient.trim();
      if (Object.keys(profile).length) updateUser(await api.patch('/me/', profile));
      const created = await api.post('/addresses/', { ...address, address_type: 'HOME', is_default: first });
      onSaved(created.id);
    } catch (error) {
      setErrors({ ...error.fields, form: error.message });
      setBusy(false);
    }
  };

  return (
    <form className="form grid" onSubmit={submit} noValidate>
      {FIELDS.map(({ name, label, required, pattern, hint, ...input }) => (
        <label key={name} htmlFor={`f-${name}`}>{label}
          <input
            id={`f-${name}`} name={name} value={values[name]} {...input} aria-required={required}
            aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `e-${name}` : undefined}
            onChange={(e) => {
              setValues((v) => ({ ...v, [name]: e.target.value }));
              setErrors(({ [name]: _, ...rest }) => rest);
            }}
          />
          {errors[name] && <span className="warn" id={`e-${name}`}>{errors[name]}</span>}
          {name === 'pincode' && area && !errors.pincode && <span className={area.serviceable ? 'ok' : 'warn'}>{area.message}</span>}
        </label>
      ))}
      <label className="full">Delivery instructions (optional)
        <textarea rows="3" value={values.instructions} onChange={(e) => setValues((v) => ({ ...v, instructions: e.target.value }))} />
      </label>
      {errors.form && <p className="warn full" role="alert">{errors.form}</p>}
      <div className="actions full">
        <button className="btn" disabled={busy}>Save Address &amp; Continue</button>
        {onCancel && <button type="button" className="btn quiet" onClick={onCancel}>Use a saved address</button>}
      </div>
    </form>
  );
}

// ------------------------------------------------------------------ Order summary
const quoteFor = async () => {
  const id = sessionStorage.getItem(CHOSEN);
  const [quote, addresses] = await Promise.all([api.get(`/checkout/quote/${id ? `?address=${id}` : ''}`), api.get('/addresses/')]);
  return { quote, address: addresses.find((a) => a.id === quote.address_id) };
};

export const SummaryStep = () => <Step step={2} title="Order Summary" path="/checkout/summary"><Summary /></Step>;

function Summary() {
  const { data, error, reload } = usePrivate(quoteFor, []);
  if (!data) return error ? <Problem error={error} onRetry={reload} /> : <Loading />;
  const { quote, address } = data;
  if (!quote.items.length) return <Navigate to="/cart" replace />;
  if (!address) return <Navigate to="/checkout/address" replace />;
  return (
    <>
      <h1>{summaryCopy.title}</h1>
      <FarmerSays pose="basket" lead={summaryCopy.lead}>{summaryCopy.says}</FarmerSays>
      <div className="checkout-cols">
        <div>
          <h2>Your products <Link to="/cart">Change</Link></h2>
          <ul className="lines">
            {quote.items.map((l) => (
              <li key={l.id}>
                {l.product.image && <img src={l.product.image} alt="" width="72" height="72" />}
                <div className="line-info"><span>{l.product.name}</span><p>{l.variant.pack_size} × {l.quantity}</p></div>
                <strong>{money(l.line_total)}</strong>
              </li>
            ))}
          </ul>
          <h2>Delivery address <Link to="/checkout/address">Change</Link></h2>
          <p><strong>{address.recipient}</strong>, {address.phone}<br />{address.full_text}</p>
          {address.instructions && <p>Instructions: {address.instructions}</p>}
          {quote.service_area?.delivery_window && <><h2>Estimated delivery</h2><p>{quote.service_area.delivery_window}</p></>}
          <p className="happy">{summaryCopy.happy}</p>
        </div>
        <Totals quote={quote}>
          {quote.problems.map((p) => <p key={p} className="warn">{p}</p>)}
          {quote.ok
            ? <Link className="btn wide" to="/checkout/payment">Continue to Payment</Link>
            : <Link className="btn wide" to="/cart">Update your cart</Link>}
        </Totals>
      </div>
    </>
  );
}

// ------------------------------------------------------------------ Payment
export const PaymentStep = () => <Step step={3} title="Payment" path="/checkout/payment"><Payment /></Step>;

function Payment() {
  const { loadCart } = useStore();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const number = params.get('order'); // set once the order exists, so a retry never creates a second one
  const { data: config, error: configError, reload: reloadConfig } = useApi('/config/');
  const { data, error, reload } = usePrivate(
    async () => (number ? { order: await api.get(`/orders/${number}/`) } : quoteFor()), [number],
  );
  const [method, setMethod] = useState(paymentCopy.methods[0]);
  const [agreed, setAgreed] = useState(false);
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);

  const failure = error ?? (config ? null : configError);
  if (failure) return <Problem error={failure} onRetry={() => { reload(); reloadConfig(); }} />;
  if (!data || !config) return <Loading />;
  const { order, quote, address } = data;
  if (order?.is_paid) return <Navigate to={`/order-confirmed/${order.order_number}`} replace />;
  if (order && !order.can_pay && !busy) return <Navigate to={`/orders/${order.order_number}`} replace />;
  if (quote && (!quote.ok || !address)) return <Navigate to="/checkout/summary" replace />;

  const demo = config.payments.demo_mode;
  const pay = async () => {
    if (!agreed) return setProblem('Please accept the cancellation and refund policy to continue.');
    setBusy(true);
    setProblem('');
    try {
      let payment;
      if (order) payment = await api.post(`/orders/${order.order_number}/payment/`);
      else {
        ({ payment } = await api.post('/checkout/', { address: address.id, accept_policy: true }));
        setParams({ order: payment.order_number }, { replace: true });
      }
      // Razorpay checkout plugs in here: open it with `payment`, then POST its result to
      // /payments/razorpay/verify/ (or /payments/razorpay/failed/). Until then only test mode can pay.
      if (!payment.demo_mode) throw new Error('Online payment is not available yet. Your order is saved under My Orders.');
      await api.post(`/orders/${payment.order_number}/demo-pay/`, { outcome: 'success' });
      sessionStorage.removeItem(CHOSEN);
      navigate(`/order-confirmed/${payment.order_number}`, { replace: true });
      loadCart();
    } catch (e) {
      setProblem(e.message);
      setBusy(false);
    }
    return undefined;
  };

  return (
    <>
      <h1>{paymentCopy.title}</h1>
      <FarmerSays pose="namaste" lead={paymentCopy.lead}>{paymentCopy.says}</FarmerSays>
      <div className="checkout-cols">
        <div className="form">
          <fieldset className="choices">
            <legend>Payment method</legend>
            {paymentCopy.methods.map((m) => (
              <label key={m}><input type="radio" name="method" checked={m === method} onChange={() => setMethod(m)} /><span>{m}</span></label>
            ))}
          </fieldset>
          <label className="check">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span>I accept the <a href={config.pages.refunds} target="_blank" rel="noreferrer">cancellation and refund policy</a></span>
          </label>
          <p className="trust">{paymentCopy.trust}</p>
        </div>
        <Totals quote={quote ?? { ...order, service_area: {} }}>
          {demo
            ? <p className="note">Test mode: no money will be taken.</p>
            : <p className="note">Online payment opens soon. You can’t place an order just yet.</p>}
          {problem && <p className="warn" role="alert">{problem}</p>}
          <button className="btn wide" disabled={busy || !demo} onClick={pay}>{busy ? 'Placing your order…' : 'Pay Securely & Place Order'}</button>
        </Totals>
      </div>
    </>
  );
}
