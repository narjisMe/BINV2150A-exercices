import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Book } from "../models/Book";
import { deleteBook, getBook } from "../services/books.service";

const BookPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const bookId = Number(id);

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBook(bookId)
      .then((data) => setBook(data))
      .catch(() => setError("Livre introuvable"))
      .finally(() => setLoading(false));
  }, [bookId]);
  if (loading) return <p>Chargement…</p>;
  if (error || !book) return <p>{error}</p>;

  const handleDelete = () => {
    deleteBook(bookId).then(()=> navigate("/")).catch(()=> setError("impossible de supprimer le livre"))
  }

  return (
    <>
      <h1>Livre {bookId}</h1>

      <ul>
        <li>{book.title}</li>
        <li>{book.author}</li>
        <li>{book.year}</li>
        <li>{book.available ? <p>Disponible</p> : <p>Indisponible</p>}</li>
      </ul>
      <button onClick={()=> handleDelete()}>Supprimer</button>
    </>
  );
};

export default BookPage;
