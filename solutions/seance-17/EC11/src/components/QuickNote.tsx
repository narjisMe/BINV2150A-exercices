import { useEffect, useState } from "react";

const QuickNote = ()=>{
    const [note, setNote] = useState(() => sessionStorage.getItem("note") ?? "");

    useEffect(()=> {
        sessionStorage.setItem("note", note);
    },[note]) 

    return(
        <>
        <input value={note} onChange={(e)=> setNote(e.target.value)}/>
        </>
    )
}
export default QuickNote;