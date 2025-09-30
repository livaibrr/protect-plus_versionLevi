export type PostCategory = 'ISTs' | 'Contraceptivos' | 'Relacionamentos' | 'Consentimento' | 'Campanha';
export type PostSection = 'specialist' | 'topic' | 'guide';

export interface Post {
  id: string;
  type: 'video' | 'carousel';
  title: string;
  author: string;
  coverImage: string;
  category: PostCategory;
  featured?: boolean;
  section: PostSection;
}