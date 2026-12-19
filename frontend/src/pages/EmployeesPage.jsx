import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = 'http://localhost:5000/api/employees';

const DEPARTMENTS = ['HR', 'Finance', 'IT', 'QA', 'Admin', 'Marketing', 'Operations', 'Management'];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing,   setEditing]   = useState(null);
  const [search,    setSearch]    = useState('');
  const [form, setForm] = useState({ first_name: '', last_name: '', department: '', email: '', phone: '' });

  const load = () => axios.get(API).then(r => setEmployees(r.data));
  useEffect(() => { load(); }, []);

  const openAdd  = () => { setEditing(null); setForm({ first_name: '', last_name: '', department: '', email: '', phone: '' }); setShowModal(true); };
  const openEdit = e  => { setEditing(e); setForm({ first_name: e.first_name, last_name: e.last_name, department: e.department, email: e.email, phone: e.phone || '' }); setShowModal(true); };

  const handleSave = async () => {
    try {
      if (editing) {
        await axios.put(`${API}/${editing._id}`, form);
        toast.success('Employee updated');
      } else {
        await axios.post(API, form);
        toast.success('Employee added');
      }
      setShowModal(false);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Error');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete employee?')) return;
    await axios.delete(`${API}/${id}`);
    toast.success('Deleted');
    load();
  };

  const filtered = employees.filter(e =>
    `${e.first_name} ${e.last_name} ${e.email} ${e.department}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <h1>Employees</h1>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Employee</button>
      </div>

      <div className="search-bar">
        <input placeholder="🔍 Search employees..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>Name</th><th>Department</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((e, i) => (
              <tr key={e._id}>
                <td>{i + 1}</td>
                <td><strong>{e.first_name} {e.last_name}</strong></td>
                <td><span className="badge badge-blue">{e.department}</span></td>
                <td>{e.email}</td>
                <td>{e.phone || '—'}</td>
                <td style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-warning btn-sm" onClick={() => openEdit(e)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-sm"  onClick={() => handleDelete(e._id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{editing ? 'Edit Employee' : 'Add Employee'}</h2>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Department *</label>
                <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
                  <option value="">Select...</option>
                  {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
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