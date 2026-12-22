export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string;
};

export const movies: Movie[] = [
  { id: 1, title: "Le Fabuleux Destin d'Amélie Poulain", year: 2001, genre: "Comédie" },
  { id: 2, title: "Intouchables", year: 2011, genre: "Comédie dramatique" },
  { id: 3, title: "Inception", year: 2010, genre: "Science-fiction" },
  { id: 4, title: "Le Voyage de Chihiro", year: 2001, genre: "Animation" },
  { id: 5, title: "Parasite", year: 2019, genre: "Thriller" },
  { id: 6, title: "La La Land", year: 2016, genre: "Comédie musicale" },
];
