import { Link } from 'react-router';
import Farmer from '../components/Farmer.jsx';
import Field from '../components/Field.jsx';
import { CategoryGrid, FarmerCard, ProductCard } from '../components/cards.jsx';
import { FarmerSays, Loading, Problem } from '../components/ui.jsx';
import { brand, categories, categoryMessages, home, listing, meet } from '../content/journey.js';
import { useApi } from '../lib/data.jsx';
import Seo from '../seo/Seo.jsx';
import { keywords } from '../seo/keywords.js';
import { organization, website } from '../seo/schema.js';

export function MeetPoints() {
  return <ul className="points">{meet.points.map((p) => <li key={p}>{p}</li>)}</ul>;
}

export default function Home() {
  const { data, error, reload } = useApi('/home/');
  const picks = data ? [...new Map([...data.bestsellers, ...data.new_harvest].map((p) => [p.id, p])).values()]
    .filter((p) => !p.is_in_field).slice(0, 4) : [];

  return (
    <>
      <Seo
        title="Raithu Bazar | Farm-Direct Rice, Dals, Millets & Spices"
        description="Buy rice, dals, millets and spices from Telangana farmers you can meet by name. See where each product was grown and get it delivered to your home in Hyderabad."
        keywords={keywords.home}
        path="/"
        jsonLd={[organization(), website()]}
      />

      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1>{home.title}</h1>
            <p className="intro">{home.text}</p>
            <div className="actions">
              <Link className="btn big" to="/products">Explore Our Products</Link>
              <Link className="btn big quiet" to="/farmers">Meet Your Farmers</Link>
            </div>
            <p className="happy">{home.happy}</p>
          </div>
          <div className="hero-farmer">
            <div className="bubble"><p>{home.says}</p></div>
            <Farmer pose="wave" />
          </div>
        </div>
        <Field />
      </section>

      <section className="wrap split">
        <img src="/images/harvest.webp" alt="A farmer pouring freshly harvested paddy from a basket in a Telangana village" width="864" height="1156" loading="lazy" />
        <div>
          <h2>{meet.title}</h2>
          <FarmerSays pose="namaste" lead={meet.lead}>{meet.says}</FarmerSays>
          <MeetPoints />
          <Link className="btn" to="/products">Let’s Explore the Harvest</Link>
        </div>
      </section>

      {error && !data && <div className="wrap"><Problem error={error} onRetry={reload} /></div>}
      {!data && !error && <div className="wrap"><Loading /></div>}

      {data && (
        <>
          <section className="wrap section">
            <div className="section-head">
              <h2>{categories.title}</h2>
              <FarmerSays pose="present" lead={categories.lead}>{categories.says}</FarmerSays>
            </div>
            <CategoryGrid categories={data.categories} messages={categoryMessages} />
          </section>

          {data.featured_farmers.length > 0 && (
            <section className="farmers-band">
              <div className="wrap">
                <h2>The farmers behind your food</h2>
                <div className="farmer-row">
                  {data.featured_farmers.map((f) => <FarmerCard key={f.slug} farmer={f} />)}
                </div>
                <Link className="btn light" to="/farmers">Meet Your Farmers</Link>
              </div>
            </section>
          )}

          {picks.length > 0 && (
            <section className="wrap section">
              <div className="section-head">
                <h2>{listing.title}</h2>
                <FarmerSays pose="basket">{listing.says}</FarmerSays>
              </div>
              <div className="product-grid">{picks.map((p) => <ProductCard key={p.id} product={p} />)}</div>
              <p className="actions after"><Link className="btn" to="/products">Explore Our Products</Link></p>
            </section>
          )}
        </>
      )}

      <section className="brand-line">
        <img src="/images/fields.webp" alt="Farmers transplanting paddy at sunrise" width="864" height="1106" loading="lazy" />
        <p>{brand.line[0]}<br />{brand.line[1]}</p>
      </section>
    </>
  );
}
