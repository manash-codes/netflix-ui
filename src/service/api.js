import axios from "axios";

const api = axios.create({
    baseURL: "https://api.imdbapi.dev",
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;