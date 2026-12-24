import { useState } from 'react';
import { NavLink, useParams } from 'react-router';
import { GrownBy, ProductCard } from '../components/cards.jsx';
import Icon from '../components/Icon.jsx';
import { productSteps } from '../components/Journey.jsx';
import { Await, Breadcrumbs, farmPhotos, PageHead } from '../components/ui.jsx';
import { products as copy } from '../content/site.js';
import { useApi } from '../lib/data.jsx';
import Seo from '../seo/Seo.jsx';
import { keywords, productKeywords } from '../seo/keywords.js';
import { breadcrumbs, itemList } from '../seo/schema.js';
import NotFound from './NotFound.jsx';

export default function Products() {
  const { slug } = useParams();
  const products = useApi('/products/?page_size=50');
  const categories = useApi('/categories/');
  const category = slug && categories.data?.find((c) => c.slug === slug);
  if (slug && categories.data && !category) return <NotFound what="product group" />;
  return (
    <Await result={categories}>
      {(cats) => <Await result={products}>{(data) => <Browser products={data.results} categories={cats} category={category} />}</Await>}
    </Await>
  );
}

function Browser({ products, categories, category }) {
  const [text, setText] = useState('');
  const inCategory = category ? products.filter((p) => p.category.slug === category.slug) : products;
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = inCategory.filter((p) => {
    const facts = [p.name, p.variety, p.category.name, p.source_label, p.farmer?.district].join(' ').toLowerCase();
    return words.every((w) => facts.includes(w));
  });
  const trail = [['Home', '/'], ['Products', '/products'], ...(category ? [[category.name, `/category/${category.slug}`]] : [])];
  const list = itemList(category?.name ?? 'Farm products', inCategory.map((p) => `/products/${p.slug}`));
  return (
    <div className="wrap page">
      {category ? (
        <Seo
          title={`${category.name} from Telangana Farmers | Raithu Bazar`}
          description={`${category.name} grown by Telangana farmers: ${inCategory.slice(0, 3).map((p) => p.name).join(', ')}. See who grew each one and where.`}
          keywords={keywords.category[category.slug] ?? [`${category.name.toLowerCase()} from Telangana farmers`]}
          path={`/category/${category.slug}`}
          image={category.image ?? undefined}
          jsonLd={[breadcrumbs(trail), list]}
        />
      ) : (
        <Seo
          title="Rice, Dals, Millets & Spices from Our Farmers | Raithu Bazar"
          description="See the rice, dals, millets and spices grown by Telangana farmers, with the variety, the village and the farmer behind each product."
          keywords={keywords.products}
          path="/products"
          jsonLd={[breadcrumbs(trail), list]}
        />
      )}
      <Breadcrumbs trail={trail} />
      <PageHead
        title={category ? `${category.name} from Telangana farmers` : copy.title}
        text={(category && copy.category[category.slug]) || copy.text}
        images={category ? inCategory.map((p) => p.image).filter(Boolean).slice(0, 3) : farmPhotos(copy.images)}
      />
      <div className="browse">
        <label className="search"><Icon name="search" /><span className="sr">Search products</span>
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Search rice, dal, farmers..." />
        </label>
        <nav className="chips" aria-label="Product types">
          <NavLink className="chip" to="/products" end>All</NavLink>
          {categories.map((c) => <NavLink key={c.slug} className="chip" to={`/category/${c.slug}`}>{c.name}</NavLink>)}
        </nav>
      </div>
      <p className="sr" role="status">{shown.length} products shown</p>
      {shown.length
        ? <div className="product-grid" key={category?.slug}>{shown.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        : <div className="state"><p>Nothing here matches “{text}”.</p><button className="btn" onClick={() => setText('')}>Clear search</button></div>}
    </div>
  );
}

export function ProductDetail() {
  const { slug } = useParams();
  const result = useApi(`/products/${slug}/`);
  if (result.error?.status === 404) return <NotFound what="product" />;
  return <Await result={result}>{(product) => <Detail product={product} />}</Await>;
}

function Detail({ product }) {
  const { category } = product;
  const trail = [['Home', '/'], ['Products', '/products'], [category.name, `/category/${category.slug}`], [product.name, `/products/${product.slug}`]];
  const facts = [
    ['Variety', product.variety], ['Pack sizes', product.variants.map((v) => v.pack_size).join(', ')], ['Ingredients', product.ingredients],
    ['Allergens', product.allergens], ['Shelf life', product.shelf_life], ['Storage', product.storage_instructions],
  ].filter(([, v]) => v);
  const steps = productSteps(product);
  return (
    <div className="wrap page">
      <Seo
        title={`${product.name}${product.farmer ? ` from ${product.farmer.district}` : ''} | Raithu Bazar`}
        description={`${product.short_description} ${product.source_label}. See its variety, how it is prepared and who grew it.`}
        keywords={productKeywords(product)}
        path={`/products/${product.slug}`}
        image={product.image ?? undefined}
        jsonLd={[breadcrumbs(trail)]}
      />
      <Breadcrumbs trail={trail} />
      <article className="product-detail">
        <div className="product-photo">{product.image && <img src={product.image} alt={`${product.name}. ${product.source_label}`} width="800" height="800" fetchPriority="high" />}</div>
        <div>
          <h1>{product.name}</h1>
          <p className="lead">{product.short_description}</p>
          {product.is_in_field && <p className="note"><Icon name="leaf" />This crop is still growing in the field.</p>}
          {(product.farmers ?? []).map((f) => <GrownBy key={f.slug} farmer={f} />)}
          <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </article>
      {steps.length > 1 && (
        <section className="section">
          <h2>Its journey</h2>
          <ol className="path wide">
            {steps.map(([icon, label, body]) => <li key={label}><span className="well"><Icon name={icon} /></span><div><small>{label}</small><p>{body}</p></div></li>)}
          </ol>
        </section>
      )}
      {product.related.length > 0 && (
        <section className="section">
          <h2>More {category.name.toLowerCase()}</h2>
          <div className="product-grid">{product.related.slice(0, 4).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </section>
      )}
    </div>
  );
}
