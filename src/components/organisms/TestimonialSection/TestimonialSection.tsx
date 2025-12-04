import { Logo } from '@/components/atoms';
import styles from './TestimonialSection.module.scss';

export interface TestimonialSectionProps {
  imageUrl?: string;
  imageAlt?: string;
  testimonial: string;
  author: string;
  role: string;
  className?: string;
}

const TestimonialSection = ({
  imageUrl,
  imageAlt = 'Testimonial',
  testimonial,
  author,
  role,
  className = '',
}: TestimonialSectionProps) => {
  return (
    <div className={`${styles.testimonialSection} ${className}`}>
      <div className={styles.logoContainer}>
        <Logo variant="light" size="lg" />
      </div>
      <div className={styles.content}>
        {imageUrl && (
          <div className={styles.imageContainer}>
            <img src={imageUrl} alt={imageAlt} className={styles.image} />
          </div>
        )}
        <div className={styles.testimonial}>
          <p className={styles.quote}>"{testimonial}"</p>
          <div className={styles.author}>
            <span className={styles.authorName}>{author}</span>
            <span className={styles.authorRole}>{role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;

