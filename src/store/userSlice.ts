import {
  createAsyncThunk,
  createSlice,
  isRejected,
  type PayloadAction,
} from "@reduxjs/toolkit"
import { createUser, deleteUser, getUser, getUsers } from "../service/UserService"
import type { CreateUser } from "../type/CreateUser"
import type { User } from "../type/User"

type UsersState = {
  users: User[]
  hasFetchedUsers: boolean
  selectedUserId: number | null
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const initialState: UsersState = {
  users: [],
  hasFetchedUsers: false,
  selectedUserId: null,
  status: "idle",
  error: null,
}

// Thunks keep API work outside components. Components only dispatch an intent.
export const fetchUsers = createAsyncThunk("users/fetchUsers", getUsers)

export const fetchUserById = createAsyncThunk(
  "users/fetchUserById",
  async (id: number) => getUser(id),
)

export const addUser = createAsyncThunk(
  "users/addUser",
  async (user: CreateUser) => createUser(user),
)

export const removeUser = createAsyncThunk(
  "users/removeUser",
  async (id: number) => {
    await deleteUser(id)
    // JSONPlaceholder returns an empty response, so retain the requested ID.
    return id
  },
)

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearSelectedUser(state) {
      state.selectedUserId = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.status = "succeeded"
        // Preserve locally created users when the server list is loaded afterward.
        const serverIds = new Set(action.payload.map((user) => user.id))
        const localUsers = state.users.filter((user) => !serverIds.has(user.id))
        state.users = [...action.payload, ...localUsers]
        state.hasFetchedUsers = true
      })
      .addCase(fetchUserById.fulfilled, (state, action: PayloadAction<User>) => {
        const index = state.users.findIndex((user) => user.id === action.payload.id)
        if (index === -1) state.users.push(action.payload)
        else state.users[index] = action.payload
        state.selectedUserId = action.payload.id
        state.status = "succeeded"
      })
      .addCase(addUser.fulfilled, (state, action: PayloadAction<User>) => {
        // The API-created user is immediately available to every Redux consumer.
        // The demo API always returns ID 11, so create a unique local ID if needed.
        const id = state.users.some((user) => user.id === action.payload.id)
          ? Math.max(0, ...state.users.map((user) => user.id)) + 1
          : action.payload.id
        state.users.push({ ...action.payload, id })
        state.selectedUserId = id
        state.status = "succeeded"
      })
      .addCase(removeUser.fulfilled, (state, action: PayloadAction<number>) => {
        state.users = state.users.filter((user) => user.id !== action.payload)
        if (state.selectedUserId === action.payload) state.selectedUserId = null
        state.status = "succeeded"
      })
      .addMatcher(
        (action) => action.type.startsWith("users/") && action.type.endsWith("/pending"),
        (state) => {
          state.status = "loading"
          state.error = null
        },
      )
      .addMatcher(isRejected, (state, action) => {
          state.status = "failed"
          state.error = action.error.message ?? "The request failed"
        })
  },
})

export const { clearSelectedUser } = usersSlice.actions
export default usersSlice.reducer
