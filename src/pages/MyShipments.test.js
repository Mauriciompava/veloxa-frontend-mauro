import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import MyShipments from './MyShipments';

jest.mock('axios', () => ({
  get: jest.fn(),
  patch: jest.fn(),
  delete: jest.fn()
}));
const axios = require('axios');
jest.mock('../components/Sidebar', () => () => <div>Sidebar</div>);
jest.mock('../components/NotificationModal', () => ({ isOpen, title, message, onClose }) =>
  isOpen ? (
    <div>
      <span>{title}</span>
      <span>{message}</span>
      <button onClick={onClose}>ACEPTAR</button>
    </div>
  ) : null
);

afterEach(() => {
  jest.clearAllMocks();
});

describe('MyShipments page', () => {
  it('shows loading state while fetching shipments', async () => {
    axios.get.mockResolvedValueOnce({ data: { success: true, data: [] } });

    render(<MyShipments />);

    expect(screen.getByText(/Cargando envíos/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/No se encontraron envíos/i)).toBeInTheDocument();
    });
  });

  it('renders fetched shipments and allows refresh', async () => {
    axios.get.mockResolvedValueOnce({ data: { success: true, data: [{ id: '1', trackingNumber: 'TRK-001', status: 'PENDIENTE', origin: 'Medellín', destination: 'Bogotá', weight: 5, recipient: 'Alejandro', createdAt: '2025-10-10T12:00:00Z' }] } });
    render(<MyShipments />);

    await waitFor(() => {
      expect(screen.getByText(/TRK-001/i)).toBeInTheDocument();
      expect(screen.getByText(/Medellín/i)).toBeInTheDocument();
      expect(screen.getByText(/Alejandro/i)).toBeInTheDocument();
    });

    axios.get.mockResolvedValueOnce({ data: { success: true, data: [] } });
    fireEvent.click(screen.getByRole('button', { name: /Actualizar Lista/i }));

    await waitFor(() => {
      expect(screen.getByText(/No se encontraron envíos/i)).toBeInTheDocument();
    });
    expect(axios.get).toHaveBeenCalledTimes(2);
  });

  it('filters shipments by status button selection', async () => {
    axios.get.mockResolvedValueOnce({ data: { success: true, data: [{ id: '1', trackingNumber: 'TRK-002', status: 'ENTREGADO', origin: 'Cali', destination: 'Cartagena', weight: 3, recipient: 'María', createdAt: '2025-09-01T10:00:00Z' }] } });

    render(<MyShipments />);
    await waitFor(() => {
      expect(screen.getByText(/TRK-002/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /ENTREGADO/i }));
    expect(screen.getByText(/TRK-002/i)).toBeInTheDocument();
  });

  it('updates shipment status and shows success modal', async () => {
    axios.get.mockResolvedValueOnce({ data: { success: true, data: [{ id: '1', trackingNumber: 'TRK-003', status: 'PENDIENTE', origin: 'Bucaramanga', destination: 'Pereira', weight: 8, recipient: 'Carlos', createdAt: '2025-12-01T09:00:00Z' }] } });
    axios.patch.mockResolvedValueOnce({ data: { success: true } });
    axios.get.mockResolvedValueOnce({ data: { success: true, data: [{ id: '1', trackingNumber: 'TRK-003', status: 'EN_TRANSITO', origin: 'Bucaramanga', destination: 'Pereira', weight: 8, recipient: 'Carlos', createdAt: '2025-12-01T09:00:00Z' }] } });

    render(<MyShipments />);
    await waitFor(() => expect(screen.getByText(/TRK-003/i)).toBeInTheDocument());

    fireEvent.change(screen.getByDisplayValue(/PENDIENTE/i), { target: { value: 'EN_TRANSITO' } });

    await waitFor(() => {
      expect(screen.getByText(/Estado Actualizado/i)).toBeInTheDocument();
      expect(axios.patch).toHaveBeenCalledWith(expect.stringContaining('/shipments/1/status'), { status: 'EN_TRANSITO' });
    });
  });

  it('opens delete confirmation modal when delete is clicked', async () => {
    axios.get.mockResolvedValueOnce({ data: { success: true, data: [{ id: '1', trackingNumber: 'TRK-004', status: 'PENDIENTE', origin: 'Barranquilla', destination: 'Cúcuta', weight: 12, recipient: 'Laura', createdAt: '2025-11-11T08:00:00Z' }] } });

    render(<MyShipments />);
    await waitFor(() => expect(screen.getByText(/TRK-004/i)).toBeInTheDocument());

    fireEvent.click(screen.getByTitle(/Eliminar Envío/i));

    expect(screen.getByText(/¿Eliminar Envío\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Esta acción borrará permanentemente el envío TRK-004/i)).toBeInTheDocument();
  });

  it('confirms deletion and refreshes the list', async () => {
    axios.get.mockResolvedValueOnce({ data: { success: true, data: [{ id: '2', trackingNumber: 'TRK-005', status: 'PENDIENTE', origin: 'Pereira', destination: 'Manizales', weight: 4, recipient: 'Lucía', createdAt: '2025-10-20T07:00:00Z' }] } });
    axios.delete.mockResolvedValueOnce({ data: { success: true } });
    axios.get.mockResolvedValueOnce({ data: { success: true, data: [] } });

    render(<MyShipments />);
    await waitFor(() => expect(screen.getByText(/TRK-005/i)).toBeInTheDocument());

    fireEvent.click(screen.getByTitle(/Eliminar Envío/i));
    fireEvent.click(screen.getByRole('button', { name: /ACEPTAR/i }));

    await waitFor(() => {
      expect(screen.getByText(/No se encontraron envíos/i)).toBeInTheDocument();
    });
    expect(axios.delete).toHaveBeenCalledWith(expect.stringContaining('/shipments/2'));
  });
});
