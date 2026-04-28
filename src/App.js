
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

function App() {
  return (
    <AuthProvider>
      <Router>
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
