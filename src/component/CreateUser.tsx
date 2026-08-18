import type { FormEvent } from "react"
import type { CreateUser as CreateUserInput } from "../type/CreateUser"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { addUser, clearSelectedUser } from "../store/userSlice"
import UserCard from "./UserCard"

function CreateUser() {
  const dispatch = useAppDispatch()
  const { selectedUserId, status, error } = useAppSelector((state) => state.users)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const newuser: CreateUserInput = {
      name: String(formData.get("name")),
      email: String(formData.get("email"))
    }
    // addUser updates Redux after the API confirms creation.
    dispatch(clearSelectedUser())
    await dispatch(addUser(newuser))
    form.reset()
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>name : <input required name="name" type="text" placeholder="name.." /></label>
        <label>email : <input required name="email" type="email" placeholder="email.." /></label>
        <button type="submit" disabled={status === "loading"}>Submit</button>
      </form>

      {error && <p role="alert">{error}</p>}
      {selectedUserId !== null && <UserCard userId={selectedUserId} />}
    </>
  )
}

export default CreateUser
