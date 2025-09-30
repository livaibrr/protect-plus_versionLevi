import styles from './TopicButton.module.css';
import type { Post } from '../../types';

export function TopicButton({ topic }: { topic: Post }) {
  return (
    <button className={styles.button}>
      {topic.title}
    </button>
  );
}