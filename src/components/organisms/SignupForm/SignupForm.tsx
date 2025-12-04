import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button, Input, Link } from '@/components/atoms';
import { Divider } from '@/components/molecules';
import styles from './SignupForm.module.scss';

export interface SignupFormProps {
  onSubmit?: (data: {
    email: string;
    username: string;
    password: string;
    confirm_password: string;
  }) => void;
  isLoading?: boolean;
  error?: string | null;
  className?: string;
}

const SignupForm = ({
  onSubmit,
  isLoading = false,
  error: apiError = null,
  className = '',
}: SignupFormProps) => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    email?: string;
    username?: string;
    password?: string;
    confirm_password?: string;
  }>({});

  const validate = () => {
    const newErrors: {
      email?: string;
      username?: string;
      password?: string;
      confirm_password?: string;
    } = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!username) {
      newErrors.username = 'Username is required';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      newErrors.confirm_password = 'Please confirm your password';
    } else if (confirmPassword !== password) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!onSubmit) return;
    if (!validate()) return;

    onSubmit({
      email,
      username,
      password,
      confirm_password: confirmPassword,
    });
  };

  return (
    <div className={`${styles.signupForm} ${className}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Create your LegalLedger account</h1>
        <p className={styles.subtitle}>
          Get started with modern legal accounting and case management in just a few steps.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>


        <Input
          type="text"
          label="Username"
          placeholder="Choose a username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={errors.username}
          fullWidth
          autoComplete="username"
        />
        <Input
          type="email"
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          fullWidth
          autoComplete="email"
        />

        <Input
          type="password"
          label="Password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          fullWidth
          autoComplete="new-password"
        />

        <Input
          type="password"
          label="Confirm Password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirm_password}
          fullWidth
          autoComplete="new-password"
        />

        {apiError && (
          <div className={styles.errorMessage} role="alert">
            {apiError}
          </div>
        )}

        <Button type="submit" variant="primary" fullWidth size="lg" isLoading={isLoading}>
          Sign up
        </Button>
      </form>

      <Divider text="OR" />

      <div className={styles.footer}>
        <span className={styles.footerText}>Already have an account?</span>
        <Link href="/login" variant="primary" size="md">
          Log in
        </Link>
      </div>
    </div>
  );
};

export default SignupForm;


