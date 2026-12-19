import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = 'http://localhost:5000/api';

const STATUS_COLORS = { Pending: 'badge-yellow', Approved: 'badge-blue', Received: 'badge-green' };

export default function OrdersPage() {
  const [orders,    setOrders]    = useState([]);
  const [products,  setProducts]  = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    product_id: '', product_name: '', quantity_ordered: 1,
    status: 'Pending', supplier: '', notes: ''
  });

  const load = async () => {
    const [o, p] = await Promise.all([axios.get(`${API}/orders`), axios.get(`${API}/products`)]);
    setOrders(o.data);
    setProducts(p.data);
  };
  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    try {
      const payload = { ...form };
      if (!payload.product_name && payload.product_id) {
        const found = products.find(p => p._id === payload.product_id);
        if (found) payload.product_name = found.product_name;
      }
      await axios.post(`${API}/orders`, payload);
      toast.success('Order placed');
      setShowModal(false);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Error');
    }
  };

  const handleStatusChange = async (id, status) => {
    await axios.put(`${API}/orders/${id}`, { status });
    toast.success(`Status updated to ${status}`);
    load();
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this order?')) return;
    await axios.delete(`${API}/orders/${id}`);
    toast.success('Deleted');
    load();
  };

  const downloadPDF = () => {
    window.open(`${API}/orders/report`, '_blank');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Orders</h1>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-pdf" onClick={downloadPDF}>📄 Export PDF Report</button>
          <button className="btn btn-primary" onClick={() => { setForm({ product_id: '', product_name: '', quantity_ordered: 1, status: 'Pending', supplier: '', notes: '' }); setShowModal(true); }}>
            + New Order
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th><th>Product</th><th>Qty</th><th>Order Date</th>
              <th>Supplier</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={o._id}>
                <td>{i + 1}</td>
                <td>{o.product_name}</td>
                <td>{o.quantity_ordered}</td>
                <td>{new Date(o.order_date).toLocaleDateString()}</td>
                <td>{o.supplier || '—'}</td>
                <td>
                  <span className={`badge ${STATUS_COLORS[o.status]}`}>{o.status}</span>
                </td>
                <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {o.status === 'Pending' && (
                    <button className="btn btn-success btn-sm" onClick={() => handleStatusChange(o._id, 'Approved')}>✔ Approve</button>
                  )}
                  {o.status === 'Approved' && (
                    <button className="btn btn-primary btn-sm" onClick={() => handleStatusChange(o._id, 'Received')}>📦 Received</button>
                  )}
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(o._id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Place New Order</h2>
            <div className="form-group">
              <label>Select Existing Product (optional)</label>
              <select
                value={form.product_id}
                onChange={e => {
                  const p = products.find(x => x._id === e.target.value);
                  setForm({ ...form, product_id: e.target.value, product_name: p ? p.product_name : form.product_name });
                }}
              >
                <option value="">— Or type a custom product name below —</option>
                {products.map(p => <option key={p._id} value={p._id}>{p.product_name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Product Name *</label>
              <input value={form.product_name} onChange={e => setForm({ ...form, product_name: e.target.value })} placeholder="e.g. USB Cables" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Quantity *</label>
                <input type="number" min={1} value={form.quantity_ordered} onChange={e => setForm({ ...form, quantity_ordered: +e.target.value })} />
              </div>
              <div className="form-group">
                <label>Supplier</label>
                <input value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} placeholder="e.g. Tech Supplies Co." />
              </div>
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={2} />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn" style={{ background: '#edf2f7' }} onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleCreate}>Place Order</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}