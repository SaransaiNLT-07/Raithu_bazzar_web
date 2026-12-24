import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { brand } from '../content/journey.js';
import { useApi } from '../lib/data.jsx';
import { useStore } from '../lib/store.jsx';
import Farmer from './Farmer.jsx';

function Header() {
  const { cart, user } = useStore();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const count = cart?.count ?? 0;

  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/" className="logo" aria-label="Raithu Bazar, home">
          <img src="/images/emblem.webp" alt="" width="58" height="52" />
          <img src="/images/wordmark.webp" alt="Raithu Bazar" width="150" height="21" />
        </Link>
        <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/farmers">Meet Your Farmer</NavLink>
          <NavLink to="/products">Shop Products</NavLink>
          <NavLink to={user ? '/orders' : '/login'}>{user ? 'My Orders' : 'Sign In'}</NavLink>
        </nav>
        <Link to="/cart" className="basket-link">
          Cart<span className="count" aria-label={`${count} items`}>{count}</span>
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  const { data: config } = useApi('/config/');
  const { data: categories } = useApi('/categories/');
  const pages = [['delivery', 'Delivery'], ['refunds', 'Cancellations & refunds'], ['terms', 'Terms'], ['privacy', 'Privacy'], ['contact', 'Contact']];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <img src="/images/logo.webp" alt="Raithu Bazar, The Farmer Product" width="220" height="176" loading="lazy" />
        </div>
        <nav aria-label="Shop">
          <h2>Shop</h2>
          <Link to="/products">All farm products</Link>
          {categories?.map((c) => <Link key={c.slug} to={`/category/${c.slug}`}>{c.name}</Link>)}
          <Link to="/farmers">Our farmers</Link>
        </nav>
        {config && (
          <>
            <nav aria-label="Help">
              <h2>Help</h2>
              {pages.map(([key, name]) => config.pages[key] && <a key={key} href={config.pages[key]}>{name}</a>)}
            </nav>
            <div>
              <h2>Where we deliver</h2>
              {config.service_areas.map((a) => <p key={a.pincode}>{a.area_name}, {a.city} {a.pincode}</p>)}
            </div>
          </>
        )}
      </div>
      <p className="wrap line">{brand.line.join(' ')}</p>
    </footer>
  );
}

function Toast() {
  const { toast, dismissToast } = useStore();
  return (
    <div className="toast-area" role="status">
      {toast && (
        <div className="toast">
          <Farmer pose="basket" bust />
          <p>{toast.message}</p>
          {toast.basket && <Link to="/cart" onClick={dismissToast}>View cart</Link>}
          <button onClick={dismissToast} aria-label="Dismiss">×</button>
        </div>
      )}
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      <Toast />
    </>
  );
}
