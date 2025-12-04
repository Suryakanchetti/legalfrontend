import styles from './Divider.module.scss';

export interface DividerProps {
  text?: string;
  className?: string;
}

const Divider = ({ text, className = '' }: DividerProps) => {
  return (
    <div className={`${styles.divider} ${className}`}>
      <span className={styles.line} />
      {text && <span className={styles.text}>{text}</span>}
      <span className={styles.line} />
    </div>
  );
};

export default Divider;

