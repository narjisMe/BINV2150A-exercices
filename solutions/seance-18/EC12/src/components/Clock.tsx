import { useEffect, useState } from "react"

const Clock = () => {
    const [now, setNow] = useState(new Date());

    useEffect(()=> {
        const timer = setInterval(()=>{
            console.log("tic tac");
            setNow(new Date());
        }, 1000);

        return () => clearInterval(timer);

    },[] );

    return <p>{now.toLocaleTimeString()}</p>;
}

export default Clock;