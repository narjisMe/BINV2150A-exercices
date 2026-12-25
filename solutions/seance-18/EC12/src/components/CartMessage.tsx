import { useEffect, useState } from "react"

const CartMessage = ()=>{
    const [cliks, setClicks] = useState(0);

    useEffect(()=>{
        if(cliks === 0) return
        const timer = setTimeout(() => {
            setClicks(0);
          }, 3000);

          return ()=> clearTimeout(timer);
    }, [cliks]);

    return(
        <>
        <button onClick={()=> setClicks(cliks+1)}>Ajouter au Panier</button>
        {cliks>0 ? <p>Article ajouté</p> : null}

        </>
    )
}

export default CartMessage;