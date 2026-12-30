import { useState } from "react"
import { createBook } from "../services/books.service";
import { Navigate, useNavigate } from "react-router";

type NewBookPageProps = {
    token : string | null;
}

const NewBookPage = (props : NewBookPageProps )=> {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [year, setYear] = useState(0);
    const [available, setAvailable] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleAdd = () => {
        createBook({title, author, year: Number(year), available: available})
        .then((book)=> navigate(`/books/${book.id}`))
        .catch(()=> setError("Impossible d'ajouter le livre"))
    }

    if (!props.token) return <Navigate to={"/login"}/>;

    if(error) return <p>{error}</p>;

    return(
        <>

        <label>
            Titre : 
            <input value={title} onChange={(e) => setTitle(e.target.value)}/>
        </label>

        <label>
            Auteur : 
            <input value={author} onChange={(e) => setAuthor(e.target.value)}/>
        </label>

        <label>
            Année : 
            <input value={year} onChange={(e) => setYear(Number(e.target.value))}/>
        </label>

        <label>
            Disponible : 
            <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)}/>
        </label>

        <button onClick={()=> handleAdd()}>Ajouter</button>
        
        </>
    )
}

export default NewBookPage;