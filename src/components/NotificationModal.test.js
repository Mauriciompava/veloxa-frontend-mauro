import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NotificationModal from './NotificationModal';

describe('NotificationModal', () => {
  it('renders the modal with title, message, and details when open', () => {
    const onClose = jest.fn();

    render(
      <NotificationModal
        isOpen
        onClose={onClose}
        type="error"
        title="Error crítico"
        message="No se pudo procesar la cotización"
        details={{ código: '500', servidor: 'api.veloxa' }}
      />
    );

    expect(screen.getByText('Error crítico')).toBeInTheDocument();
    expect(screen.getByText('No se pudo procesar la cotización')).toBeInTheDocument();
    expect(screen.getByText(/código:/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ACEPTAR/i })).toBeInTheDocument();
  });

  it('does not render when isOpen is false', () => {
    const onClose = jest.fn();

    render(<NotificationModal isOpen={false} onClose={onClose} title="Test" message="Test" />);

    expect(screen.queryByText('Test')).not.toBeInTheDocument();
  });

  it('calls onClose when the action button is clicked', () => {
    const onClose = jest.fn();

    render(
      <NotificationModal
        isOpen
        onClose={onClose}
        title="Actualización"
        message="Se guardaron los cambios"
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /ACEPTAR/i }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders the info type with no details and displays the correct copy', () => {
    const onClose = jest.fn();

    render(
      <NotificationModal
        isOpen
        onClose={onClose}
        type="info"
        title="Información"
        message="Todo está funcionando correctamente"
      />
    );

    expect(screen.getByText('Información')).toBeInTheDocument();
    expect(screen.getByText('Todo está funcionando correctamente')).toBeInTheDocument();
    expect(screen.queryByText(/código:/i)).not.toBeInTheDocument();
  });

  it('changes button styles on hover', () => {
    const onClose = jest.fn();

    render(
      <NotificationModal
        isOpen
        onClose={onClose}
        type="error"
        title="Hover Test"
        message="Prueba de hover"
      />
    );

    const button = screen.getByRole('button', { name: /ACEPTAR/i });

    fireEvent.mouseOver(button);
    expect(button).toHaveStyle('transform: translateY(-2px)');

    fireEvent.mouseOut(button);
    expect(button).toHaveStyle('transform: translateY(0)');
  });
});
