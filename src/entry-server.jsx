import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { DataProvider } from './lib/data.jsx';
import { headToHtml } from './seo/head.js';

/** Renders one URL. `missing` lists API paths the page asked for that are not in `data` yet. */
export function render(url, data) {
  const cache = { data, pending: new Set(), seo: null };
  const html = renderToString(
    <StaticRouter location={url}>
      <DataProvider cache={cache}>
        <App />
      </DataProvider>
    </StaticRouter>,
  );
  return { html, missing: [...cache.pending], head: headToHtml(cache.seo) };
}
