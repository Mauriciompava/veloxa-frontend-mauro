import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { IoCall, IoLocationSharp, IoMailSharp, IoChatbubblesSharp } from 'react-icons/io5';
import NotificationModal from '../components/NotificationModal';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    category: 'Consulta General'
  });

  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setModalConfig({
        isOpen: true,
        type: 'warning',
        title: 'Campos Requeridos',
        message: 'Por favor completa al menos el nombre, email y mensaje.',
        details: null
      });
      setLoading(false);
      return;
    }

    setModalConfig({
      isOpen: true,
      type: 'success',
      title: 'Mensaje Recibido',
      message: `Gracias ${formData.fullName}. Hemos recibido tu consulta y un asesor te responderá a ${formData.email} en menos de 24 horas.`,
      details: {
        'Categoría': formData.category,
        'Asunto': formData.subject
      }
    });

    setFormData({
      fullName: '', email: '', phone: '', company: '', subject: '', message: '', category: 'Consulta General'
    });
    setLoading(false);
  };

  return (
    <div>
      <Navbar />

      {/* HERO SECTION */}
      <section className="contact-hero" style={{
        background: 'linear-gradient(135deg, #0A2A43 0%, #1a4d6d 100%)',
        padding: '4rem 2rem',
        color: '#fff',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Centro de Contacto VELOXA
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
            Estamos disponibles 24/7 para resolver tus dudas y ofrecer soluciones logísticas personalizadas
          </p>
        </div>
      </section>

      {/* INFORMACIÓN DE CONTACTO RÁPIDA */}
      <section style={{ padding: '4rem 2rem', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4">
              <div style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <IoMailSharp style={{ fontSize: '2.5rem', color: '#007BFF', marginBottom: '1rem' }} />
                <h5 style={{ fontWeight: 'bold', color: '#0A2A43' }}>Email</h5>
                <p style={{ color: '#666' }}>contacto@veloxa.com</p>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>Respuesta en su mayor brevedad</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <IoCall style={{ fontSize: '2.5rem', color: '#28a745', marginBottom: '1rem' }} />
                <h5 style={{ fontWeight: 'bold', color: '#0A2A43' }}>Teléfono</h5>
                <p style={{ color: '#666' }}>+57 (310) 234-5678</p>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>Lun-Dom 8:00 - 20:00</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <IoLocationSharp style={{ fontSize: '2.5rem', color: '#fd7e14', marginBottom: '1rem' }} />
                <h5 style={{ fontWeight: 'bold', color: '#0A2A43' }}>Ubicación</h5>
                <p style={{ color: '#666' }}>Av. Felicidad, # Paz-Calma Piso 2</p>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>Medellín, Colombia</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div 
                onClick={() => window.dispatchEvent(new Event('openChat'))}
                style={{
                  background: '#fff',
                  padding: '2rem',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  border: '2px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.borderColor = '#007BFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                <IoChatbubblesSharp style={{ fontSize: '2.5rem', color: '#007BFF', marginBottom: '1rem' }} />
                <h5 style={{ fontWeight: 'bold', color: '#0A2A43' }}>Chat Virtual</h5>
                <p style={{ color: '#666' }}>Asistente IA Velo</p>
                <p style={{ color: '#007BFF', fontSize: '0.9rem', fontWeight: 'bold' }}>¡Habla ahora!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULARIO DE CONTACTO */}
      <section style={{ padding: '4rem 2rem' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <h2 style={{ color: '#0A2A43', marginBottom: '3rem', textAlign: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
                Envíanos tu Consulta
              </h2>

              <form onSubmit={handleSubmit} style={{
                background: '#fff',
                padding: '2.5rem',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+57 300 000 0000"
                    />
                  </div>

                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                      Empresa
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Tu empresa"
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                      Categoría *
                    </label>
                    <select
                      className="form-select"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option>Consulta General</option>
                      <option>Soporte Técnico</option>
                      <option>Información de Servicios</option>
                      <option>B2B</option>
                      <option>Reclamo</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                      Asunto *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="¿Cuál es tu consulta?"
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Mensaje *
                  </label>
                  <textarea
                    className="form-control"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos más..."
                    rows="6"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary-cta w-100"
                  style={{
                    padding: '0.75rem 2rem',
                    fontSize: '1.1rem',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  {loading ? '⏳ Enviando...' : 'Enviar Mensaje'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <h5 className="footer-title">Empresa</h5>
              <a href="#" className="footer-link">Sobre Nosotros</a>
              <a href="#" className="footer-link">Carreras</a>
              <a href="#" className="footer-link">Blog</a>
            </div>
            <div className="col-md-3">
              <h5 className="footer-title">Servicios</h5>
              <a href="#" className="footer-link">Rastreo</a>
              <a href="#" className="footer-link">Cotizaciones</a>
              <a href="#" className="footer-link">Soluciones B2B</a>
            </div>
            <div className="col-md-3">
              <h5 className="footer-title">Soporte</h5>
              <a href="#" className="footer-link">Centro de Ayuda</a>
              <a href="#" className="footer-link">Contacto</a>
              <a href="#" className="footer-link">Estado del Servicio</a>
            </div>
            <div className="col-md-3">
              <h5 className="footer-title">Descarga la App</h5>
              <a href="#" style={{ display: 'block', marginBottom: '0.75rem' }}>
                <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" style={{ width: '100%', maxWidth: '180px' }} />
              </a>
              <a href="#" style={{ display: 'block' }}>
                <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Google Play" style={{ width: '100%', maxWidth: '180px' }} />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Veloxa. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
      <NotificationModal
        isOpen={modalConfig.isOpen}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        details={modalConfig.details}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
      />
      />
    </div>
  );
};

export default Contact;
