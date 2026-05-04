import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';
import { IoTrashOutline, IoCreateOutline, IoFilterOutline, IoRefreshOutline } from 'react-icons/io5';
import NotificationModal from '../components/NotificationModal';

const MyShipments = () => {
  const [activeItem, setActiveItem] = useState('shipments');
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredStatus, setFilteredStatus] = useState('ALL');
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: 'success',
    title: '',
    message: '',
    details: null,
    onConfirm: null
  });

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

  const fetchShipments = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/shipments`);
      if (response.data.success) {
        setShipments(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching shipments:', error);
      showModal('error', 'Error de Carga', 'No se pudieron obtener los envíos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  const showModal = (type, title, message, details = null, onConfirm = null) => {
    setModalConfig({ isOpen: true, type, title, message, details, onConfirm });
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const response = await axios.patch(`${API_URL}/shipments/${id}/status`, { status: newStatus });
      if (response.data.success) {
        showModal('success', 'Estado Actualizado', `El envío ha pasado a estado: ${newStatus}`);
        fetchShipments();
      }
    } catch (error) {
      showModal('error', 'Error al Actualizar', 'No se pudo cambiar el estado del envío.');
    }
  };

  const handleDelete = (id, trackingNumber) => {
    showModal(
      'warning',
      '¿Eliminar Envío?',
      `Esta acción borrará permanentemente el envío ${trackingNumber} y todo su historial de la base de datos.`,
      { 'Guía': trackingNumber },
      async () => {
        try {
          const response = await axios.delete(`${API_URL}/shipments/${id}`);
          if (response.data.success) {
            showModal('success', 'Eliminado', 'El envío ha sido borrado correctamente.');
            fetchShipments();
          }
        } catch (error) {
          showModal('error', 'Error al Eliminar', 'Hubo un problema al intentar borrar el registro.');
        }
      }
    );
  };

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      'EN_TRANSITO': 'status-in-transit',
      'ENTREGADO': 'status-delivered',
      'PENDIENTE': 'status-pending',
      'RECOGIDO': 'status-in-transit',
      'EN_REPARTO': 'status-in-transit',
      'CANCELADO': 'status-delayed',
      'EXCEPCION': 'status-delayed'
    };
    return statusMap[status] || 'status-pending';
  };

  const filtered = filteredStatus === 'ALL'
    ? shipments
    : shipments.filter((s) => s.status === filteredStatus);

  return (
    <div className="dashboard-container">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />

      <div className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ color: '#0A2A43', fontSize: '2.5rem', fontWeight: 'bold', margin: 0 }}>
              Mis Envíos
            </h1>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>Gestiona tus registros y actualiza estados en tiempo real.</p>
          </div>
          <button 
            onClick={fetchShipments}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: '1px solid #007BFF',
              backgroundColor: '#fff',
              color: '#007BFF',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <IoRefreshOutline /> Actualizar Lista
          </button>
        </div>

        {/* FILTROS */}
        <div style={{ 
          marginBottom: '2rem', 
          display: 'flex', 
          gap: '1rem', 
          flexWrap: 'wrap',
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: '10px', color: '#0A2A43', fontWeight: 'bold' }}>
            <IoFilterOutline /> Filtrar:
          </div>
          {['ALL', 'PENDIENTE', 'RECOGIDO', 'EN_TRANSITO', 'ENTREGADO', 'CANCELADO'].map((status) => (
            <button
              key={status}
              onClick={() => setFilteredStatus(status)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: filteredStatus === status ? '#007BFF' : '#f0f2f5',
                color: filteredStatus === status ? '#fff' : '#555',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontSize: '0.85rem'
              }}
            >
              {status}
            </button>
          ))}
        </div>

        {/* TABLA DE ENVÍOS */}
        <div className="table-container" style={{ background: '#fff', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <div className="spinner-border text-primary" role="status"></div>
              <p style={{ marginTop: '1rem', color: '#666' }}>Cargando envíos...</p>
            </div>
          ) : filtered.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    <th style={{ textAlign: 'left', padding: '15px', color: '#0A2A43' }}>Guía</th>
                    <th style={{ textAlign: 'left', padding: '15px', color: '#0A2A43' }}>Estado</th>
                    <th style={{ textAlign: 'left', padding: '15px', color: '#0A2A43' }}>Origen/Destino</th>
                    <th style={{ textAlign: 'left', padding: '15px', color: '#0A2A43' }}>Peso</th>
                    <th style={{ textAlign: 'left', padding: '15px', color: '#0A2A43' }}>Destinatario</th>
                    <th style={{ textAlign: 'left', padding: '15px', color: '#0A2A43' }}>Fecha</th>
                    <th style={{ textAlign: 'center', padding: '15px', color: '#0A2A43' }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((shipment) => (
                    <tr key={shipment.id} style={{ borderBottom: '1px solid #f9f9f9' }}>
                      <td style={{ padding: '15px', fontWeight: 'bold', fontFamily: 'monospace', color: '#007BFF' }}>
                        {shipment.trackingNumber}
                      </td>
                      <td style={{ padding: '15px' }}>
                        <select
                          value={shipment.status}
                          onChange={(e) => handleUpdateStatus(shipment.id, e.target.value)}
                          className={`status-badge ${getStatusBadgeClass(shipment.status)}`}
                          style={{
                            border: 'none',
                            cursor: 'pointer',
                            outline: 'none',
                            appearance: 'none',
                            textAlign: 'center',
                            width: 'auto',
                            padding: '5px 15px'
                          }}
                        >
                          <option value="PENDIENTE">PENDIENTE</option>
                          <option value="RECOGIDO">RECOGIDO</option>
                          <option value="EN_TRANSITO">EN TRANSITO</option>
                          <option value="EN_REPARTO">EN REPARTO</option>
                          <option value="ENTREGADO">ENTREGADO</option>
                          <option value="CANCELADO">CANCELADO</option>
                          <option value="EXCEPCION">EXCEPCION</option>
                        </select>
                      </td>
                      <td style={{ padding: '15px' }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{shipment.origin}</div>
                        <div style={{ fontSize: '0.8rem', color: '#888' }}>↓ {shipment.destination}</div>
                      </td>
                      <td style={{ padding: '15px' }}>{shipment.weight} kg</td>
                      <td style={{ padding: '15px' }}>{shipment.recipient}</td>
                      <td style={{ padding: '15px', fontSize: '0.85rem', color: '#666' }}>
                        {new Date(shipment.createdAt).toLocaleDateString('es-CO')}
                      </td>
                      <td style={{ padding: '15px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                          <button
                            onClick={() => handleDelete(shipment.id, shipment.trackingNumber)}
                            style={{
                              padding: '8px',
                              borderRadius: '6px',
                              border: 'none',
                              backgroundColor: '#fff1f0',
                              color: '#ff4d4f',
                              cursor: 'pointer'
                            }}
                            title="Eliminar Envío"
                          >
                            <IoTrashOutline size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#999' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
              <h4>No se encontraron envíos</h4>
              <p>Intenta cambiar los filtros o registra un nuevo envío.</p>
            </div>
          )}
        </div>
      </div>

      <NotificationModal
        isOpen={modalConfig.isOpen}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        details={modalConfig.details}
        onClose={() => {
          if (modalConfig.onConfirm) {
            modalConfig.onConfirm();
          }
          setModalConfig({ ...modalConfig, isOpen: false, onConfirm: null });
        }}
      />
    </div>
  );
};

export default MyShipments;
