import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

jest.mock('./context/AuthContext', () => ({
  __esModule: true,
  AuthProvider: ({ children }) => <div>{children}</div>
}));
jest.mock('./components/WhatsAppFloating', () => ({
  __esModule: true,
  default: () => <div>WhatsAppFloating</div>
}));
jest.mock('./components/Chatbot', () => ({
  __esModule: true,
  default: ({ isOpen }) => <div>Chatbot {isOpen ? 'Open' : 'Closed'}</div>
}));
jest.mock('./components/Navbar', () => ({
  __esModule: true,
  default: () => <div>Navbar</div>
}));
jest.mock('./pages/Home', () => ({
  __esModule: true,
  default: () => <div>Home Page</div>
}));
jest.mock('./pages/Dashboard', () => ({
  __esModule: true,
  default: () => <div>Dashboard Page</div>
}));
jest.mock('./pages/NewShipment', () => ({
  __esModule: true,
  default: () => <div>NewShipment Page</div>
}));
jest.mock('./pages/MyShipments', () => ({
  __esModule: true,
  default: () => <div>MyShipments Page</div>
}));
jest.mock('./pages/Login', () => ({
  __esModule: true,
  default: () => <div>Login Page</div>
}));
jest.mock('./pages/Register', () => ({
  __esModule: true,
  default: () => <div>Register Page</div>
}));
jest.mock('./pages/Contact', () => ({
  __esModule: true,
  default: () => <div>Contact Page</div>
}));
jest.mock('./pages/Platform', () => ({
  __esModule: true,
  default: () => <div>Platform Page</div>
}));
jest.mock('./components/ProtectedRoute', () => ({
  __esModule: true,
  default: ({ children }) => <div>{children}</div>
}));
jest.mock('react-icons/io5', () => ({
  __esModule: true,
  IoChatbubbleEllipses: () => <svg data-testid="icon" />
}));
jest.mock('react-router-dom', () => ({
  __esModule: true,
  BrowserRouter: ({ children }) => <div>{children}</div>,
  Routes: ({ children }) => <div>{children}</div>,
  Route: ({ element }) => element,
}));

describe('App', () => {
  it('renders the application root with the home route', () => {
    render(<App />);

    expect(screen.getByText(/WhatsAppFloating/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Home Page/i).length).toBeGreaterThan(0);
  });

  it('toggles the chatbot and responds to the openChat event', () => {
    render(<App />);

    expect(screen.getByText(/Chatbot Closed/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText(/Chatbot Open/i)).toBeInTheDocument();

    act(() => {
      window.dispatchEvent(new Event('openChat'));
    });

    expect(screen.getByText(/Chatbot Open/i)).toBeInTheDocument();
  });

  it('handles chat button hover styles', () => {
    render(<App />);

    const chatButton = screen.getByRole('button');

    fireEvent.mouseEnter(chatButton);
    expect(chatButton).toHaveStyle('transform: scale(1.1)');

    fireEvent.mouseLeave(chatButton);
    expect(chatButton).toHaveStyle('transform: scale(1)');
  });
});
