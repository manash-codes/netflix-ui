import { baseURL } from "../constants/service"

const imdb = {
    getTitles: async () => {
        const response = await fetch(`${baseURL}/titles?limit=10`)
        const data = await response.json()
        return data
    }
}

export default imdb