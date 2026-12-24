import { useEffect } from 'react';
import { useDataCache } from '../lib/data.jsx';
import { applyHead } from './head.js';

export default function Seo(props) {
  const cache = useDataCache();
  if (cache.pending) cache.seo = props; // build-time render
  const key = JSON.stringify(props);
  useEffect(() => applyHead(JSON.parse(key)), [key]);
  return null;
}
