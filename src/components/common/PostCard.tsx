// src/components/common/PostCard.tsx
import type{ Post } from '../../types'; // Importa a interface Post
import styles from './PostCard.module.css';

// O componente recebe um 'post' como propriedade
interface PostCardProps {
  post: Post;
}

// Ícone de Play em SVG para os vídeos
const PlayIcon = () => (
  <svg className={styles.playIcon} viewBox="0 0 24 24" fill="white">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export function PostCard({ post }: PostCardProps) {
  return (
    <div className={styles.card}>
      <img src={post.coverImage} alt={post.title} className={styles.coverImage} />

      {post.type === 'video' && <PlayIcon />}

      <div className={styles.info}>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.author}>{post.author}</p>
      </div>
    </div>
  );
}