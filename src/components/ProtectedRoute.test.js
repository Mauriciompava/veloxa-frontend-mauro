import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProtectedRoute from './ProtectedRoute';
import { useAuth } from '../context/AuthContext';

jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn(),
}));

jest.mock('react-router-dom');

describe('ProtectedRoute', () => {
  it('renders a loading indicator while authentication is loading', () => {
    useAuth.mockReturnValue({ user: null, loading: true });

    render(
      <ProtectedRoute>
        <div>Protected</div>
      </ProtectedRoute>
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('redirects to login when the user is not authenticated', () => {
    useAuth.mockReturnValue({ user: null, loading: false });

    render(
      <ProtectedRoute>
        <div>Protected</div>
      </ProtectedRoute>
    );

    expect(screen.getByText(/Redirected to \/login/i)).toBeInTheDocument();
  });

  it('renders children when the user is authenticated', () => {
    useAuth.mockReturnValue({ user: { id: '123' }, loading: false });

    render(
      <ProtectedRoute>
        <div>Protected content</div>
      </ProtectedRoute>
    );

    expect(screen.getByText('Protected content')).toBeInTheDocument();
  });
});
