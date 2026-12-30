export type Book = {
    id: number;
    title: string;
    author: string;
    year: number;
    available: boolean;
}

export type BookDBO = {
    id: number;
    title: string;
    author: string;
    year: number;
    available:boolean;
}

export type BookDTO = {
    id: number;
    title: string;
    author: string;
    year: number;
    available: boolean;
}

export type NewBookDTO = {
    title: string;
    author: string;
    year: number;
}
