import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Platform from './Platform';

jest.mock('../components/Navbar', () => () => <div>Navbar</div>);

describe('Platform page', () => {
  it('renders the tab buttons', () => {
    render(<Platform />);

    expect(screen.getByRole('button', { name: /Features Principales/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Planes y Precios/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Integraciones/i })).toBeInTheDocument();
  });

  it('activates the features tab when clicked', () => {
    render(<Platform />);

    fireEvent.click(screen.getByRole('button', { name: /Features Principales/i }));
    expect(screen.getByText(/Rastreo en Tiempo Real 24\/7/i)).toBeInTheDocument();
  });

  it('switches to the pricing tab when clicked', () => {
    render(<Platform />);

    fireEvent.click(screen.getByRole('button', { name: /Planes y Precios/i }));

    expect(screen.getByText(/Planes Flexibles Para Todo Tamaño/i)).toBeInTheDocument();
  });

  it('switches to the integrations tab when clicked', () => {
    const { container } = render(<Platform />);

    fireEvent.click(screen.getByRole('button', { name: /Integraciones/i }));

    expect(screen.getByText(/Integraciones Disponibles/i)).toBeInTheDocument();
    expect(screen.getByText(/Shopify/i)).toBeInTheDocument();

    const integrationCard = Array.from(container.querySelectorAll('div')).find(
      (div) => div.style.transition === 'transform 0.3s' && div.textContent.includes('Shopify')
    );
    expect(integrationCard).toBeInTheDocument();
    fireEvent.mouseEnter(integrationCard);
    fireEvent.mouseLeave(integrationCard);
  });

  it('shows feature cards by default and responds to hover', () => {
    const { container } = render(<Platform />);

    expect(screen.getByText(/Rastreo en Tiempo Real 24\/7/i)).toBeInTheDocument();

    const featureCard = container.querySelector('.feature-card');
    expect(featureCard).toBeInTheDocument();

    fireEvent.mouseEnter(featureCard);
    fireEvent.mouseLeave(featureCard);
  });

  it('renders the featured pricing card on the pricing tab', () => {
    render(<Platform />);

    fireEvent.click(screen.getByRole('button', { name: /Planes y Precios/i }));

    expect(screen.getByText(/Planes Flexibles Para Todo Tamaño/i)).toBeInTheDocument();
    expect(screen.getByText(/MÁS POPULAR/i)).toBeInTheDocument();
  });
});
