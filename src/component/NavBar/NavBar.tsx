
import { NavLink } from 'react-router'
import './NavBar.css'

function NavBar() {
  return (
    <header className="navbar">
      <NavLink className="navbar__brand" to="/">
        User Manager
      </NavLink>

      <nav aria-label="Main navigation">
        <ul className="navbar__links">
          <li>
            <NavLink to="/" end>
              Users
            </NavLink>
          </li>
          <li>
            <NavLink to="/create">Create User</NavLink>
          </li>
          <li>
            <NavLink to="/search">Search</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default NavBar
