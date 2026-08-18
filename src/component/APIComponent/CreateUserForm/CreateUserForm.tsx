import type { FormEvent } from "react"
import { createUser, type CreateUser } from "../UserList/UserService"
import type { User } from "../../../types/User"

type CreateUserFormProps = {
  onUserCreated: (user: User) => void
}

function CreateUserForm({ onUserCreated }: CreateUserFormProps) {
  const submitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const newUser: CreateUser = {
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      username: String(formData.get("username"))
    }
    const createdUser = await createUser(newUser)
    onUserCreated(createdUser)
    form.reset()
  }
  return (
    <>
      <form onSubmit={submitHandler}>
        <label>
          Name :
          <input type="text" name="name" required />
        </label>

        <label>
          Username :
          <input type="text" name="username" required />
        </label>

        <label>
          Email :
          <input type="email" name="email" required />
        </label>
        <button type="submit">Submit</button>

      </form>
    </>
  )
}

export default CreateUserForm
