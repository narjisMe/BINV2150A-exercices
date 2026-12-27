import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import RoomPage from "./pages/RoomPage";
import Layout from "./components/Layout";
import ReservationPage from "./pages/ReservationsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/rooms/:id" element= {<RoomPage/>}/>
        <Route path="/reservations" element= {<ReservationPage/>}/>
        <Route path="*" element={<NotFoundPage/>}/>
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
