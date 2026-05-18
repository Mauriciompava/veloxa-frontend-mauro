import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';

jest.mock('react-router-dom');

import Chatbot from './Chatbot';
import { __mockNavigate } from 'react-router-dom';

describe('Chatbot', () => {
  const onClose = jest.fn();

  beforeAll(() => {
    window.HTMLElement.prototype.scrollIntoView = jest.fn();
  });

  beforeEach(() => {
    jest.useFakeTimers();
    __mockNavigate.mockClear();
    onClose.mockClear();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders initial bot greeting when open', () => {
    render(<Chatbot isOpen onClose={onClose} />);

    expect(screen.getByText(/¡Hola! Soy Velo, tu asistente virtual de Veloxa/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Escribe un mensaje/i)).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(<Chatbot isOpen={false} onClose={onClose} />);

    expect(screen.queryByText(/¡Hola! Soy Velo, tu asistente virtual de Veloxa/i)).not.toBeInTheDocument();
  });

  it('shows bot typing and responds to a question with a navigation action', async () => {
    render(<Chatbot isOpen onClose={onClose} />);

    const input = screen.getByPlaceholderText(/Escribe un mensaje/i);
    const sendButton = screen.getByRole('button');

    fireEvent.change(input, { target: { value: 'precio' } });
    fireEvent.click(sendButton);

    expect(screen.getByText(/Velo está escribiendo/i)).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(screen.getByText(/Nuestros precios son competitivos/i)).toBeInTheDocument();
    });

    act(() => {
      jest.advanceTimersByTime(1500);
    });

    expect(__mockNavigate).toHaveBeenCalledWith('/');
    expect(onClose).toHaveBeenCalled();
  });

  it('dispatches a suggested quick reply and receives a bot answer', async () => {
    render(<Chatbot isOpen onClose={onClose} />);

    const input = screen.getByPlaceholderText(/Escribe un mensaje/i);
    const sendButton = screen.getByRole('button');

    fireEvent.change(input, { target: { value: 'hola' } });
    fireEvent.click(sendButton);

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    const quickReply = await screen.findByRole('button', { name: /Rastrear Envío/i });

    fireEvent.click(quickReply);

    expect(screen.getByText(/Velo está escribiendo/i)).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(screen.getByText(/¡Claro! Te llevo a la sección de rastreo/i)).toBeInTheDocument();
    });
  });
});
