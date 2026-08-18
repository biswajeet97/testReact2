import CreateUser from "./component/CreateUser"
import NavBar from "./component/NavBar"
import SearchUser from "./component/SearchUser"
import UserList from "./component/UserList"
import { Navigate, Route, Routes } from "react-router"

function App() {
  return (
    <>
      <NavBar />

      <main>
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/create" element={<CreateUser />} />
          <Route path="/search" element={<SearchUser />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}

export default App
