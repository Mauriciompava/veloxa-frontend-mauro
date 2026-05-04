
import React, { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import FeatureCard from '../components/FeatureCard';
import { IoRocket, IoBag, IoGlobeOutline, IoBusiness, IoCheckmarkCircle, IoTrendingUp } from 'react-icons/io5';
import NotificationModal from '../components/NotificationModal';
import QuotationResult from '../components/QuotationResult';

const cities = [
  'Medellín', 'Bogotá', 'Cali', 'Barranquilla', 'Bucaramanga', 'Cartagena',
  'Pereira', 'Santa Marta', 'Cúcuta', 'Ibagué', 'Pasto', 'Manizales',
  'Neiva', 'Villavicencio', 'Armenia', 'Popayán', 'Sincelejo', 'Valledupar',
  'Montería', 'Quibdó'
];

const serviceTypes = [
  { id: 'express', name: 'Express (Mismo día)', daysMin: 0, daysMax: 1, costPerKg: 15000 },
  { id: 'premium', name: 'Premium (24 horas)', daysMin: 1, daysMax: 1, costPerKg: 12000 },
  { id: 'standard', name: 'Estándar (2-3 días)', daysMin: 2, daysMax: 3, costPerKg: 8000 },
  { id: 'economy', name: 'Económico (4-5 días)', daysMin: 4, daysMax: 5, costPerKg: 5000 }
];

const Home = () => {
  const quickTrackingRef = useRef(null);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [progress, setProgress] = useState(0);
  const [quoting, setQuoting] = useState({ origin: '', destination: '', weight: '', serviceType: 'express' });
  const [quoteResult, setQuoteResult] = useState(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: 'success',
    title: '',
    message: '',
    details: null
  });

  const handleQuote = (e) => {
    e.preventDefault();
    const selectedService = serviceTypes.find(s => s.id === quoting.serviceType);
    let baseCost = parseFloat(quoting.weight) * selectedService.costPerKg;
    
    // Incremento por ruta intermunicipal (lógica similar a NewShipment)
    if (quoting.origin !== quoting.destination) {
      baseCost *= 1.2;
    }

    setQuoteResult({
      origin: quoting.origin,
      destination: quoting.destination,
      weight: quoting.weight,
      serviceName: selectedService.name,
      cost: `$${Math.round(baseCost).toLocaleString('es-CO')} COP`,
      time: `${selectedService.daysMin}-${selectedService.daysMax} días hábiles`
    });
    setIsQuoteOpen(true);
  };

  const scrollToQuickTracking = () => {
    quickTrackingRef.current?.scrollIntoView({ behavior: 'smooth' });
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
                  <button className="btn-primary-cta" onClick={scrollToQuickTracking}>
                    <IoRocket className="btn-icon" /> Rastrear Envío
                  </button>
                  <button className="btn-secondary-cta" onClick={scrollToQuickTracking}>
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
      <section id="quick-tracking-section" ref={quickTrackingRef} style={{ padding: '0 2rem 4rem' }}>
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
              <select
                className="form-control"
                value={quoting.origin}
                onChange={(e) => setQuoting({ ...quoting, origin: e.target.value })}
                required
              >
                <option value="">Selecciona origen</option>
                {cities.map(city => <option key={`orig-${city}`} value={city}>{city}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Destino</label>
              <select
                className="form-control"
                value={quoting.destination}
                onChange={(e) => setQuoting({ ...quoting, destination: e.target.value })}
                required
              >
                <option value="">Selecciona destino</option>
                {cities.map(city => <option key={`dest-${city}`} value={city}>{city}</option>)}
              </select>
            </div>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label className="form-label">Peso (kg)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Peso"
                    value={quoting.weight}
                    onChange={(e) => setQuoting({ ...quoting, weight: e.target.value })}
                    required
                    min="1"
                    step="0.1"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label className="form-label">Servicio</label>
                  <select
                    className="form-control"
                    value={quoting.serviceType}
                    onChange={(e) => setQuoting({ ...quoting, serviceType: e.target.value })}
                    required
                  >
                    {serviceTypes.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <button type="submit" className="btn-primary-cta w-100" style={{ marginRight: 0, marginTop: '1rem' }}>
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
            <p>&copy; 2026 Veloxa - Logística en Tiempo Real. Sede Principal: Medellín, Colombia. Todos los derechos reservados.</p>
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
      <QuotationResult
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        data={quoteResult}
      />
    </div>
  );
};

export default Home;
