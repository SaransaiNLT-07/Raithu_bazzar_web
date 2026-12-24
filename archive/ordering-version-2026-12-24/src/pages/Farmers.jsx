import { Link, useParams } from 'react-router';
import { FarmerCard, ProductCard } from '../components/cards.jsx';
import { Breadcrumbs, FarmerSays, Loading, Problem } from '../components/ui.jsx';
import { meet } from '../content/journey.js';
import { useApi } from '../lib/data.jsx';
import Seo from '../seo/Seo.jsx';
import { farmerKeywords, keywords } from '../seo/keywords.js';
import { breadcrumbs, itemList } from '../seo/schema.js';
import { MeetPoints } from './Home.jsx';
import NotFound from './NotFound.jsx';

export function Farmers() {
  const { data, error, reload } = useApi('/farmers/');
  const trail = [['Home', '/'], ['Meet your farmer', '/farmers']];
  return (
    <div className="wrap page">
      <Seo
        title="Meet the Telangana Farmers Behind Your Food | Raithu Bazar"
        description="Meet the Telangana farmers and farming communities who grow your rice, dals, millets and spices. See their villages, their crops and their stories."
        keywords={keywords.farmers}
        path="/farmers"
        jsonLd={[breadcrumbs(trail), ...(data ? [itemList('Raithu Bazar farmers', data.results.map((f) => `/farmers/${f.slug}`))] : [])]}
      />
      <Breadcrumbs trail={trail} />
      <h1>{meet.title}</h1>
      <div className="intro-row">
        <FarmerSays pose="namaste" lead={meet.lead}>{meet.says}</FarmerSays>
        <MeetPoints />
      </div>
      {error && !data && <Problem error={error} onRetry={reload} />}
      {!data && !error && <Loading />}
      {data && <div className="farmer-grid">{data.results.map((f) => <FarmerCard key={f.slug} farmer={f} />)}</div>}
      <p className="actions after"><Link className="btn" to="/products">Let’s Explore the Harvest</Link></p>
    </div>
  );
}

export function FarmerDetail() {
  const { slug } = useParams();
  const { data: farmer, error, reload } = useApi(`/farmers/${slug}/`);
  if (error?.status === 404) return <NotFound what="farmer" />;
  if (!farmer) return <div className="wrap page">{error ? <Problem error={error} onRetry={reload} /> : <Loading />}</div>;

  const trail = [['Home', '/'], ['Meet your farmer', '/farmers'], [farmer.display_name, `/farmers/${slug}`]];
  const crops = farmer.crops.join(', ');
  return (
    <div className="wrap page">
      <Seo
        title={`${farmer.display_name}, Farmer in ${farmer.village} | Raithu Bazar`}
        description={`${farmer.display_name} grows ${crops.toLowerCase()} in ${farmer.region}, ${farmer.state}. ${farmer.story}`.slice(0, 158).trim()}
        keywords={farmerKeywords(farmer)}
        path={`/farmers/${slug}`}
        image={farmer.photo ?? undefined}
        type="profile"
        jsonLd={[breadcrumbs(trail)]}
      />
      <Breadcrumbs trail={trail} />
      <div className="farmer-detail">
        {farmer.photo && <img src={farmer.photo} alt={`${farmer.display_name}, farmer from ${farmer.region}`} width="560" height="560" />}
        <div>
          <h1>{farmer.display_name}</h1>
          <p className="intro">
            {farmer.region}, {farmer.state}
            {farmer.years_farming && <>. Farming for {farmer.years_farming} years</>}
          </p>
          {farmer.story && <p className="story">{farmer.story}</p>}
          {farmer.crop_details.length > 0 && (
            <>
              <h2>What {farmer.display_name} grows</h2>
              <ul className="plain">
                {farmer.crop_details.map((c) => (
                  <li key={c.crop + c.variety}>
                    <strong>{c.crop}</strong>{c.variety && ` (${c.variety})`}{c.season && `, ${c.season}`}
                    {c.harvest_months && `, harvested ${c.harvest_months}`}
                    {c.practice_claim && `. ${c.practice_claim}`}
                  </li>
                ))}
              </ul>
            </>
          )}
          {farmer.thank_you_note && <blockquote>{farmer.thank_you_note}</blockquote>}
        </div>
      </div>
      {farmer.products?.length > 0 && (
        <section className="section">
          <h2>From {farmer.display_name}’s harvest</h2>
          <div className="product-grid">{farmer.products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </div>
  );
}
