import { Link } from "react-router"


function NavBar() {


  return (
    <nav>
      <Link to="/">List of Users</Link>
      <Link to="/create">Create a new User</Link>
      <Link to="/search">Search for new User</Link>
    </nav>
  )

}

export default NavBar
