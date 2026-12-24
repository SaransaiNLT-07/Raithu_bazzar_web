import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { brand } from '../content/site.js';
import { useApi } from '../lib/data.jsx';
import Icon from './Icon.jsx';

const NAV = [
  ['/', 'home', 'Home', 'Home'],
  ['/what-we-do', 'leaf', 'What we do', 'What'],
  ['/how-we-work', 'map', 'How we work', 'How'],
  ['/farmers', 'people', 'Farmers', 'Farmers'],
  ['/products', 'storefront', 'Products', 'Products'],
];
const PLACEHOLDER_PHONE = '+91 90000 00000'; // the backend's default until a real number is set

function Brand() {
  return (
    <Link to="/" className="brand">
      <img src="/images/emblem.webp" alt="" width="58" height="52" />
      <span><strong>{brand.name}</strong><small>{brand.tagline}</small></span>
    </Link>
  );
}

function Footer() {
  const { data: categories } = useApi('/categories/');
  const { data: config } = useApi('/config/');
  const phone = config?.support_phone !== PLACEHOLDER_PHONE && config?.support_phone;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-line">{brand.line[0]}<br /><em>{brand.line[1]}</em></p>
        <nav aria-label="Pages"><h2>Raithu Bazar</h2>{NAV.slice(1).map(([to, , name]) => <Link key={to} to={to}>{name}</Link>)}</nav>
        <nav aria-label="Products"><h2>Our products</h2>{categories?.map((c) => <Link key={c.slug} to={`/category/${c.slug}`}>{c.name}</Link>)}</nav>
        {phone && <div><h2>Talk to us</h2><a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></div>}
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header"><div className="wrap"><Brand /></div></header>
      {/* The app's floating tab bar: at the bottom on phones, in the header on larger screens. */}
      <nav className="tab-bar" aria-label="Main">
        {NAV.map(([to, icon, name, short]) => (
          <NavLink key={to} to={to} end={to === '/'} aria-label={name} className={({ isActive }) => (isActive || (to === '/products' && pathname.startsWith('/category/')) ? 'active' : '')}><Icon name={icon} /><span className="long">{name}</span><span className="short">{short}</span></NavLink>
        ))}
      </nav>
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}
