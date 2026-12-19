import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/logo.png';


const API = 'http://localhost:5000/api/auth';


export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm]     = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/login`, form);
      localStorage.setItem('ituser', JSON.stringify(data));
      toast.success(`Welcome back, ${data.name}!`);
      navigate('/');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    
    <div style={styles.wrapper}>
   
      {/* Page header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>University of Sri Jayewardenepura</h1>
        <p style={styles.headerSub}>External Degrees and Extension Courses Unit</p>
      </div>
      

      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoBox}>
          <img src={logo} alt="Logo" style={styles.logoImg} />
          <h1 style={styles.logoText}>IT Inventory</h1>

         <h2> <p style={styles.logoSub}>(EDECU)</p> </h2>
        </div>

        <h2 style={styles.title}>Sign In</h2>
        <p style={styles.subtitle}>Enter your credentials to access the admin panel</p>

        <div style={styles.formGroup}>
          <label style={styles.label}>Email Address</label>
          <input
            style={styles.input}
            type="email"
            placeholder="admin@company.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <button
          style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? 'Signing in...' : '→  Sign In'}
        </button>

        <p style={styles.switchText}>
          Don't have an account?{' '}
          <Link to="/register" style={styles.link}>Create one here</Link>
        </p>
      </div>
    </div>

    
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a202c 0%, #2d3748 50%, #1a365d 100%)',
    display: 'flex',
    flexDirection: 'column',   
    gap: '16px',               
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },

    header: {
    width: '100%',
    maxWidth: '520px',
    //background: 'linear-gradient(135deg, #e53e3e, #c53030)',
    borderRadius: '12px',
    padding: '18px 24px',
    textAlign: 'center',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
  },

  headerTitle: {
    fontSize: '22px',
    fontWeight: '900',
    color: 'white',
    margin: 0,
  },

  headerSub: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'white',
    marginTop: '4px',
    letterSpacing: '0.3px',
  },


  card: {
    background: 'white',
    borderRadius: '20px',
    padding: '40px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
  },

  logoBox: {
    textAlign: 'center',
    marginBottom: '28px',
  },

  //logo image style
  logoImg: {
  width: '90px',
  height: 'auto',
  objectFit: 'contain',
  display: 'block',
  margin: '0 auto 8px',
},

  logoIcon: { fontSize: '48px' },
  logoText: {
    fontSize: '22px',
    fontWeight: '800',
    color: '#1a202c',
    margin: '8px 0 2px',
  },
  logoSub: { fontSize: '13px', color: '#718096' },
  title: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: '6px',
  },
  subtitle: {
    fontSize: '13px',
    color: '#718096',
    marginBottom: '24px',
  },
  formGroup: { marginBottom: '18px' },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: '6px',
  },
  input: {
    width: '100%',
    padding: '12px 14px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border 0.2s',
  },
  btn: {
    width: '100%',
    padding: '13px',
    background: 'linear-gradient(135deg, #3182ce, #2b6cb0)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '8px',
    letterSpacing: '0.3px',
  },
  switchText: {
    textAlign: 'center',
    fontSize: '13px',
    color: '#718096',
    marginTop: '20px',
  },
  link: { color: '#3182ce', fontWeight: '600', textDecoration: 'none' },
};