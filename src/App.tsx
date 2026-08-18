import { useEffect, useState } from 'react'
import './App.css'
import CreateUserForm from './component/APIComponent/CreateUserForm/CreateUserForm'
import UserList from './component/APIComponent/UserList/UserList'
import UserSearch from './component/APIComponent/UserSearch/UserSearch'
import { deleteUser, getUsers } from './component/APIComponent/UserList/UserService'
import type { User } from './types/User'

function App() {
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getUsers()
      setUsers(data)
    }

    fetchUsers()
  }, [])

  const handleCreateUser = (createdUser: User) => {
    setUsers((currentUsers) => [createdUser, ...currentUsers])
  }

  const handleDeleteUser = async (id: number) => {
    await deleteUser(id)
    setUsers((currentUsers) =>
      currentUsers.filter((user) => user.id !== id),
    )
  }

  return (
    <>
      <h1>Hello World</h1>
      <CreateUserForm onUserCreated={handleCreateUser} />
      <UserList users={users} onDelete={handleDeleteUser} />
      <UserSearch></UserSearch>
    </>
  )
}

export default App
