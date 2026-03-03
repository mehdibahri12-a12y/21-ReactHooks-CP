import axios from "axios";

const apiUrl = 'http://localhost:3001/movies'

export async function getMovies(){
    const res = await axios.get(apiUrl)
    return res.data
}

export async function getMovie(id){
    const res = await axios.get(`${apiUrl}/${id}`)
    return res.data
}

export async function addMovie(movie){
    const res = await axios.post(apiUrl, movie)
    return res.data
}


export async function deleteMovie(id){
    const res = await axios.delete(`${apiUrl}/${id}`)
    return res.data
}

export async function updateMovie(id, movie){
    const res = await axios.put(`${apiUrl}/${id}`, movie)
    return res.data
}