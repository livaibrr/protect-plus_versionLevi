// src/components/common/Button.tsx
import React from 'react';
import styles from './Button.module.css'; // Importa o CSS Module

type ButtonProps = React.ComponentProps<'button'>;

export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={styles.button} // Aplica a classe do módulo
    >
      {children}
    </button>
  );
}