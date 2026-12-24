/** Reads public data from the Django API at /api/v1. The website never writes anything. */
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1' || 'http://10.50.50.137:8000/api/v1').replace(/\/+$/, '');

export async function get(path) {
  const res = await fetch(API_URL + path, { headers: { Accept: 'application/json' } })
    .catch(() => { throw new Error('We can’t load this right now. Check your internet connection and try again.'); });
  if (!res.ok) throw Object.assign(new Error('Something went wrong on our side. Please try again in a moment.'), { status: res.status });
  return res.json();
}
