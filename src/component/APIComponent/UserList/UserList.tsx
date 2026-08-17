import { useEffect, useState } from "react"
import type { User } from "../../../types/User"
import { getUsers } from "./UserService"
import UserCard from "../UserCard/UserCard"


function UserList() {
  const [users, setUsers] = useState<User[]>([])
  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getUsers()
      setUsers(data)
    }
    fetchUsers()
  }, [])

  return (
    <>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </>)
}

export default UserList
