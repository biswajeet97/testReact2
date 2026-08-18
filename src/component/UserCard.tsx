import { useAppDispatch, useAppSelector } from "../store/hooks"
import { removeUser } from "../store/userSlice"

type UserCardProps = {
  userId: number
}

function UserCard({ userId }: UserCardProps) {
  const dispatch = useAppDispatch()
  // The ID identifies the card; the actual user data comes directly from Redux.
  const user = useAppSelector((state) =>
    state.users.users.find((item) => item.id === userId),
  )

  if (!user) return null

  return (
    <article>
      <h4>{user.name}</h4>
      <p>{user.email}</p>
      <button type="button" onClick={() => void dispatch(removeUser(user.id))}>
        Delete
      </button>
    </article>
  )
}

export default UserCard
