import axios from "axios"

export async function authenticate(credentials) {
    const resp = await axios.post("http://localhost:5000/users/signin", credentials)
    const result = resp.data
    if(result.status === "error")
        throw new Error(result.message)
    const userJson = JSON.stringify(result.data)
    sessionStorage.setItem("user", userJson)
    return result.data
}

export function getUser() {
    const userJson = sessionStorage.getItem("user")
    const user = JSON.parse(userJson)
    return user
}

// ...