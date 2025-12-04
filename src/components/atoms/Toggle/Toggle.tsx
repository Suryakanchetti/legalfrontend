import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import styles from './Toggle.module.scss';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  fullWidth?: boolean;
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, fullWidth = false, className = '', id, ...props }, ref) => {
    const toggleId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div
        className={`${styles['toggle-wrapper']} ${
          fullWidth ? styles['toggle-wrapper--full-width'] : ''
        } ${className}`}
      >
        <label htmlFor={toggleId} className={styles['toggle-label']}>
          <input
            ref={ref}
            id={toggleId}
            type="checkbox"
            className={styles.toggle}
            {...props}
          />
          <span className={styles.slider} />
          {label && <span className={styles['label-text']}>{label}</span>}
        </label>
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';

export default Toggle;

