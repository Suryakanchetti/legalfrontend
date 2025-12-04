import type { AnchorHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import styles from './Link.module.scss';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'muted';
  size?: 'sm' | 'md' | 'lg';
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    { variant = 'primary', size = 'md', className = '', children, ...props },
    ref
  ) => {
    const classes = [
      styles.link,
      styles[`link--${variant}`],
      styles[`link--${size}`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <a ref={ref} className={classes} {...props}>
        {children}
      </a>
    );
  }
);

Link.displayName = 'Link';

export default Link;

