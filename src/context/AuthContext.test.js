import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AuthProvider, useAuth } from './AuthContext';

const TestConsumer = () => {
  const { user, login, logout, loading } = useAuth();

  return (
    <div>
      <div>Loading: {loading ? 'true' : 'false'}</div>
      <div>User: {user ? user.name : 'no-user'}</div>
      <button onClick={() => login({ name: 'Test User' })}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

const ErrorConsumer = () => {
  const { user } = useAuth();
  return <div>{user ? user.name : 'none'}</div>;
};

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('initializes loading false and restores user from localStorage', async () => {
    localStorage.setItem('user', JSON.stringify({ name: 'Local User' }));

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    expect(await screen.findByText(/User: Local User/i)).toBeInTheDocument();
    expect(screen.getByText(/Loading: false/i)).toBeInTheDocument();
  });

  it('stores user data on login and removes it on logout', async () => {
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    expect(screen.getByText(/User: no-user/i)).toBeInTheDocument();

    act(() => {
      screen.getByRole('button', { name: /Login/i }).click();
    });

    expect(screen.getByText(/User: Test User/i)).toBeInTheDocument();
    expect(localStorage.getItem('user')).toContain('Test User');

    act(() => {
      screen.getByRole('button', { name: /Logout/i }).click();
    });

    expect(screen.getByText(/User: no-user/i)).toBeInTheDocument();
    expect(localStorage.getItem('user')).toBeNull();
  });

  it('throws when useAuth is used outside of AuthProvider', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<ErrorConsumer />)).toThrow('useAuth debe usarse dentro de un AuthProvider');

    consoleError.mockRestore();
  });
});
