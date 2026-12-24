import { Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import { StoreProvider } from './lib/store.jsx';
import Home from './pages/Home.jsx';
import { Farmers, FarmerDetail } from './pages/Farmers.jsx';
import { Category, Products } from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import { AddressStep, PaymentStep, SummaryStep } from './pages/Checkout.jsx';
import { Confirmation, OrderDetail, Orders } from './pages/Orders.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <StoreProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="farmers" element={<Farmers />} />
          <Route path="farmers/:slug" element={<FarmerDetail />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductDetail />} />
          <Route path="category/:slug" element={<Category />} />
          <Route path="cart" element={<Cart />} />
          <Route path="login" element={<Login />} />
          <Route path="checkout/address" element={<AddressStep />} />
          <Route path="checkout/summary" element={<SummaryStep />} />
          <Route path="checkout/payment" element={<PaymentStep />} />
          <Route path="order-confirmed/:number" element={<Confirmation />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:number" element={<OrderDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </StoreProvider>
  );
}
