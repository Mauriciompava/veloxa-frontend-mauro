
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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/envios" element={<Home />} />
        <Route path="/plataforma" element={<Platform />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/new-shipment" element={<NewShipment />} />
        <Route path="/dashboard/my-shipments" element={<MyShipments />} />
      </Routes>
    </Router>
  );
}

export default App;
