import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import WhatsAppFloating from './WhatsAppFloating';

describe('WhatsAppFloating', () => {
  it('renders the WhatsApp link with the correct external URL', () => {
    render(<WhatsAppFloating />);

    const waLink = screen.getByRole('link', { name: /¿Necesitas ayuda\?/i });

    expect(waLink).toHaveAttribute(
      'href',
      'https://wa.me/573102345678?text=Hola%20Veloxa%2C%20necesito%20ayuda%20con%20un%20env%C3%ADo.'
    );
    expect(waLink).toHaveAttribute('target', '_blank');
    expect(waLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
