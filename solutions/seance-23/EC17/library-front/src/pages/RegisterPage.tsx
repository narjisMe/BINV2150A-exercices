import { useState } from "react";
import { useNavigate } from "react-router";
import type {  RegisterUser } from "../models/User";

type RegisterPageProps= {
  onRegister: (infos: RegisterUser) => Promise<void>;
}

const RegisterPage = (props: RegisterPageProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstname] = useState("");
  const [lastName, setLastname]= useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    props.onRegister({ email, password, firstName, lastName})
      .then(() => navigate("/"))
      .catch((err) => setError(err.message));
  };

  return (
    <>
      <label>
        Email
        <input value={email} onChange={(e) => setEmail(e.target.value)}></input>
      </label>

      <label>
        Mot de passe
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        ></input>
      </label>

      <button onClick={() => handleRegister()}>S'Inscrire</button>
      <p>{error}</p>
    </>
  );
};


export default RegisterPage;