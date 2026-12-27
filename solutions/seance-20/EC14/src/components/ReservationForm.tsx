import { useState } from "react";
import { slots } from "../data/slots";


type ReservationFormProps = {
    roomId: number;
    onAdd: (roomId: number, name: string, date: string, slot: string) => void;
  };



const ReservationForm = ({roomId, onAdd} : ReservationFormProps)=>{
    const [name, setName] = useState("");
    const [date, setDate] = useState("");
    const [slot, setSlot] = useState("");

    return(
        <>

        <label>
            Nom 
            <input type="text" value={name} onChange={(e)=> setName(e.target.value)}></input>
        </label>

        <label>
            Date 
            <input type="date" value={date} onChange={(e)=> setDate(e.target.value)}></input>
        </label>

        <select value={slot} onChange={(e)=> setSlot(e.target.value)}>
            <option value={""}>Choisir un creneau</option>
            {slots.map((oneSlot)=> 
            <option key={oneSlot} value={oneSlot}>
                {oneSlot}
            </option>
        )}

        </select>

        <button onClick={()=> onAdd(roomId, name, date, slot)}>Ajouter la reservations</button>


        </>
    );

}
export default ReservationForm