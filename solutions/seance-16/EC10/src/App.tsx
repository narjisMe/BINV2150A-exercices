import { BrowserRouter, Route, Routes } from "react-router";
import ContactsPage from "./pages/ContactsPage";
import { contacts, type Contact } from "./data/contacts";
import { useState } from "react";
import ContactPage from "./pages/ContactPage";
import NewContactPage from "./pages/NewContactPage";

function App() {

  const [contactsList, setContactslist] = useState(contacts);

  const deleteContact = (id: number) => {
    setContactslist(contactsList.filter((cont) => cont.id !== id));
  }

  const addContact = (contact: Contact) => {
    setContactslist([...contactsList, contact]);
  }

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<ContactsPage contacts={contactsList}/>}/>
      <Route path="/contacts/:id" element={<ContactPage contacts={contactsList} onDelete={deleteContact}/>} />
      <Route path="/contacts/new" element={<NewContactPage onAdd={addContact}/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App;
