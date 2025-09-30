import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './LoginPage.module.css';
import { useAuth } from '../contexts/AuthContext';

export function LoginPage() {
  const [loginType, setLoginType] = useState<'user' | 'professional'>('user');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleUserLogin = (event: React.FormEvent) => {
    event.preventDefault();
    const user = { id: 'user01', email: 'usuario@email.com', role: 'user' as const };
    login(user);
    navigate('/');
  };

  const handleProfessionalLogin = (event: React.FormEvent) => {
    event.preventDefault();
    const specialistUser = { id: 'spec01', email: 'especialista@protectplus.com', role: 'specialist' as const };
    login(specialistUser);
    navigate('/painel');
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.loginCard}>
        <div className={styles.loginSwitcher}>
          <button 
            className={`${styles.switchButton} ${loginType === 'user' ? styles.active : ''}`}
            onClick={() => setLoginType('user')}
          >
            Usuário
          </button>
          <button 
            className={`${styles.switchButton} ${loginType === 'professional' ? styles.active : ''}`}
            onClick={() => setLoginType('professional')}
          >
            Profissional
          </button>
        </div>

        {loginType === 'user' && (
          <div>
            <h1 className={styles.title}>Bem-vindo(a)!</h1>
            <p className={styles.subtitle}>Acesse sua conta para explorar.</p>
            <form className={styles.form} onSubmit={handleUserLogin}>
              <div className={styles.inputGroup}>
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" placeholder="seuemail@exemplo.com" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="password">Senha</label>
                <input type="password" id="password" placeholder="********" required />
              </div>
              <a href="#" className={styles.forgotPassword}>Esqueceu sua senha?</a>
              <button type="submit" className={styles.submitButton}>Entrar</button>
            </form>
            <div className={styles.signupSection}>
              <p>Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link></p>
            </div>
          </div>
        )}

        {loginType === 'professional' && (
          <div>
            <h1 className={styles.title}>Acesso Profissional</h1>
            <p className={styles.subtitle}>Exclusivo para criadores de conteúdo.</p>
            <form className={styles.form} onSubmit={handleProfessionalLogin}>
              <div className={styles.inputGroup}>
                <label htmlFor="prof-email">E-mail Corporativo</label>
                <input type="email" id="prof-email" placeholder="seuemail@exemplo.com" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="prof-password">Senha</label>
                <input type="password" id="prof-password" placeholder="********" required />
              </div>
              <a href="#" className={styles.forgotPassword}>Esqueceu sua senha?</a>
              <button type="submit" className={styles.submitButton}>Entrar no Painel</button>
            </form>
          </div>
        )}

        <p className={styles.goBack}>
          <Link to="/">Voltar para a página inicial</Link>
        </p>
      </div>
    </div>
  );
}