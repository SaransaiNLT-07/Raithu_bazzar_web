import { Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import { HowWeWork, WhatWeDo } from './pages/About.jsx';
import { FarmerDetail, Farmers } from './pages/Farmers.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Products, { ProductDetail } from './pages/Products.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="what-we-do" element={<WhatWeDo />} />
        <Route path="how-we-work" element={<HowWeWork />} />
        <Route path="farmers" element={<Farmers />} />
        <Route path="farmers/:slug" element={<FarmerDetail />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="category/:slug" element={<Products />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
