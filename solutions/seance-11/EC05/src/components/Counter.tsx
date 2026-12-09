import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return(
        <div>
            <p>Compteur : {count}</p>
            <button onClick={()=> setCount(count -1)} disabled={count === 0}>-1</button>
            <button onClick={()=> setCount(count +1)} disabled={count === 10}>+1</button>
            <button onClick={() => setCount(0)}>Remettre a 0</button>
        </div>
    )
}

export default Counter;