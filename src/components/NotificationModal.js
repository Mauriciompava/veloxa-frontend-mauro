import React from 'react';
import { IoCheckmarkCircle, IoAlertCircle, IoCloseCircle, IoInformationCircle } from 'react-icons/io5';

const NotificationModal = ({ isOpen, onClose, type = 'success', title, message, details }) => {
  if (!isOpen) return null;

  const config = {
    success: {
      icon: <IoCheckmarkCircle className="text-5xl text-cyan-400" />,
      color: '#00FFFF',
      shadow: '0 0 20px rgba(0, 255, 255, 0.3)'
    },
    error: {
      icon: <IoCloseCircle className="text-5xl text-magenta-400" />,
      color: '#FF00FF',
      shadow: '0 0 20px rgba(255, 0, 255, 0.3)'
    },
    warning: {
      icon: <IoAlertCircle className="text-5xl text-yellow-400" />,
      color: '#FFFF00',
      shadow: '0 0 20px rgba(255, 255, 0, 0.3)'
    },
    info: {
      icon: <IoInformationCircle className="text-5xl text-blue-400" />,
      color: '#0080FF',
      shadow: '0 0 20px rgba(0, 128, 255, 0.3)'
    }
  };

  const current = config[type] || config.info;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 8, 24, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      animation: 'fadeIn 0.3s ease-out'
    }}>
      <div style={{
        backgroundColor: '#1a1f3a',
        border: `1px solid ${current.color}`,
        borderRadius: '20px',
        padding: '40px',
        width: '90%',
        maxWidth: '500px',
        boxShadow: current.shadow,
        textAlign: 'center',
        position: 'relative',
        animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ 
            fontSize: '60px', 
            color: current.color,
            filter: `drop-shadow(0 0 10px ${current.color})`
          }}>
            {current.icon}
          </div>
        </div>

        <h2 style={{ 
          color: '#FFFFFF', 
          fontSize: '24px', 
          marginBottom: '15px',
          fontWeight: '700',
          letterSpacing: '1px'
        }}>
          {title}
        </h2>

        <p style={{ 
          color: '#A0A6B0', 
          fontSize: '16px', 
          lineHeight: '1.6',
          marginBottom: '25px'
        }}>
          {message}
        </p>

        {details && (
          <div style={{
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '30px',
            textAlign: 'left',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            {Object.entries(details).map(([key, value]) => (
              <div key={key} style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666', fontSize: '14px', textTransform: 'capitalize' }}>{key}:</span>
                <span style={{ color: current.color, fontWeight: '600', fontSize: '14px' }}>{value}</span>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={onClose}
          style={{
            backgroundColor: current.color,
            color: '#050818',
            border: 'none',
            borderRadius: '12px',
            padding: '12px 35px',
            fontSize: '16px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: `0 4px 15px ${current.color}44`
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = `0 6px 20px ${current.color}66`;
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = `0 4px 15px ${current.color}44`;
          }}
        >
          ACEPTAR
        </button>

        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default NotificationModal;
