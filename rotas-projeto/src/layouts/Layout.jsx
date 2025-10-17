import { Link, Outlet } from "react-router-dom"

function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">Início</Link> |{" "}
        <Link to="/sobre">Sobre</Link> |{" "}
        <Link to="/contato">Contato</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  )
}
export default Layout
