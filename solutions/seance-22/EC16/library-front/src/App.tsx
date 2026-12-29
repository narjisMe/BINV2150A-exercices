import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import BookPage from "./pages/BookPage";
import NewBookPage from "./pages/NewBookPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/books/:id" element={<BookPage/>}/>
      <Route path="/books/new" element= {<NewBookPage/>}/>
      <Route path="*" element= {<NotFoundPage/>}/>
    </Routes>
    
    </BrowserRouter>
    </>
  )
}

export default App;
