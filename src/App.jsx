import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import ProductDetailPage from './pages/ProductDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import Layout from './components/layout/Layout'

function App() {
  return (
    <BrowserRouter>
    <Layout>
      <Routes>
        <Route path="/"        element={<HomePage />} />
        <Route path="/cart"    element={<CartPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="*"        element={<NotFoundPage />} />
      </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;