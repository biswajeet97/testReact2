import './App.css'
import CreateUserForm from './component/APIComponent/CreateUserForm/CreateUserForm'
import UserList from './component/APIComponent/UserList/UserList'
import UserSearch from './component/APIComponent/UserSearch/UserSearch'
function App() {

  return (
    <>
      <h1>Hello World</h1>
      <CreateUserForm></CreateUserForm>
      <UserList></UserList>
      <UserSearch></UserSearch>
    </>
  )
}

export default App
