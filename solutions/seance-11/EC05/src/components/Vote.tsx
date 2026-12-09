import { useState } from "react";

function Vote(){
    const [pour, setPour] = useState(0);
    const [contre, setContre] = useState(0);

    const total = pour + contre;
    const pourcentage = total === 0 ? 0 : Math.round((pour / total) * 100);

    return(
        <div>
            <button onClick={()=> setPour(pour + 1)}>Pour ({pour})</button>
            <button onClick={()=> setContre(pour + 1)}>Contre ({contre})</button>
            <p>Total : {total}</p>
            <p>Pour : {pourcentage} %</p>
        </div>
    )
}

export default Vote;