export type Book = {
    id: number;
    title: string;
    author: string;
    year: number;
    available: boolean;
}

export type NewBook = {
    title: string;
    author: string;
    year: number;
    available: boolean;
}