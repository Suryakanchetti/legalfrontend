import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SplitLayout, TestimonialSection, SignupForm } from '@/components';
import { authService } from '@/services';
import styles from './Signup.module.scss';

const TESTIMONIAL_IMAGE =
  'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop&q=80';

const Signup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSignup = async (data: {
    email: string;
    username: string;
    password: string;
    confirm_password: string;
  }) => {
    setIsLoading(true);
    setError(null);

    try {
      // Call signup with the exact request body you specified (dummy or real API)
      const user = await authService.signup({
        email: data.email,
        username: data.username,
        password: data.password,
        // keep confirm_password for the dummy API contract
        ...(data as any),
      });

      console.log('Signup successful:', user);

      // After signup, redirect user to login to sign in
      navigate('/login');
    } catch (error: any) {
      console.error('Signup failed:', error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        'Signup failed. Please check your details and try again.';

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.signupPage}>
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
        right={<SignupForm onSubmit={handleSignup} isLoading={isLoading} error={error} />}
      />
    </div>
  );
};

export default Signup;


