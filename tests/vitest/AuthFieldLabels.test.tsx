import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthModal } from '../../src/components/auth/AuthModal';

/**
 * Screen readers announce a field by its label. The sign-in form used to have
 * two inputs with no id, no name and labels with an empty `for`, so both
 * fields were announced as unlabelled (audit ISS-08).
 */
const mocks = vi.hoisted(() => ({
  career: {
    authModalOpen: true,
    setAuthModalOpen: vi.fn(),
    authRedirectError: null as string | null,
    clearAuthRedirectError: vi.fn(),
    currentUser: null as unknown,
    login: vi.fn(),
    register: vi.fn(),
    t: (value: string) => value,
  },
  trackEvent: vi.fn(),
}));

vi.mock('../../src/context/CareerContext', () => ({ useCareer: () => mocks.career }));
vi.mock('../../src/lib/analytics', () => ({ trackEvent: mocks.trackEvent }));
vi.mock('../../src/lib/overlay', () => ({
  useDismissOnEscape: vi.fn(),
  useFocusTrap: vi.fn(),
  useScrollLock: vi.fn(),
}));
vi.mock('../../src/lib/native', () => ({ isNative: false, OAUTH_DEEP_LINK: 'app://callback' }));
vi.mock('../../src/lib/nativeBridge', () => ({ onNativeOAuthResult: vi.fn() }));
vi.mock('../../src/components/brand/Logo', () => ({ Logo: () => <span>Logo</span> }));

describe('sign-in field labels', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.career.authModalOpen = true;
    mocks.career.currentUser = null;
  });

  it('associates the email field with its label and its autofill hint', () => {
    render(<AuthModal />);
    const email = screen.getByLabelText('Email Address');
    expect(email).toHaveAttribute('type', 'email');
    expect(email).toHaveAttribute('autocomplete', 'email');
    expect(email.id).not.toBe('');
  });

  it('associates the password field with its label and its autofill hint', () => {
    render(<AuthModal />);
    const password = screen.getByLabelText('Password');
    expect(password).toHaveAttribute('type', 'password');
    expect(password).toHaveAttribute('autocomplete', 'current-password');
    expect(password.id).not.toBe('');
  });

  it('gives every text field a label that points at it', () => {
    const { container } = render(<AuthModal />);
    const fields = Array.from(
      container.querySelectorAll<HTMLInputElement>('input[type="email"], input[type="password"], input[type="text"]')
    );
    expect(fields.length).toBeGreaterThan(0);
    for (const field of fields) {
      expect(field.id, `${field.type} field must have an id`).not.toBe('');
      const label = container.querySelector(`label[for="${field.id}"]`);
      expect(label, `${field.type} field must have a label pointing at it`).not.toBeNull();
    }
  });
});
