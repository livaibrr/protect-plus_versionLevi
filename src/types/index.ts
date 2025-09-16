// src/types/index.ts

export interface Post {
  id: string;
  type: 'video' | 'carousel'; // O post pode ser um vídeo ou um carrossel de imagens
  title: string;
  author: string;
  coverImage: string; // URL da imagem de capa ou thumbnail do vídeo
}