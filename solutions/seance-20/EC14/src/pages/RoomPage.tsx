import ReservationForm from "../components/ReservationForm";
import { useRooms } from "../hooks/useRooms"
import { useParams } from "react-router";
import useReservations from "../hooks/useReservations";


const RoomPage = ()=> {

    const {roomsList} = useRooms();
    const {id} = useParams();

    const {reservations, addReservation, error} = useReservations();

    const room = roomsList.find((ro)=> ro.id === Number(id));

    

    if(!room){
        return <p>Salle introuvable</p>
    }else{

    const roomReservations = reservations.filter((reservation) => reservation.roomId === room.id);

        return(
            <>
            <h1>{room.name}</h1>

            <ul>
                <li>Capacité {room.capacity}</li>
                <li>{room.hasProjector ? "Projecteur" : "Pas de projecteur"}</li>
            </ul>
            <ReservationForm roomId={room.id} onAdd={addReservation}/>
            <p>{error}</p>
            
            <ul>
               {roomReservations.map((reserv)=> (
                <li key={reserv.id}> {reserv.name} - {reserv.date} - {reserv.slot}</li>
               )) }
            </ul>
            </>
            
            

        );
    }
}
export default RoomPage