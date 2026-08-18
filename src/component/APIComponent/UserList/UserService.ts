import axios from "axios";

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

export const creatUser = async (creatUser: CreateUser) => {
  const result = await axios.post(`${URL}/users`, creatUser)
  return result.data
}

export const deleteUser = async (id: number) => {
  const result = await axios.delete(`${URL}/users/${id}`)
  return result.data
}
