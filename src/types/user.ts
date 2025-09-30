export interface User {
    id: string;
    email: string;
    papel: 'profissional' | 'admin';
    nome: string
}