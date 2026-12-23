import { Link, useSearchParams } from "react-router";
import { type Contact } from "../data/contacts";

type ContactsPageProps = {
  contacts: Contact[];
};

const ContactsPage = (props: ContactsPageProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const contactsAffiches = props.contacts.filter((contact) =>
    `${contact.firstName} ${contact.lastName}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <>
      <h1>Contacts</h1>

      <input
        placeholder="Rechercher"
        value={query}
        onChange={(e) => setSearchParams({ q: e.target.value })}
      ></input>

      <ul>
        {contactsAffiches.map((contact) => (
          <li key={contact.id}>
            {
              <Link to={`/contacts/${contact.id}`}>
                {contact.firstName} {contact.lastName}{" "}
              </Link>
            }
          </li>
        ))}
      </ul>

      <Link to={"/contacts/new"}>Ajouter un contact</Link>
    </>
  );
};

export default ContactsPage;
