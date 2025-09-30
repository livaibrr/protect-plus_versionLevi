// src/components/common/Input.tsx
import React from 'react';
import styles from './Input.module.css'; // Importa o CSS Module

type InputProps = React.ComponentProps<'input'>;

export function Input(props: InputProps) {
  return (
    <input
      {...props}
      className={styles.input} // Aplica a classe do módulo
    />
  );
}