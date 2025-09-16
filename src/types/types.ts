export interface Post {
    id:string;
    titulo: string;
    autorId: string;
    tipo: 'video' | 'carrosel' | 'texto';
    conteudo: string | string [];
    descricao: string;
    tags: string[];
    referencias: string;
    criadoEm: Date;
    validado: boolean;
}