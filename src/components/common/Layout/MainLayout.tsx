// src/components/layout/MainLayout.tsx
import { Outlet } from 'react-router-dom';
import { NavBar } from './NavBar';
import styles from './MainLayout.module.css';

export function MainLayout() {
  return (
    <div className={styles.layoutWrapper}> 
      <NavBar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}