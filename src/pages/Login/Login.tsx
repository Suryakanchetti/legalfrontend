import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SplitLayout, TestimonialSection, LoginForm } from '@/components';
import { authService } from '@/services';
import styles from './Login.module.scss';

// Placeholder image - in production, this would be a real image
// Using a placeholder service for now - you can replace with actual legal accounting image
const TESTIMONIAL_IMAGE = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop&q=80';

const Login = () => {
  const navigate = useNavigate();

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (email: string, password: string, rememberMe: boolean) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.login({ email, password });
      
      console.log('Login successful:', response);
      
      // Navigate to dashboard on success
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Login failed:', error);
      
      // Extract error message from response
      const errorMessage = 
        error?.response?.data?.message || 
        error?.response?.data?.error || 
        error?.message || 
        'Login failed. Please check your credentials and try again.';
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // TODO: Implement Google OAuth
    console.log('Google login clicked');
  };

  return (
    <div className={styles.loginPage}>
      <SplitLayout
        left={
          <TestimonialSection
            imageUrl={TESTIMONIAL_IMAGE}
            imageAlt="Legal professional using LegalLedger"
            testimonial="LegalLedger has transformed how we manage our firm's finances. Everything we need in one powerful platform."
            author="Sarah Mitchell"
            role="Managing Partner, Mitchell & Associates Law Firm"
          />
        }
        right={
          <LoginForm
            onSubmit={handleLogin}
            onGoogleLogin={handleGoogleLogin}
            isLoading={isLoading}
            error={error}
          />
        }
      />
    </div>
  );
};

export default Login;

