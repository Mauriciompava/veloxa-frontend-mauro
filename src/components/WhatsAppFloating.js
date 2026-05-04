import React from 'react';
import { IoLogoWhatsapp } from 'react-icons/io5';

const WhatsAppFloating = () => {
  const phoneNumber = "573102345678"; // Número de ejemplo
  const message = "Hola Veloxa, necesito ayuda con un envío.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        backgroundColor: '#25D366',
        color: '#fff',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2.5rem',
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
        zIndex: 9999,
        transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        textDecoration: 'none'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1) rotate(10deg)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 211, 102, 0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
      }}
      title="Contactar por WhatsApp"
    >
      <IoLogoWhatsapp />
      <span style={{
        position: 'absolute',
        right: '70px',
        backgroundColor: '#fff',
        color: '#333',
        padding: '8px 15px',
        borderRadius: '20px',
        fontSize: '0.9rem',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        opacity: 0,
        transition: 'opacity 0.3s ease',
        pointerEvents: 'none',
        border: '1px solid #eee'
      }} className="wa-label">
        ¿Necesitas ayuda?
      </span>
      <style>{`
        a:hover .wa-label {
          opacity: 1 !important;
        }
      `}</style>
    </a>
  );
};

export default WhatsAppFloating;
