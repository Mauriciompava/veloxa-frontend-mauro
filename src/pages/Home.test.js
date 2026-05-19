import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from './Home';

jest.mock('../components/Navbar', () => () => <div>Navbar</div>);
jest.mock('../components/FeatureCard', () => () => <div>FeatureCard</div>);

describe('Home page', () => {
  it('renders the hero and quote form', () => {
    render(<Home />);

    expect(screen.getByText(/Rastreo Rápido de Envío/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cotizar Ahora/i })).toBeInTheDocument();
  });

  it('shows tracking progress when a tracking number is entered', () => {
    render(<Home />);

    const input = screen.getByPlaceholderText(/Ingresa tu número de guía/i);
    fireEvent.change(input, { target: { value: 'VELOXA123' } });

    expect(screen.getByText(/Progreso de entrega/i)).toBeInTheDocument();
  });

  it('calculates a quote when the quote form is submitted', () => {
    render(<Home />);

    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], { target: { value: 'Medellín' } });
    fireEvent.change(selects[1], { target: { value: 'Bogotá' } });
    fireEvent.change(screen.getByPlaceholderText(/Peso/i), { target: { value: '2' } });
    fireEvent.change(selects[2], { target: { value: 'express' } });

    fireEvent.click(screen.getByRole('button', { name: /Cotizar Ahora/i }));

    expect(screen.getByText(/Resumen detallado de tu envío proyectado/i)).toBeInTheDocument();
    expect(screen.getByText(/\$36\.000 COP/i)).toBeInTheDocument();
  });
});
