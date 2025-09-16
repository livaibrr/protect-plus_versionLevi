// src/pages/HomePage.tsx (Versão atualizada SÓ COM TEXTO)

import styles from './HomePage.module.css';
// REMOVEMOS os imports dos logos daqui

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
          <button className={styles.ctaPrimary}>Explorar Conteúdos</button>
          <button className={styles.ctaSecondary}>Fazer Login</button>
        </div>

        <div className={`${styles.topicCard} ${styles.card1}`}> ISTs</div>
        <div className={`${styles.topicCard} ${styles.card2}`}> contraceptivos</div>
        <div className={`${styles.topicCard} ${styles.card3}`}> Consentimento</div>
        <div className={`${styles.topicCard} ${styles.card4}`}> Relacionamentos</div>
      </section>

      <footer className={styles.trustedBar}>
        <span className={styles.trustedTitle}>Fontes Confiáveis:</span>
        {/* SUBSTITUÍMOS as imagens por texto */}
        <span className={styles.sourceName}>Ministério da Saúde</span>
        <span className={styles.sourceName}>OMS</span>
        <span className={styles.sourceName}>Especialistas Verificados</span>
      </footer>
    </div>
  );
}