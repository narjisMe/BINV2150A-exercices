
import { useState } from "react";
import { rooms } from "../data/rooms";

export const useRooms = () =>{
    const [onlyProject, setOnlyProject] = useState(false);
    const [minCapacity, setMinCapacity] = useState("");
    

    const roomsList = rooms.filter((room)=> {
        if(onlyProject && !room.hasProjector) return false;
        if(room.capacity < Number(minCapacity)) return false;
        return true;
    })
  

    return {roomsList, onlyProject, setOnlyProject, minCapacity, setMinCapacity}

}