import { useEffect } from "react"
import UserCard from "./UserCard"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { fetchUsers } from "../store/userSlice"

function UserList() {
  const dispatch = useAppDispatch()
  const { users, hasFetchedUsers, status, error } = useAppSelector((state) => state.users)

  useEffect(() => {
    // Only fetch initially; returning after creation should keep the Redux list.
    if (!hasFetchedUsers && (status === "idle" || status === "succeeded")) {
      void dispatch(fetchUsers())
    }
  }, [dispatch, hasFetchedUsers, status])

  if (status === "loading" && users.length === 0) return <p>Loading users...</p>
  if (status === "failed") return <p role="alert">{error}</p>

  return (
    <>
      {users.map((user) => (
        <UserCard key={user.id} userId={user.id} />
      ))}
    </>
  )
}

export default UserList
