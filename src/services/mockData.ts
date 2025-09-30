// src/services/mockData.ts
import type { Post } from '../types';

export const mockPosts: Post[] = [
  // Seção: Especialistas
  { id: '101', type: 'carousel', title: 'Dr. João Mendes', author: 'Ginecologista', coverImage: 'https://placehold.co/150x150/667eea/white?text=Dr.+J', category: 'ISTs', section: 'specialist' },
  { id: '102', type: 'carousel', title: 'Dra. Ana Carolina', author: 'Psicóloga', coverImage: 'https://placehold.co/150x150/764ba2/white?text=Dra.+A', category: 'Relacionamentos', section: 'specialist' },
  
  // Seção: Tópicos
  { id: '201', type: 'carousel', title: 'ISTs', author: '', coverImage: '', category: 'ISTs', section: 'topic' },
  { id: '202', type: 'carousel', title: 'Contraceptivos', author: '', coverImage: '', category: 'Contraceptivos', section: 'topic' },
  { id: '203', type: 'carousel', title: 'Consentimento', author: '', coverImage: '', category: 'Consentimento', section: 'topic' },
  { id: '204', type: 'carousel', title: 'Relacionamentos', author: '', coverImage: '', category: 'Relacionamentos', section: 'topic' },

  // Seção: Guias e Artigos
  {
    id: '1',
    type: 'video',
    title: 'Campanha Nacional de Vacinação contra o HPV',
    author: 'Ministério da Saúde',
    coverImage: 'https://placehold.co/600x400/ef4444/white?text=AVISO',
    category: 'Campanha',
    section: 'guide',
    featured: true,
  },
  {
    id: '3',
    type: 'video',
    title: 'ISTs: O que são e como se prevenir?',
    author: 'Dr. João Mendes',
    coverImage: 'https://placehold.co/400x600/2563eb/white?text=ISTs',
    category: 'ISTs',
    section: 'guide',
  },
  {
    id: '4',
    type: 'carousel',
    title: 'Métodos Contraceptivos: Conheça as Opções',
    author: 'Dra. Ana Carolina',
    coverImage: 'https://placehold.co/400x600/16a34a/white?text=Contraceptivos',
    category: 'Contraceptivos',
    section: 'guide',
  },
];