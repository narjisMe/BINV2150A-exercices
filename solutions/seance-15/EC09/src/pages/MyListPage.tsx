import { movies } from "../data/movies";

type MylistPageProps = {
  myList: number[];
};

const MyListPage = (props: MylistPageProps) => {
  const mesFilms = movies.filter((movie) => props.myList.includes(movie.id));

  return (
    <>
      <h1>Ma liste</h1>
      {props.myList.length === 0 ? (
        <p>Ta liste est vide</p>
      ) : (
        <ul>
          {mesFilms.map((movie) => (
            <li key={movie.id}>
              {movie.title} - {movie.year}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
export default MyListPage;
