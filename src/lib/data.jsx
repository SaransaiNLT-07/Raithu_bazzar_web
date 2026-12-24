import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { get } from './api.js';

const DataContext = createContext({ data: {} });
export const useDataCache = () => useContext(DataContext);

export function DataProvider({ cache, children }) {
  const [stable] = useState(cache); // one cache object for the life of the app
  return <DataContext value={stable}>{children}</DataContext>;
}

/**
 * Loads a public API path. Shows cached (or pre-rendered) data at once, then refreshes it,
 * so visitors always see the backend's current farmers and products.
 */
export function useApi(path) {
  const cache = useDataCache();
  if (cache.pending && path && !(path in cache.data)) cache.pending.add(path);

  const [result, setResult] = useState({ path, data: cache.data[path], error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!path) return undefined;
    let live = true;
    get(path)
      .then((data) => {
        cache.data[path] = data;
        if (live) setResult({ path, data, error: null });
      })
      .catch((error) => {
        if (error.status === 404) delete cache.data[path];
        if (live) setResult({ path, data: cache.data[path], error });
      });
    return () => { live = false; };
  }, [path, attempt, cache]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  const current = result.path === path ? result : { data: cache.data[path], error: null };
  return { data: current.data, error: current.error, loading: Boolean(path) && !current.data && !current.error, reload };
}
