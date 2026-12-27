import { useEffect, useState } from "react";
import type { Reservation } from "../models/Reservations";

const isReservationArray = (value: unknown): value is Reservation[] =>
  Array.isArray(value) &&
  value.every(
    (reservation) =>
      typeof reservation?.id === "number" &&
      typeof reservation?.roomId === "number" &&
      typeof reservation?.name === "string" &&
      typeof reservation?.date === "string" &&
      typeof reservation?.slot === "string"
  );

export const loadReservations = (): Reservation[] => {
  try {
    const stored = localStorage.getItem("reservations");
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return isReservationArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const useReservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>(()=> loadReservations());
  const [error, setError] = useState("");


  useEffect(()=>{
    localStorage.setItem("reservations", JSON.stringify(reservations));


  }, [reservations]);


  const cancelReservation = (id: number) => {
    setReservations(reservations.filter((reserv)=> reserv.id !== id));
  };


  const addReservation = (
    roomId: number,
    name: string,
    date: string,
    slot: string
  ) => {
    if (name === "" || date === "" || slot === "") {
      setError("Remplis tous les champs");
      return;
    }

    const isTaken = reservations.some(
      (reservation) =>
        reservation.roomId === roomId &&
        reservation.date === date &&
        reservation.slot === slot
    );

    if (isTaken) {
      setError("Créneau déjà réservé");
      return;
    }
    setError("");
    setReservations([
      ...reservations,
      { id: Date.now(), roomId, name, date, slot },
    ]);
  };

  return { reservations, addReservation, error, cancelReservation};
};

export default useReservations;
