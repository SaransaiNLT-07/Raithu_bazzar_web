import { useState } from 'react';
import { Link } from 'react-router';
import { CheckoutProgress, FarmerSays, Loading, Problem, Stepper, Totals } from '../components/ui.jsx';
import { cart as copy } from '../content/journey.js';
import { money } from '../lib/format.js';
import { useStore } from '../lib/store.jsx';
import Seo from '../seo/Seo.jsx';

export default function Cart() {
  const { ready, cart, cartError, loadCart, setQuantity, notify } = useStore();
  const [busy, setBusy] = useState(false);
  const change = async (id, quantity) => {
    setBusy(true);
    try { await setQuantity(id, quantity); } catch (error) { notify(error.message); } finally { setBusy(false); }
  };

  let body;
  if (!cart && cartError) body = <Problem error={cartError} onRetry={loadCart} />;
  else if (!ready || !cart) body = <Loading label="Fetching your basket…" />;
  else if (!cart.items.length) {
    body = (
      <>
        <h1>Your basket is empty</h1>
        <FarmerSays pose="present">Nothing in here yet. Come, let me show you what the farm has today!</FarmerSays>
        <p className="actions"><Link className="btn" to="/products">Explore Our Products</Link></p>
      </>
    );
  } else {
    body = (
      <>
        <h1>{copy.title}</h1>
        <FarmerSays pose="basket" lead={copy.lead}>{copy.says}</FarmerSays>
        <div className="checkout-cols">
          <div>
            <ul className="lines">
              {cart.items.map((l) => (
                <li key={l.id}>
                  {l.product.image && <img src={l.product.image} alt="" width="96" height="96" />}
                  <div className="line-info">
                    <Link to={`/products/${l.product.slug}`}>{l.product.name}</Link>
                    <p>{l.variant.pack_size}, {money(l.unit_price)} each</p>
                    <div className="line-controls">
                      <Stepper label={`Quantity of ${l.product.name}`} value={l.quantity} max={Math.min(50, l.available)} disabled={busy} onChange={(q) => change(l.id, q)} />
                      <button className="link" disabled={busy} onClick={() => change(l.id, 0)} aria-label={`Remove ${l.product.name}`}>Remove</button>
                    </div>
                  </div>
                  <strong>{money(l.line_total)}</strong>
                </li>
              ))}
            </ul>
            <p className="happy">{copy.happy}</p>
          </div>
          <Totals quote={cart}>
            {cart.problems.map((p) => <p key={p} className="warn">{p}</p>)}
            <Link className="btn wide" to="/checkout/address">Proceed to Checkout</Link>
            <Link className="btn quiet wide" to="/products">Continue Shopping</Link>
          </Totals>
        </div>
      </>
    );
  }
  return (
    <div className="wrap page">
      <Seo title="Your Farm Basket | Raithu Bazar" path="/cart" noindex />
      <CheckoutProgress step={0} />
      {body}
    </div>
  );
}
