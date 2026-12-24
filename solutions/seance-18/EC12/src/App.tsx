import { useState } from "react";
import Clock from "./components/Clock";
import Stopwatch from "./components/Stopwatch";

function App() {
  const [showClock, setShowclock] = useState(true);

  return (
    <>
      <div>
        <button onClick={() => setShowclock(!showClock)}>
          Afficher / Masquer
        </button>
        <p>{String(showClock)}</p>
        {showClock ? <Clock/> : null }
      </div>

      <Stopwatch/>
    </>
  );
}

export default App;
