import { Link, NavLink, useParams, useSearchParams } from 'react-router';
import { ProductCard } from '../components/cards.jsx';
import { Breadcrumbs, FarmerSays, Loading, Problem } from '../components/ui.jsx';
import { categories as copy, categoryMessages, listing } from '../content/journey.js';
import { useApi } from '../lib/data.jsx';
import Seo from '../seo/Seo.jsx';
import { keywords } from '../seo/keywords.js';
import { breadcrumbs, itemList } from '../seo/schema.js';
import NotFound from './NotFound.jsx';

const SORTS = [['', 'Default'], ['popular', 'Popular'], ['new', 'New harvest'], ['price_asc', 'Price: low to high'], ['price_desc', 'Price: high to low']];

function useListing(category) {
  const [params, setParams] = useSearchParams();
  const query = new URLSearchParams();
  if (category) query.set('category', category);
  for (const key of ['q', 'sort', 'page']) if (params.get(key)) query.set(key, params.get(key));
  const qs = query.toString();
  const set = (changes) => setParams((old) => {
    const next = new URLSearchParams(old);
    for (const [k, v] of Object.entries(changes)) v ? next.set(k, v) : next.delete(k);
    return next;
  });
  return { params, set, result: useApi(`/products/${qs ? `?${qs}` : ''}`) };
}

function Toolbar({ params, set }) {
  const q = params.get('q') ?? '';
  return (
    <div className="toolbar">
      <form role="search" onSubmit={(e) => { e.preventDefault(); set({ q: new FormData(e.target).get('q').trim(), page: '' }); }}>
        <label htmlFor="q" className="sr">Search products</label>
        <input id="q" key={q} name="q" type="search" defaultValue={q} placeholder="Search rice, dal, farmer or village" />
        <button className="btn">Search</button>
      </form>
      <label>Sort by{' '}
        <select value={params.get('sort') ?? ''} onChange={(e) => set({ sort: e.target.value, page: '' })}>
          {SORTS.map(([v, name]) => <option key={v} value={v}>{name}</option>)}
        </select>
      </label>
    </div>
  );
}

function Results({ result, params, set }) {
  const { data, error, reload } = result;
  if (!data) return error ? <Problem error={error} onRetry={reload} /> : <Loading />;
  if (!data.results.length) {
    return (
      <div className="empty">
        <p>{params.get('q') ? `Nothing matches “${params.get('q')}”.` : 'Nothing here just yet.'} Try another name, or see everything from the farm.</p>
        <Link className="btn quiet" to="/products">Show all products</Link>
      </div>
    );
  }
  const page = Number(params.get('page')) || 1;
  return (
    <>
      <div className="product-grid">{data.results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      {(data.next || data.previous) && (
        <div className="actions after">
          {data.previous && <button className="btn quiet" onClick={() => set({ page: page > 2 ? String(page - 1) : '' })}>Previous page</button>}
          {data.next && <button className="btn quiet" onClick={() => set({ page: String(page + 1) })}>Next page</button>}
        </div>
      )}
    </>
  );
}

function CategoryTabs({ categories }) {
  return (
    <nav className="category-tabs" aria-label="Product categories">
      <NavLink to="/products" end>All</NavLink>
      {categories?.map((c) => <NavLink key={c.slug} to={`/category/${c.slug}`}>{c.name}</NavLink>)}
    </nav>
  );
}

export function Products() {
  const { params, set, result } = useListing();
  const { data: cats } = useApi('/categories/');
  const trail = [['Home', '/'], ['Shop products', '/products']];
  return (
    <div className="wrap page">
      <Seo
        title="Farm Products Online: Rice, Dals, Millets & Spices | Raithu Bazar"
        description="Shop rice, dals, millets and spices grown by Telangana farmers. Compare varieties, pack sizes and prices, and see which village each product comes from."
        keywords={keywords.products}
        path="/products"
        noindex={Boolean(params.get('q'))}
        jsonLd={[breadcrumbs(trail), ...(result.data ? [itemList('Farm products', result.data.results.map((p) => `/products/${p.slug}`))] : [])]}
      />
      <Breadcrumbs trail={trail} />
      <h1>{copy.title}</h1>
      <FarmerSays pose="present" lead={copy.lead}>{copy.says}</FarmerSays>
      <CategoryTabs categories={cats} />
      <h2>{listing.title}</h2>
      <p className="intro">{listing.says}</p>
      <Toolbar params={params} set={set} />
      <Results result={result} params={params} set={set} />
    </div>
  );
}

export function Category() {
  const { slug } = useParams();
  const { params, set, result } = useListing(slug);
  const { data: cats, error, reload } = useApi('/categories/');
  const category = cats?.find((c) => c.slug === slug);
  if (!cats) return <div className="wrap page">{error ? <Problem error={error} onRetry={reload} /> : <Loading />}</div>;
  if (!category) return <NotFound what="category" />;

  const trail = [['Home', '/'], ['Shop products', '/products'], [category.name, `/category/${slug}`]];
  const names = result.data?.results.slice(0, 3).map((p) => p.name).join(', ');
  return (
    <div className="wrap page">
      <Seo
        title={`Buy ${category.name} Online in Hyderabad | Raithu Bazar`}
        description={`Buy ${category.name.toLowerCase()} online from Telangana farmers${names ? `: ${names}` : ''}. See the village, pack sizes and price.`}
        keywords={keywords.category[slug] ?? [`buy ${category.name.toLowerCase()} online`]}
        path={`/category/${slug}`}
        image={category.image ?? undefined}
        noindex={Boolean(params.get('q'))}
        jsonLd={[breadcrumbs(trail), ...(result.data ? [itemList(category.name, result.data.results.map((p) => `/products/${p.slug}`))] : [])]}
      />
      <Breadcrumbs trail={trail} />
      <h1>{category.name} from Telangana farmers</h1>
      <FarmerSays pose="present" lead={categoryMessages[slug]}>{listing.says}</FarmerSays>
      <CategoryTabs categories={cats} />
      <Toolbar params={params} set={set} />
      <Results result={result} params={params} set={set} />
    </div>
  );
}
