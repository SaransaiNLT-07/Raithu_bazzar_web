import { FollowProduct, JourneyScroll } from '../components/Journey.jsx';
import Gallery from '../components/Gallery.jsx';
import { Await, Breadcrumbs, farmPhotos, PageHead, PillLink, SectionHead, useTabs } from '../components/ui.jsx';
import { gallery, how, what } from '../content/site.js';
import { useApi } from '../lib/data.jsx';
import Seo from '../seo/Seo.jsx';
import { keywords } from '../seo/keywords.js';
import { breadcrumbs } from '../seo/schema.js';
import { CategoryPanels } from './Home.jsx';

function Sides() {
  const sides = Object.values(what.sides);
  const tabs = useTabs(sides.length, 'side');
  return (
    <div className="sides">
      <div className="switch" aria-label="Who we work for" {...tabs.list}>
        {sides.map((s, i) => <button key={s.tab} {...tabs.tab(i)}>{s.tab}</button>)}
      </div>
      {sides.map((s, i) => (
        <div key={s.tab} className="side" {...tabs.panel(i)}>
          <img src={s.image} alt={s.alt} width="800" height="800" />
          <div>
            <h2>{s.title}</h2>
            <dl>{s.points.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
          </div>
        </div>
      ))}
    </div>
  );
}

export function WhatWeDo() {
  const categories = useApi('/categories/');
  const trail = [['Home', '/'], ['What we do', '/what-we-do']];
  return (
    <>
      <Seo
        title="What We Do: Farm to Home from Telangana | Raithu Bazar"
        description="Raithu Bazar works with farmers and farmer groups across Telangana to bring rice, dals, millets and spices to families, with the farmer’s name on every product."
        keywords={keywords.what}
        path="/what-we-do"
        jsonLd={[breadcrumbs(trail)]}
      />
      <div className="wrap page">
        <Breadcrumbs trail={trail} />
        <PageHead title={what.title} text={what.text} images={farmPhotos(what.images)} />
        <Sides />
      </div>
      <section className="wrap section">
        <SectionHead title={what.range} to="/products" action="See all products" />
        <Await result={categories}>{(data) => <CategoryPanels categories={data} />}</Await>
      </section>
      <section className="wrap section">
        <SectionHead title={gallery.title} />
        <Gallery />
        <p className="after"><PillLink to="/how-we-work">See how we work</PillLink></p>
      </section>
    </>
  );
}

export function HowWeWork() {
  const products = useApi('/products/?page_size=50');
  const trail = [['Home', '/'], ['How we work', '/how-we-work']];
  return (
    <>
      <Seo
        title="How We Work: From Farm to Kitchen | Raithu Bazar"
        description="See how a harvest travels from a Telangana farm to your kitchen: meeting the farmer, growing, harvest, cleaning and milling, checking and packing."
        keywords={keywords.how}
        path="/how-we-work"
        jsonLd={[breadcrumbs(trail)]}
      />
      <div className="wrap page">
        <Breadcrumbs trail={trail} />
        <PageHead title={how.title} text={how.text} images={farmPhotos(how.images)} />
        <JourneyScroll />
      </div>
      <section className="dark-band">
        <div className="wrap section">
          <SectionHead title={how.trace.title}>{how.trace.text}</SectionHead>
          <Await result={products}>{(data) => <FollowProduct products={data.results} />}</Await>
        </div>
      </section>
      <section className="wrap section closing">
        <h2>Now meet the people who grow it</h2>
        <PillLink to="/farmers">Meet our farmers</PillLink>
      </section>
    </>
  );
}
