import { Link } from "react-router";
import { useRooms } from "../hooks/useRooms";

const HomePage = () => {
  const {
    roomsList,
    onlyProject,
    setOnlyProject,
    setMinCapacity,
    minCapacity,
  } = useRooms();

  return (
    <>
    <label>
      Avec Projecteur
      <input
        type="checkbox"
        checked={onlyProject}
        onChange={(e) => setOnlyProject(e.target.checked)}
      ></input>
    </label>
      
      <label>
        Capacité minimale
        <input
      aria-label="capacity minimum"
        type="number"
        value={minCapacity}
        onChange={(e) => setMinCapacity(e.target.value)}
      ></input>
      </label>
      
      <ul>
        {roomsList.map((room) => (
          <li key={room.id}>
            {" "}
            <Link to= {`/rooms/${room.id}`} >{room.name}</Link> - {room.capacity} -{" "}
            {room.hasProjector ? "Projecteur" : "Sans projecteur"}
          </li>
        ))}
      </ul>
    </>
  );
};

export default HomePage;
