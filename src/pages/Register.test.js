import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Register from './Register';

jest.mock('axios', () => ({
  post: jest.fn()
}));
const axios = require('axios');
const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

jest.mock('../components/Navbar', () => () => <div>Navbar</div>);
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
  jest.useRealTimers();
});

describe('Register page', () => {
  it('renders register fields and submit button', () => {
    render(<Register />);

    expect(screen.getByPlaceholderText(/Juan Pérez/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/admin@veloxa.com/i)).toBeInTheDocument();
    expect(screen.getAllByPlaceholderText(/●●●●●●●●/i)).toHaveLength(2);
    expect(screen.getByRole('button', { name: /Crear Cuenta/i })).toBeInTheDocument();
  });

  it('shows warning when passwords do not match', async () => {
    render(<Register />);

    fireEvent.change(screen.getByPlaceholderText(/Juan Pérez/i), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByPlaceholderText(/admin@veloxa.com/i), { target: { value: 'admin@veloxa.com' } });
    fireEvent.change(screen.getAllByPlaceholderText(/●●●●●●●●/i)[0], { target: { value: 'password123' } });
    fireEvent.change(screen.getAllByPlaceholderText(/●●●●●●●●/i)[1], { target: { value: 'password321' } });
    fireEvent.click(screen.getByRole('button', { name: /Crear Cuenta/i }));

    await waitFor(() => {
      expect(screen.getByText(/Contraseñas no coinciden/i)).toBeInTheDocument();
      expect(screen.getByText(/Por favor verifica que ambas contraseñas sean idénticas/i)).toBeInTheDocument();
    });
    expect(axios.post).not.toHaveBeenCalled();
  });

  it('submits registration data and navigates to login after success timeout', async () => {
    jest.useFakeTimers();
    axios.post.mockResolvedValueOnce({ data: { success: true } });

    render(<Register />);

    fireEvent.change(screen.getByPlaceholderText(/Juan Pérez/i), { target: { value: 'Administrador Veloxa' } });
    fireEvent.change(screen.getByPlaceholderText(/admin@veloxa.com/i), { target: { value: 'admin@veloxa.com' } });
    fireEvent.change(screen.getAllByPlaceholderText(/●●●●●●●●/i)[0], { target: { value: 'securePassword1' } });
    fireEvent.change(screen.getAllByPlaceholderText(/●●●●●●●●/i)[1], { target: { value: 'securePassword1' } });
    fireEvent.click(screen.getByRole('button', { name: /Crear Cuenta/i }));

    await waitFor(() => {
      expect(screen.getByText(/¡Registro Exitoso!/i)).toBeInTheDocument();
      expect(screen.getByText(/Tu cuenta ha sido creada/i)).toBeInTheDocument();
    });

    jest.advanceTimersByTime(3000);
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });

  it('shows error modal when server registration fails', async () => {
    axios.post.mockRejectedValueOnce({ response: { data: { message: 'Ya existe el usuario' } } });

    render(<Register />);

    fireEvent.change(screen.getByPlaceholderText(/Juan Pérez/i), { target: { value: 'Administrador Veloxa' } });
    fireEvent.change(screen.getByPlaceholderText(/admin@veloxa.com/i), { target: { value: 'admin@veloxa.com' } });
    fireEvent.change(screen.getAllByPlaceholderText(/●●●●●●●●/i)[0], { target: { value: 'securePassword1' } });
    fireEvent.change(screen.getAllByPlaceholderText(/●●●●●●●●/i)[1], { target: { value: 'securePassword1' } });
    fireEvent.click(screen.getByRole('button', { name: /Crear Cuenta/i }));

    await waitFor(() => {
      expect(screen.getByText(/Error de Registro/i)).toBeInTheDocument();
      expect(screen.getByText(/No se pudo completar el registro del usuario/i)).toBeInTheDocument();
      expect(screen.getByText(/Ya existe el usuario/i)).toBeInTheDocument();
    });
  });
});
