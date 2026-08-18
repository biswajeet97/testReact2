import type { User } from "../../../types/User"
import UserCard from "../UserCard/UserCard"

type UserListProps = {
  users: User[]
  onDelete: (id: number) => Promise<void>
}

function UserList({ users, onDelete }: UserListProps) {
  return (
    <>
      {users.map((user) => (
        <UserCard key={user.id} user={user} onDelete={onDelete} />
      ))}
    </>)
}

export default UserList
