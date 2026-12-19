import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = 'http://localhost:5000/api';

export default function AllocationsPage() {
  const [allocations, setAllocations] = useState([]);
  const [employees,   setEmployees]   = useState([]);
  const [products,    setProducts]    = useState([]);
  const [showModal,   setShowModal]   = useState(false);
  const [search,      setSearch]      = useState('');
  const [form, setForm] = useState({ employee_id: '', product_id: '', quantity_allocated: 1, notes: '' });

  const load = async () => {
    const [a, e, p] = await Promise.all([
      axios.get(`${API}/allocations`),
      axios.get(`${API}/employees`),
      axios.get(`${API}/products`),
    ]);
    setAllocations(a.data);
    setEmployees(e.data);
    setProducts(p.data.filter(p => p.available_quantity > 0));
  };
  useEffect(() => { load(); }, []);

  const handleAllocate = async () => {
    try {
      await axios.post(`${API}/allocations`, form);
      toast.success('Item allocated successfully');
      setShowModal(false);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Error');
    }
  };

  const handleReturn = async (id) => {
    if (!window.confirm('Mark this item as returned?')) return;
    await axios.put(`${API}/allocations/${id}`, { status: 'Returned' });
    toast.success('Item marked as returned');
    load();
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete allocation?')) return;
    await axios.delete(`${API}/allocations/${id}`);
    toast.success('Deleted');
    load();
  };

  const filtered = allocations.filter(a => {
    const name = `${a.employee_id?.first_name} ${a.employee_id?.last_name}`.toLowerCase();
    const prod = (a.product_id?.product_name || '').toLowerCase();
    return name.includes(search.toLowerCase()) || prod.includes(search.toLowerCase());
  });

  return (
    <div>
      <div className="page-header">
        <h1>Allocations</h1>
        <button className="btn btn-primary" onClick={() => { setForm({ employee_id: '', product_id: '', quantity_allocated: 1, notes: '' }); setShowModal(true); }}>
          + Allocate Item
        </button>
      </div>

      <div className="search-bar">
        <input placeholder="🔍 Search by employee or product..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Employee</th><th>Department</th><th>Product</th><th>SKU</th>
              <th>Qty</th><th>Date</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a._id}>
                <td><strong>{a.employee_id?.first_name} {a.employee_id?.last_name}</strong></td>
                <td>{a.employee_id?.department}</td>
                <td>{a.product_id?.product_name}</td>
                <td><code style={{ background: '#edf2f7', padding: '2px 6px', borderRadius: 4 }}>{a.product_id?.sku}</code></td>
                <td>{a.quantity_allocated}</td>
                <td>{new Date(a.allocated_date).toLocaleDateString()}</td>
                <td>
                  <span className={a.status === 'Active' ? 'badge badge-green' : 'badge badge-red'}>
                    {a.status}
                  </span>
                </td>
                <td style={{ display: 'flex', gap: 6 }}>
                  {a.status === 'Active' && (
                    <button className="btn btn-success btn-sm" onClick={() => handleReturn(a._id)}>↩️ Return</button>
                  )}
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a._id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Allocate Item to Employee</h2>
            <div className="form-group">
              <label>Employee *</label>
              <select value={form.employee_id} onChange={e => setForm({ ...form, employee_id: e.target.value })}>
                <option value="">Select employee...</option>
                {employees.map(e => (
                  <option key={e._id} value={e._id}>{e.first_name} {e.last_name} — {e.department}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Product *</label>
              <select value={form.product_id} onChange={e => setForm({ ...form, product_id: e.target.value })}>
                <option value="">Select product...</option>
                {products.map(p => (
                  <option key={p._id} value={p._id}>{p.product_name} (Available: {p.available_quantity})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Quantity</label>
              <input type="number" min={1} value={form.quantity_allocated} onChange={e => setForm({ ...form, quantity_allocated: +e.target.value })} />
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={2} placeholder="Optional notes..." />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn" style={{ background: '#edf2f7' }} onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAllocate}>Allocate</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}