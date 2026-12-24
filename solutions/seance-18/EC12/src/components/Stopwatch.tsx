import { useEffect, useState } from "react"

const formatTime = (tenths: number): string => {
    const minutes = Math.floor(tenths / 600);
    const seconds = Math.floor(tenths / 10) % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${tenths % 10}`;
};

const Stopwatch =()=>{
    const [tenths, setTenths] = useState(0);
    const [running, setRunning] = useState(false);
    const [laps, setLaps] = useState<number[]>([]);
    
    useEffect(()=> {
        if(!running) return;

        const timer = setInterval(()=>{
            setTenths((previous)=> previous+1);
        }, 100)


        return() => clearInterval(timer);
    }, [running]);

    const handleReset= ()=>{
        setTenths(0);
        setRunning(false);
        setLaps([]);
    }

    const handleLap = () => {
        setLaps([...laps, tenths]);
    }

    return (
        <>
        <p>{tenths}</p>
        <button onClick={() => setRunning(true)}>Demarrer</button>
        <button onClick={() => setRunning(false)}>Pause</button>
        <button onClick={handleReset}>Remettre a 0</button>
        <button onClick={handleLap}>Tour</button>
        <p>{formatTime(tenths)}</p>
        <ul>
            {laps.map((lap, index)=>(
                <li key={index}>Tour {index+1} - {formatTime(lap)}</li> 
            ))}
        </ul>
        </>
    )
}
export default Stopwatch;