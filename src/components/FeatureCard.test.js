import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FeatureCard from './FeatureCard';

const MockIcon = () => <span data-testid="mock-icon">Icon</span>;

describe('FeatureCard', () => {
  it('renders title, description, and icon', () => {
    render(
      <FeatureCard
        icon={MockIcon}
        title="Entregas rápidas"
        description="Llega en tiempo récord"
      />
    );

    expect(screen.getByText('Entregas rápidas')).toBeInTheDocument();
    expect(screen.getByText('Llega en tiempo récord')).toBeInTheDocument();
    expect(screen.getByTestId('mock-icon')).toBeInTheDocument();
  });

  it('applies the requested gradient variant', () => {
    render(
      <FeatureCard
        icon={MockIcon}
        title="Servicio Premium"
        description="Atención 24/7"
        gradient="from-purple-500"
      />
    );

    const iconWrapper = screen.getByTestId('mock-icon').parentElement;

    expect(iconWrapper).toHaveStyle('background: linear-gradient(135deg, #9333EA, #9333EAdd)');
  });

  it('updates hover state when the user moves the pointer over the card', () => {
    render(
      <FeatureCard
        icon={MockIcon}
        title="Envío seguro"
        description="Garantía total"
      />
    );

    const card = screen.getByText('Envío seguro').closest('div');
    const iconWrapper = screen.getByTestId('mock-icon').parentElement;

    fireEvent.mouseEnter(card);
    expect(iconWrapper).toHaveClass('hover');

    fireEvent.mouseLeave(card);
    expect(iconWrapper).not.toHaveClass('hover');
  });
});
