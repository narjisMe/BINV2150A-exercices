import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import Layout from "./components/Layout";
import MoviesPage from "./pages/MoviesPage";
import MyListPage from "./pages/MyListPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useState } from "react";
import { movies } from "./data/movies";

const App = () => {
  const [myList, setMyList] = useState<number[]>([]);

  const addMovie = (id: number) => {
    setMyList([...myList, id]);
  };

  const removeMovie = (id: number) => {
    setMyList(myList.filter((movieId) => movieId != id));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/movies"
            element={
              <MoviesPage
                myList={myList}
                onAdd={addMovie}
                onRemove={removeMovie}
              />
            }
          />
          <Route path="/my-list" element={<MyListPage myList = {myList} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
