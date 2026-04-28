import React from 'react';
import { FaHome, FaPlus, FaBox, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ activeItem, setActiveItem }) => {
  const navigate = useNavigate();

  const handleNavigation = (path, item) => {
    setActiveItem(item);
    navigate(path);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div style={{ padding: '2rem 1rem', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '1rem' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#007BFF' }}>
          ⚡ VELOXA
        </div>
      </div>

      <div
        className={`sidebar-item ${activeItem === 'panel' ? 'active' : ''}`}
        onClick={() => handleNavigation('/dashboard', 'panel')}
      >
        <span className="sidebar-icon"><FaHome /></span>
        <span>Panel</span>
      </div>

      <div
        className={`sidebar-item ${activeItem === 'new' ? 'active' : ''}`}
        onClick={() => handleNavigation('/dashboard/new-shipment', 'new')}
      >
        <span className="sidebar-icon"><FaPlus /></span>
        <span>Nuevo Envío</span>
      </div>

      <div
        className={`sidebar-item ${activeItem === 'shipments' ? 'active' : ''}`}
        onClick={() => handleNavigation('/dashboard/my-shipments', 'shipments')}
      >
        <span className="sidebar-icon"><FaBox /></span>
        <span>Mis Envíos</span>
      </div>

      <div
        className="sidebar-item"
        onClick={handleLogout}
        style={{ marginTop: 'auto', position: 'absolute', bottom: '2rem', width: '100%' }}
      >
        <span className="sidebar-icon"><FaSignOutAlt /></span>
        <span>Cerrar Sesión</span>
      </div>
    </div>
  );
};

export default Sidebar;
