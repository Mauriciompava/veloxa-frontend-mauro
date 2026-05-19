import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Login from './Login';

jest.mock('axios', () => ({
  post: jest.fn()
}));
const axios = require('axios');
const mockNavigate = jest.fn();
const mockAuthLogin = jest.fn();

jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({ login: mockAuthLogin }),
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
});

describe('Login page', () => {
  it('renders login fields and toggle visibility button', () => {
    render(<Login />);

    expect(screen.getByRole('heading', { name: /Acceso a Veloxa/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/usuario@ejemplo.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/●●●●●●●●/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Iniciar Sesión/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /👁️|👁️‍🗨️/i })).toBeInTheDocument();
  });

  it('toggles password visibility when the eye button is clicked', () => {
    render(<Login />);

    const passwordInput = screen.getByPlaceholderText(/●●●●●●●●/i);
    const visibilityButton = screen.getByRole('button', { name: /👁️|👁️‍🗨️/i });

    expect(passwordInput).toHaveAttribute('type', 'password');
    fireEvent.click(visibilityButton);
    expect(passwordInput).toHaveAttribute('type', 'text');
    fireEvent.click(visibilityButton);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('submits credentials and redirects on successful login', async () => {
    axios.post.mockResolvedValueOnce({ data: { success: true, data: { id: 'user-1', email: 'admin@veloxa.com' } } });

    render(<Login />);

    fireEvent.change(screen.getByPlaceholderText(/usuario@ejemplo.com/i), { target: { value: 'admin@veloxa.com' } });
    fireEvent.change(screen.getByPlaceholderText(/●●●●●●●●/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(mockAuthLogin).toHaveBeenCalledWith({ id: 'user-1', email: 'admin@veloxa.com' });
    });
    expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
  });

  it('shows error modal when login request fails', async () => {
    axios.post.mockRejectedValueOnce({
      response: {
        data: {
          message: 'Credenciales inválidas',
          error: 'Usuario o contraseña incorrectos'
        }
      }
    });

    render(<Login />);

    fireEvent.change(screen.getByPlaceholderText(/usuario@ejemplo.com/i), { target: { value: 'wrong@veloxa.com' } });
    fireEvent.change(screen.getByPlaceholderText(/●●●●●●●●/i), { target: { value: 'badpass' } });
    fireEvent.click(screen.getByRole('button', { name: /Iniciar Sesión/i }));

    await waitFor(() => {
      expect(screen.getByText(/Error de Acceso/i)).toBeInTheDocument();
      expect(screen.getByText(/No se pudo iniciar sesión/i)).toBeInTheDocument();
      expect(screen.getByText(/Credenciales inválidas/i)).toBeInTheDocument();
      expect(screen.getByText(/Usuario o contraseña incorrectos/i)).toBeInTheDocument();
    });
  });
});
