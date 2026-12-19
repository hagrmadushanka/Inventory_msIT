import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar          from './components/Sidebar';
import Dashboard        from './pages/Dashboard';
import CategoriesPage   from './pages/CategoriesPage';
import ProductsPage     from './pages/ProductsPage';
import EmployeesPage    from './pages/EmployeesPage';
import AllocationsPage  from './pages/AllocationsPage';
import OrdersPage       from './pages/OrdersPage';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <div className="layout">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/"            element={<Dashboard />}       />
            <Route path="/categories"  element={<CategoriesPage />}  />
            <Route path="/products"    element={<ProductsPage />}    />
            <Route path="/employees"   element={<EmployeesPage />}   />
            <Route path="/allocations" element={<AllocationsPage />} />
            <Route path="/orders"      element={<OrdersPage />}      />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}