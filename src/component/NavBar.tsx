import { NavLink } from "react-router"


function NavBar() {
  return (
    <nav aria-label="Main navigation">
      <ul>
        <li>
          <NavLink to="/" end>User List</NavLink>
        </li>
        <li>
          <NavLink to="/create">Create User</NavLink>
        </li>
        <li>
          <NavLink to="/search">Search</NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar
