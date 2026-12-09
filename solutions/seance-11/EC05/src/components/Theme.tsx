import { useState } from "react";

function Theme(){
    const [dark, setDark] = useState(false);

    const background = dark ? "black" : "white";
    const color = dark ? "white" : "black";

    return(
        <div style={{backgroundColor : background, color : color, padding : 20}}>
            <p>Thème actuel : {dark ? "sombre" : "clair"}</p>
            <button onClick={() => setDark(!dark)}>Passer en thème {dark ? "clair" : "sombre"}</button>
        </div>
    );
}

export default Theme;

