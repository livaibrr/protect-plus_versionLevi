import { PostCard } from '../components/common/PostCard';
import { SpecialistCard } from '../components/common/SpecialistCard';
import { TopicButton } from '../components/common/TopicButton';
import { mockPosts } from '../services/mockData';
import styles from './ExplorePage.module.css';

export function ExplorePage() {
  const specialists = mockPosts.filter(p => p.section === 'specialist');
  const topics = mockPosts.filter(p => p.section === 'topic');
  const guides = mockPosts.filter(p => p.section === 'guide');

  return (
    <main className={styles.pageContainer}>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Especialistas em Destaque</h2>
        <div className={styles.horizontalScroll}>
          {specialists.map(post => (
            <SpecialistCard key={post.id} post={post} />
          ))}
        </div>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Tópicos Populares</h2>
        <div className={styles.topicsGrid}>
          {topics.map(post => (
            <TopicButton key={post.id} topic={post} />
          ))}
        </div>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Guias e Artigos Completos</h2>
        <div className={styles.guidesGrid}>
          {guides.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}