import { useState } from "react";
import { getSingleUser } from "../UserList/UserService";
import type { User } from "../../../types/User";


function UserSearch() {
  const [user, setUser] = useState<User | null>(null)

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget)
    const id: number = Number(data.get("id"))
    const result = await getSingleUser(id)
    setUser(result)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          ID :
          <input type="number" name="id" placeholder="Id..." />
        </label>
        <button type="submit">Search</button>
      </form>

      {user && <h5>{user.name}</h5>}
    </>
  )
}

export default UserSearch
