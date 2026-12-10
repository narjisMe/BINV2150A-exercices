import { Button, TextField } from "@mui/material";
import { useState } from "react";

function Register() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");

    const emailError = email.includes("@") ? "" : "L'email doit contenir @";
    const passwordError = password.length >= 8 && /[0-9]/.test(password) ? "" : "8 caractères minimum, dont un chiffre";
    const confirmError = confirm === password ? "" : "Les mots de passe sont différents";

    const isValid = emailError === "" && passwordError === "" && confirmError === "";

    return(
        <div>
            <TextField label="Email" value={email} onChange={(e)=> setEmail(e.target.value)}/>
                {email !== "" && <p>{emailError}</p>}
            <TextField label="Mot de passe" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                {password !== "" && <p>{passwordError}</p>}
            <TextField label="Confirmation" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            <Button variant="contained" disabled={!isValid}>S'inscrire</Button>
        </div>
    )
}

export default Register;