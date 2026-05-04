import React, { useState, useEffect, useRef } from 'react';
import { IoSend, IoClose, IoChatbubbleEllipses, IoArrowForward } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';

const Chatbot = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, text: "¡Hola! Soy Velo, tu asistente virtual de Veloxa. ¿En qué puedo ayudarte hoy?", sender: 'bot', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const botResponses = {
    "hola|buen": { text: "¡Hola! Un gusto saludarte. ¿Deseas rastrear un envío, cotizar o conocer nuestros servicios?", suggestions: ["Rastrear Envío", "Cotizar ahora", "Servicios"] },
    "rastre|seguim|guia|donde": { text: "¡Claro! Te llevo a la sección de rastreo. Solo ingresa tu número de guía para saber dónde está tu paquete.", link: "/#quick-tracking-section" },
    "precio|costo|valor|tarifa|cuanto": { text: "Nuestros precios son competitivos y dependen del peso. Puedes ver la tabla de tarifas o usar la calculadora.", link: "/#quick-tracking-section" },
    "cotiza|calcula": { text: "Te redirijo a nuestra calculadora de cotización inmediata para que obtengas el mejor precio.", link: "/#quick-tracking-section" },
    "tiempo|demora|entrega": { text: "Los tiempos varían: Express (mismo día), Premium (24h) o Estándar (2-3 días).", suggestions: ["Ver Servicios", "Cotizar"] },
    "contacto|hablar|asesor|ayuda|telefono|email": { text: "¿Necesitas ayuda personalizada? Te llevo con uno de nuestros asesores en la página de contacto.", link: "/contacto" },
    "servicio|que hacen": { text: "En Veloxa ofrecemos logística en tiempo real, mensajería express y soluciones corporativas.", link: "/#quick-tracking-section" },
    "gracias|chao|adios": { text: "¡Ha sido un placer ayudarte! Vuelve pronto. ⚡", suggestions: ["Hola de nuevo"] },
    "default": { text: "Lo siento, no entiendo bien esa consulta. ¿Podrías intentar con palabras clave como 'rastreo', 'precio' o 'contacto'?", suggestions: ["Rastrear", "Cotizar", "Contacto"] }
  };

  const handleAction = (link) => {
    if (link) {
      if (link.startsWith('/#')) {
        const id = link.split('#')[1];
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        navigate(link);
      }
      onClose(); // Cerrar el chat al redireccionar para no estorbar
    }
  };

  const handleSend = (e, msgOverride = null) => {
    e.preventDefault();
    const finalInput = msgOverride || input;
    if (!finalInput.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: finalInput,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    const userInput = finalInput.toLowerCase();
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let response = botResponses.default;
      const normalizedInput = userInput.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); 
      
      for (const key in botResponses) {
        if (key === 'default') continue;
        const keys = key.split('|');
        if (keys.some(k => normalizedInput.includes(k.normalize("NFD").replace(/[\u0300-\u036f]/g, "")))) {
          response = botResponses[key];
          break;
        }
      }

      const botMessage = {
        id: Date.now() + 1,
        text: response.text,
        suggestions: response.suggestions,
        link: response.link,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);

      if (response.link) {
        setTimeout(() => handleAction(response.link), 1500);
      }
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '100px',
      right: '30px',
      width: '350px',
      height: '500px',
      backgroundColor: '#fff',
      borderRadius: '20px',
      boxShadow: '0 15px 40px rgba(0,0,0,0.2)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 9998,
      overflow: 'hidden',
      animation: 'slideIn 0.3s ease-out'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: '#0A2A43',
        padding: '1.2rem',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: '#007BFF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '1.2rem' }}>
            <IoChatbubbleEllipses style={{ margin: 'auto' }} />
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: 'bold', fontSize: '0.9rem' }}>Velo Assistant</p>
            <p style={{ margin: 0, fontSize: '0.7rem', opacity: 0.8 }}>⚡ En línea ahora</p>
          </div>
        </div>
        <IoClose 
          style={{ cursor: 'pointer', fontSize: '1.5rem' }} 
          onClick={onClose}
        />
      </div>

      {/* Messages area */}
      <div style={{
        flex: 1,
        padding: '1rem',
        overflowY: 'auto',
        backgroundColor: '#f8f9fa',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '80% '
          }}>
            <div style={{
              backgroundColor: msg.sender === 'user' ? '#007BFF' : '#fff',
              color: msg.sender === 'user' ? '#fff' : '#333',
              padding: '0.8rem 1rem',
              borderRadius: msg.sender === 'user' ? '15px 15px 0 15px' : '15px 15px 15px 0',
              fontSize: '0.9rem',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
              position: 'relative'
            }}>
              {msg.text}
              {msg.suggestions && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.8rem' }}>
                  {msg.suggestions.map(s => (
                    <button
                      key={s}
                      onClick={() => {
                        setInput(s);
                        // Trigger a synthetic event to send
                        const event = { preventDefault: () => {} };
                        handleSend(event, s);
                      }}
                      style={{
                        padding: '4px 10px',
                        fontSize: '0.75rem',
                        borderRadius: '20px',
                        border: '1px solid #007BFF',
                        backgroundColor: 'transparent',
                        color: '#007BFF',
                        cursor: 'pointer'
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {msg.link && (
                <div style={{ 
                  marginTop: '0.8rem', 
                  color: '#28A745', 
                  fontSize: '0.8rem', 
                  fontWeight: 'bold', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  padding: '5px 10px',
                  backgroundColor: 'rgba(40, 167, 69, 0.1)',
                  borderRadius: '10px',
                  animation: 'pulse 1.5s infinite'
                }}>
                  Redirigiendo a la sección... <IoArrowForward />
                </div>
              )}
            </div>
            <p style={{ fontSize: '0.65rem', color: '#999', marginTop: '0.3rem', textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
              {msg.time}
            </p>
          </div>
        ))}
        {isTyping && (
          <div style={{ alignSelf: 'flex-start', color: '#999', fontSize: '0.8rem', fontStyle: 'italic' }}>
            Velo está escribiendo...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSend} style={{
        padding: '1rem',
        backgroundColor: '#fff',
        borderTop: '1px solid #eee',
        display: 'flex',
        gap: '0.5rem'
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe un mensaje..."
          style={{
            flex: 1,
            border: '1px solid #ddd',
            borderRadius: '25px',
            padding: '0.5rem 1rem',
            fontSize: '0.9rem',
            outline: 'none'
          }}
        />
        <button type="submit" style={{
          backgroundColor: '#007BFF',
          color: '#fff',
          border: 'none',
          borderRadius: '50%',
          width: '35px',
          height: '35px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer'
        }}>
          <IoSend />
        </button>
      </form>

      <style>{`
        @keyframes slideIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};

export default Chatbot;
