// src/pages/HomePage.tsx

import styles from './HomePage.module.css';
import { Link } from 'react-router-dom';
import { TopicCard } from '../components/common/TopicCard';
import { FaHeartbeat, FaCheckCircle, FaUsers, FaShieldAlt } from 'react-icons/fa';

export function HomePage() {
  return (
    <div>
      <section className={styles.heroSection}>
        <h1 className={styles.mainTitle}>
          Explore o Universo da Saúde Sexual com Confiança
        </h1>
        <p className={styles.subtitle}>
          Informação validada por especialistas, entregue de forma moderna e segura para você.
        </p>
        
        <div className={styles.ctaContainer}>
          <Link to="/explorar">
            <button className={styles.ctaPrimary}>Explorar Conteúdos</button>
          </Link>
          <Link to="/login">
            <button className={styles.ctaSecondary}>Fazer Login</button>
          </Link>
        </div>

        {/* --- Posicionamento dos Cards Flutuantes --- */}
        <div className={styles.card1}>
          <TopicCard 
            icon={<FaShieldAlt size={18} />}
            title="ISTs"
            subtitle="Prevenção e cuidados"
          />
        </div>
        <div className={styles.card2}>
          <TopicCard 
            icon={<FaCheckCircle size={18} />}
            title="Consentimento"
            subtitle="Diálogo e respeito"
          />
        </div>
        <div className={styles.card3}>
          <TopicCard 
            icon={<FaHeartbeat size={18} />}
            title="Contraceptivos"
            subtitle="Conheça as opções"
          />
        </div>
        <div className={styles.card4}>
          <TopicCard 
            icon={<FaUsers size={18} />}
            title="Relacionamentos"
            subtitle="Saúde e comunicação"
          />
        </div>
      </section>

      <footer className={styles.trustedBar}>
        <span className={styles.trustedTitle}>Fontes Confiáveis:</span>
        <span className={styles.sourceName}>Ministério da Saúde</span>
        <span className={styles.sourceName}>OMS</span>
        <span className={styles.sourceName}>Especialistas Verificados</span>
      </footer>
    </div>
  );
}