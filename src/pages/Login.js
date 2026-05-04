

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import NotificationModal from '../components/NotificationModal';

import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: 'error',
    title: '',
    message: '',
    details: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/auth/login`, credentials);
      if (response.data.success) {
        authLogin(response.data.data);
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error en login:', error);
      console.error('Error detallado en login:', error);
      const msg = error.response?.data?.message || 'Error al iniciar sesión';
      const detail = error.response?.data?.error || '';
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Error de Acceso',
        message: 'No se pudo iniciar sesión. Por favor verifica tus credenciales.',
        details: {
          'Mensaje': msg,
          'Detalle': detail
        }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div
        style={{
          backgroundImage: 'url(/images/fondo-login-dashboard.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          padding: '2rem',
          position: 'relative'
        }}
      >
        {/* Overlay oscuro para legibilidad */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(10, 42, 67, 0.7)',
            zIndex: 1
          }}
        ></div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  padding: '3rem 2rem',
                  borderRadius: '15px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <h2
                  style={{
                    textAlign: 'center',
                    color: '#0A2A43',
                    marginBottom: '2rem',
                    fontWeight: 'bold',
                  }}
                >
                  Acceso a Veloxa
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="form-group mb-3">
                    <label className="form-label" style={{ fontWeight: '600', color: '#0A2A43' }}>
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={credentials.email}
                      onChange={handleChange}
                      placeholder="usuario@ejemplo.com"
                      required
                      style={{ borderColor: '#ddd', padding: '10px 12px' }}
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label className="form-label" style={{ fontWeight: '600', color: '#0A2A43' }}>
                      Contraseña
                    </label>
                    <div style={{ position: 'relative' }}>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="form-control"
                        name="password"
                        value={credentials.password}
                        onChange={handleChange}
                        placeholder="●●●●●●●●"
                        required
                        style={{ borderColor: '#ddd', padding: '10px 12px' }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute',
                          right: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          border: 'none',
                          background: 'none',
                          cursor: 'pointer',
                          color: '#007BFF',
                        }}
                      >
                        {showPassword ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary-cta w-100"
                    style={{ marginRight: 0, marginTop: '1rem' }}
                  >
                    Iniciar Sesión
                  </button>
                </form>

                <div
                  style={{
                    textAlign: 'center',
                    marginTop: '1.5rem',
                    fontSize: '0.9rem',
                    color: '#555',
                  }}
                >
                  <p>
                    ¿No tienes cuenta? <span 
                      onClick={() => navigate('/register')} 
                      style={{ color: '#007BFF', cursor: 'pointer', fontWeight: 'bold' }}
                    >Regístrate aquí</span>
                  </p>
                  <a href="#" style={{ color: '#007BFF', textDecoration: 'none', fontSize: '0.85rem' }}>
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <NotificationModal
        isOpen={modalConfig.isOpen}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        details={modalConfig.details}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
      />
    </div>
  );
};

export default Login;
