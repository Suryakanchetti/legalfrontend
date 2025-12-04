import type { ReactNode } from 'react';
import styles from './SplitLayout.module.scss';

export interface SplitLayoutProps {
  left: ReactNode;
  right: ReactNode;
  className?: string;
}

const SplitLayout = ({ left, right, className = '' }: SplitLayoutProps) => {
  return (
    <div className={`${styles.splitLayout} ${className}`}>
      <div className={styles.leftPanel}>{left}</div>
      <div className={styles.rightPanel}>{right}</div>
    </div>
  );
};

export default SplitLayout;

