import { Link, Outlet } from "react-router";

const Layout = () => {
  return (
    <>
      <nav>
        <Link to={"/"}>Accueil</Link>
        <Link to={"/movies"}>Films</Link>
        <Link to={"/my-list"}>Ma Liste</Link>
      </nav>
      <Outlet />
    </>
  );
};


export default Layout;