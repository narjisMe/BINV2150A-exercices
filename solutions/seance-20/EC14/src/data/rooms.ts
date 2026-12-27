import type { Room } from "../models/Room";

export const rooms: Room[] = [
  { id: 1, name: "Salle Java", capacity: 4, hasProjector: false },
  { id: 2, name: "Salle Panique", capacity: 8, hasProjector: true },
  { id: 3, name: "Salle Café", capacity: 12, hasProjector: true },
  { id: 4, name: "Salle Silence", capacity: 2, hasProjector: false },
  { id: 5, name: "Salle Crochets", capacity: 20, hasProjector: true },
];