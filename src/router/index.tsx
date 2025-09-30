// src/router/index.tsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '../components/common/Layout/MainLayout'; // <-- 1. IMPORTE O LAYOUT
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ExplorePage } from '../pages/ExplorePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: '/explorar',
        element: <ExplorePage />,
      },
    ],
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}