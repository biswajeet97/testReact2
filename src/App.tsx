import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import './App.css'
import CreateUserForm from './component/APIComponent/CreateUserForm/CreateUserForm'
import UserList from './component/APIComponent/UserList/UserList'
import UserSearch from './component/APIComponent/UserSearch/UserSearch'
import NavBar from './component/NavBar/NavBar'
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
    <div className="app">
      <NavBar />

      <main className="app__content">
        <Routes>
          <Route
            path="/"
            element={
              <section>
                <h1>Users</h1>
                <UserList users={users} onDelete={handleDeleteUser} />
              </section>
            }
          />
          <Route
            path="/create"
            element={
              <section>
                <h1>Create user</h1>
                <CreateUserForm onUserCreated={handleCreateUser} />
              </section>
            }
          />
          <Route
            path="/search"
            element={
              <section>
                <h1>Search users</h1>
                <UserSearch />
              </section>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
