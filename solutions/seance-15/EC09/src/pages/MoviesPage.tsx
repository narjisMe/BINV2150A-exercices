import { movies } from "../data/movies";

type MoviesPageProps = {
  myList: number[];
  onAdd: (id: number) => void;
  onRemove: (id: number) => void;
};

const MoviesPage = (props: MoviesPageProps) => {
  return (
    <>
      <h1>Les films</h1>
      {movies.map((movie) => {
        return (
          <ul key={movie.id}>
            <li>
              {movie.title} - {movie.year} - {movie.genre}
              {props.myList.includes(movie.id) ? (
                <button onClick={() => props.onRemove(movie.id)}>
                  Retirer de ma liste
                </button>
              ) : (
                <button onClick={() => props.onAdd(movie.id)}>
                  Ajouter à ma liste
                </button>
              )}
            </li>
          </ul>
        );
      })}
    </>
  );
};

export default MoviesPage;
