import { useEffect, useState } from "react"
import type { User } from "../../../types/User"
import { deleteUser, getUsers } from "./UserService"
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

  const handleDelete = async (id: number) => {
    await deleteUser(id)
    setUsers((currentUsers) =>
      currentUsers.filter((user) => user.id !== id)
    )
  }

  return (
    <>
      {users.map((user) => (
        <UserCard key={user.id} user={user} onDelete={handleDelete} />
      ))}
    </>)
}

export default UserList
