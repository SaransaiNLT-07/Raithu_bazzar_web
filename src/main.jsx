import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/dm-sans/wght.css';
import './styles.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { DataProvider } from './lib/data.jsx';

const root = document.getElementById('root');
const boot = window.__DATA__;
const here = window.location.pathname.replace(/\/+$/, '') || '/';
// Only reuse the pre-rendered HTML when it was rendered for exactly this address.
const prerendered = boot && boot.path === here && !window.location.search;

const app = (
  <BrowserRouter>
    <DataProvider cache={{ data: prerendered ? boot.data : {} }}>
      <App />
    </DataProvider>
  </BrowserRouter>
);

if (prerendered) hydrateRoot(root, app);
else {
  root.innerHTML = '';
  createRoot(root).render(app);
}
