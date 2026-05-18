import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import NewShipment from './NewShipment';

jest.mock('axios', () => ({
  post: jest.fn()
}));
const axios = require('axios');
jest.mock('../components/Sidebar', () => () => <div>Sidebar</div>);
jest.mock('../components/NotificationModal', () => ({ isOpen, title, message, details }) =>
  isOpen ? (
    <div>
      <span>{title}</span>
      <span>{message}</span>
      {details && Object.values(details).join(' ')}
    </div>
  ) : null
);

afterEach(() => {
  jest.clearAllMocks();
});

describe('NewShipment page', () => {
  it('validates required fields before submitting', async () => {
    render(<NewShipment />);

    fireEvent.click(screen.getByRole('button', { name: /Crear Envío/i }));

    await waitFor(() => {
      expect(screen.getByText(/Formulario Incompleto/i)).toBeInTheDocument();
      expect(screen.getByText(/Por favor completa todos los campos obligatorios/i)).toBeInTheDocument();
    });
  });

  it('calculates estimated cost when origin destination and weight are selected', async () => {
    render(<NewShipment />);

    const [originSelect, destinationSelect, serviceTypeSelect] = screen.getAllByRole('combobox');
    fireEvent.change(originSelect, { target: { value: 'Medellín' } });
    fireEvent.change(destinationSelect, { target: { value: 'Bogotá' } });
    fireEvent.change(screen.getByPlaceholderText(/Ej: 5.5/i), { target: { value: '3' } });
    fireEvent.change(serviceTypeSelect, { target: { value: 'premium' } });

    await screen.findByRole('heading', { name: /Costo Estimado/i, level: 5 });
    expect(screen.getByText(/Tiempo de Entrega/i)).toBeInTheDocument();
  });

  it('submits a valid shipment and shows success details', async () => {
    axios.post.mockResolvedValueOnce({ data: { success: true, data: { trackingNumber: 'TRACK-456' } } });

    render(<NewShipment />);

    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], { target: { value: 'Medellín' } });
    fireEvent.change(selects[1], { target: { value: 'Bogotá' } });
    fireEvent.change(screen.getByPlaceholderText(/Ej: 5.5/i), { target: { value: '2' } });
    fireEvent.change(selects[2], { target: { value: 'express' } });
    fireEvent.change(screen.getByPlaceholderText(/Nombre completo/i), { target: { value: 'Daniela R.' } });
    fireEvent.change(screen.getByPlaceholderText(/\+57 300 123 4567/i), { target: { value: '+57 300 123 4567' } });
    fireEvent.change(screen.getByPlaceholderText(/destinatario@email.com/i), { target: { value: 'destino@veloxa.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Calle, número, apto/i), { target: { value: 'Carrera 42 # 12-34' } });
    fireEvent.change(screen.getByPlaceholderText(/Ej: Electrónica, documentos, etc./i), { target: { value: 'Documentos importantes' } });

    fireEvent.click(screen.getByRole('button', { name: /Crear Envío/i }));

    await waitFor(() => {
      expect(screen.getByText(/¡Envío Registrado!/i)).toBeInTheDocument();
      expect(screen.getByText(/TRACK-456/i)).toBeInTheDocument();
      expect(screen.getByText(/COP/i)).toBeInTheDocument();
    });
  });
});
