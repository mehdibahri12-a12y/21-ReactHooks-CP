import axios from "axios";

const apiUrl = "http://localhost:3001/users"

export async function getUser(username, password) {
    const res = await axios.get(`${apiUrl}?username=${username}&password=${password}`)
    return res.data[0]
}

export async function addUser(user) {
    const res = await axios.post(apiUrl, user)
    return res.data
}