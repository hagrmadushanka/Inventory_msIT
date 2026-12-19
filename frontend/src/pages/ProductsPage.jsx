import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = 'http://localhost:5000/api';

export default function ProductsPage() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal,  setShowModal]  = useState(false);
  const [editing,    setEditing]    = useState(null);
  const [search,     setSearch]     = useState('');
  const [form, setForm] = useState({
    sku: '', product_name: '', category_id: '',
    total_quantity: 0, available_quantity: 0, description: ''
  });

  const load = async () => {
    const [p, c] = await Promise.all([axios.get(`${API}/products`), axios.get(`${API}/categories`)]);
    setProducts(p.data);
    setCategories(c.data);
  };
  useEffect(() => { load(); }, []);

  const openAdd  = () => { setEditing(null); setForm({ sku: '', product_name: '', category_id: '', total_quantity: 0, available_quantity: 0, description: '' }); setShowModal(true); };
  const openEdit = p  => { setEditing(p); setForm({ sku: p.sku, product_name: p.product_name, category_id: p.category_id?._id || p.category_id, total_quantity: p.total_quantity, available_quantity: p.available_quantity, description: p.description || '' }); setShowModal(true); };

  const handleSave = async () => {
    try {
      if (editing) {
        await axios.put(`${API}/products/${editing._id}`, form);
        toast.success('Product updated');
      } else {
        await axios.post(`${API}/products`, form);
        toast.success('Product created');
      }
      setShowModal(false);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Error');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete product?')) return;
    await axios.delete(`${API}/products/${id}`);
    toast.success('Deleted');
    load();
  };

  const filtered = products.filter(p =>
    p.product_name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <h1>Products</h1>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Product</button>
      </div>

      <div className="search-bar">
        <input placeholder="🔍 Search by name or SKU..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>SKU</th><th>Product Name</th><th>Category</th><th>Total Qty</th><th>Available</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p._id}>
                <td><code style={{ background: '#edf2f7', padding: '2px 6px', borderRadius: 4 }}>{p.sku}</code></td>
                <td>{p.product_name}</td>
                <td>{p.category_id?.category_name || '—'}</td>
                <td>{p.total_quantity}</td>
                <td>
                  <span className={p.available_quantity === 0 ? 'badge badge-red' : p.available_quantity <= 3 ? 'badge badge-yellow' : 'badge badge-green'}>
                    {p.available_quantity}
                  </span>
                </td>
                <td style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-warning btn-sm" onClick={() => openEdit(p)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-sm"  onClick={() => handleDelete(p._id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{editing ? 'Edit Product' : 'Add Product'}</h2>
            <div className="form-row">
              <div className="form-group">
                <label>SKU *</label>
                <input value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} placeholder="e.g. PRN-HP-001" />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })}>
                  <option value="">Select...</option>
                  {categories.map(c => <option key={c._id} value={c._id}>{c.category_name}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Product Name *</label>
              <input value={form.product_name} onChange={e => setForm({ ...form, product_name: e.target.value })} placeholder="e.g. HP LaserJet M102w" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Total Quantity</label>
                <input type="number" value={form.total_quantity} onChange={e => setForm({ ...form, total_quantity: +e.target.value })} />
              </div>
              <div className="form-group">
                <label>Available Quantity</label>
                <input type="number" value={form.available_quantity} onChange={e => setForm({ ...form, available_quantity: +e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2} />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn" style={{ background: '#edf2f7' }} onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}