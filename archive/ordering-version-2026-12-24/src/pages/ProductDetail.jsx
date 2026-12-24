import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ProductCard, useAddToCart } from '../components/cards.jsx';
import { Breadcrumbs, FarmerSays, Loading, Problem, Stepper } from '../components/ui.jsx';
import { product as copy } from '../content/journey.js';
import { api } from '../lib/api.js';
import { useApi } from '../lib/data.jsx';
import { date, defaultVariant, money } from '../lib/format.js';
import Seo from '../seo/Seo.jsx';
import { productKeywords } from '../seo/keywords.js';
import { breadcrumbs, productSchema } from '../seo/schema.js';
import NotFound from './NotFound.jsx';

function DeliveryCheck() {
  const [result, setResult] = useState(null);
  const check = async (e) => {
    e.preventDefault();
    const pin = new FormData(e.target).get('pin').trim();
    if (!/^\d{6}$/.test(pin)) return setResult({ message: 'Enter a 6-digit PIN code.' });
    try {
      const r = await api.get(`/serviceability/?pincode=${pin}`);
      setResult({ message: r.area ? `We deliver to ${r.area.area_name}. ${r.area.delivery_window}.` : r.message });
    } catch (error) {
      setResult({ message: error.message });
    }
    return undefined;
  };
  return (
    <form className="pin-check" onSubmit={check} noValidate>
      <label htmlFor="pin">Do we deliver to you?</label>
      <div>
        <input id="pin" name="pin" inputMode="numeric" maxLength="6" placeholder="PIN code" autoComplete="postal-code" />
        <button className="btn quiet">Check</button>
      </div>
      <p role="status">{result?.message}</p>
    </form>
  );
}

