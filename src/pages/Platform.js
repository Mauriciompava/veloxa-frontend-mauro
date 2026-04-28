import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { IoCheckmark, IoShieldCheckmark, IoTrendingUp, IoGitCompareOutline, IoCube, IoAnalytics } from 'react-icons/io5';

const Platform = () => {
    const [activeTab, setActiveTab] = useState('features');

    const features = [
        {
            id: 1,
            icon: IoShieldCheckmark,
            title: 'Rastreo en Tiempo Real 24/7',
            description: 'Monitorea tus envíos segundo a segundo. Localización GPS en cada instante del recorrido.',
            color: '#007BFF'
        },
        {
            id: 2,
            icon: IoCube,
            title: 'Gestión de Inventario Integrada',
            description: 'Conecta tu inventario con VELOXA. Automatización de despachos y actualizaciones automáticas.',
            color: '#28a745'
        },
        {
            id: 3,
            icon: IoAnalytics,
            title: 'Dashboard Analítico Avanzado',
            description: 'Reportes detallados, KPIs, análisis de costos y optimización de rutas automática.',
            color: '#fd7e14'
        },
        {
            id: 4,
            icon: IoGitCompareOutline,
            title: 'Integraciones API RESTful',
            description: 'Conecta VELOXA con tu ERP, WMS o e-commerce en minutos. Documentación completa.',
            color: '#dc3545'
        },
        {
            id: 5,
            icon: IoTrendingUp,
            title: 'Optimización de Rutas IA',
            description: 'Algoritmos de machine learning para entregas más rápidas y economía de combustible.',
            color: '#6f42c1'
        },
        {
            id: 6,
            icon: IoCheckmark,
            title: 'Confirmación de Entrega Digital',
            description: 'Firmas digitales, foto-prueba de entrega, y notificación inmediata al cliente.',
            color: '#20c997'
        }
    ];

    const plans = [
        {
            name: 'Startup',
            price: '$99',
            period: '/mes',
            description: 'Ideal para emprendimientos y pequeños negocios',
            features: [
                'Hasta 100 envíos/mes',
                'Rastreo en tiempo real',
                'Dashboard básico',
                'Email de soporte',
                'API limitada'
            ],
            cta: 'Comenzar Gratis'
        },
        {
            name: 'Profesional',
            price: '$399',
            period: '/mes',
            description: 'Para empresas en crecimiento',
            features: [
                'Hasta 1000 envíos/mes',
                'Rastreo avanzado + IA',
                'Dashboard completo',
                'Soporte prioritario 24/7',
                'API ilimitada',
                'Integraciones custom'
            ],
            cta: 'Contratar Ahora',
            highlight: true
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            period: '',
            description: 'Solución personalizada para grandes operaciones',
            features: [
                'Envíos ilimitados',
                'Todas las features',
                'Dedicado account manager',
                'SLA garantizado 99.9%',
                'Infraestructura dedicada',
                'Consultoría incluida'
            ],
            cta: 'Contactar Ventas'
        }
    ];

    return (
        <div>
            <Navbar />

            {/* HERO OVERLAY - IMAGEN PRINCIPAL */}
            <section className="hero-section" style={{
                backgroundImage: 'url(/images/hero-plataforma.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4rem 0'
            }}>
                <div className="hero-overlay" style={{
                    background: 'linear-gradient(135deg, rgba(10, 42, 67, 0.95) 0%, rgba(10, 42, 67, 0.7) 50%, rgba(0, 123, 255, 0.2) 100%)'
                }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-8" style={{ color: '#fff' }}>
                            <div className="hero-content" style={{ animation: 'fadeInUp 1s ease-out' }}>
                                <div style={{ 
                                    display: 'inline-block', 
                                    padding: '6px 16px', 
                                    background: 'rgba(0, 123, 255, 0.15)', 
                                    borderRadius: '30px', 
                                    marginBottom: '2rem',
                                    border: '1px solid rgba(0, 123, 255, 0.3)',
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    color: '#00D4FF',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase'
                                }}>
                                    🚀 Potencia tu Cadena de Suministro
                                </div>
                                <h1 style={{ 
                                    fontSize: '4.5rem', 
                                    fontWeight: '900', 
                                    marginBottom: '1.5rem', 
                                    letterSpacing: '-2px',
                                    lineHeight: '1.1',
                                    textShadow: '0 5px 15px rgba(0,0,0,0.4)'
                                }}>
                                    Plataforma <span className="gradient-text">Inteligente</span> de Logística
                                </h1>
                                <p style={{ 
                                    fontSize: '1.4rem', 
                                    marginBottom: '2.5rem', 
                                    opacity: 0.9, 
                                    maxWidth: '800px', 
                                    lineHeight: '1.6',
                                    fontWeight: '400'
                                }}>
                                    Tecnología de punta para optimizar tu operación global. Rastreo en tiempo real con IA, automatización inteligente de almacenes y escalabilidad sin límites.
                                </p>
                                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
                                    <button className="btn-primary-cta" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                                        Prueba Gratis 30 Días
                                    </button>
                                    <button className="btn-secondary-cta" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                                        Ver Demo Interactiva
                                    </button>
                                </div>
                                <div style={{ 
                                    display: 'flex', 
                                    gap: '4rem', 
                                    paddingTop: '2rem', 
                                    borderTop: '1px solid rgba(255, 255, 255, 0.15)' 
                                }}>
                                    <div>
                                        <div style={{ fontSize: '2.2rem', fontWeight: '900', color: '#00D4FF' }}>99.9%</div>
                                        <div style={{ fontSize: '1rem', opacity: 0.8, fontWeight: '500' }}>Uptime Garantizado</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '2.2rem', fontWeight: '900', color: '#00D4FF' }}>24/7</div>
                                        <div style={{ fontSize: '1rem', opacity: 0.8, fontWeight: '500' }}>Soporte Experto</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '2.2rem', fontWeight: '900', color: '#00D4FF' }}>500+</div>
                                        <div style={{ fontSize: '1rem', opacity: 0.8, fontWeight: '500' }}>Empresas Globales</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TABS SECTION */}
            <section style={{ padding: '2rem', borderBottom: '1px solid #e0e0e0' }}>
                <div className="container">
                    <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button
                            onClick={() => setActiveTab('features')}
                            style={{
                                padding: '0.75rem 1.5rem',
                                border: 'none',
                                background: activeTab === 'features' ? '#007BFF' : '#f0f0f0',
                                color: activeTab === 'features' ? '#fff' : '#333',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                fontSize: '1rem'
                            }}
                        >
                            Features Principales
                        </button>
                        <button
                            onClick={() => setActiveTab('pricing')}
                            style={{
                                padding: '0.75rem 1.5rem',
                                border: 'none',
                                background: activeTab === 'pricing' ? '#007BFF' : '#f0f0f0',
                                color: activeTab === 'pricing' ? '#fff' : '#333',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                fontSize: '1rem'
                            }}
                        >
                            Planes y Precios
                        </button>
                        <button
                            onClick={() => setActiveTab('integrations')}
                            style={{
                                padding: '0.75rem 1.5rem',
                                border: 'none',
                                background: activeTab === 'integrations' ? '#007BFF' : '#f0f0f0',
                                color: activeTab === 'integrations' ? '#fff' : '#333',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                fontSize: '1rem'
                            }}
                        >
                            Integraciones
                        </button>
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            {activeTab === 'features' && (
                <section style={{ padding: '4rem 2rem' }}>
                    <div className="container">
                        <h2 style={{ color: '#0A2A43', marginBottom: '3rem', textAlign: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
                            Características Avanzadas
                        </h2>

                        <div className="row">
                            {features.map((feature) => {
                                const IconComponent = feature.icon;
                                return (
                                    <div key={feature.id} className="col-lg-4 col-md-6 mb-4">
                                        <div style={{
                                            background: '#fff',
                                            padding: '2rem',
                                            borderRadius: '12px',
                                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                            transition: 'transform 0.3s, box-shadow 0.3s',
                                            height: '100%',
                                            display: 'flex',
                                            flexDirection: 'column'
                                        }}
                                            className="feature-card"
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-8px)';
                                                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                                            }}
                                        >
                                            <IconComponent style={{ fontSize: '2.5rem', color: feature.color, marginBottom: '1rem' }} />
                                            <h4 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                                                {feature.title}
                                            </h4>
                                            <p style={{ color: '#666', flex: 1 }}>
                                                {feature.description}
                                            </p>
                                            <button style={{
                                                background: 'transparent',
                                                border: `2px solid ${feature.color}`,
                                                color: feature.color,
                                                padding: '0.5rem 1rem',
                                                borderRadius: '6px',
                                                cursor: 'pointer',
                                                fontWeight: 'bold',
                                                marginTop: '1rem'
                                            }}>
                                                Conocer Más
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* PRICING */}
            {activeTab === 'pricing' && (
                <section style={{ padding: '4rem 2rem', backgroundColor: '#f8f9fa' }}>
                    <div className="container">
                        <h2 style={{ color: '#0A2A43', marginBottom: '1rem', textAlign: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
                            Planes Flexibles Para Todo Tamaño
                        </h2>
                        <p style={{ textAlign: 'center', color: '#666', marginBottom: '3rem', fontSize: '1.1rem' }}>
                            Escala según tus necesidades. Sin compromisos a largo plazo.
                        </p>

                        <div className="row">
                            {plans.map((plan, idx) => (
                                <div key={idx} className="col-lg-4 col-md-6 mb-4">
                                    <div style={{
                                        background: '#fff',
                                        padding: '2rem',
                                        borderRadius: '12px',
                                        boxShadow: plan.highlight ? '0 8px 24px rgba(0,123,255,0.3)' : '0 2px 8px rgba(0,0,0,0.1)',
                                        border: plan.highlight ? '2px solid #007BFF' : 'none',
                                        position: 'relative',
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column'
                                    }}>
                                        {plan.highlight && (
                                            <div style={{
                                                position: 'absolute',
                                                top: '-15px',
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                background: '#007BFF',
                                                color: '#fff',
                                                padding: '0.5rem 1rem',
                                                borderRadius: '20px',
                                                fontSize: '0.9rem',
                                                fontWeight: 'bold'
                                            }}>
                                                MÁS POPULAR
                                            </div>
                                        )}

                                        <h3 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '0.5rem', marginTop: plan.highlight ? '1rem' : '0' }}>
                                            {plan.name}
                                        </h3>
                                        <p style={{ color: '#666', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                                            {plan.description}
                                        </p>

                                        <div style={{ marginBottom: '1.5rem' }}>
                                            <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#0A2A43' }}>
                                                {plan.price}
                                            </span>
                                            <span style={{ color: '#999', marginLeft: '0.5rem' }}>
                                                {plan.period}
                                            </span>
                                        </div>

                                        <button style={{
                                            background: plan.highlight ? '#007BFF' : '#f0f0f0',
                                            color: plan.highlight ? '#fff' : '#0A2A43',
                                            border: 'none',
                                            padding: '0.75rem 1.5rem',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            fontWeight: 'bold',
                                            marginBottom: '1.5rem',
                                            textTransform: 'uppercase',
                                            fontSize: '0.95rem'
                                        }}>
                                            {plan.cta}
                                        </button>

                                        <ul style={{ listStyle: 'none', padding: 0, flex: 1 }}>
                                            {plan.features.map((feature, i) => (
                                                <li key={i} style={{
                                                    padding: '0.75rem 0',
                                                    borderBottom: '1px solid #f0f0f0',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    color: '#666'
                                                }}>
                                                    <IoCheckmark style={{ color: '#28a745', marginRight: '0.75rem', fontSize: '1.2rem' }} />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* INTEGRACIONES */}
            {activeTab === 'integrations' && (
                <section style={{ padding: '4rem 2rem' }}>
                    <div className="container">
                        <h2 style={{ color: '#0A2A43', marginBottom: '3rem', textAlign: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
                            Integraciones Disponibles
                        </h2>

                        <div className="row">
                            {[
                                { name: 'SAP', logo: '📦', category: 'ERP' },
                                { name: 'Shopify', logo: '🛒', category: 'E-commerce' },
                                { name: 'WooCommerce', logo: '🛍️', category: 'E-commerce' },
                                { name: 'NetSuite', logo: '⚙️', category: 'ERP' },
                                { name: 'Stripe', logo: '💳', category: 'Pagos' },
                                { name: 'Zapier', logo: '⚡', category: 'Automatización' },
                                { name: 'Microsoft Teams', logo: '💬', category: 'Comunicación' },
                                { name: 'Slack', logo: '📢', category: 'Comunicación' },
                            ].map((integration, idx) => (
                                <div key={idx} className="col-md-4 col-lg-3 mb-4">
                                    <div style={{
                                        background: '#fff',
                                        padding: '2rem',
                                        borderRadius: '12px',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                        textAlign: 'center',
                                        transition: 'transform 0.3s'
                                    }}
                                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                    >
                                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                                            {integration.logo}
                                        </div>
                                        <h5 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                                            {integration.name}
                                        </h5>
                                        <p style={{ color: '#999', fontSize: '0.9rem' }}>
                                            {integration.category}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{
                            marginTop: '3rem',
                            padding: '2rem',
                            background: '#f0f8ff',
                            borderRadius: '12px',
                            textAlign: 'center'
                        }}>
                            <h4 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '1rem' }}>
                                ¿Necesitas una integración personalizada?
                            </h4>
                            <p style={{ color: '#666', marginBottom: '1.5rem' }}>
                                Nuestro equipo de desarrolladores puede crear una solución custom para tu sistema.
                            </p>
                            <button style={{
                                background: '#007BFF',
                                color: '#fff',
                                border: 'none',
                                padding: '0.75rem 2rem',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}>
                                Solicitar Integración Custom
                            </button>
                        </div>
                    </div>
                </section>
            )}

            {/* ESTADÍSTICAS */}
            <section style={{ padding: '4rem 2rem', backgroundColor: '#0A2A43', color: '#fff' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '3rem', textAlign: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                        Números que Hablan por Nosotros
                    </h2>

                    <div className="row">
                        <div className="col-md-3 col-sm-6 text-center mb-4">
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>50K+</h3>
                            <p style={{ opacity: 0.9 }}>Envíos mensuales</p>
                        </div>
                        <div className="col-md-3 col-sm-6 text-center mb-4">
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>500+</h3>
                            <p style={{ opacity: 0.9 }}>Empresas activas</p>
                        </div>
                        <div className="col-md-3 col-sm-6 text-center mb-4">
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>99.9%</h3>
                            <p style={{ opacity: 0.9 }}>Uptime SLA</p>
                        </div>
                        <div className="col-md-3 col-sm-6 text-center mb-4">
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>24/7</h3>
                            <p style={{ opacity: 0.9 }}>Soporte premium</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA FINAL */}
            <section style={{ padding: '4rem 2rem', textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                <div className="container">
                    <h2 style={{ color: '#0A2A43', marginBottom: '1.5rem', fontSize: '2.5rem', fontWeight: 'bold' }}>
                        ¿Listo para Transformar tu Logística?
                    </h2>
                    <p style={{ color: '#666', marginBottom: '2rem', fontSize: '1.1rem' }}>
                        Únete a cientos de empresas que optimizaron su cadena de suministro con VELOXA
                    </p>
                    <button className="btn-primary-cta" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                        Comenzar Prueba Gratis
                    </button>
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

export default Platform;
