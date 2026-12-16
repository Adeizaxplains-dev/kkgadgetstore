import { Link, Route, Routes } from 'react-router-dom';
import Storefront from './pages/Storefront.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminProducts from './pages/AdminProducts.jsx';

export default function App() {
  return <Routes>
    <Route path="/" element={<Storefront />} />
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="/admin/products" element={<AdminProducts />} />
    <Route path="*" element={<main className="empty"><h1>Page not found</h1><Link to="/">Return to store</Link></main>} />
  </Routes>;
}
