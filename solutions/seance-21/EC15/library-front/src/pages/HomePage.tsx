import { useEffect, useState } from "react";
import type { Book } from "../models/Book";
import { getBooks } from "../services/books.service";
import { Link } from "react-router";

const HomePage = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBooks()
      .then((data) => setBooks(data))
      .catch(() => setError("Impossible de charger les livres"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement…</p>;
  if (error || !books) return <p>{error}</p>;


  return (
    <>
      <h1>Livres</h1>
      {loading ? <p>en attente des livres</p> : ""}
      <p>{error}</p>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {" "}
            <Link to={`/books/${book.id}`}>{book.title} </Link> - {book.author} - {book.year}{" "}
            {book.available ? <p>Disponible</p> : <p>Indisponible</p>}
          </li>
        ))}
      </ul>

      <Link to={"/books/new"}>Ajouter un livre</Link>
    </>
  );
};

export default HomePage;
