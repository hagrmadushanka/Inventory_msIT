import { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, employees: 0, allocations: 0, orders: 0 });
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    async function load() {
      const [p, e, a, o, ls] = await Promise.all([
        axios.get(`${API}/products`),
        axios.get(`${API}/employees`),
        axios.get(`${API}/allocations`),
        axios.get(`${API}/orders`),
        axios.get(`${API}/products/low-stock`),
      ]);
      setStats({
        products:    p.data.length,
        employees:   e.data.length,
        allocations: a.data.filter(x => x.status === 'Active').length,
        orders:      o.data.filter(x => x.status === 'Pending').length,
      });
      setLowStock(ls.data);
    }
    load();
  }, []);

  const cards = [
    { icon: '📦', label: 'Total Products',     value: stats.products,    color: '#3182ce' },
    { icon: '👥', label: 'Total Employees',    value: stats.employees,   color: '#38a169' },
    { icon: '🔗', label: 'Active Allocations', value: stats.allocations, color: '#805ad5' },
    { icon: '🛒', label: 'Pending Orders',     value: stats.orders,      color: '#dd6b20' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>DashBoard</h1>
        <span style={{ color: '#010203', fontSize: 17  ,cursor: 'pointer', fontWeight: 600,
 }}>
          {new Date().toDateString()}
        </span>
      </div>

      <div className="stat-grid">
        {cards.map(c => (
          <div className="stat-card" key={c.label} style={{ borderTop: `4px solid ${c.color}` }}>
            <div className="icon">{c.icon}</div>
            <h3>{c.value}</h3>
            <p>{c.label}</p>
          </div>
        ))}
      </div>

      {lowStock.length > 0 && (
        <div className="alert alert-warning">
          ⚠️ <strong>{lowStock.length} product(s)</strong> have low stock (≤ 3 units):&nbsp;
          {lowStock.map(p => p.product_name).join(', ')}
        </div>
      )}

      <div className="table-wrap">
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Low Stock Products</h2>
        {lowStock.length === 0 ? (
          <p style={{ color: '#718096', fontSize: 14 }}>✅ All products have adequate stock.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Product</th><th>SKU</th><th>Category</th>
                <th>Total Qty</th><th>Available</th>
              </tr>
            </thead>
            <tbody>
              {lowStock.map(p => (
                <tr key={p._id}>
                  <td>{p.product_name}</td>
                  <td>{p.sku}</td>
                  <td>{p.category_id?.category_name}</td>
                  <td>{p.total_quantity}</td>
                  <td>
                    <span className={p.available_quantity === 0 ? 'badge badge-red' : 'badge badge-yellow'}>
                      {p.available_quantity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}