/** The product's journey. Each part appears only when the backend has the facts for it. */
function Story({ product }) {
  const trace = product.traceability;
  const farmers = product.farmers ?? [];
  const steps = [
    farmers.length > 0 && ['Grown', (
      <>
        {farmers.map((f, i) => (
          <span key={f.slug}>{i > 0 && ', '}<Link to={`/farmers/${f.slug}`}>{f.display_name}</Link> in {f.region}</span>
        ))}
        {product.source_description && <p>{product.source_description}</p>}
      </>
    )],
    trace?.source_lots.length > 0 && ['Harvested', [...new Set(trace.source_lots.map((l) => [l.variety || l.crop, l.season].filter(Boolean).join(', ')))].join('; ')],
    (product.processing_details || trace?.milling) && ['Processed', (
      <>
        {product.processing_details}
        {trace?.milling && <p>{trace.milling.process}{trace.milling.completed_on && `, completed ${date(trace.milling.completed_on)}`}</p>}
      </>
    )],
    trace?.quality_checks.length > 0 && ['Checked', trace.quality_checks.map((q) => (
      <p key={q.type + q.checked_on}>{q.type}: {q.result_label.toLowerCase()} on {date(q.checked_on)}{q.parameters && `. ${q.parameters}`}</p>
    ))],
    trace && ['Packed', `${date(trace.packed_on)}, batch ${trace.batch_code}. Best before ${date(trace.best_before)}.`],
  ].filter(Boolean);

  return (
    <section className="section story-section">
      <h2>{copy.title}</h2>
      <FarmerSays pose="present">{copy.says}</FarmerSays>
      <ol className="journey">
        {steps.map(([name, body]) => <li key={name}><h3>{name}</h3><div>{body}</div></li>)}
      </ol>
    </section>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { data: product, error, reload } = useApi(`/products/${slug}/`);
  if (error?.status === 404) return <NotFound what="product" />;
  if (!product) return <div className="wrap page">{error ? <Problem error={error} onRetry={reload} /> : <Loading />}</div>;
  return <Detail key={slug} product={product} />;
}

function Detail({ product }) {
  const [variantId, setVariantId] = useState(() => defaultVariant(product)?.id);
  const [quantity, setQuantity] = useState(1);
  const [addToCart, busy] = useAddToCart();
  const navigate = useNavigate();
  const variant = product.variants.find((v) => v.id === variantId) ?? defaultVariant(product);
  const canBuy = variant?.in_stock && !product.is_in_field;
  const trail = [['Home', '/'], [product.category.name, `/category/${product.category.slug}`], [product.name, `/products/${product.slug}`]];
  const facts = [
    ['Variety', product.variety], ['Ingredients', product.ingredients], ['Allergens', product.allergens],
    ['Shelf life', product.shelf_life], ['Storage', product.storage_instructions], ['Label', product.label_info],
  ].filter(([, v]) => v);

  return (
    <div className="wrap page">
      <Seo
        title={`Buy ${product.name} Online${variant ? ` from ${money(Math.min(...product.variants.map((v) => v.price)))}` : ''} | Raithu Bazar`}
        description={`${product.short_description} ${product.source_label}. Available in ${product.variants.map((v) => v.pack_size).join(', ')}.`}
        keywords={productKeywords(product)}
        path={`/products/${product.slug}`}
        image={product.image ?? undefined}
        jsonLd={[productSchema(product), breadcrumbs(trail)]}
      />
      <Breadcrumbs trail={trail} />
      <div className="product-detail">
        {product.image && <img src={product.image} alt={`${product.name}. ${product.source_label}`} width="640" height="640" fetchPriority="high" />}
        <div>
          <h1>{product.name}</h1>
          <p className="origin">{product.source_label}</p>
          {product.rating.count > 0 && (
            <p className="rating"><span aria-hidden="true">★</span> {product.rating.average} out of 5, <a href="#reviews">{product.rating.count} {product.rating.count === 1 ? 'review' : 'reviews'}</a></p>
          )}
          <p className="intro">{product.short_description}</p>

          {variant && (
            <>
              <fieldset className="packs">
                <legend>Pack size</legend>
                {product.variants.map((v) => (
                  <label key={v.id}>
                    <input type="radio" name="pack" checked={v.id === variant.id} onChange={() => { setVariantId(v.id); setQuantity(1); }} />
                    <span>{v.pack_size}</span>
                  </label>
                ))}
              </fieldset>
              <p className="big-price">
                {money(variant.price)}
                {variant.mrp > variant.price && <> <s>MRP {money(variant.mrp)}</s></>}
                {variant.unit_price_per_kg && <small>{money(variant.unit_price_per_kg)} per kg, taxes included</small>}
              </p>
            </>
          )}

          {product.is_in_field && <p className="note">This one is still growing in the field. You can order it after the harvest.</p>}
          {!product.is_in_field && !canBuy && <p className="note">This pack is out of stock right now.</p>}
          {canBuy && (
            <div className="actions">
              <Stepper label="Quantity" value={quantity} max={Math.min(50, variant.available)} onChange={setQuantity} />
              <button className="btn quiet" disabled={busy} onClick={() => addToCart(product, variant, quantity)}>Add to Cart</button>
              <button className="btn" disabled={busy} onClick={async () => { if (await addToCart(product, variant, quantity)) navigate('/cart'); }}>Buy Now</button>
            </div>
          )}
          <DeliveryCheck />
        </div>
      </div>

      <Story product={product} />

      <section className="section two-col">
        <div>
          <h2>On the pack</h2>
          <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        {product.certificates.length > 0 && (
          <div>
            <h2>Certificates</h2>
            <ul className="plain">
              {product.certificates.map((c) => (
                <li key={c.certificate_number}>
                  <strong>{c.document ? <a href={c.document}>{c.title}</a> : c.title}</strong><br />
                  {c.issuer}. {c.scope}. Valid until {date(c.valid_until)}.
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {product.reviews.length > 0 && (
        <section className="section" id="reviews">
          <h2>What customers say</h2>
          <ul className="reviews">
            {product.reviews.map((r) => (
              <li key={r.id}>
                <p className="rating"><span aria-hidden="true">★</span> {r.rating} out of 5</p>
                {r.comment && <p>{r.comment}</p>}
                <p className="origin">{r.author}, {date(r.created_at)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {product.related.length > 0 && (
        <section className="section">
          <h2>More {product.category.name.toLowerCase()} from our farmers</h2>
          <div className="product-grid">{product.related.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </div>
  );
}
