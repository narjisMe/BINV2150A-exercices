import { useNavigate } from "react-router";
import type { Contact } from "../data/contacts";
import { useState } from "react";

type NewContactPageProps = {
    onAdd : (contact: Contact) => void;
}



const NewContactPage = (props: NewContactPageProps) => {
    const navigate = useNavigate();
    const [firstName, setFirstname] = useState("");
    const [lastName, setLastname] = useState("");
    const [email, setEmail] =useState("");

    const [error, setError] = useState("");

  const handleAdd = () => {
    if (firstName === "" || lastName === "" || email === "") {
      setError("Remplis tous les champs");
      return;
    }
    const id = Date.now();
    props.onAdd({ id, firstName, lastName, email });
    navigate(`/contacts/${id}`);
  };

    


    return (
        <>
        <h1>Ajouter un contact</h1>
        <input placeholder="Prenom" value={firstName} onChange={(e) => setFirstname(e.target.value)}></input>
        <input placeholder="Nom" value={lastName} onChange={(e) => setLastname(e.target.value)}></input>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}></input>
        <p>{error}</p>
        <button onClick={handleAdd}>Enregistrer</button>
        <button type="button" onClick={() => navigate(-1)}>Annuler</button>
        </>
    
)
}
export default NewContactPage;