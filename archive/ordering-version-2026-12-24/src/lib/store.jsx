import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api, setSessionExpiredHandler, tokens } from './api.js';

const GUEST_CART = 'rb.basket';
const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

const readGuest = () => {
  try { return JSON.parse(localStorage.getItem(GUEST_CART)) ?? []; } catch { return []; }
};
const writeGuest = (items) => localStorage.setItem(GUEST_CART, JSON.stringify(items));

/** Guest baskets use the same shape as the server's cart. The server re-prices everything after sign-in. */
function guestCart(items) {
  const lines = items.map((i) => ({ ...i, line_total: i.unit_price * i.quantity }));
  const subtotal = lines.reduce((sum, l) => sum + l.line_total, 0);
  return {
    items: lines, count: lines.reduce((sum, l) => sum + l.quantity, 0), subtotal,
    discount: 0, delivery_fee: 0, total: subtotal, problems: [], service_area: null,
  };
}

export function StoreProvider({ children }) {
  const [ready, setReady] = useState(false); // false until browser storage has been read
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState(null);
  const [cartError, setCartError] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const notify = useCallback((message, options = {}) => {
    clearTimeout(toastTimer.current);
    setToast({ message, ...options });
    toastTimer.current = setTimeout(() => setToast(null), 6000);
  }, []);

  const loadCart = useCallback(async () => {
    try {
      setCart(tokens.get() ? await api.get('/cart/') : guestCart(readGuest()));
      setCartError(null);
    } catch (error) {
      setCartError(error);
    }
  }, []);

  useEffect(() => {
    setSessionExpiredHandler(() => {
      setUser(null);
      setCart(guestCart(readGuest()));
    });
    (async () => {
      if (tokens.get()) {
        try { setUser(await api.get('/me/')); } catch (error) {
          // Keep a signed-in session through a network blip; a 401 has already cleared it.
          if (tokens.get()) setUser(tokens.get().user ?? null);
          if (error.status === 401) tokens.set(null);
        }
      }
      await loadCart();
      setReady(true);
    })();
  }, [loadCart]);

  const actions = useMemo(() => ({
    /** Stores the session, then moves the guest basket into the account. */
    async signIn({ access, refresh, user: account }) {
      tokens.set({ access, refresh, user: account });
      const failed = [];
      for (const item of readGuest()) {
        try {
          await api.post('/cart/items/', { variant: item.variant.id, quantity: item.quantity });
        } catch (error) {
          failed.push(error.message);
        }
      }
      writeGuest([]);
      await loadCart();
      setUser(account);
      if (failed.length) notify(failed.join(' '));
    },
    async signOut() {
      const saved = tokens.get();
      try { await api.post('/auth/logout/', { refresh: saved?.refresh }); } catch { /* sign out locally anyway */ }
      tokens.set(null);
      setUser(null);
      setCart(guestCart(readGuest()));
    },
    updateUser: setUser,
    async add(product, variant, quantity = 1) {
      if (tokens.get()) {
        setCart(await api.post('/cart/items/', { variant: variant.id, quantity }));
        return;
      }
      const items = readGuest();
      const found = items.find((i) => i.id === variant.id);
      const limit = Math.min(50, variant.available);
      if (found) found.quantity = Math.min(limit, found.quantity + quantity);
      else {
        items.push({
          id: variant.id, quantity: Math.min(limit, quantity), unit_price: variant.price, mrp: variant.mrp, available: variant.available,
          variant: { id: variant.id, pack_size: variant.pack_size },
          product: { slug: product.slug, name: product.name, image: product.image, source_label: product.source_label },
        });
      }
      writeGuest(items);
      setCart(guestCart(items));
    },
    async setQuantity(id, quantity) {
      if (tokens.get()) {
        setCart(quantity > 0 ? await api.patch(`/cart/items/${id}/`, { quantity }) : await api.del(`/cart/items/${id}/`));
        return;
      }
      const items = readGuest().map((i) => (i.id === id ? { ...i, quantity } : i)).filter((i) => i.quantity > 0);
      writeGuest(items);
      setCart(guestCart(items));
    },
  }), [loadCart, notify]);

  const value = { ready, user, cart, cartError, loadCart, toast, notify, dismissToast: () => setToast(null), ...actions };
  return <StoreContext value={value}>{children}</StoreContext>;
}
