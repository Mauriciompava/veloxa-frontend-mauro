import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const MyShipments = () => {
  const [activeItem, setActiveItem] = useState('shipments');
  const [shipments] = useState([
    {
      id: 1,
      guide: 'VEL-001-2026',
      status: 'In Transit',
      origin: 'CDMX',
      destination: 'Monterrey',
      date: '2026-03-08',
      weight: '5.5 kg',
      recipient: 'Juan Pérez',
    },
    {
      id: 2,
      guide: 'VEL-002-2026',
      status: 'Delivered',
      origin: 'Guadalajara',
      destination: 'Puebla',
      date: '2026-03-07',
      weight: '3.2 kg',
      recipient: 'María García',
    },
    {
      id: 3,
      guide: 'VEL-003-2026',
      status: 'Pending',
      origin: 'Leon',
      destination: 'Querétaro',
      date: '2026-03-08',
      weight: '12.0 kg',
      recipient: 'Carlos López',
    },
    {
      id: 4,
      guide: 'VEL-004-2026',
      status: 'In Transit',
      origin: 'Cancun',
      destination: 'Playa del Carmen',
      date: '2026-03-07',
      weight: '2.8 kg',
      recipient: 'Ana Martínez',
    },
  ]);

  const [filteredStatus, setFilteredStatus] = useState('All');

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      'In Transit': 'status-in-transit',
      'Delivered': 'status-delivered',
      'Pending': 'status-pending',
      'Delayed': 'status-delayed',
    };
    return statusMap[status] || 'status-pending';
  };

  const filtered =
    filteredStatus === 'All'
      ? shipments
      : shipments.filter((s) => s.status === filteredStatus);

  return (
    <div className="dashboard-container">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />

      <div className="main-content">
        <h1 style={{ color: '#0A2A43', marginBottom: '2rem', fontSize: '2.5rem', fontWeight: 'bold' }}>
          Mis Envíos
        </h1>

        {/* FILTROS */}
        <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {['All', 'In Transit', 'Delivered', 'Pending'].map((status) => (
            <button
              key={status}
              onClick={() => setFilteredStatus(status)}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: filteredStatus === status ? '#007BFF' : '#f5f5f5',
                color: filteredStatus === status ? '#fff' : '#333',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              {status}
            </button>
          ))}
        </div>

        {/* TABLA DE ENVÍOS */}
        <div className="table-container">
          <h3 className="table-title">Listado de Envíos</h3>
          {filtered.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Guía</th>
                    <th>Estado</th>
                    <th>Origen</th>
                    <th>Destino</th>
                    <th>Peso</th>
                    <th>Destinatario</th>
                    <th>Fecha</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((shipment) => (
                    <tr key={shipment.id}>
                      <td style={{ fontWeight: 'bold', color: '#0A2A43' }}>{shipment.guide}</td>
                      <td>
                        <span className={`status-badge ${getStatusBadgeClass(shipment.status)}`}>
                          {shipment.status}
                        </span>
                      </td>
                      <td>{shipment.origin}</td>
                      <td>{shipment.destination}</td>
                      <td>{shipment.weight}</td>
                      <td>{shipment.recipient}</td>
                      <td>{shipment.date}</td>
                      <td>
                        <button
                          style={{
                            padding: '6px 12px',
                            border: 'none',
                            borderRadius: '6px',
                            backgroundColor: '#007BFF',
                            color: '#fff',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                          }}
                        >
                          Ver Detalles
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: '#999', padding: '2rem' }}>
              No hay envíos con ese estado.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyShipments;
