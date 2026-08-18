import { useState } from "react"
import { creatUser, type CreateUser } from "../UserList/UserService"



function CreateUserForm() {
  const [createdUser, setCreatedUser] = useState<CreateUser | null>(null)

  const submitHandler = async (event: any) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const newUser: CreateUser = {
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      username: String(formData.get("username"))
    }
    const data = await creatUser(newUser)
    setCreatedUser(data)
  }
  return (
    <>
      <form onSubmit={submitHandler}>
        <label>
          Name :
          <input type="string" name="name" required />
        </label>

        <label>
          Username :
          <input type="string" name="username" required />
        </label>

        <label>
          Email :
          <input type="string" name="email" required />
        </label>
        <button type="submit">Submit</button>

      </form>

      {createdUser && <h2> Created User successfully {createdUser.name}</h2>}
    </>
  )
}

export default CreateUserForm
