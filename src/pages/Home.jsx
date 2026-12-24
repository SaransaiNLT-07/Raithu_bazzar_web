import { useState } from 'react';
import { Link } from 'react-router';
import { FarmerPhoto, ProductCard } from '../components/cards.jsx';
import Gallery from '../components/Gallery.jsx';
import Hero from '../components/Hero.jsx';
import Icon from '../components/Icon.jsx';
import { JourneyTabs } from '../components/Journey.jsx';
import Reveal from '../components/Reveal.jsx';
import { Await, Chips, SectionHead, useTabs } from '../components/ui.jsx';
import { farmers as farmerCopy, gallery, how, products as productCopy, reveal, what } from '../content/site.js';
import { useApi } from '../lib/data.jsx';
import Seo from '../seo/Seo.jsx';
import { keywords } from '../seo/keywords.js';
import { organization, website } from '../seo/schema.js';

export function CategoryPanels({ categories, full }) {
  return (
    <ul className={`panels${full ? ' full' : ''}`}>
      {categories.map((c) => (
        <li key={c.slug}>
          <Link to={`/category/${c.slug}`}>
            {c.image && <img src={c.image} alt={`${c.name} grown by Telangana farmers`} width="800" height="800" loading="lazy" />}
            <span><h3>{c.name}</h3>{productCopy.category[c.slug] && <p>{productCopy.category[c.slug]}</p>}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FarmerStory({ slug }) {
  const { data } = useApi(`/farmers/${slug}/`);
  return <p className="story">{data?.story}</p>;
}

function FarmerSpotlight({ farmers }) {
  const chosen = farmerCopy.spotlight.map((slug) => farmers.find((f) => f.slug === slug)).filter(Boolean);
  const shown = [...chosen, ...farmers.filter((f) => !chosen.includes(f))].slice(0, 5);
  const tabs = useTabs(shown.length, 'farmer');
  if (!shown.length) return null;
  return (
    <div className="spotlight">
      {shown.map((f, i) => (
        <div key={f.slug} className="spot-panel" {...tabs.panel(i)}>
          <FarmerPhoto farmer={f} size={800} />
          <div>
            <h3>{f.display_name}</h3>
            <p className="place"><Icon name="location" />{f.region}</p>
            {i === tabs.active && <FarmerStory slug={f.slug} />}
            <ul className="crop-tags">{f.crops.map((c) => <li key={c}>{c}</li>)}</ul>
            <Link className="see-all" to={`/farmers/${f.slug}`}>Read their story<Icon name="chevron" /></Link>
          </div>
        </div>
      ))}
      <div className="spot-tabs" aria-label="Farmers" {...tabs.list}>
        {shown.map((f, i) => (
          <button key={f.slug} {...tabs.tab(i)}><FarmerPhoto farmer={f} size={50} /><span><strong>{f.display_name}</strong><small>{f.village}</small></span></button>
        ))}
      </div>
    </div>
  );
}

function ProductPreview({ products, categories }) {
  const [category, setCategory] = useState(categories.find((c) => c.slug === 'rice')?.slug ?? categories[0]?.slug);
  return (
    <>
      <Chips label="Product type" options={categories.map((c) => [c.slug, c.name])} value={category} onChange={setCategory} />
      <div className="product-grid" key={category}>
        {products.filter((p) => p.category.slug === category).slice(0, 4).map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </>
  );
}

export default function Home() {
  const categories = useApi('/categories/');
  const farmers = useApi('/farmers/?page_size=50');
  const products = useApi('/products/?page_size=50');
  return (
    <>
      <Seo
        title="Raithu Bazar | Farm Products from Telangana Farmers"
        description="Raithu Bazar brings rice, dals, millets and spices from Telangana farmers to your family. Meet the farmers, see what they grow and learn how we work."
        keywords={keywords.home}
        path="/"
        jsonLd={[organization(), website()]}
      />
      <Hero />
      <section className="wrap section statement">
        <h2>{what.title}</h2>
        <div><p>{what.text}</p><Link className="see-all" to="/what-we-do">What we do<Icon name="chevron" /></Link></div>
      </section>
      <section><Await result={categories}>{(data) => <CategoryPanels categories={data} full />}</Await></section>
      <section className="wrap section">
        <SectionHead title={how.title} to="/how-we-work" action="See the full journey">{how.text}</SectionHead>
        <JourneyTabs />
      </section>
      <section className="wrap reveal-section">
        <div><h2>{reveal.title}</h2><p>{reveal.text}</p></div>
        <Reveal />
      </section>
      <section className="section">
        <div className="wrap"><SectionHead title={gallery.title} to="/what-we-do" action="More about what we do" /></div>
        <Gallery strip />
      </section>
      <section className="dark-band">
        <div className="wrap section">
          <SectionHead title={farmerCopy.title} to="/farmers" action="Meet all farmers">{farmerCopy.text}</SectionHead>
          <Await result={farmers}>{(data) => <FarmerSpotlight farmers={data.results} />}</Await>
        </div>
      </section>
      <section className="wrap section">
        <SectionHead title={productCopy.title} to="/products" action="See all products">{productCopy.text}</SectionHead>
        <Await result={products}>{(data) => <Await result={categories}>{(cats) => <ProductPreview products={data.results} categories={cats} />}</Await>}</Await>
      </section>
    </>
  );
}
