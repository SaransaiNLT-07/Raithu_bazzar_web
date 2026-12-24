import { Link } from 'react-router';
import Icon from './Icon.jsx';

export function ProductCard({ product }) {
  return (
    <Link className="card product-card" to={`/products/${product.slug}`}>
      <span className="photo">
        {product.image && <img src={product.image} alt={product.name} width="400" height="400" loading="lazy" />}
        {product.is_in_field ? <span className="tag">In the field</span> : product.is_new_harvest && <span className="tag">New harvest</span>}
      </span>
      <h3>{product.name}</h3>
      <p>{product.source_label}</p>
    </Link>
  );
}

export function FarmerPhoto({ farmer, size = 400, eager }) {
  return farmer.photo
    ? <img src={farmer.photo} alt={`${farmer.display_name}, ${farmer.region}`} width={size} height={size} loading={eager ? undefined : 'lazy'} />
    : <span className="initials" aria-hidden="true">{farmer.initials}</span>;
}

export function FarmerCard({ farmer }) {
  return (
    <Link className="farmer-card" to={`/farmers/${farmer.slug}`}>
      <FarmerPhoto farmer={farmer} />
      <span className="over">
        <h3>{farmer.display_name}</h3>
        <span className="place"><Icon name="location" />{farmer.region}</span>
        <span className="crops">{farmer.crops.join(', ')}</span>
      </span>
    </Link>
  );
}

/** The app's "Grown by" strip. */
export function GrownBy({ farmer }) {
  return (
    <Link className="grown-by" to={`/farmers/${farmer.slug}`}>
      <FarmerPhoto farmer={farmer} size={56} />
      <span><small>Grown by</small><strong>{farmer.display_name}</strong><span>{farmer.village}, {farmer.district}</span></span>
      <Icon name="chevron" />
    </Link>
  );
}
