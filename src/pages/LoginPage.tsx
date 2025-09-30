// src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import styles from './LoginPage.module.css'; // Importa nosso novo estilo

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Login com:', { email, password });
  };

  return (
    <div className={styles.container}>
      <main className={styles.formWrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>Acessar Painel</h1>
          <p className={styles.subtitle}>Exclusivo para profissionais de saúde.</p>
        </div>

        <form onSubmit={handleLogin} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">E-mail</label>
            <Input
              id="email"
              type="email"
              placeholder="seuemail@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Senha</label>
            <Input
              id="password"
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
             <Link to="/esqueci-minha-senha" className={styles.link}>
                Esqueceu sua senha?
            </Link>
          </div>
          
          <Button type="submit">
            Entrar
          </Button>
        </form>
      </main>
    </div>
  );
}