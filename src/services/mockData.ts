// src/services/mockData.ts
import type { Post } from '../types';
// Esta é a nossa lista de posts que simula uma API
export const mockPosts: Post[] = [
  {
    id: '1',
    type: 'video',
    title: 'ISTs: O que são e como se prevenir?',
    author: 'Dr. João Mendes',
    coverImage: 'https://placehold.co/400x600/2563eb/white?text=ISTs',
  },
  {
    id: '2',
    type: 'carousel',
    title: 'Métodos Contraceptivos: Conheça as Opções',
    author: 'Dra. Ana Carolina',
    coverImage: 'https://placehold.co/400x600/16a34a/white?text=Contraceptivos',
  },
  {
    id: '3',
    type: 'carousel',
    title: 'A Importância do Consentimento nas Relações',
    author: 'Psicóloga Maria Oliveira',
    coverImage: 'https://placehold.co/400x600/f97316/white?text=Consentimento',
  },
  {
    id: '4',
    type: 'video',
    title: 'Saúde Mental e Sexualidade: Qual a Relação?',
    author: 'Dr. João Mendes',
    coverImage: 'https://placehold.co/400x600/9333ea/white?text=Saúde+Mental',
  }
];