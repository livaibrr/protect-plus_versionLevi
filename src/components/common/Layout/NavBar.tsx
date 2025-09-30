// src/components/layout/NavBar.tsx
import { Link } from 'react-router-dom';
import styles from './NavBar.module.css';

export function NavBar() {
  return (
    <nav className={styles.navBar}>
      <div className={styles.logo}>
        <Link to="/" style={{color: 'white', textDecoration: 'none'}}>Protect+</Link>
      </div>

      <ul className={styles.navLinks}>
        <li><Link to="/explorar">Conteúdos</Link></li>
        <li><Link to="/sobre">Sobre Nós</Link></li>
        <li><Link to="/contato">Contato</Link></li>
      </ul>

      <div className={styles.navActions}>
        <Link to="/login">
          <button className={styles.loginButton}>Login</button>
        </Link>
      </div>
    </nav>
  );
}