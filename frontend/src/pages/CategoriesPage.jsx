import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = 'http://localhost:5000/api/categories';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal]   = useState(false);
  const [editing, setEditing]       = useState(null);
  const [form, setForm]             = useState({ category_name: '', description: '' });

  const load = () => axios.get(API).then(r => setCategories(r.data));
  useEffect(() => { load(); }, []);

  const openAdd  = () => { setEditing(null); setForm({ category_name: '', description: '' }); setShowModal(true); };
  const openEdit = c  => { setEditing(c);    setForm({ category_name: c.category_name, description: c.description || '' }); setShowModal(true); };

  const handleSave = async () => {
    try {
      if (editing) {
        await axios.put(`${API}/${editing._id}`, form);
        toast.success('Category updated');
      } else {
        await axios.post(API, form);
        toast.success('Category created');
      }
      setShowModal(false);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Error');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this category?')) return;
    await axios.delete(`${API}/${id}`);
    toast.success('Deleted');
    load();
  };

  return (
    <div>
      <div className="page-header">
        <h1>Categories</h1>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Category</button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>Category Name</th><th>Description</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {categories.map((c, i) => (
              <tr key={c._id}>
                <td>{i + 1}</td>
                <td><strong>{c.category_name}</strong></td>
                <td>{c.description || '—'}</td>
                <td style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-warning btn-sm" onClick={() => openEdit(c)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-sm"  onClick={() => handleDelete(c._id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{editing ? 'Edit Category' : 'Add Category'}</h2>
            <div className="form-group">
              <label>Category Name *</label>
              <input value={form.category_name} onChange={e => setForm({ ...form, category_name: e.target.value })} placeholder="e.g. Hardware" />
            </div>
            <div className="form-group">
              <label>Description</label>
              <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Optional description" />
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