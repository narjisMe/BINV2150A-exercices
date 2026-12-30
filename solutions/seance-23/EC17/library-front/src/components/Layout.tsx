import { Link, Outlet } from "react-router";
import type { User } from "../models/User";

type LayoutProps = {
  token: string | null;
  user: User | null;
  onLogout: () => void;
};

const Layout = (props: LayoutProps) => {
  return (
    <>
      <nav>
        {props.token ? (
          <>
            <Link to={"/books/new"}>Ajouter un livre</Link>
            <span>{props.user?.firstName}</span>
            <button onClick={() => props.onLogout()}> Deconnexion</button>
          </>
        ) : (
          <>
            <Link to={"/login"}>Connexion</Link>
            <Link to={"/register"}>Inscription</Link>
          </>
        )}
      </nav>
      <Outlet></Outlet>
    </>
  );
};

export default Layout;
