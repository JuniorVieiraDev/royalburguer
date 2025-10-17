import { ReactNode } from "react";

export interface Produto {
    id: number;
    nome: string;
    preco: number;
    image: string;
}

export interface Categoria {
    id: number;
    categoria: string;
    produtos: Produto[];
}

export interface CartProps {
    id: number,
    nome: string,
    preco: number,
    image: string,
    quantidade: number,
    total: number
}

export interface CartProviderProps {
    children: ReactNode
}

