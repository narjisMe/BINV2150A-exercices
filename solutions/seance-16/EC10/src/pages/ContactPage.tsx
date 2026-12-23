import { Link, useNavigate, useParams } from "react-router";
import type { Contact } from "../data/contacts";

type ContactPageProps = {
  contacts: Contact[];
  onDelete: (id: number) => void;
};

const ContactPage = (props: ContactPageProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const contact = props.contacts.find((con) => con.id === Number(id));

  if (!contact) {
    return (
      <>
        <p>Contact introuvable</p>
        <Link to={"/"}>Retourner a l'Accueil</Link>
      </>
    );
  }

  const handleDelete = () => {
    props.onDelete(contact.id);
    navigate("/", { replace: true });
  };

  return (
    <>
      <h1>Contact n{id}</h1>
      <ul>
        <li>{contact.firstName}</li>
        <li>{contact.lastName}</li>
        <li>{contact.email}</li>
      </ul>
      <button onClick={handleDelete}>Supprimer</button>
    </>
  );
};

export default ContactPage;
