import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Login from './Login';

function renderLogin() {
  return render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );
}

describe('Login', () => {
  it('renders the login form and password field', () => {
    renderLogin();

    expect(
      screen.getByRole('heading', { name: 'Login to DreamNest' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('textbox', { name: 'Email address or user ID' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Login/ })).toBeInTheDocument();
  });

  it('shows validation when email or user ID and password are empty', () => {
    renderLogin();

    fireEvent.submit(screen.getByRole('button', { name: /Login/ }).closest('form'));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter your email or user ID and password.'
    );
  });

  it('shows validation for an invalid email address', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(
      screen.getByRole('textbox', { name: 'Email address or user ID' }),
      'invalid@address'
    );
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.click(screen.getByRole('button', { name: /Login/ }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter a valid email address or user ID.'
    );
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    renderLogin();

    const password = screen.getByLabelText('Password');
    const toggle = screen.getByRole('button', { name: 'Show password' });

    expect(password).toHaveAttribute('type', 'password');
    await user.click(toggle);
    expect(password).toHaveAttribute('type', 'text');
    expect(
      screen.getByRole('button', { name: 'Hide password' })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('reports that login is unavailable when valid inputs are submitted', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(
      screen.getByRole('textbox', { name: 'Email address or user ID' }),
      'dreamnest-user'
    );
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.click(screen.getByRole('button', { name: /Login/ }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Login is unavailable because no authentication service is connected.'
    );
  });
});
