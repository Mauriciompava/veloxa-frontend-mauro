import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { IoCheckmarkDone, IoWarning } from 'react-icons/io5';
import axios from 'axios';
import NotificationModal from '../components/NotificationModal';

const NewShipment = () => {
  const [activeItem, setActiveItem] = useState('new');
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    weight: '',
    serviceType: 'express',
    recipient: '',
    phone: '',
    email: '',
    address: '',
    items: '',
    valueDeclaration: '',
    insurance: false,
  });

  const [estimatedCost, setEstimatedCost] = useState(null);
  const [estimatedDays, setEstimatedDays] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: 'success',
    title: '',
    message: '',
    details: null
  });

  // Ciudades disponibles
  const cities = [
    'Medellín',
    'Bogotá',
    'Cali',
    'Barranquilla',
    'Bucaramanga',
    'Cartagena',
    'Pereira',
    'Santa Marta',
    'Cúcuta',
    'Ibagué',
    'Pasto',
    'Manizales',
    'Neiva',
    'Villavicencio',
    'Armenia',
    'Popayán',
    'Sincelejo',
    'Valledupar',
    'Montería',
    'Quibdó'
  ];

  // Tipos de servicio (Costos en COP por kg)
  const serviceTypes = [
    { id: 'express', name: 'Express (Mismo día)', daysMin: 0, daysMax: 1, costPerKg: 15000 },
    { id: 'premium', name: 'Premium (24 horas)', daysMin: 1, daysMax: 1, costPerKg: 12000 },
    { id: 'standard', name: 'Estándar (2-3 días)', daysMin: 2, daysMax: 3, costPerKg: 8000 },
    { id: 'economy', name: 'Económico (4-5 días)', daysMin: 4, daysMax: 5, costPerKg: 5000 }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setFormData({ ...formData, [name]: newValue });

    // Limpiar error cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // Calcular costo estimado
  useEffect(() => {
    if (formData.origin && formData.destination && formData.weight && formData.serviceType) {
      const selectedService = serviceTypes.find(s => s.id === formData.serviceType);
      if (selectedService && parseFloat(formData.weight) > 0) {
        let baseCost = parseFloat(formData.weight) * selectedService.costPerKg;

        // Incremento si es origen y destino diferentes regiones
        if (formData.origin !== formData.destination) {
          baseCost *= 1.2;
        }

        // Agregar seguro
        let insuranceCost = 0;
        if (formData.insurance && formData.valueDeclaration) {
          insuranceCost = parseFloat(formData.valueDeclaration) * 0.02;
        }

        const total = baseCost + insuranceCost;
        setEstimatedCost(total.toFixed(2));
        setEstimatedDays(`${selectedService.daysMin}-${selectedService.daysMax} días hábiles`);
      }
    }
  }, [formData.origin, formData.destination, formData.weight, formData.serviceType, formData.insurance, formData.valueDeclaration]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.origin.trim()) newErrors.origin = 'La ciudad de origen es requerida';
    if (!formData.destination.trim()) newErrors.destination = 'La ciudad de destino es requerida';
    if (!formData.weight || parseFloat(formData.weight) <= 0) newErrors.weight = 'El peso debe ser mayor a 0';
    if (!formData.recipient.trim()) newErrors.recipient = 'El nombre del destinatario es requerido';
    if (!formData.phone.trim()) newErrors.phone = 'El teléfono es requerido';
    if (!formData.email.trim()) newErrors.email = 'El email es requerido';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email inválido';
    if (!formData.address.trim()) newErrors.address = 'La dirección es requerida';
    if (!formData.items.trim()) newErrors.items = 'La descripción del contenido es requerida';
    if (formData.origin === formData.destination) newErrors.destination = 'El origen y destino deben ser diferentes';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setModalConfig({
        isOpen: true,
        type: 'warning',
        title: 'Formulario Incompleto',
        message: 'Por favor completa todos los campos obligatorios antes de continuar.',
        details: null
      });
      return;
    }

    setSubmitted(true);

    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
    try {
      const response = await axios.post(`${API_URL}/shipments`, {
        ...formData,
        items: [{
          description: formData.items,
          quantity: 1,
          weightPerUnit: formData.weight,
          valuePerUnit: formData.valueDeclaration || 0
        }],
        estimatedCost
      });

      if (response.data.success) {
        const { trackingNumber } = response.data.data;
        setModalConfig({
          isOpen: true,
          type: 'success',
          title: '¡Envío Registrado!',
          message: 'El envío ha sido creado exitosamente en el sistema.',
          details: {
            'Número de Guía': trackingNumber,
            'Costo Estimado': `$${parseFloat(estimatedCost).toLocaleString('es-CO')} COP`,
            'Tiempo de Entrega': estimatedDays
          }
        });
        
        setFormData({
          origin: '', destination: '', weight: '', serviceType: 'express',
          recipient: '', phone: '', email: '', address: '', items: '', valueDeclaration: '', insurance: false
        });
        setEstimatedCost(null);
        setEstimatedDays(null);
      }
    } catch (error) {
      console.error('Error al guardar el envío:', error);
      const serverMessage = error.response?.data?.message || 'Error del servidor';
      const serverError = error.response?.data?.error || '';
      
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Error de Registro',
        message: 'Hubo un problema al procesar el envío. Por favor intenta de nuevo.',
        details: {
          'Mensaje': serverMessage,
          'Detalle': serverError,
          'Estado': error.response?.status || 'Error de Red'
        }
      });
    } finally {
      setSubmitted(false);
    }
  };

  const selectedService = serviceTypes.find(s => s.id === formData.serviceType);

  return (
    <div className="dashboard-container">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />

      <div className="main-content">
        <h1 style={{ color: '#0A2A43', marginBottom: '0.5rem', fontSize: '2.5rem', fontWeight: 'bold' }}>
          Crear Nuevo Envío
        </h1>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Completa el formulario para registrar un nuevo envío. Recibirás un número de seguimiento inmediatamente.
        </p>

        <div style={{ maxWidth: '800px' }}>
          <form onSubmit={handleSubmit} style={{
            background: '#fff',
            padding: '2rem',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            {/* SECCIÓN 1: ORIGEN Y DESTINO */}
            <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '2px solid #f0f0f0' }}>
              <h4 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                📍 Origen y Destino
              </h4>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Ciudad de Origen *
                  </label>
                  <select
                    className={`form-select ${errors.origin ? 'is-invalid' : ''}`}
                    name="origin"
                    value={formData.origin}
                    onChange={handleChange}
                    style={{ borderRadius: '8px' }}
                  >
                    <option value="">Selecciona una ciudad</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  {errors.origin && <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>{errors.origin}</small>}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Ciudad de Destino *
                  </label>
                  <select
                    className={`form-select ${errors.destination ? 'is-invalid' : ''}`}
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    style={{ borderRadius: '8px' }}
                  >
                    <option value="">Selecciona una ciudad</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  {errors.destination && <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>{errors.destination}</small>}
                </div>
              </div>
            </div>

            {/* SECCIÓN 2: DETALLES DEL ENVÍO */}
            <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '2px solid #f0f0f0' }}>
              <h4 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                📦 Detalles del Envío
              </h4>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Peso (kg) *
                  </label>
                  <input
                    type="number"
                    className={`form-control ${errors.weight ? 'is-invalid' : ''}`}
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="Ej: 5.5"
                    step="0.1"
                    min="0"
                    style={{ borderRadius: '8px' }}
                  />
                  {errors.weight && <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>{errors.weight}</small>}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Tipo de Servicio *
                  </label>
                  <select
                    className="form-select"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    style={{ borderRadius: '8px' }}
                  >
                    {serviceTypes.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                  {selectedService && (
                    <small style={{ color: '#007BFF', marginTop: '0.5rem', display: 'block', fontWeight: 'bold' }}>
                      ${selectedService.costPerKg}/kg
                    </small>
                  )}
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Descripción de Contenido *
                  </label>
                  <textarea
                    className={`form-control ${errors.items ? 'is-invalid' : ''}`}
                    name="items"
                    value={formData.items}
                    onChange={handleChange}
                    placeholder="Ej: Electrónica, documentos, etc."
                    rows="3"
                    style={{ borderRadius: '8px' }}
                  />
                  {errors.items && <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>{errors.items}</small>}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Valor Declarado (opcional)
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    name="valueDeclaration"
                    value={formData.valueDeclaration}
                    onChange={handleChange}
                    placeholder="COP 0"
                    step="50"
                    min="0"
                    style={{ borderRadius: '8px' }}
                  />
                  <div style={{ marginTop: '0.75rem' }} className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="insurance"
                      name="insurance"
                      checked={formData.insurance}
                      onChange={handleChange}
                      style={{ cursor: 'pointer' }}
                    />
                    <label className="form-check-label" htmlFor="insurance" style={{ cursor: 'pointer', color: '#666', marginTop: '0.25rem' }}>
                      Agregar seguro (2% del valor)
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* SECCIÓN 3: DATOS DEL DESTINATARIO */}
            <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '2px solid #f0f0f0' }}>
              <h4 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                👤 Datos del Destinatario
              </h4>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.recipient ? 'is-invalid' : ''}`}
                    name="recipient"
                    value={formData.recipient}
                    onChange={handleChange}
                    placeholder="Nombre completo"
                    style={{ borderRadius: '8px' }}
                  />
                  {errors.recipient && <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>{errors.recipient}</small>}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+57 300 123 4567"
                    style={{ borderRadius: '8px' }}
                  />
                  {errors.phone && <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>{errors.phone}</small>}
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="destinatario@email.com"
                    style={{ borderRadius: '8px' }}
                  />
                  {errors.email && <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>{errors.email}</small>}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label" style={{ fontWeight: 'bold', color: '#0A2A43' }}>
                    Dirección de Entrega *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Calle, número, apto"
                    style={{ borderRadius: '8px' }}
                  />
                  {errors.address && <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>{errors.address}</small>}
                </div>
              </div>
            </div>

            {/* RESUMEN DE COSTO */}
            {estimatedCost && (
              <div style={{
                background: '#f0f8ff',
                border: '2px solid #007BFF',
                padding: '1.5rem',
                borderRadius: '12px',
                marginBottom: '2rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h5 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                      Costo Estimado
                    </h5>
                    <p style={{ color: '#007BFF', fontSize: '1.1rem', margin: 0 }}>
                      ${parseFloat(estimatedCost).toLocaleString('es-CO')} COP
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ color: '#666', margin: '0 0 0.5rem 0' }}>Tiempo de Entrega</p>
                    <p style={{ color: '#28a745', fontSize: '1.1rem', fontWeight: 'bold', margin: 0 }}>
                      {estimatedDays}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* BOTÓN DE ENVÍO */}
            <button
              type="submit"
              disabled={submitted}
              className="btn-primary-cta w-100"
              style={{
                padding: '0.75rem 2rem',
                fontSize: '1.1rem',
                borderRadius: '8px',
                border: 'none',
                cursor: submitted ? 'not-allowed' : 'pointer',
                opacity: submitted ? 0.7 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              {submitted ? (
                <>
                  <IoCheckmarkDone /> Procesando...
                </>
              ) : (
                'Crear Envío'
              )}
            </button>
          </form>

          {/* INFORMACIÓN ADICIONAL */}
          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: '#fff3cd',
            border: '1px solid #ffc107',
            borderRadius: '12px',
            display: 'flex',
            gap: '1rem',
            alignItems: 'flex-start'
          }}>
            <IoWarning style={{ fontSize: '1.5rem', color: '#dd8000', flexShrink: 0, marginTop: '0.25rem' }} />
            <div>
              <h6 style={{ color: '#0A2A43', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Importante
              </h6>
              <p style={{ color: '#666', margin: 0, fontSize: '0.9rem' }}>
                Verifica que todos los datos sean correctos. Una vez confirmado el envío, recibirás un número de seguimiento por email. El costo estimado puede variar según la ubicación exacta del destino.
              </p>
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

export default NewShipment;
