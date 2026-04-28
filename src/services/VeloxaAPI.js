// Servicio de API centralizado para VELOXA
// Gestiona todas las comunicaciones con el backend

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

class VeloxaAPI {
  // ENVÍOS
  static async createShipment(shipmentData) {
    try {
      const response = await fetch(`${API_BASE_URL}/shipments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(shipmentData),
      });

      if (!response.ok) {
        throw new Error(`Error al crear envío: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        trackingNumber: data.trackingNumber,
        estimatedCost: data.estimatedCost,
        estimatedDays: data.estimatedDays,
        data
      };
    } catch (error) {
      console.error('Error en createShipment:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  static async getShipmentStatus(trackingNumber) {
    try {
      const response = await fetch(`${API_BASE_URL}/shipments/${trackingNumber}`);

      if (!response.ok) {
        throw new Error('Envío no encontrado');
      }

      const data = await response.json();
      return {
        success: true,
        data
      };
    } catch (error) {
      console.error('Error en getShipmentStatus:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  static async getMyShipments(userId) {
    try {
      const response = await fetch(`${API_BASE_URL}/shipments?userId=${userId}`);

      if (!response.ok) {
        throw new Error('Error al obtener envíos');
      }

      const data = await response.json();
      return {
        success: true,
        data
      };
    } catch (error) {
      console.error('Error en getMyShipments:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  static async calculateQuote(origin, destination, weight) {
    try {
      const response = await fetch(`${API_BASE_URL}/quotes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ origin, destination, weight }),
      });

      if (!response.ok) {
        throw new Error('Error al calcular cotización');
      }

      const data = await response.json();
      return {
        success: true,
        data
      };
    } catch (error) {
      console.error('Error en calculateQuote:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // CONTACTO
  static async submitContact(contactData) {
    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      if (!response.ok) {
        throw new Error(`Error al enviar contacto: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        data
      };
    } catch (error) {
      console.error('Error en submitContact:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // USUARIOS
  static async login(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Credenciales inválidas');
      }

      const data = await response.json();
      localStorage.setItem('token', data.token);
      return {
        success: true,
        data
      };
    } catch (error) {
      console.error('Error en login:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  static async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error('Error al registrarse');
      }

      const data = await response.json();
      return {
        success: true,
        data
      };
    } catch (error) {
      console.error('Error en register:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  static logout() {
    localStorage.removeItem('token');
    return { success: true };
  }

  static getToken() {
    return localStorage.getItem('token');
  }

  // PLATAFORMA - Información
  static async getPlatformInfo() {
    try {
      const response = await fetch(`${API_BASE_URL}/platform/info`);

      if (!response.ok) {
        throw new Error('Error al obtener información de plataforma');
      }

      const data = await response.json();
      return {
        success: true,
        data
      };
    } catch (error) {
      console.error('Error en getPlatformInfo:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // RASTREO
  static async trackShipment(trackingNumber) {
    try {
      const response = await fetch(`${API_BASE_URL}/track/${trackingNumber}`);

      if (!response.ok) {
        throw new Error('Envío no encontrado');
      }

      const data = await response.json();
      return {
        success: true,
        data
      };
    } catch (error) {
      console.error('Error en trackShipment:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default VeloxaAPI;
