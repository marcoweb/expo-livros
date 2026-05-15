import { Genero } from "./genero";

export type Livro = {
    id: number;
    titulo: string;
    lido: boolean;
    genero: Genero;
}