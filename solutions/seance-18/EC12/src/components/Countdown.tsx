import { useEffect, useState } from "react"

const Countdown =()=> {
    const [seconds, setSeconds] = useState("");
    const [remaining, setRemaining] = useState(0);
    const [running, setRunning] = useState(false);

    const handleStart = ()=>{
        setRemaining(Number(seconds));
        setRunning(true);
        document.title = "Compte a rebours";
    }

    useEffect(()=>{
        if(running === true && remaining === 0){
            document.title = "Terminé !";
        }
    }, [remaining, running]);

    useEffect(()=>{
        if(!running || remaining === 0) return;
        
        const timer = setInterval(()=>{
            setRemaining((previous)=> previous-1);
        }, 1000)
        return() => clearInterval(timer);
    }, [running, remaining]);

    return(
        <>
        <input value={seconds} onChange={(e)=> setSeconds(e.target.value)}></input>
        <p>{remaining}</p>
        <button onClick={handleStart}>Demarrer</button>
        </>
    )
}

export default Countdown;