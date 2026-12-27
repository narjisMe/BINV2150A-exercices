import { Link, Outlet } from "react-router"

const Layout = ()=>{
    return(
        <>
        <nav>
            <Link to={'/'}>Salles</Link>
            <Link to={'/reservations'}>Reservations</Link>

        </nav>
        <Outlet></Outlet>
        </>
    )
}

export default Layout;