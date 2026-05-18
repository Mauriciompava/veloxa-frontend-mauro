import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

jest.mock('react-router-dom');

import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

describe('Navbar', () => {
  it('renders all navigation links with correct destinations', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /⚡ VELOXA/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /Plataforma/i })).toHaveAttribute('href', '/plataforma');
    expect(screen.getByRole('link', { name: /Contacto/i })).toHaveAttribute('href', '/contacto');
    expect(screen.getByRole('link', { name: /Login/i })).toHaveAttribute('href', '/login');
    expect(screen.getByText(/Envíos/i)).toBeInTheDocument();
  });
});
