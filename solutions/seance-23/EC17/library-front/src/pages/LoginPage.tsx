import { use, useState } from "react";
import { useNavigate } from "react-router";
import type { LoginUser } from "../models/User";

type LoginPageProps= {
  onLogin: (credentials: LoginUser) => Promise<void>;
}

const LoginPage = (props: LoginPageProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    props.onLogin({ email, password })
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

      <button onClick={() => handleLogin()}>Se connecter</button>
      <p>{error}</p>
    </>
  );
};


export default LoginPage;