import styles from './Logo.module.scss';

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  className?: string;
}

const Logo = ({ size = 'md', variant = 'dark', className = '' }: LogoProps) => {
  return (
    <div className={`${styles.logo} ${styles[`logo--${size}`]} ${styles[`logo--${variant}`]} ${className}`}>
      <div className={styles.icon}>
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" />
          <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" />
          <rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" />
          <rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" />
        </svg>
      </div>
      <span>LegalLedger</span>
    </div>
  );
};

export default Logo;

