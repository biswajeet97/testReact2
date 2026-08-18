import axios from "axios";
import type { User } from "../../../types/User";

export type CreateUser = {
  name: string,
  username: string,
  email: string
}

const URL = "https://jsonplaceholder.typicode.com"

export const getUsers = async () => {
  const result = await axios.get(`${URL}/users`)
  return result.data
}

export const getSingleUser = async (id: number) => {
  const result = await axios.get(`${URL}/users/${id}`)
  return result.data
}

export const createUser = async (newUser: CreateUser) => {
  const result = await axios.post<User>(`${URL}/users`, newUser)
  return result.data
}

export const deleteUser = async (id: number) => {
  const result = await axios.delete(`${URL}/users/${id}`)
  return result.data
}
