import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import BookPage from "./pages/BookPage";
import NewBookPage from "./pages/NewBookPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useAuth } from "./hooks/useAuth";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Layout from "./components/Layout";

function App() {

   
  const {login, register, token, user, logout} = useAuth();
  return (
    <>
    <BrowserRouter>

    <Routes>
      <Route element={<Layout token={token} user={user} onLogout={logout}/>}>
        <Route path="/" element={<HomePage/>}/>
      <Route path="/books/:id" element={<BookPage/>}/>
      <Route path="/books/new" element= {<NewBookPage token={token}/>}/>
      <Route path="/login" element= {<LoginPage onLogin={login}/>}/>
      <Route path="/register" element= {<RegisterPage onRegister={register}/>}/>
      <Route path="*" element= {<NotFoundPage/>}/>
      </Route>
      
    </Routes>
    
    </BrowserRouter>
    </>
  )
}

export default App;
