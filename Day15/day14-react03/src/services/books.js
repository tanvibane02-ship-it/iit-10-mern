import axios from "axios";
import config from "./config";
import { getUser } from "./users";

export async function getAllBooks() {
    const url = config.BASE_URL + "/books"
    const user = getUser()
    const resp = await axios.get(url, {
        headers: {
            Authorization: `Bearer ${user.token}`
        }
    })
    const result = resp.data
    if(result.status === "error")
        throw new Error(result.message)
    return result.data
}