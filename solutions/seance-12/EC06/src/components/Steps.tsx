import { useState } from "react";
import { TextField, Button } from "@mui/material";

function Steps(){
    const [step, setStep] = useState(1);
    const [data, setData] = useState({nom : "", age: "", langue: "", couleur: ""});

    return(
        <div>
            <h2>Etapes {step}/3</h2>

            {step === 1 && (
                <div>
                    <TextField label="Nom" value={data.nom} onChange={(e) => setData({...data, nom: e.target.value})}/>
                    <TextField label="Age" value={data.age} onChange={(e)=> setData({...data, age: e.target.value})}/>
                </div>
            )}

            {step === 2 && (
                <div>
                    <TextField label="Langue" value={data.langue} onChange={(e)=> setData({...data, langue: e.target.value})}/>
                    <TextField label="Couleur Préférée" value={data.couleur} onChange={(e)=> setData({...data, couleur: e.target.value})}/>
                </div>
            )}

            {step === 3 && (
                <div>
                    <p>Nom: {data.nom}</p>
                    <p>Age: {data.age}</p>
                    <p>Langue: {data.langue}</p>
                    <p>Couleur: {data.couleur}</p>
                    <Button variant="contained" onClick={()=>alert("Confirmé !")}>Confirmer</Button>
                </div>
            )}

            <Button onClick={()=>setStep(step - 1)} disabled={step === 1}>Précédent</Button>
            <Button onClick={()=>setStep(step + 1)} disabled={step === 3}>Suivant</Button>

        </div>
    )
}

export default Steps;