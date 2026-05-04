
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import NewShipment from './pages/NewShipment';
import MyShipments from './pages/MyShipments';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/Contact';
import Platform from './pages/Platform';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import WhatsAppFloating from './components/WhatsAppFloating';
import Chatbot from './components/Chatbot';
import { IoChatbubbleEllipses } from 'react-icons/io5';

function App() {
  const [isChatOpen, setIsChatOpen] = React.useState(false);

  React.useEffect(() => {
    const handleOpenChat = () => setIsChatOpen(true);
    window.addEventListener('openChat', handleOpenChat);
    return () => window.removeEventListener('openChat', handleOpenChat);
  }, []);

  return (
    <AuthProvider>
      <Router>
        <WhatsAppFloating />
        
        {/* Chatbot Toggle Button */}
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          style={{
            position: 'fixed',
            bottom: '100px',
            right: '30px',
            width: '60px',
            height: '60px',
            backgroundColor: '#0A2A43',
            color: '#fff',
            borderRadius: '50%',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
            zIndex: 9997,
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <IoChatbubbleEllipses />
        </button>

        <Chatbot 
          isOpen={isChatOpen} 
          onClose={() => setIsChatOpen(false)} 
        />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/envios" element={<Home />} />
          <Route path="/plataforma" element={<Platform />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Rutas Protegidas */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/new-shipment" element={
            <ProtectedRoute>
              <NewShipment />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/my-shipments" element={
            <ProtectedRoute>
              <MyShipments />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
