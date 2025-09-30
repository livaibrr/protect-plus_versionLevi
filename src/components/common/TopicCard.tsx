// src/components/common/TopicCard.tsx
import styles from './TopicCard.module.css';
import React from 'react';

interface TopicCardProps {
  icon: React.ReactNode; // Permite passar um componente de ícone
  title: string;
  subtitle: string;
}

export function TopicCard({ icon, title, subtitle }: TopicCardProps) {
  return (
    <div className={styles.topicCard}>
      <div className={styles.iconWrapper}>
        {icon}
      </div>
      <div className={styles.textContainer}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
    </div>
  );
}