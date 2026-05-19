import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

jest.mock('react-router-dom');

import Sidebar from './Sidebar';
import { __mockNavigate } from 'react-router-dom';

describe('Sidebar', () => {
  const setActiveItem = jest.fn();

  beforeEach(() => {
    __mockNavigate.mockClear();
    setActiveItem.mockClear();
  });

  it('highlights the active item and navigates when an item is clicked', () => {
    render(<Sidebar activeItem="new" setActiveItem={setActiveItem} />);

    const newShipment = screen.getByText(/Nuevo Envío/i).closest('div');

    expect(newShipment).toHaveClass('active');

    fireEvent.click(screen.getByText(/Nuevo Envío/i));

    expect(setActiveItem).toHaveBeenCalledWith('new');
    expect(__mockNavigate).toHaveBeenCalledWith('/dashboard/new-shipment');
  });

  it('navigates to login when closing the session', () => {
    render(<Sidebar activeItem="panel" setActiveItem={setActiveItem} />);

    fireEvent.click(screen.getByText(/Cerrar Sesión/i));

    expect(__mockNavigate).toHaveBeenCalledWith('/login');
  });
});
