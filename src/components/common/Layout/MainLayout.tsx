// src/components/layout/MainLayout.tsx
import { Outlet } from 'react-router-dom';
import { NavBar } from './NavBar';

export function MainLayout() {
  return (
    <div>
      <NavBar />
      <main>
        <Outlet /> {/* <-- A MÁGICA ACONTECE AQUI */}
      </main>
    </div>
  );
}