import React, { useState } from 'react'
import { getMovie } from '../api/moviesApi'
import { useParams } from 'react-router'
import { useEffect } from 'react'
import { Link } from 'react-router'

const MovieDetails = () => {

    const { id } = useParams()
    const [movie, setMovie] = useState({
        imgUrl:'',
        title:'',
        description:'',
        rating:''
    })

    useEffect(() => {
        getMovie(id)
            .then(data => setMovie(data))
            .catch(err => console.log(err))
    }, [id])

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-16">
            <div className="mx-auto max-w-4xl flex flex-col lg:flex-row gap-10">

                {/* Poster */}
                <div className="shrink-0 rounded-2xl overflow-hidden shadow-sm lg:w-1/3">
                    <img
                        src={movie.imgUrl}
                        alt={movie.title}
                        className="h-full w-full object-cover"
                    />
                </div>

                {/* Details */}
                <div className="flex flex-col justify-start lg:w-2/3 space-y-6">
                    <h1 className="text-4xl font-extrabold text-gray-900">{movie.title}</h1>

                    <p className="text-gray-700 text-lg leading-relaxed">
                        {movie.description}
                    </p>

                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-500">Rating:</span>
                        <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
                            {movie.rating}
                        </span>
                    </div>

                    {/* Edit button (optional if admin) */}
                    <Link
                        to={`/edit/${movie.id}`}
                        className="inline-block mt-4 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                    >
                        Edit Movie
                    </Link>
                </div>

            </div>
        </div>

    )
}

export default MovieDetails