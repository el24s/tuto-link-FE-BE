import { Form, Link, NavLink } from "react-router-dom"
import "./Header.css"

export default function Header({ user }) {
  const linkClassName = ({ isActive }) => isActive ? "nav-button active" : "nav-button"

  return (
    <header>
      <Link className="site-logo" to="/">#VanLife</Link>
      <nav>
        <NavLink to="/about" className={linkClassName} >About</NavLink>
        <NavLink to="/vans" className={linkClassName}>Vans</NavLink>
        

        <NavLink className={linkClassName} to={ user ? "/host" : "/login"}>
          {user ? user.name : "Login"}
        </NavLink>
        { user && 
          <Form method="POST" action="/logout">
            <button 
              className="nav-button" 
              type="submit" 
            >
              Logout</button>
          </Form>
        } 
        {/* verif si user est pas null si ouil il affiche rien */}
      </nav>
    </header>
  )
}


