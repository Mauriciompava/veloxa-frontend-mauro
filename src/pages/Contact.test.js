import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Contact from './Contact';

jest.mock('../components/Navbar', () => () => <div>Navbar</div>);

afterEach(() => {
  jest.clearAllMocks();
});

describe('Contact page', () => {
  it('renders contact form and required fields', () => {
    render(<Contact />);

    expect(screen.getByRole('heading', { name: /Centro de Contacto VELOXA/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Tu nombre/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/tu@email.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Tu empresa/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Cuéntanos más/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Enviar Mensaje/i })).toBeInTheDocument();
  });

  it('shows warning modal when required fields are missing', async () => {
    render(<Contact />);

    fireEvent.click(screen.getByRole('button', { name: /Enviar Mensaje/i }));

    await waitFor(() => {
      expect(screen.getByText(/Campos Requeridos/i)).toBeInTheDocument();
      expect(screen.getByText(/Por favor completa al menos el nombre, email y mensaje/i)).toBeInTheDocument();
    });
  });

  it('submits the form and resets fields when valid', async () => {
    render(<Contact />);

    fireEvent.change(screen.getByPlaceholderText(/Tu nombre/i), { target: { value: 'Camila Gómez' } });
    fireEvent.change(screen.getByPlaceholderText(/tu@email.com/i), { target: { value: 'camila@veloxa.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Cuéntanos más/i), { target: { value: 'Necesito soporte con mi envío' } });
    fireEvent.change(screen.getByPlaceholderText(/Tu empresa/i), { target: { value: 'Veloxa Logistics' } });
    fireEvent.click(screen.getByRole('button', { name: /Enviar Mensaje/i }));

    await waitFor(() => {
      expect(screen.getByText(/Mensaje Recibido/i)).toBeInTheDocument();
      expect(screen.getByText(/Hemos recibido tu consulta/i)).toBeInTheDocument();
      expect(screen.getByText(/Categoría:/i)).toBeInTheDocument();
    });

    expect(screen.getByPlaceholderText(/Tu nombre/i)).toHaveValue('');
    expect(screen.getByPlaceholderText(/tu@email.com/i)).toHaveValue('');
    expect(screen.getByPlaceholderText(/Cuéntanos más/i)).toHaveValue('');
  });

  it('dispatches openChat event when chat card is clicked', () => {
    const dispatchSpy = jest.spyOn(window, 'dispatchEvent');

    render(<Contact />);
    const virtualChatCard = screen.getByText(/Chat Virtual/i).closest('div');

    expect(virtualChatCard).toBeInTheDocument();
    fireEvent.click(virtualChatCard);

    expect(dispatchSpy).toHaveBeenCalledWith(expect.any(Event));

    dispatchSpy.mockRestore();
  });
});
