import type { User } from "../../../types/User"



function UserCard(user: User) {
  return (
    <div>
      <h3>{user.name}</h3>
      <h3>{user.email}</h3>
      <h3>{user.phone}</h3>
      <h3>{user.website}</h3>

      <button>Delete User</button>
    </div>
  )
}

export default UserCard
