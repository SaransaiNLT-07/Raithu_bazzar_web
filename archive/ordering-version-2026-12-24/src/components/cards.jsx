import { useState } from 'react';
import { Link } from 'react-router';
import { product as copy } from '../content/journey.js';
import { defaultVariant, money } from '../lib/format.js';
import { useStore } from '../lib/store.jsx';

/** Adds to the basket and lets the farmer say thanks. */
export function useAddToCart() {
  const { add, notify } = useStore();
  const [busy, setBusy] = useState(false);
  const run = async (product, variant, quantity = 1) => {
    setBusy(true);
    try {
      await add(product, variant, quantity);
      notify(copy.happy, { basket: true });
      return true;
    } catch (error) {
      notify(error.message);
      return false;
    } finally {
      setBusy(false);
    }
  };
  return [run, busy];
}

export function ProductCard({ product }) {
  const [variantId, setVariantId] = useState(() => defaultVariant(product)?.id);
  const [addToCart, busy] = useAddToCart();
  const variant = product.variants.find((v) => v.id === variantId) ?? defaultVariant(product);
  const path = `/products/${product.slug}`;

  return (
    <article className="product-card">
      <Link to={path} className="photo" tabIndex={-1} aria-hidden="true">
        {product.image && <img src={product.image} alt="" width="400" height="400" loading="lazy" />}
        {product.is_in_field && <span className="tag">Still in the field</span>}
        {!product.is_in_field && product.is_new_harvest && <span className="tag">New harvest</span>}
      </Link>
      <h3><Link to={path}>{product.name}</Link></h3>
      <p className="origin">{product.source_label}</p>
      <p className="blurb">{product.short_description}</p>
      {product.rating.count > 0 && (
        <p className="rating"><span aria-hidden="true">★</span> {product.rating.average} out of 5 ({product.rating.count})</p>
      )}
      {variant && (
        <div className="buy-line">
          {product.variants.length > 1 ? (
            <select aria-label={`Pack size for ${product.name}`} value={variant.id} onChange={(e) => setVariantId(Number(e.target.value))}>
              {product.variants.map((v) => <option key={v.id} value={v.id}>{v.pack_size}</option>)}
            </select>
          ) : <span className="pack">{variant.pack_size}</span>}
          <span className="price">{money(variant.price)}{variant.mrp > variant.price && <s>{money(variant.mrp)}</s>}</span>
        </div>
      )}
      <div className="actions">
        <Link className="btn quiet" to={path} aria-label={`View ${product.name}`}>View Product</Link>
        {!product.is_in_field && variant && (
          <button className="btn" disabled={busy || !variant.in_stock} onClick={() => addToCart(product, variant)}>
            {variant.in_stock ? 'Add to Cart' : 'Out of stock'}
          </button>
        )}
      </div>
    </article>
  );
}

export function FarmerCard({ farmer }) {
  return (
    <Link className="farmer-card" to={`/farmers/${farmer.slug}`}>
      {farmer.photo
        ? <img src={farmer.photo} alt={`${farmer.display_name}, ${farmer.region}`} width="320" height="320" loading="lazy" />
        : <span className="initials">{farmer.initials}</span>}
      <h3>{farmer.display_name}</h3>
      <p>{farmer.region}</p>
      <p className="crops">{farmer.crops.join(', ')}</p>
    </Link>
  );
}

export function CategoryGrid({ categories, messages }) {
  return (
    <ul className="category-grid">
      {categories.map((c) => (
        <li key={c.slug}>
          <Link to={`/category/${c.slug}`}>
            {c.image && <img src={c.image} alt={`${c.name} from Raithu Bazar farmers`} width="400" height="400" loading="lazy" />}
            <h3>{c.name}</h3>
            {messages[c.slug] && <p>{messages[c.slug]}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
