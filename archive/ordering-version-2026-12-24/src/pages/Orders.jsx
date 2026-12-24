import { Link, useParams } from 'react-router';
import { CheckoutProgress, FarmerSays, Loading, Problem, Totals } from '../components/ui.jsx';
import { confirmation as copy } from '../content/journey.js';
import { api } from '../lib/api.js';
import { date, dateTime, money } from '../lib/format.js';
import { useStore } from '../lib/store.jsx';
import Seo from '../seo/Seo.jsx';
import { RequireUser, usePrivate } from './Checkout.jsx';
import NotFound from './NotFound.jsx';

function useOrder() {
  const { number } = useParams();
  return usePrivate(() => api.get(`/orders/${encodeURIComponent(number)}/`), [number]);
}

function OrderBody({ order, children }) {
  return (
    <div className="checkout-cols">
      <div>
        <dl className="facts">
          <div><dt>Order ID</dt><dd>{order.order_number}</dd></div>
          <div><dt>Payment</dt><dd>{order.payment_status_label}</dd></div>
          {order.delivery_window && <div><dt>Estimated delivery</dt><dd>{order.delivery_window}</dd></div>}
          <div><dt>Deliver to</dt><dd>{order.recipient}, {order.phone}<br />{order.address_text}</dd></div>
        </dl>
        <h2>Your products</h2>
        <ul className="lines">
          {order.items.map((i) => (
            <li key={i.id}>
              {i.image && <img src={i.image} alt="" width="72" height="72" />}
              <div className="line-info"><Link to={`/products/${i.product_slug}`}>{i.product_name}</Link><p>{i.pack_size} × {i.quantity}</p></div>
              <strong>{money(i.line_total)}</strong>
            </li>
          ))}
        </ul>
      </div>
      <Totals quote={{ ...order, service_area: {} }}>{children}</Totals>
    </div>
  );
}

export const Confirmation = () => (
  <div className="wrap page">
    <Seo title="Order Confirmation | Raithu Bazar" path="/order-confirmed" noindex />
    <CheckoutProgress step={4} />
    <RequireUser><Confirmed /></RequireUser>
  </div>
);

function Confirmed() {
  const { data: order, error, reload } = useOrder();
  if (error?.status === 404) return <NotFound what="order" />;
  if (!order) return error ? <Problem error={error} onRetry={reload} /> : <Loading />;
  if (!order.is_paid) {
    return (
      <>
        <h1>This order isn’t confirmed yet</h1>
        <p className="intro">Payment status: {order.payment_status_label}.</p>
        <p className="actions"><Link className="btn" to={`/orders/${order.order_number}`}>See this order</Link></p>
      </>
    );
  }
  return (
    <>
      <h1>{copy.title}</h1>
      <FarmerSays pose="namaste" lead={copy.lead}>{copy.says}</FarmerSays>
      <OrderBody order={order}>
        <Link className="btn wide" to={`/orders/${order.order_number}`}>Track My Order</Link>
        <Link className="btn quiet wide" to="/products">Continue Shopping</Link>
      </OrderBody>
      <p className="happy">{copy.final}</p>
    </>
  );
}

export const OrderDetail = () => (
  <div className="wrap page">
    <Seo title="Track Your Order | Raithu Bazar" path="/orders" noindex />
    <RequireUser><Tracking /></RequireUser>
  </div>
);

function Tracking() {
  const { data: order, error, reload } = useOrder();
  if (error?.status === 404) return <NotFound what="order" />;
  if (!order) return error ? <Problem error={error} onRetry={reload} /> : <Loading />;
  return (
    <>
      <p><Link to="/orders">All my orders</Link></p>
      <h1>{order.status_label}</h1>
      {order.tracking.length > 0 && (
        <ol className="journey">
          {order.tracking.map((s) => (
            <li key={s.key} className={s.done ? '' : 'todo'} aria-current={s.current ? 'step' : undefined}>
              <h3>{s.label}</h3><div>{s.at ? dateTime(s.at) : s.done ? 'Done' : 'Not yet'}</div>
            </li>
          ))}
        </ol>
      )}
      {order.shipment?.tracking_reference && <p>{order.shipment.carrier} tracking number: {order.shipment.tracking_reference}</p>}
      <OrderBody order={order}>
        {order.can_pay && <Link className="btn wide" to={`/checkout/payment?order=${order.order_number}`}>Complete payment</Link>}
        <Link className="btn quiet wide" to="/products">Continue Shopping</Link>
      </OrderBody>
    </>
  );
}

export const Orders = () => (
  <div className="wrap page">
    <Seo title="My Orders | Raithu Bazar" path="/orders" noindex />
    <RequireUser><OrderList /></RequireUser>
  </div>
);

function OrderList() {
  const { signOut } = useStore();
  const { data, error, reload } = usePrivate(async () => {
    const orders = [];
    for (let page = 1, more = true; more; page += 1) {
      const res = await api.get(`/orders/?page=${page}`);
      orders.push(...res.results);
      more = Boolean(res.next);
    }
    return orders;
  }, []);
  return (
    <>
      <div className="title-row"><h1>My orders</h1><button className="link" onClick={signOut}>Sign out</button></div>
      {!data && (error ? <Problem error={error} onRetry={reload} /> : <Loading />)}
      {data?.length === 0 && (
        <>
          <FarmerSays pose="present">No orders yet, my friend. Come, let me show you what we have!</FarmerSays>
          <p className="actions"><Link className="btn" to="/products">Explore Our Products</Link></p>
        </>
      )}
      <ul className="lines">
        {data?.map((o) => (
          <li key={o.order_number}>
            {o.items_preview[0]?.image && <img src={o.items_preview[0].image} alt="" width="72" height="72" />}
            <div className="line-info">
              <Link to={`/orders/${o.order_number}`}>{o.items_preview.map((i) => i.product_name).join(', ')}</Link>
              <p>{o.status_label}, ordered {date(o.created_at)}</p>
            </div>
            <strong>{money(o.total)}</strong>
          </li>
        ))}
      </ul>
    </>
  );
}
