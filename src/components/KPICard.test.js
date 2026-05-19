import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import KPICard from './KPICard';

describe('KPICard', () => {
  it('renders title, value, and unit correctly', () => {
    render(<KPICard title="Paquetes" value="128" unit="kg" />);

    expect(screen.getByText('Paquetes')).toBeInTheDocument();
    expect(screen.getByText('128')).toBeInTheDocument();
    expect(screen.getByText('kg')).toBeInTheDocument();
  });

  it('renders a negative trend with the correct class', () => {
    render(<KPICard title="Tasa" value="-8" trend="-8%" positive={false} />);

    expect(screen.getByText('-8%')).toBeInTheDocument();
    expect(screen.getByText('-8%')).toHaveClass('kpi-negative');
  });
});
