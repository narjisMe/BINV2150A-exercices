import { useState } from "react";
import Clock from "./components/Clock";
import Stopwatch from "./components/Stopwatch";
import CartMessage from "./components/CartMessage";
import Countdown from "./components/Countdown";

function App() {
  const [showClock, setShowclock] = useState(true);

  return (
    <>
      <div>
        <button onClick={() => setShowclock(!showClock)}>
          Afficher / Masquer
        </button>
        {showClock ? <Clock/> : null }
      </div>

      <Stopwatch/>
      <CartMessage/>
      <Countdown/>
    </>
  );
}

export default App;
