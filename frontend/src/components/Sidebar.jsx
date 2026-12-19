import { NavLink, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const navigate  = useNavigate();
  const user      = JSON.parse(localStorage.getItem('ituser') || '{}');

  const links = [
    { to: '/',            icon: '📊', label: 'Dashboard'   },
    { to: '/categories',  icon: '🗂️',  label: 'Categories'  },
    { to: '/products',    icon: '📦', label: 'Products'    },
    { to: '/employees',   icon: '👥', label: 'Employees'   },
    { to: '/allocations', icon: '🔗', label: 'Allocations' },
    { to: '/orders',      icon: '🛒', label: 'Orders'      },
  ];

  const handleLogout = () => {
    localStorage.removeItem('ituser');
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
         IT Inventory
        <span>EDECU USJ</span>
      </div>

      {/* User Info */}
      <div style={{
        padding: '12px 20px',
        borderBottom: '1px solid #2d3748',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: '#3182ce',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 14, color: 'white', flexShrink: 0,
        }}>
          {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'white' }}>
            {user.name || 'Admin'}
          </div>
          <div style={{ fontSize: 11, color: '#a0aec0' }}>{user.role || 'admin'}</div>
        </div>
      </div>

      <nav className="sidebar-nav" style={{ flex: 1 }}>
        {links.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <span>{l.icon}</span> {l.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid #2d3748' }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%', padding: '10px',
            background: '#e53e3e', color: 'white',
            border: 'none', borderRadius: 8,
            cursor: 'pointer', fontSize: 15, fontWeight: 600,
          }}
        >
           Logout
        </button>
      </div>
    </div>
  );
}