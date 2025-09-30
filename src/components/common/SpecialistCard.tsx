import styles from './SpecialistCard.module.css';
import type { Post } from '../../types';

export function SpecialistCard({ post }: { post: Post }) {
  return (
    <div className={styles.card}>
      <img src={post.coverImage} alt={post.title} className={styles.avatar} />
      <h3 className={styles.name}>{post.title}</h3>
      <p className={styles.specialty}>{post.author}</p>
    </div>
  );
}