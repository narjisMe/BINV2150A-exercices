import { useEffect, useState } from "react";
import "./App.css";
import TaskList from "./components/TaskList";
import QuickNote from "./components/QuickNote";


const readMode = () => {
  const savedMode = localStorage.getItem("mode");
  if (savedMode === "dark") {
    return "dark";
  }
  return "light";
};

function App() {
  const [count, setcount] = useState(0);
  const [mode, setMode] = useState(readMode);

  useEffect(() => {
    document.title = `${count} clics`;
  }, [count]);

  useEffect(() => {
    localStorage.setItem("mode", mode);
  }, [mode]);


  const toggleMode = () => {
    if(mode === "light") {
      setMode("dark");
    }else{
      setMode("light");
    }
  } 

  return (
    <>
    
    <div className={mode}>
    <button onClick={()=> setcount(count+1)}>Plus</button>
    <p>{mode}</p>
    <input type="checkbox" checked={mode === "dark"} onChange={toggleMode}>
    </input> 
    <TaskList />
    <QuickNote/>
    </div>

  
    </>
    
  )
}

export default App;
