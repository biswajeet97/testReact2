import type { FormEvent } from "react"
import UserCard from "./UserCard"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { clearSelectedUser, fetchUserById } from "../store/userSlice"

function SearchUser() {
  const dispatch = useAppDispatch()
  const { selectedUserId, status, error } = useAppSelector((state) => state.users)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const id: number = Number(formData.get("id"))
    dispatch(clearSelectedUser())
    await dispatch(fetchUserById(id))
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label> Search id: <input placeholder="id..." type="number" max="10" min="1" name="id" /> </label>
        <button type="submit">Search</button>
      </form>
      {status === "loading" && <p>Searching...</p>}
      {error && <p role="alert">{error}</p>}
      {selectedUserId !== null && <UserCard userId={selectedUserId} />}
    </>
  )
}

export default SearchUser
