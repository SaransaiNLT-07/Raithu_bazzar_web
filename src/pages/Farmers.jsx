import { useState } from 'react';
import { useParams } from 'react-router';
import { FarmerCard, FarmerPhoto, ProductCard } from '../components/cards.jsx';
import Icon from '../components/Icon.jsx';
import { Await, Breadcrumbs, Chips, farmPhotos, PageHead } from '../components/ui.jsx';
import { farmers as copy } from '../content/site.js';
import { useApi } from '../lib/data.jsx';
import Seo from '../seo/Seo.jsx';
import { farmerKeywords, keywords } from '../seo/keywords.js';
import { breadcrumbs, itemList } from '../seo/schema.js';
import NotFound from './NotFound.jsx';

function Directory({ farmers }) {
  const [crop, setCrop] = useState('');
  const crops = [...new Set(farmers.flatMap((f) => f.crops))].sort();
  const shown = crop ? farmers.filter((f) => f.crops.includes(crop)) : farmers;
  return (
    <>
      <Chips label="Show farmers who grow" options={[['', 'All farmers'], ...crops.map((c) => [c, c])]} value={crop} onChange={setCrop} />
      <p className="sr" role="status">{shown.length} farmers shown</p>
      <div className="farmer-grid" key={crop}>{shown.map((f) => <FarmerCard key={f.slug} farmer={f} />)}</div>
    </>
  );
}

export function Farmers() {
  const result = useApi('/farmers/?page_size=50');
  const trail = [['Home', '/'], ['Farmers', '/farmers']];
  return (
    <div className="wrap page">
      <Seo
        title="Meet the Telangana Farmers Behind Your Food | Raithu Bazar"
        description="Meet the Telangana farmers and farmer groups who grow our rice, dals, millets and spices. See their villages, their crops and their stories."
        keywords={keywords.farmers}
        path="/farmers"
        jsonLd={[breadcrumbs(trail), ...(result.data ? [itemList('Raithu Bazar farmers', result.data.results.map((f) => `/farmers/${f.slug}`))] : [])]}
      />
      <Breadcrumbs trail={trail} />
      <PageHead title={copy.title} text={copy.text} images={farmPhotos(copy.images)} />
      <Await result={result}>{(data) => <Directory farmers={data.results} />}</Await>
    </div>
  );
}

export function FarmerDetail() {
  const { slug } = useParams();
  const result = useApi(`/farmers/${slug}/`);
  if (result.error?.status === 404) return <NotFound what="farmer" />;
  return <Await result={result}>{(farmer) => <Profile farmer={farmer} />}</Await>;
}

function Profile({ farmer }) {
  const trail = [['Home', '/'], ['Farmers', '/farmers'], [farmer.display_name, `/farmers/${farmer.slug}`]];
  const group = farmer.kind === 'GROUP';
  const first = farmer.display_name.split(' ')[0];
  const season = farmer.crop_details.find((c) => c.season)?.season.split(' ')[0];
  const stats = [
    farmer.years_farming && [`${farmer.years_farming} yrs`, 'Farming'],
    season && [season, 'Main season'],
    [farmer.crops.length, farmer.crops.length === 1 ? 'Crop' : 'Crops'],
  ].filter(Boolean);
  return (
    <div className="wrap page">
      <Seo
        title={`${farmer.display_name}, ${group ? 'Farmers' : 'Farmer'} in ${farmer.village} | Raithu Bazar`}
        description={`${farmer.display_name}, ${farmer.region}, ${farmer.state}. Grows ${farmer.crops.join(', ').toLowerCase()}. ${farmer.story}`.slice(0, 158).trim()}
        keywords={farmerKeywords(farmer)}
        path={`/farmers/${farmer.slug}`}
        image={farmer.photo ?? undefined}
        type="profile"
        jsonLd={[breadcrumbs(trail)]}
      />
      <Breadcrumbs trail={trail} />
      <article className="profile">
        <div className="profile-photo"><FarmerPhoto farmer={farmer} size={800} eager /></div>
        <div className="profile-body">
          <h1>{farmer.display_name}</h1>
          <p className="place"><Icon name="location" />{farmer.region}, {farmer.state}</p>
          <dl className="stats">{stats.map(([value, label]) => <div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}</dl>
          {farmer.story && <><h2>{group ? 'Our story' : `${first}’s story`}</h2><p>{farmer.story}</p></>}
          {farmer.crop_details.length > 0 && (
            <>
              <h2>{group ? 'What they grow' : `What ${first} grows`}</h2>
              <ul className="crop-list">
                {farmer.crop_details.map((c) => (
                  <li key={c.crop + c.variety}><strong>{c.crop}{c.variety && `, ${c.variety}`}</strong><span>{[c.season, c.harvest_months].filter(Boolean).join(', ')}</span></li>
                ))}
              </ul>
            </>
          )}
          {farmer.thank_you_note && <blockquote><small>A note from the farmer</small><p>“{farmer.thank_you_note}”</p></blockquote>}
        </div>
      </article>
      {farmer.products?.length > 0 && (
        <section className="section">
          <h2>From this farm</h2>
          <div className="product-grid">{farmer.products.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </section>
      )}
    </div>
  );
}
