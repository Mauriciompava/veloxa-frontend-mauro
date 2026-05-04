import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import NotificationModal from '../components/NotificationModal';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'admin' // Predeterminado como admin según solicitud
  });
  const [loading, setLoading] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: 'success',
    title: '',
    message: '',
    details: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setModalConfig({
        isOpen: true,
        type: 'warning',
        title: 'Contraseñas no coinciden',
        message: 'Por favor verifica que ambas contraseñas sean idénticas.',
        details: null
      });
      return;
    }

    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
    
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        fullName: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      });

      if (response.data.success) {
        setModalConfig({
          isOpen: true,
          type: 'success',
          title: '¡Registro Exitoso!',
          message: 'Tu cuenta ha sido creada. Ahora puedes acceder al sistema.',
          details: {
            'Usuario': formData.email,
            'Rol': formData.role
          }
        });
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      }
    } catch (error) {
      console.error('Error detallado:', error);
      
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Error de Registro',
        message: 'No se pudo completar el registro del usuario.',
        details: {
          'Error': error.response?.data?.message || error.message || 'Error desconocido'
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
            <div className="col-md-6 col-lg-5">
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
                  Registro de Administrador
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="form-group mb-3">
                    <label className="form-label" style={{ fontWeight: '600', color: '#0A2A43' }}>
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Juan Pérez"
                      required
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label className="form-label" style={{ fontWeight: '600', color: '#0A2A43' }}>
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="admin@veloxa.com"
                      required
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label className="form-label" style={{ fontWeight: '600', color: '#0A2A43' }}>
                      Contraseña
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="●●●●●●●●"
                      required
                    />
                  </div>

                  <div className="form-group mb-4">
                    <label className="form-label" style={{ fontWeight: '600', color: '#0A2A43' }}>
                      Confirmar Contraseña
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="●●●●●●●●"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary-cta w-100"
                    disabled={loading}
                    style={{ marginRight: 0 }}
                  >
                    {loading ? 'Registrando...' : 'Crear Cuenta'}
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
                    ¿Ya tienes cuenta? <span 
                      onClick={() => navigate('/login')} 
                      style={{ color: '#007BFF', cursor: 'pointer', fontWeight: 'bold' }}
                    > Inicia sesión aquí</span>
                  </p>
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

export default Register;
