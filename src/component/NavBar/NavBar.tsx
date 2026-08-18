import { Link } from "react-router"


function NavBar() {


  return (
    <nav>
      <Link to="/">List of Users</Link>
      <br />
      <Link to="/create">Create a new User</Link>
      <br />
      <Link to="/search">Search for new User</Link>
    </nav>
  )

}

export default NavBar
