import React from 'react';
import { IoClose, IoCalculator, IoTime, IoLocation, IoCube } from 'react-icons/io5';

const QuotationResult = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(10, 42, 67, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      animation: 'fadeIn 0.3s ease'
    }}>
      <div style={{
        backgroundColor: '#fff',
        width: '90%',
        maxWidth: '500px',
        borderRadius: '20px',
        padding: '2.5rem',
        position: 'relative',
        boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
        animation: 'slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            color: '#666',
            cursor: 'pointer',
            transition: 'color 0.3s ease'
          }}
        >
          <IoClose />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '70px',
            height: '70px',
            backgroundColor: 'rgba(0, 123, 255, 0.1)',
            color: '#007BFF',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            margin: '0 auto 1rem'
          }}>
            <IoCalculator />
          </div>
          <h2 style={{ color: '#0A2A43', fontWeight: '800', marginBottom: '0.5rem' }}>Tu Cotización</h2>
          <p style={{ color: '#666' }}>Resumen detallado de tu envío proyectado</p>
        </div>

        <div style={{ display: 'grid', gap: '1.2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', background: '#f8f9fa', borderRadius: '12px' }}>
            <IoLocation style={{ color: '#007BFF', fontSize: '1.2rem' }} />
            <div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>Ruta</p>
              <p style={{ margin: 0, color: '#0A2A43', fontWeight: '600' }}>{data.origin} → {data.destination}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', background: '#f8f9fa', borderRadius: '12px' }}>
            <IoCube style={{ color: '#007BFF', fontSize: '1.2rem' }} />
            <div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>Paquete</p>
              <p style={{ margin: 0, color: '#0A2A43', fontWeight: '600' }}>{data.weight} kg - {data.serviceName}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', background: '#f8f9fa', borderRadius: '12px' }}>
            <IoTime style={{ color: '#28A745', fontSize: '1.2rem' }} />
            <div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>Entrega Estimada</p>
              <p style={{ margin: 0, color: '#28A745', fontWeight: '700' }}>{data.time}</p>
            </div>
          </div>

          <div style={{ 
            marginTop: '1rem', 
            padding: '1.5rem', 
            background: 'linear-gradient(135deg, #007BFF 0%, #00D4FF 100%)', 
            borderRadius: '15px', 
            color: '#fff',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.5rem' }}>Total Estimado</p>
            <h3 style={{ margin: 0, fontSize: '2.2rem', fontWeight: '900' }}>{data.cost}</h3>
          </div>
        </div>

        <button 
          onClick={onClose}
          style={{
            width: '100%',
            marginTop: '2rem',
            padding: '1rem',
            backgroundColor: '#0A2A43',
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          Entendido
        </button>
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </div>
  );
};

export default QuotationResult;
