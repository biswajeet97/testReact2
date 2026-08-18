import axios from "axios"
import type { CreateUser } from "../type/CreateUser"



const URL = "https://jsonplaceholder.typicode.com/users"

export const getUsers = async () => {
  const result = await axios.get(URL)
  return result.data
}

export const getUser = async (id: number) => {
  const result = await axios.get(`${URL}/${id}`)
  return result.data
}

export const createUser = async (user: CreateUser) => {
  const result = await axios.post(URL, user)
  return result.data
}

export const deleteUser = async (id: number) => {
  const result = await axios.delete(`${URL}/${id}`)
  return result.data
}
