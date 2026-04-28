
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import FeatureCard from '../components/FeatureCard';
import { IoRocket, IoBag, IoGlobeOutline, IoBusiness, IoCheckmarkCircle, IoTrendingUp } from 'react-icons/io5';

const Home = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [progress, setProgress] = useState(0);
  const [quoting, setQuoting] = useState({ origin: '', destination: '', weight: '' });

  const handleQuote = (e) => {
    e.preventDefault();
    console.log('Cotización:', quoting);
    alert('¡Cotización solicitada! En breve nos pondremos en contacto.');
  };

  return (
    <div>
      <Navbar />

      {/* HERO SECTION - IMAGEN DE FONDO COMPLETA */}
      <section className="hero-section" style={{
        backgroundImage: 'url(/images/camion-veloxa.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
        backgroundAttachment: 'fixed',
        padding: '8rem 2rem'
      }}>
        {/* Overlay oscuro para legibilidad con efecto premium */}
        <div className="hero-overlay"></div>

        <div className="container-fluid" style={{ position: 'relative', zIndex: 2 }}>
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="hero-content">
                <div className="hero-badge" style={{ 
                  display: 'inline-block', 
                  padding: '5px 15px', 
                  background: 'rgba(0, 123, 255, 0.2)', 
                  borderRadius: '20px', 
                  marginBottom: '1.5rem',
                  border: '1px solid rgba(0, 123, 255, 0.4)',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#00D4FF'
                }}>
                  ✨ Nueva Flota VELOXA 2026
                </div>
                <h1 className="hero-title">
                  <span className="gradient-text">Logística</span> en Tiempo Real
                </h1>
                <p className="hero-subtitle">
                  Mueve el mundo con un clic. Rastreo inmediato, entrega garantizada.
                </p>
                <p className="hero-description">
                  Experimentá velocidad, confiabilidad y transparencia en cada envío.
                  VELOXA: La revolución de la logística urbana al alcance de tus dedos.
                </p>
                <div className="hero-buttons">
                  <button className="btn-primary-cta">
                    <IoRocket className="btn-icon" /> Rastrear Envío
                  </button>
                  <button className="btn-secondary-cta">
                    <IoTrendingUp className="btn-icon" /> Rastreo Rápido
                  </button>
                </div>
                <div className="hero-stats">
                  <div className="stat-item">
                    <span className="stat-number">50K+</span>
                    <span className="stat-label">Envíos/mes</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">24h</span>
                    <span className="stat-label">Entrega máx</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">98%</span>
                    <span className="stat-label">Satisfacción</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN DE RASTREO RÁPIDO */}
      <section style={{ padding: '0 2rem 4rem' }}>
        <div className="container">
          <div className="quick-tracking">
            <h3 className="quick-tracking-title">Rastreo Rápido de Envío</h3>
            <input
              type="text"
              className="tracking-input"
              placeholder="Ingresa tu número de guía"
              value={trackingNumber}
              onChange={(e) => {
                setTrackingNumber(e.target.value);
                setProgress(Math.random() * 100);
              }}
            />
            {trackingNumber && (
              <div className="progress-container">
                <small style={{ color: '#555' }}>Progreso de entrega</small>
                <div className="progress">
                  <div
                    className="progress-bar"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <small style={{ color: '#007BFF' }}>
                  {Math.round(progress)}% completado
                </small>
              </div>
            )}
            <button className="btn-primary-cta w-100" style={{ marginRight: 0 }}>
              Rastrear Ahora
            </button>
          </div>
        </div>
      </section>

      {/* SECCIÓN DE FEATURES */}
      <section className="features-section">
        <div className="container">
          <h2 className="features-title">Nuestros Servicios</h2>
          <div className="row" style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
            <div style={{ flex: '1 1 23%', minWidth: '200px' }}>
              <FeatureCard
                icon={IoRocket}
                title="Logística Urbana Express"
                description="Entregas rápidas en tu ciudad. Mismo día o 24 horas máximo."
                gradient="from-blue-500"
              />
            </div>
            <div style={{ flex: '1 1 23%', minWidth: '200px' }}>
              <FeatureCard
                icon={IoBag}
                title="Red Nacional Inteligente"
                description="Cobertura en toda la nación. Logística optimizada punto a punto."
                gradient="from-cyan-500"
              />
            </div>
            <div style={{ flex: '1 1 23%', minWidth: '200px' }}>
              <FeatureCard
                icon={IoGlobeOutline}
                title="Internacional"
                description="Envíos a nivel mundial. Aduanas, trámites y logística integrados."
                gradient="from-purple-500"
              />
            </div>
            <div style={{ flex: '1 1 23%', minWidth: '200px' }}>
              <FeatureCard
                icon={IoBusiness}
                title="Soluciones Empresariales"
                description="Planes personalizados para tu negocio. Volumen, B2B, integraciones."
                gradient="from-orange-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN DE COTIZACIÓN */}
      <section className="quoting-section">
        <div className="container">
          <h2 className="quoting-title">Obtén tu Cotización</h2>
          <form className="quoting-form" onSubmit={handleQuote}>
            <div className="form-group">
              <label className="form-label">Origen</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ciudad de salida"
                value={quoting.origin}
                onChange={(e) => setQuoting({ ...quoting, origin: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Destino</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ciudad de destino"
                value={quoting.destination}
                onChange={(e) => setQuoting({ ...quoting, destination: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Peso (kg)</label>
              <input
                type="number"
                className="form-control"
                placeholder="Peso del envío"
                value={quoting.weight}
                onChange={(e) => setQuoting({ ...quoting, weight: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn-primary-cta w-100" style={{ marginRight: 0 }}>
              Cotizar Ahora
            </button>
          </form>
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
            <p>&copy; 2026 Veloxa - Logística en Tiempo Real. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
