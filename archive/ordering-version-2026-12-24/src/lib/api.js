/** Client for the Django API at /api/v1. */
export const API_URL = (import.meta.env.VITE_API_URL || 'http://10.50.50.137:8000/api/v1'|| "http://localhost:8000/api/v1").replace(/\/+$/, '');

const TOKENS = 'rb.tokens';

export const tokens = {
  get() {
    try { return JSON.parse(localStorage.getItem(TOKENS)); } catch { return null; }
  },
  set(value) {
    if (value) localStorage.setItem(TOKENS, JSON.stringify(value));
    else localStorage.removeItem(TOKENS);
  },
};

export class ApiError extends Error {
  constructor(message, status, body = {}) {
    super(message);
    this.status = status;
    this.code = body.code;
    this.fields = Object.fromEntries(Object.entries(body.errors ?? {}).map(([k, v]) => [k, [].concat(v)[0]]));
  }
}

let onExpired = () => {};
export const setSessionExpiredHandler = (fn) => { onExpired = fn; };

async function send(method, path, body, access) {
  let res;
  try {
    res = await fetch(API_URL + path, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(access ? { Authorization: `Bearer ${access}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("We can't reach the farm shop right now. Check your internet connection and try again.", 0);
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const fallback = res.status >= 500 ? 'Our server had a problem. Please try again in a moment.' : 'Something went wrong. Please try again.';
    throw new ApiError(data.detail || fallback, res.status, data);
  }
  return data;
}

// Refresh tokens rotate, so parallel 401s must share one refresh call.
let refreshing = null;
function refresh() {
  refreshing ??= send('POST', '/auth/token/refresh/', { refresh: tokens.get()?.refresh })
    .then((t) => {
      tokens.set({ ...tokens.get(), ...t });
      return t.access;
    })
    .finally(() => { refreshing = null; });
  return refreshing;
}

async function request(method, path, body) {
  const saved = tokens.get();
  try {
    return await send(method, path, body, saved?.access);
  } catch (error) {
    if (error.status !== 401 || !saved?.refresh || path.startsWith('/auth/')) throw error;
    let access;
    try {
      access = await refresh();
    } catch (failure) {
      if (failure.status !== 401) throw failure; // offline or server trouble: keep the session
      tokens.set(null);
      onExpired();
      // Public pages still work signed out.
      if (method === 'GET') return send(method, path);
      throw new ApiError('Please sign in again to continue.', 401);
    }
    return send(method, path, body, access);
  }
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body = {}) => request('POST', path, body),
  patch: (path, body) => request('PATCH', path, body),
  del: (path) => request('DELETE', path),
};
