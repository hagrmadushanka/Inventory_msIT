import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar         from './components/Sidebar';
import Dashboard       from './pages/Dashboard';
import CategoriesPage  from './pages/CategoriesPage';
import ProductsPage    from './pages/ProductsPage';
import EmployeesPage   from './pages/EmployeesPage';
import AllocationsPage from './pages/AllocationsPage';
import OrdersPage      from './pages/OrdersPage';
import LoginPage       from './pages/LoginPage';
import RegisterPage    from './pages/RegisterPage';

// Protected Route wrapper
function PrivateRoute({ children }) {
  const user = localStorage.getItem('ituser');
  return user ? children : <Navigate to="/login" />;
}

// Layout with sidebar (only for logged-in pages)
function DashboardLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">{children}</div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>

        {/* Public Routes */}
        <Route path="/login"    element={<LoginPage />}    />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route path="/" element={
          <PrivateRoute>
            <DashboardLayout><Dashboard /></DashboardLayout>
          </PrivateRoute>
        } />
        <Route path="/categories" element={
          <PrivateRoute>
            <DashboardLayout><CategoriesPage /></DashboardLayout>
          </PrivateRoute>
        } />
        <Route path="/products" element={
          <PrivateRoute>
            <DashboardLayout><ProductsPage /></DashboardLayout>
          </PrivateRoute>
        } />
        <Route path="/employees" element={
          <PrivateRoute>
            <DashboardLayout><EmployeesPage /></DashboardLayout>
          </PrivateRoute>
        } />
        <Route path="/allocations" element={
          <PrivateRoute>
            <DashboardLayout><AllocationsPage /></DashboardLayout>
          </PrivateRoute>
        } />
        <Route path="/orders" element={
          <PrivateRoute>
            <DashboardLayout><OrdersPage /></DashboardLayout>
          </PrivateRoute>
        } />

        {/* Catch all → redirect to login */}
        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
}