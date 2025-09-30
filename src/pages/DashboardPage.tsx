import styles from './DashboardPage.module.css';

export function DashboardPage() {
  const specialistPosts = [
    { id: '3', title: 'ISTs: O que são e como se prevenir?'},
    { id: '6', title: 'Saúde Mental e Sexualidade: Qual a Relação?'},
  ];

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>Painel do Especialista</h1>
      
      <div className={styles.dashboardGrid}>
        <section className={styles.formCard}>
          <h2 className={styles.cardTitle}>Criar Novo Conteúdo</h2>
          <form>
            <div className={styles.formGroup}>
              <label htmlFor="title">Título</label>
              <input type="text" id="title" placeholder="Ex: A importância do consentimento" />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="category">Categoria</label>
              <select id="category">
                <option value="ISTs">ISTs</option>
                <option value="Contraceptivos">Contraceptivos</option>
                <option value="Consentimento">Consentimento</option>
                <option value="Relacionamentos">Relacionamentos</option>
                <option value="Campanha">Campanha</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="coverImage">URL da Imagem de Capa</label>
              <input type="text" id="coverImage" placeholder="https://exemplo.com/imagem.jpg" />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="content">Conteúdo (Resumo)</label>
              <textarea id="content" placeholder="Escreva um resumo sobre o conteúdo..."></textarea>
            </div>
            <button type="submit" className={styles.submitButton}>Publicar Conteúdo</button>
          </form>
        </section>

        <section className={styles.postsCard}>
          <h2 className={styles.cardTitle}>Meus Conteúdos</h2>
          <ul className={styles.postList}>
            {specialistPosts.map(post => (
              <li key={post.id} className={styles.postItem}>
                <span className={styles.postTitle}>{post.title}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}