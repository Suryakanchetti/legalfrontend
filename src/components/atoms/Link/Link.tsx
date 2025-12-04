import type { AnchorHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import styles from './Link.module.scss';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'muted';
  size?: 'sm' | 'md' | 'lg';
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ variant = 'primary', size = 'md', className = '', children, href, ...props }, ref) => {
    const classes = [
      styles.link,
      styles[`link--${variant}`],
      styles[`link--${size}`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const isInternal =
      typeof href === 'string' && href.startsWith('/') && !href.startsWith('//');

    if (isInternal) {
      // Use react-router for internal navigation to avoid full page reloads
      return (
        <RouterLink ref={ref as any} to={href} className={classes} {...(props as any)}>
          {children}
        </RouterLink>
      );
    }

    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
);

Link.displayName = 'Link';

export default Link;

