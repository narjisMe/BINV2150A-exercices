import useReservations from "../hooks/useReservations";
import { useRooms } from "../hooks/useRooms";

const ReservationPage = () => {
  const { reservations, cancelReservation } = useReservations();
  const { roomsList } = useRooms();

  const sortedReservations = [...reservations].sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  return (
    <>
      <ul>
        {sortedReservations.map((reserv) => (
          <li key={reserv.id}>
            {reserv.name} - {reserv.date} - {reserv.slot} - 
            {roomsList.find((room) => room.id === reserv.roomId)?.name}
            <button onClick={() => cancelReservation(reserv.id)}>
              Supprimer la reservation
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ReservationPage;
