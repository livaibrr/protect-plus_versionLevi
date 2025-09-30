// src/pages/ExplorePage.tsx

import { PostCard } from '../components/common/PostCard';
import { mockPosts } from '../services/mockData';
import styles from './ExplorePage.module.css';

export function ExplorePage() {
  return (
    <main className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>Explore Nossos Conteúdos</h1>
      <section className={styles.feedGrid}>
        {mockPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </section>
    </main>
  );
}