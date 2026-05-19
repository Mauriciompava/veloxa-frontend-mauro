import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import QuotationResult from './QuotationResult';

describe('QuotationResult', () => {
  it('does not render when closed or there is no data', () => {
    const { container } = render(
      <QuotationResult isOpen={false} onClose={jest.fn()} data={null} />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('renders quotation details and calls onClose when closed', () => {
    const onClose = jest.fn();

    render(
      <QuotationResult
        isOpen
        onClose={onClose}
        data={{
          origin: 'Bogotá',
          destination: 'Medellín',
          weight: '5',
          serviceName: 'Express',
          time: '24h',
          cost: 'COP 50.000'
        }}
      />
    );

    expect(screen.getByText(/Bogotá → Medellín/i)).toBeInTheDocument();
    expect(screen.getByText(/5 kg - Express/i)).toBeInTheDocument();
    expect(screen.getByText(/24h/i)).toBeInTheDocument();
    expect(screen.getByText(/COP 50.000/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Entendido/i }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('updates button transform on hover', () => {
    const onClose = jest.fn();

    render(
      <QuotationResult
        isOpen
        onClose={onClose}
        data={{
          origin: 'Bogotá',
          destination: 'Medellín',
          weight: '5',
          serviceName: 'Express',
          time: '24h',
          cost: 'COP 50.000'
        }}
      />
    );

    const button = screen.getByRole('button', { name: /Entendido/i });

    fireEvent.mouseEnter(button);
    expect(button).toHaveStyle('transform: scale(1.02)');

    fireEvent.mouseLeave(button);
    expect(button).toHaveStyle('transform: scale(1)');
  });
});
