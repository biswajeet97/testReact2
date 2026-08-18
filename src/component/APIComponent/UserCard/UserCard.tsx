import type { User } from "../../../types/User"

type UserCardProps = {
  user: User
  onDelete: (id: number) => Promise<void>
}

function UserCard({ user, onDelete }: UserCardProps) {
  return (
    <div>
      <h3>{user.name}</h3>
      <h3>{user.username}</h3>
      <h3>{user.email}</h3>
      {user.phone && <h3>{user.phone}</h3>}
      {user.website && <h3>{user.website}</h3>}
      <button type="button" onClick={() => onDelete(user.id)}>
        Delete
      </button>
    </div>
  )
}

export default UserCard
