import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button, Input, Link } from '@/components/atoms';
import { Divider } from '@/components/molecules';
import styles from './LoginForm.module.scss';

export interface LoginFormProps {
  onSubmit?: (email: string, password: string, rememberMe: boolean) => void;
  onGoogleLogin?: () => void;
  isLoading?: boolean;
  error?: string | null;
  className?: string;
}

const LoginForm = ({
  onSubmit,
  onGoogleLogin,
  isLoading = false,
  error: apiError = null,
  className = '',
}: LoginFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate() && onSubmit) {
      onSubmit(email, password, rememberMe);
    }
  };

  return (
    <div className={`${styles.loginForm} ${className}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Welcome back to LegalLedger</h1>
        <p className={styles.subtitle}>
          Streamline your legal practice with comprehensive accounting and case management tools.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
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
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          fullWidth
          autoComplete="current-password"
        />

        {apiError && (
          <div className={styles.errorMessage} role="alert">
            {apiError}
          </div>
        )}

        <div className={styles.options}>
          {/* <Toggle
            id="remember-me"
            label="Remember sign in details"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          /> */}
          <Link href="/forgot-password" variant="primary" size="sm">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" variant="primary" fullWidth size="lg" isLoading={isLoading}>
          Log in
        </Button>
      </form>

      <Divider text="OR" />

      {/* <SocialButton provider="google" fullWidth onClick={onGoogleLogin}>
        Continue with Google
      </SocialButton> */}

      <div className={styles.footer}>
        <span className={styles.footerText}>Don't have an account?</span>
        <Link href="/signup" variant="primary" size="md">
          Sign up
        </Link>
      </div>
    </div>
  );
};

export default LoginForm;

